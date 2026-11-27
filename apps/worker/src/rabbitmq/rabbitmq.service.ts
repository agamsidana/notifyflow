import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as amqp from 'amqplib'
import { EmailService } from 'src/email/email.service';
import { NotifcationStatus, NotificationEntity } from 'src/entities/notification.entity';
import { Repository } from 'typeorm';

@Injectable()
export class RabbitmqService implements OnModuleInit, OnModuleDestroy {

    constructor(@InjectRepository(NotificationEntity) private readonly notificationRepository: Repository<NotificationEntity>, private readonly emailService: EmailService) { }

    private readonly logger = new Logger(RabbitmqService.name);

    private connection!: amqp.ChannelModel;
    private channel!: amqp.ConfirmChannel;

    async onModuleInit() {

        const url = 'amqp://notifyflow:notifyflow123@localhost:5672'

        this.connection = await amqp.connect(url);
        this.channel = await this.connection.createConfirmChannel();

        await this.channel.assertExchange(
            'notifyflow.notifications',
            'direct',
            { durable: true }
        );

        await this.channel.assertQueue(
            'notifications.email',
            { durable: true }
        );

        await this.channel.bindQueue(
            'notifications.email',
            'notifyflow.notifications',
            'notification.email'
        )

        this.logger.log('Worker connected to RabbitMQ!');

        await this.startEmailConsumer();

    }

    private async startEmailConsumer() {

        await this.channel.prefetch(1);

        await this.channel.consume('notifications.email',
            async (message) => {
                if (!message) return;

                const data = JSON.parse(message.content.toString());

                const notificationId = data.notificationId;

                const retryCount = data.retryCount ?? 0;

                try {

                    const notification = await this.notificationRepository.findOneBy({ id: notificationId });

                    if (!notification) {
                        this.logger.warn(`notification not found ${notificationId}`);
                        this.channel.ack(message);
                        return;
                    }

                    notification.status = NotifcationStatus.PROCESSING;
                    await this.notificationRepository.save(notification);

                    await this.emailService.sendMail({
                        to: notification.to,
                        subject: notification.subject,
                        body: notification.body
                    });

                    notification.status = NotifcationStatus.SENT;
                    await this.notificationRepository.save(notification);

                    this.logger.log(`Email sent successfully: ${notification.id}`);

                    this.channel.ack(message);


                }

                catch (err) {
                    this.logger.error('Email processing failed', err);

                    try {
                        const retryQueue = this.getRetryQueue(retryCount);

                        if (retryQueue) {

                            const nextRetryCount = retryCount + 1;

                            this.publishRetryMessage(retryQueue, notificationId, nextRetryCount);

                            await this.notificationRepository.update(
                                notificationId,
                                { status: NotifcationStatus.RETRYING }
                            );

                            this.logger.warn(
                                `Retry ${nextRetryCount} scheduled for notification ${notificationId}`
                            )

                        }

                        else {

                            await this.publishDeadLetterMessage(notificationId, retryCount);

                            await this.notificationRepository.update(
                                notificationId,
                                { status: NotifcationStatus.FAILED }
                            );

                            this.logger.error(
                                `Retries exhausted for notification ${notificationId}`,
                            );

                            this.channel.ack(message);

                        }

                    }
                    catch (retryErr) {

                        this.logger.error(
                            'Failed to schedule retry or dead-letter message',
                            retryErr,
                        );

                        this.channel.nack(message,false,true);

                    }

                }
            }
        )

        this.logger.log('Listening for email notfications.......');

    }

    private async publishDeadLetterMessage(notificationId: string, retryCount: number) {

        const messageBuffer = Buffer.from(
            JSON.stringify({
                notificationId,
                retryCount
            })
        );

        this.channel.publish(
            'notifyflow.dead',
            'notification.email.dead',
            messageBuffer,
            {
                persistent: true,
                contentType: 'application/json',
                mandatory: true
            }
        )

        await this.channel.waitForConfirms();

    }

    private async publishRetryMessage(
        routingKey: string,
        notificationId: string,
        retryCount: number
    ) {

        const messageBuffer = Buffer.from(
            JSON.stringify({
                notificationId,
                retryCount
            })
        );

        this.channel.publish(
            'notifyflow.retry',
            routingKey,
            messageBuffer,
            {
                persistent: true,
                contentType: 'application/json',
                mandatory: true
            }
        );

        await this.channel.waitForConfirms();

    }

    private getRetryQueue(retryCount: number) {
        const retryQueues = [
            'notification.email.retry.10s',
            'notification.email.retry.30s',
            'notification.email.retry.60s'
        ]

        return retryQueues[retryCount];

    }

    async onModuleDestroy() {

        if (this.channel) await this.channel.close();
        if (this.connection) await this.connection.close()

    }

}
