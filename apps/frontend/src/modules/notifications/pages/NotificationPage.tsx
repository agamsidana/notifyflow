import NotificationFilter from '../components/NotificationFilter';
import NotificationPagination from '../components/NotificationPagination';
import NotificationStats from '../components/NotificationStats';
import NotificationTable from '../components/NotificationTable';
import './NotificationPage.css';
import useNotification from '../hooks/useNotification';

function NotificationPage() {

    const {notifications,meta,error,loading,fetchNotifications} = useNotification();

    if(loading){
        return <p>Loading notifications.....</p>;
    }
    
    if(error){
        return <p>{error}</p>;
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

            <NotificationFilter/>

            <NotificationTable notifications={notifications}/>

            {meta && <NotificationPagination meta={meta} onPageChange={fetchNotifications}/>}

        </div>
    );

}

export default NotificationPage;