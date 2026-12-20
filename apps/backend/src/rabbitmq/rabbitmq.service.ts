import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import * as amqp from 'amqplib';
import { Buffer } from 'buffer';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class RabbitmqService implements OnModuleInit, OnModuleDestroy {

    constructor(private readonly configService:ConfigService){}

    private readonly logger = new Logger(RabbitmqService.name);

    private connection!: amqp.ChannelModel;
    private channel!: amqp.Channel;

    async onModuleInit() {

        try {
            const url = this.configService.getOrThrow<string>('RABBITMQ_URL')

            this.connection = await amqp.connect(url);

            this.channel = await this.connection.createChannel();

            // create exchnage
            await this.channel.assertExchange(
                'notifyflow.notifications',
                'direct',
                {durable:true}
            )

            await this.channel.assertExchange(
                'notifyflow.retry',
                'direct',
                {
                    durable:true
                }
            )

            await this.channel.assertExchange(
                'notifyflow.dead',
                'direct',
                {
                    durable:true
                }
            )

            const retryQueues = [
                {
                    name:'notifications.email.retry.10s',
                    routingKey:'notification.email.retry.10s',
                    ttl:10000
                },
                {
                    name:'notifications.email.retry.30s',
                    routingKey:'notification.email.retry.30s',
                    ttl:30000
                },
                {
                    name:'notifications.email.retry.60s',
                    routingKey:'notification.email.retry.60s',
                    ttl:60000
                }
            ];

            for(const retryQueue of retryQueues){

                this.channel.assertQueue(
                    retryQueue.name,
                    {
                        durable:true,
                        arguments:{
                            'x-message-ttl':retryQueue.ttl,
                            'x-dead-letter-exchange':'notifyflow.notifications',
                            'x-dead-letter-routing-key':'notification.email'
                        }

                    }
                )

                await this.channel.bindQueue(
                    retryQueue.name,
                    'notifyflow.retry',
                    retryQueue.routingKey
                )
                
            }
            
            await this.channel.assertQueue(
                'notifications.email.dq',
                {
                    durable:true
                }
            )

            await this.channel.bindQueue(
                'notifications.email.dq',
                'notifyflow.dead',
                'notification.email.dead'
            )

            // create queue
            await this.channel.assertQueue(
                'notifications.email',
                {durable:true}
            )

            // bind queue to exchnage
            await this.channel.bindQueue(
                'notifications.email',
                'notifyflow.notifications',
                'notification.email'
            )

            this.logger.log('RabbitMQ connected and topology configured!');

        }
        catch (err) {
            this.logger.error('RabbitMQ connection failed', err);
            throw err;
        }

    }

    async publishMessage(routingKey:string,message:object){

        if(!this.channel){
            throw new Error('RabbitMq channel is not intialized');
        }

        const messageBuffer = Buffer.from(
            JSON.stringify(message)
        );

        const published  = this.channel.publish(
            'notifyflow.notifications',
            routingKey,
            messageBuffer,
            {
                persistent:true,
                contentType:'application/json'
            }
        );

        if(!published){
            this.logger.warn('RabbitMq write buffer is full');
        }

        return published;

    }

    async onModuleDestroy() {

        if(this.channel){
            await this.channel.close();
        }

        if(this.connection){
            await this.connection.close();
        }

    }
}
