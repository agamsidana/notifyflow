import { Eye } from "lucide-react";
import './RecentNotifications.css';
import type { Notification } from "../../notifications/types/notification.types";


interface RecentNotificationProps {
    recentNotifications: Notification[];
}


function RecentNotification({recentNotifications}:RecentNotificationProps ) {

    return (
        <section className="recent-notifications">
            <div className="recent-notifications-header">
                <div>
                    <h2>Recent Notifications</h2>
                    <p>A quick look at your latest notifications.</p>
                </div>

                <button className="view-all-button">
                    View all
                    <Eye size={16} />
                </button>
            </div>

            <div className="notifications-table-wrapper">
                <table className="notifications-table">
                    <thead>
                        <tr>
                            <th>Recipient</th>
                            <th>Subject</th>
                            <th>Status</th>
                            <th>Created At</th>
                        </tr>
                    </thead>

                    <tbody>
                        {recentNotifications.length === 0 ? (

                            <tr>
                                <td colSpan={4}>No notifications found.</td>
                            </tr>

                        ) : (

                            recentNotifications.map((notification) => (

                                <tr key={notification.id}>
                                    <td>{notification.to}</td>

                                    <td>{notification.subject}</td>

                                    <td>
                                        <span className={`status-badge ${notification.status.toLowerCase()}`}>
                                            {notification.status.charAt(0) +
                                                notification.status.slice(1).toLowerCase()}
                                        </span>
                                    </td>

                                    <td>
                                        {new Date(notification.createdAt).toLocaleDateString('en-GB', {
                                            day: '2-digit',
                                            month: 'short',
                                            year: 'numeric'
                                        })}
                                    </td>
                                </tr>

                            ))

                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

export default RecentNotification;