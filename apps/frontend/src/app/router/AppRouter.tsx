import { BrowserRouter, Route, Routes } from "react-router-dom";
import DashboardPage from "../../modules/dashboard/pages/DashboardPage";
import NotificationPage from "../../modules/notifications/pages/NotificationPage";
import AppLayout from "../../shared/layout/AppLayout";
import CreateNotificationPage from "../../modules/notifications/pages/CreateNotificationPage";

function AppRouter(){

    return (
        <BrowserRouter>
            <Routes>
                <Route element={<AppLayout/>}>
                <Route path="/" element={<DashboardPage/>}></Route>
                
                <Route path="/notifications" element={<NotificationPage/>}></Route>

                <Route path="/notifications/create" element={<CreateNotificationPage/>}></Route>
                </Route>
            </Routes>
        
        </BrowserRouter>
    )

}

export default AppRouter;