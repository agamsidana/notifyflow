import { Module } from '@nestjs/common';
import { RabbitmqService } from './rabbitmq.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotificationEntity } from 'src/entities/notification.entity';
import { EmailModule } from 'src/email/email.module';

@Module({
  imports:[TypeOrmModule.forFeature([NotificationEntity]),EmailModule],
  providers: [RabbitmqService]
})
export class RabbitmqModule {}
