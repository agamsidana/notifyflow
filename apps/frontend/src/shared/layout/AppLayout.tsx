import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";
import './AppLayout.css';

function AppLayout() {

    return (

        <div className="app-layout">
            <Sidebar />

            <div className="app-main">
                <header className="app-header">
                    <h2>NotifyFlow</h2>
                    <div className="header-profile">
                        NF
                    </div>
                </header>

                <main className="app-content">
                    <Outlet />
                </main>
            </div>
        </div>

    )

}

export default AppLayout;