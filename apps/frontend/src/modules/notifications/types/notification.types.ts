export type NotificationStatus = 'PENDING' | 'SENT' | 'FAILED' | 'RETRYING';


export interface Notification {
    id: string;
    to: string;
    subject: string;
    body: string;
    status: NotificationStatus;
    createdAt: string;
    updatedAt: string
}

export interface NotificationPaginationMeta {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
}

export interface NotificationResponse {
    data:Notification[];
    meta:NotificationPaginationMeta
}