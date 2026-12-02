import { Filter, Search } from "lucide-react";
import './NotificationFilter.css';

function NotificationFilter() {


    return (
        <div className="notification-filters">
            <div className="notification-search">
                <Search size={18} />

                <input
                    type="text"
                    placeholder="Search by recipient or subject..."
                />
            </div>

            <div className="notification-status-filter">
                <Filter size={17} />

                <select defaultValue="all">
                    <option value="all">All Statuses</option>
                    <option value="PENDING">Pending</option>
                    <option value="SENT">Sent</option>
                    <option value="RETRYING">Retrying</option>
                    <option value="FAILED">Failed</option>
                </select>
            </div>
        </div>
    );


}

export default NotificationFilter;