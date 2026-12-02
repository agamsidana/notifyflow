import { Bell, LayoutDashboard } from "lucide-react";
import { NavLink } from "react-router-dom";
import './SideBar.css';

function Sidebar() {

    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <h2>NotifyFlow</h2>
            </div>

            <nav className="sidebar-nav">
                <NavLink to="/" className="sidebar-link">
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink to="/notifications" className="sidebar-link">
                    <Bell size={20} />
                    <span>Notifications</span>
                </NavLink>
            </nav>
        </aside>
    );

}

export default Sidebar;