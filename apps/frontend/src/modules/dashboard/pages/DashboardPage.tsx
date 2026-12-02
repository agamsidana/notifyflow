import { AlertCircle, Bell, CheckCircle, Clock } from 'lucide-react';
import StatCard from '../components/StatCard';
import './DashboardPage.css';
import RecentNotification from '../components/RecentNotifications';
import QuickActions from '../components/QuickActions';

function DashboardPage() {

    return (

        <div className="dashboard-page">
            <div className="dashboard-heading">
                <div>
                    <h1>Dashboard</h1>
                    <p>Here's what's happening with your notifications.</p>
                </div>
            </div>

            <QuickActions/>

            <div className="dashboard-stats">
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
                    description="Successfully processed"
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
            <RecentNotification/>
        </div>
    );

}

export default DashboardPage;