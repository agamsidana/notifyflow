import NotificationFilter from '../components/NotificationFilter';
import NotificationPagination from '../components/NotificationPagination';
import NotificationStats from '../components/NotificationStats';
import NotificationTable from '../components/NotificationTable';
import './NotificationPage.css';
import useNotification from '../hooks/useNotification';
import { useLocation, useNavigate } from 'react-router-dom';
import { replayNotification } from '../services/notificationService';
import { Plus } from 'lucide-react';

function NotificationPage() {

    const { notifications, meta, error, loading, search, setSearch, status, setStatus, fetchNotifications, limit } = useNotification();

    const location = useLocation();

    const navigate = useNavigate();

    const successMessage = location.state?.successMessage as string | undefined;

    const handleReplay = async (id: string) => {
        try {
            const response = await replayNotification(id);

            await fetchNotifications()

        }
        catch (err) {
            console.log('Failed to replay notification', error);
        }
    }

    const handleSearchChange = (value: string) => {

        setSearch(value);
        fetchNotifications(1, limit, value, status);

    }

    const handleStatusChange = (value: string) => {
        console.log('Selected status:', value);
        setStatus(value);
        fetchNotifications(1, limit, search, value);

    }

    return (
        <div className="notifications-page">
            <div className="notifications-heading">
                <div>
                    <h1>Notifications</h1>
                    <p>Manage and track all your email notifications.</p>
                </div>

                <button
                    className="create-notification-btn"
                    onClick={() => navigate('/notifications/create')}
                >
                    <Plus size={18} />
                    Create Notification
                </button>
            </div>

            <NotificationStats />

            <NotificationFilter search={search} status={status} onSearchChange={handleSearchChange} onStatusChange={handleStatusChange} />

            {error && <p>{error}</p>}

            {successMessage && (
                <div className="notification-success">
                    {successMessage}
                </div>
            )}

            {loading ? <p>Loading notifications...</p> : <NotificationTable notifications={notifications} onReplay={handleReplay} />}

            {meta && <NotificationPagination meta={meta} onPageChange={fetchNotifications} />}

        </div>
    );

}

export default NotificationPage;