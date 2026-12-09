import apiClient from "../../../shared/services/api/apiClient";
import type { NotificationResponse } from "../types/notification.types";

export const getNotifications = async (page:number = 1,limit:number = 10,search?:string,status?:string):Promise<NotificationResponse>=>{

    const response = await apiClient.get<NotificationResponse>('/notifications',{
        params:{
            page,
            limit,
            search,
            status
        }
    });

    return response.data;

}
export interface CreateNotificationPayload {
  to: string;
  subject: string;
  body: string;
}

export const createNotification = async (data:CreateNotificationPayload)=>{

    const response = await apiClient.post('/notifications',data);

    return response.data;

}

export const replayNotification = async (id:string)=>{
    
    const response = await apiClient.post(`/notifications/${id}/replay`);
    return response.data;

}