import { Eye } from "lucide-react";
import './RecentNotifications.css';

function RecentNotification() {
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
                        <tr>
                            <td>john@example.com</td>
                            <td>Welcome to NotifyFlow</td>
                            <td><span className="status-badge sent">Sent</span></td>
                            <td>Dec 02, 2026</td>
                        </tr>

                        <tr>
                            <td>alice@example.com</td>
                            <td>Password Reset</td>
                            <td><span className="status-badge pending">Pending</span></td>
                            <td>Dec 02, 2026</td>
                        </tr>

                        <tr>
                            <td>mark@example.com</td>
                            <td>Account Verification</td>
                            <td><span className="status-badge failed">Failed</span></td>
                            <td>Dec 01, 2026</td>
                        </tr>

                        <tr>
                            <td>sarah@example.com</td>
                            <td>Weekly Report</td>
                            <td><span className="status-badge retrying">Retrying</span></td>
                            <td>Dec 01, 2026</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    );
}

export default RecentNotification;