import { Eye, RotateCcw } from "lucide-react";
import './NotificationTable.css';

function NotificationTable() {

    return (
        <section className="notification-table-section">
            <div className="notification-table-header">
                <div>
                    <h2>All Notifications</h2>
                    <p>View and manage your notification history.</p>
                </div>
            </div>

            <div className="notification-table-wrapper">
                <table className="notification-table">
                    <thead>
                        <tr>
                            <th>Recipient</th>
                            <th>Subject</th>
                            <th>Status</th>
                            <th>Created At</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr>
                            <td>john@example.com</td>
                            <td>Welcome to NotifyFlow</td>
                            <td>
                                <span className="notification-status sent">Sent</span>
                            </td>
                            <td>Dec 02, 2026</td>
                            <td>
                                <div className="notification-actions">
                                    <button title="View notification">
                                        <Eye size={17} />
                                    </button>
                                </div>
                            </td>
                        </tr>

                        <tr>
                            <td>alice@example.com</td>
                            <td>Password Reset</td>
                            <td>
                                <span className="notification-status pending">Pending</span>
                            </td>
                            <td>Dec 02, 2026</td>
                            <td>
                                <div className="notification-actions">
                                    <button title="View notification">
                                        <Eye size={17} />
                                    </button>
                                </div>
                            </td>
                        </tr>

                        <tr>
                            <td>mark@example.com</td>
                            <td>Account Verification</td>
                            <td>
                                <span className="notification-status failed">Failed</span>
                            </td>
                            <td>Dec 01, 2026</td>
                            <td>
                                <div className="notification-actions">
                                    <button title="View notification">
                                        <Eye size={17} />
                                    </button>

                                    <button title="Replay notification">
                                        <RotateCcw size={17} />
                                    </button>
                                </div>
                            </td>
                        </tr>

                        <tr>
                            <td>sarah@example.com</td>
                            <td>Weekly Report</td>
                            <td>
                                <span className="notification-status retrying">Retrying</span>
                            </td>
                            <td>Dec 01, 2026</td>
                            <td>
                                <div className="notification-actions">
                                    <button title="View notification">
                                        <Eye size={17} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    );

}

export default NotificationTable;