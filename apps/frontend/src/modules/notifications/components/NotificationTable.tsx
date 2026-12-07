import { Eye, RotateCcw } from "lucide-react";
import './NotificationTable.css';
import type { Notification } from "../types/notification.types";

interface NotificationTableProps {
    notifications: Notification[],
    onReplay: (id:string) => void
}

function NotificationTable({ notifications,onReplay }: NotificationTableProps) {

    return (
        <table className="notification-table">
        <tbody>
            {notifications.length === 0 ? (
                <tr>
                    <td colSpan={5} className="empty-notifications">
                        No notifications found.
                    </td>
                </tr>
            ) : (
                notifications.map((notification) => (
                    <tr key={notification.id}>
                        <td>
                            <span className="notification-cell-text" title={notification.to}>
                                {notification.to}
                            </span>
                        </td>

                        <td>
                            <span className="notification-cell-text" title={notification.subject}>
                                {notification.subject}
                            </span>
                        </td>

                        <td>
                            <span
                                className={`notification-status ${notification.status.toLowerCase()}`}
                            >
                                {notification.status.charAt(0) +
                                    notification.status.slice(1).toLowerCase()}
                            </span>
                        </td>

                        <td>
                            {new Date(notification.createdAt).toLocaleDateString('en-GB', {
                                day: '2-digit',
                                month: 'short',
                                year: 'numeric',
                            })}
                        </td>
                        <td>
                            <div className="notification-actions">
                                <button title="View notification">
                                    <Eye size={17} />
                                </button>

                                {notification.status === 'FAILED' && (
                                    <button title="Replay notification" onClick={()=>onReplay(notification.id)}>
                                        <RotateCcw size={17} />
                                    </button>
                                )}
                            </div>
                        </td>
                    </tr>
                ))
            )}
        </tbody>
        </table>
    );

}

export default NotificationTable;