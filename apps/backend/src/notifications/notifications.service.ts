import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { NotificationEntity } from './entities/notification.entity';
import { Repository } from 'typeorm';
import { CreateNotificationDto } from './dto/createnotification.dto';
import { RabbitmqService } from 'src/rabbitmq/rabbitmq.service';

@Injectable()
export class NotificationsService {

    constructor(@InjectRepository(NotificationEntity) private readonly notificationRepository:Repository<NotificationEntity>,private readonly rabbitmqService:RabbitmqService){}

    async createNotification(dto:CreateNotificationDto){

        const {to,subject,body} = dto;

        const notification = this.notificationRepository.create({
            to,
            subject,
            body
        });

        const savedNotification = await this.notificationRepository.save(notification);

        await this.rabbitmqService.publishMessage(
            'notification.email',
            {
                notificationId:savedNotification.id
            }
        )

        return {
            
            message:'Notification saved successfully',
            data:{
                to:savedNotification.to,
                subject:savedNotification.subject,
                body:savedNotification.body
            }

        }

    }

}
