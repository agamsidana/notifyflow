import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { NotificationEntity } from './entities/notification.entity';
import { Repository } from 'typeorm';
import { CreateNotificationDto } from './dto/createnotification.dto';
import { RabbitmqService } from 'src/rabbitmq/rabbitmq.service';
import { NotifcationStatus } from './enums/notification.status.enum';
import { PaginationQueryDto } from './dto/pagination-query.dto';

@Injectable()
export class NotificationsService {

    constructor(@InjectRepository(NotificationEntity) private readonly notificationRepository: Repository<NotificationEntity>, private readonly rabbitmqService: RabbitmqService) { }

    async createNotification(dto: CreateNotificationDto) {

        const { to, subject, body } = dto;

        const notification = this.notificationRepository.create({
            to,
            subject,
            body
        });

        const savedNotification = await this.notificationRepository.save(notification);

        await this.rabbitmqService.publishMessage(
            'notification.email',
            {
                notificationId: savedNotification.id
            }
        )

        return {

            message: 'Notification saved successfully',
            data: {
                to: savedNotification.to,
                subject: savedNotification.subject,
                body: savedNotification.body
            }

        }

    }

    async replayNotifiation(id: string) {

        const result = await this.notificationRepository.update(
            {
                id,
                status:NotifcationStatus.FAILED
            },
            {
                status:NotifcationStatus.PENDING
            }
        );

        if(result.affected == 0){
            throw new BadRequestException('Notification does not exists or is not in FAILED status');
        }

        await this.rabbitmqService.publishMessage(
            'notification.email',
            {

                notificationId: id,
                retryCount: 0

            }
        );

        return {
            message: 'Notification replay scheduled successfully',
            notificationId: id,
            status: NotifcationStatus.PENDING,
        };

    }

    async getAllNotification(dto:PaginationQueryDto){

        const {page,limit,search,status} = dto;
        const skip = (page-1)*limit;

        const query = this.notificationRepository.createQueryBuilder('notification');

        if(search){
            query.andWhere(
                `(notification.to ILIKE :search OR notification.subject ILIKE :search)`,
                {search:`%${search}%`}
            )
        }

        if(status){
            query.andWhere(
                'notification.status = :status',
                {status}
            )
        };


        const [notifications,total] = await query
        .orderBy('notification.createdAt','ASC')
        .skip(skip)
        .take(limit)
        .getManyAndCount();

        return {
            data:notifications,
            meta:{
                total,
                page,
                limit,
                totalPages:Math.ceil(total/limit),
                hasNextPage:page*limit < total,
                hasPreviousPage:page>1

            }
        }



    }

    async getNotificationStats(){

        const [total,sent,failed,pending,retrying,recentNotifications] = await Promise.all([
            this.notificationRepository.count(),

            this.notificationRepository.count({
                where:{
                    status:NotifcationStatus.SENT
                }
            }),

            this.notificationRepository.count({
                where:{
                    status:NotifcationStatus.FAILED
                }
            }),

            this.notificationRepository.count({
                where:{
                    status:NotifcationStatus.PENDING
                }
            }),

            this.notificationRepository.count({
                where:{
                    status:NotifcationStatus.RETRYING
                }
            }),

            this.notificationRepository.find({
                order:{
                    createdAt:'DESC'
                },
                
                take:5
                
            })

        ])

        return {
            data:{
                stats:{
                total,
                sent,
                failed,
                pending,
                retrying,
                },
                recentNotifications
            }
        }

    }

}
