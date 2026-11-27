import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RabbitmqModule } from './rabbitmq/rabbitmq.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotificationEntity } from './entities/notification.entity';
import { EmailModule } from './email/email.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal:true
    })
    ,RabbitmqModule,TypeOrmModule.forRoot({
    type:'postgres',
    host:'localhost',
    port:5434,
    username:'notifyflow',
    password:'notifyflow123',
    database:'notifyflow',
    entities:[NotificationEntity],
    synchronize:false
  }), EmailModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
