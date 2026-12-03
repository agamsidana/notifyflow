import NotificationFilter from '../components/NotificationFilter';
import NotificationPagination from '../components/NotificationPagination';
import NotificationStats from '../components/NotificationStats';
import NotificationTable from '../components/NotificationTable';
import './NotificationPage.css';

function NotificationPage() {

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

            <NotificationTable/>

            <NotificationPagination/>

        </div>
    );

}

export default NotificationPage;