import { Filter, Search } from "lucide-react";
import './NotificationFilter.css';

interface NotificationFilterProps{
    search:string;
    status:string;
    onSearchChange:(value:string) =>void;
    onStatusChange:(value:string) =>void
}

function NotificationFilter({
    search,
    status,
    onSearchChange,
    onStatusChange
}:NotificationFilterProps) {


    return (
        <div className="notification-filters">
            <div className="notification-search">
                <Search size={18} />

                <input
                    type="text"
                    placeholder="Search by recipient or subject..."
                    value={search}
                    onChange={(e)=> onSearchChange(e.target.value)}
                />
            </div>

            <div className="notification-status-filter">
                <Filter size={17} />

                <select defaultValue="all"
                value={status} 
                onChange={(e)=>onStatusChange(e.target.value)}>
                    <option value="">All Statuses</option>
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