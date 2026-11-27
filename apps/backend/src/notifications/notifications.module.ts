import { Module } from '@nestjs/common';
import { NotificationsController } from './notifications.controller';
import { RabbitmqModule } from 'src/rabbitmq/rabbitmq.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotificationEntity } from './entities/notification.entity';
import { NotificationsService } from './notifications.service';

@Module({
  imports:[RabbitmqModule,TypeOrmModule.forFeature([NotificationEntity])],
  controllers: [NotificationsController],
  providers: [NotificationsService]
})
export class NotificationsModule {}
