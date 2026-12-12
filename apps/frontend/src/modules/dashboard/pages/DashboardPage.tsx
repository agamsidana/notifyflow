import { AlertCircle, Bell, CheckCircle, Clock } from 'lucide-react';
import StatCard from '../components/StatCard';
import './DashboardPage.css';
import RecentNotification from '../components/RecentNotifications';
import QuickActions from '../components/QuickActions';
import useDashboard from '../hooks/useDashboard';

function DashboardPage() {

    const {loading,error,dashboardData} = useDashboard();

    if(loading){
        return <p>Loading dashboard...</p>
    }

    if(error){
        return <p>{error}</p>
    }

    return (

        <div className="dashboard-page">
            <div className="dashboard-heading">
                <div>
                    <h1>Dashboard</h1>
                    <p>Here's what's happening with your notifications.</p>
                </div>
            </div>

            <div className="dashboard-stats">
                <StatCard
                    title="Total Notifications"
                    value={dashboardData?.data.stats.total ?? 0}
                    description="All notifications"
                    icon={Bell}
                    iconColor="#5746df"
                    iconColorBackground="#f0edff"
                />

                <StatCard
                    title="Sent"
                    value={dashboardData?.data.stats.sent ?? 0}
                    description="Successfully processed"
                    icon={CheckCircle}
                    iconColor="#16a34a"
                    iconColorBackground="#dcfce7"
                />

                <StatCard
                    title="Pending"
                    value={dashboardData?.data.stats.pending ?? 0}
                    description="Awaiting processing"
                    icon={Clock}
                    iconColor="#d97706"
                    iconColorBackground="#fef3c7"
                />

                <StatCard
                    title="Failed"
                    value={dashboardData?.data.stats.failed ?? 0}
                    description="Require attention"
                    icon={AlertCircle}
                    iconColor="#dc2626"
                    iconColorBackground="#fee2e2"
                />
            </div>
            <RecentNotification recentNotifications = {dashboardData?.data?.recentNotifications ?? [] }/>
        </div>
    );

}

export default DashboardPage;