import { useEffect, useState } from "react";
import type { Notification, NotificationPaginationMeta } from "../types/notification.types";
import { getNotifications } from "../services/notificationService";

function useNotification() {

    const [notifications, setNotifications] = useState<Notification[]>([]);

    const [page,setPage] = useState<number>(1);

    const [limit] = useState<number>(10);

    const [meta, setMeta] = useState<NotificationPaginationMeta | null>(null);

    const [loading, setLoading] = useState<boolean>(true);

    const [error, setError] = useState<string | null>(null);

    const fetchNotifications = async (page: number = 1, limit: number = 10) => {

        try {
            setLoading(true);
            setError(null);

            const response = await getNotifications(page, limit);

            setNotifications(response.data);
            setMeta(response.meta);
            setPage(page)

        }
        catch (error) {
            console.log('Failed to fetch Notifications', error)
            setError('Unable to fetch notifications. Please try again.');
        }
        finally{
            setLoading(false);
        }

    }

    useEffect(() => {
        fetchNotifications();
    }, []);

    return {
        notifications,
        meta,
        loading,
        error,
        page,
        limit,
        fetchNotifications
    }

}

export default useNotification;