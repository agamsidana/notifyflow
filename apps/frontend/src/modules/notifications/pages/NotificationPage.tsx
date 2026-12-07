import NotificationFilter from '../components/NotificationFilter';
import NotificationPagination from '../components/NotificationPagination';
import NotificationStats from '../components/NotificationStats';
import NotificationTable from '../components/NotificationTable';
import './NotificationPage.css';
import useNotification from '../hooks/useNotification';
import { useLocation } from 'react-router-dom';
import { replayNotification } from '../services/notificationService';

function NotificationPage() {

    const { notifications, meta, error, loading, fetchNotifications } = useNotification();

    const location = useLocation();

    const successMessage = location.state?.successMessage as string | undefined;

    if (loading) {
        return <p>Loading notifications.....</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    const handleReplay = async (id:string)=>{
        try {
            const response = await replayNotification(id);

            await fetchNotifications()

        }
        catch(err){
            console.log('Failed to replay notification',error);
        }
    }

    return (
        <div className="notifications-page">
            <div className="notifications-heading">
                <div>
                    <h1>Notifications</h1>
                    <p>Manage and track all your email notifications.</p>
                </div>
            </div>

            <NotificationStats />

            <NotificationFilter />

            {successMessage && (
                <div className="notification-success">
                    {successMessage}
                </div>
            )}

            <NotificationTable notifications={notifications} onReplay={handleReplay}/>

            {meta && <NotificationPagination meta={meta} onPageChange={fetchNotifications} />}

        </div>
    );

}

export default NotificationPage;