import { AlertCircle, Bell, CheckCircle, Clock } from "lucide-react";
import StatCard from "../../dashboard/components/StatCard";
import './NotificationStats.css';


function NotificationStats() {

    return (
        <div className="notification-stats">
            <StatCard
                title="Total Notifications"
                value={1248}
                description="All notifications"
                icon={Bell}
                iconColor="#5746df"
                iconColorBackground="#f0edff"
            />

            <StatCard
                title="Sent"
                value={1120}
                description="Successfully delivered to SMTP"
                icon={CheckCircle}
                iconColor="#16a34a"
                iconColorBackground="#dcfce7"
            />

            <StatCard
                title="Pending"
                value={18}
                description="Awaiting processing"
                icon={Clock}
                iconColor="#d97706"
                iconColorBackground="#fef3c7"
            />

            <StatCard
                title="Failed"
                value={12}
                description="Require attention"
                icon={AlertCircle}
                iconColor="#dc2626"
                iconColorBackground="#fee2e2"
            />
        </div>
    );

}

export default NotificationStats;