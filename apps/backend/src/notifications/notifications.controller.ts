import { Body, Controller, Get, Param, Post, Query, } from '@nestjs/common';
import { CreateNotificationDto } from './dto/createnotification.dto';
import { NotificationsService } from './notifications.service';
import { PaginationQueryDto } from './dto/pagination-query.dto';

@Controller('notifications')
export class NotificationsController {

    constructor(private readonly notificationService:NotificationsService){}

    @Post()
    async createNotification(@Body() dto:CreateNotificationDto){
        return await this.notificationService.createNotification(dto);
    }

    @Post(':id/replay')
    async replay(@Param('id') id:string){
        return await this.notificationService.replayNotifiation(id);
    }

    @Get()
    async getAllNotification(@Query() dto:PaginationQueryDto){
        return await this.notificationService.getAllNotification(dto);
    }

    @Get('dashboard')
    async getDashboardData(){
        return await this.notificationService.getNotificationStats();
    }

}
