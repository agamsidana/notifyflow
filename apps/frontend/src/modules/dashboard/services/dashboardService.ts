import apiClient from "../../../shared/services/api/apiClient";
import type { Notification } from "../../notifications/types/notification.types";

export interface DashboardStats{

    total:number;
    sent:number;
    pending:number;
    failed:number;
    retrying:number;

}

export interface DashboardData{
    data:{
        stats:DashboardStats,
        recentNotifications:Notification[]
    }
}

export const getDashboardData = async ():Promise<DashboardData> => {
    const response = await apiClient.get<DashboardData>(
        '/notifications/dashboard'
    );

    return response.data
}