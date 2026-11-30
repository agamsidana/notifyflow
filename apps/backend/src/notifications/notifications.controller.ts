import { Body, Controller, Param, Post } from '@nestjs/common';
import { CreateNotificationDto } from './dto/createnotification.dto';
import { NotificationsService } from './notifications.service';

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

}
