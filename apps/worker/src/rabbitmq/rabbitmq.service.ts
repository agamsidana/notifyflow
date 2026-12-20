import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as amqp from 'amqplib'
import { EmailService } from 'src/email/email.service';
import { NotifcationStatus, NotificationEntity } from 'src/entities/notification.entity';
import { Repository } from 'typeorm';
import { randomUUID } from 'crypto';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class RabbitmqService implements OnModuleInit, OnModuleDestroy {

    constructor(@InjectRepository(NotificationEntity) private readonly notificationRepository: Repository<NotificationEntity>, private readonly emailService: EmailService,private readonly confifService:ConfigService) { }

    private readonly logger = new Logger(RabbitmqService.name);

    private connection!: amqp.ChannelModel;
    private channel!: amqp.ConfirmChannel;

    private readonly returnMessageIds = new Set<string>();

    async onModuleInit() {

        const url = this.confifService.getOrThrow<string>('RABBITMQ_URL')

        this.connection = await amqp.connect(url);
        this.channel = await this.connection.createConfirmChannel();

        this.channel.on('return', (message) => {

            const correlationId = message.properties.correlationId;

            if (correlationId) {
                this.returnMessageIds.add(correlationId);
            }

            this.logger.error(`RabbitMq returned an unroutable message ${message.fields.routingKey}`);

        })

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
                    const result = await this.notificationRepository
                        .createQueryBuilder()
                        .update()
                        .set({
                            status: NotifcationStatus.PROCESSING
                        })
                        .where('id = :id', { id: notificationId })
                        .andWhere('status IN (:...statuses)', {
                            statuses: [
                                NotifcationStatus.PENDING,
                                NotifcationStatus.RETRYING
                            ]
                        })
                        .execute();


                    if (result.affected === 0) {
                        this.channel.ack(message);
                        return;
                    }


                    await this.emailService.sendMail({
                        to: notification.to,
                        subject: notification.subject,
                        body: notification.body
                    });

                    notification.status = NotifcationStatus.SENT;
                    await this.notificationRepository.update(notificationId,{
                        status:NotifcationStatus.SENT
                    });

                    this.logger.log(`Email sent successfully: ${notification.id}`);

                    this.channel.ack(message);


                }

                catch (err) {
                    this.logger.error('Email processing failed', err);

                    try {
                        const retryQueue = this.getRetryQueue(retryCount);

                        if (retryQueue) {

                            const nextRetryCount = retryCount + 1;

                            await this.publishRetryMessage(retryQueue, notificationId, nextRetryCount);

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

                        }

                        this.channel.ack(message);

                    }
                    catch (retryErr) {

                        this.logger.error(
                            'Failed to schedule retry or dead-letter message',
                            retryErr,
                        );

                        this.channel.nack(message, false, true);

                    }

                }
            }
        )

        this.logger.log('Listening for email notfications.......');

    }

    private async publishDeadLetterMessage(notificationId: string, retryCount: number) {

        const correlationId = randomUUID();

        const messageBuffer = Buffer.from(
            JSON.stringify({
                notificationId,
                retryCount
            })
        );

        try {

            this.channel.publish(
                'notifyflow.dead',
                'notification.email.dead',
                messageBuffer,
                {
                    persistent: true,
                    contentType: 'application/json',
                    mandatory: true,
                    correlationId
                }
            )

            await this.channel.waitForConfirms();

            if (this.returnMessageIds.has(correlationId)) {
                throw new Error('Dead letter message could not be routed');
            }

        }
        finally {
            this.returnMessageIds.delete(correlationId);
        }

    }

    private async publishRetryMessage(
        routingKey: string,
        notificationId: string,
        retryCount: number
    ) {

        const correlationId = randomUUID();

        const messageBuffer = Buffer.from(
            JSON.stringify({
                notificationId,
                retryCount
            })
        );

        try {

            this.channel.publish(
                'notifyflow.retry',
                routingKey,
                messageBuffer,
                {
                    persistent: true,
                    contentType: 'application/json',
                    mandatory: true,
                    correlationId
                }
            );

            await this.channel.waitForConfirms();

            if (this.returnMessageIds.has(correlationId)) {
                throw new Error(`Retry message could not be routed ${routingKey}`);
            };

        }
        finally {
            this.returnMessageIds.delete(correlationId);
        }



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
