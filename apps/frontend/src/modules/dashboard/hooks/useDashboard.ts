import { useEffect, useState } from "react";
import { getDashboardData } from "../services/dashboardService";
import type { DashboardData } from "../services/dashboardService"; 
function useDashboard(){
 
    const [dashboardData,setDashboardData] = useState<DashboardData | null>(null);

    const [loading,setLoading] = useState<boolean>(true);

    const [error,setError] = useState<string | null>(null);


    const fetchDashboardData = async ()=>{

        try{
            setLoading(true);

            const response = await getDashboardData();

            setDashboardData(response);
        }
        catch(err){
            console.log('Failed to fetch dashboard data')
            setError('Unable to load Dashboard data');
        }
        finally{
            setLoading(false)
        }

    }

    useEffect(()=>{
        fetchDashboardData();
    },[])

    return {
        dashboardData,
        loading,
        error,
        fetchDashboardData
    }
    
}

export default useDashboard;