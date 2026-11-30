import { BrowserRouter, Route, Routes } from "react-router-dom";
import DashboardPage from "../../modules/dashboard/pages/DashboardPage";
import NotificationPage from "../../modules/notifications/pages/NotificationPage";

function AppRouter(){

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<DashboardPage/>}></Route>
                
                <Route path="/notifications" element={<NotificationPage/>}></Route>
            </Routes>
        
        </BrowserRouter>
    )

}

export default AppRouter;