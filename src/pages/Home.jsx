import { Coins, HandCoins, WalletCards } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from 'react-hot-toast';
import { useNavigate } from "react-router-dom";
import Dashboard from "../components/Dashboard";
import Financeoverview from "../components/Financeoverview";
import InfoCard from "../components/InfoCard";
import RecentTransactions from "../components/RecentTransactions";
import Transactions from "../components/Transactions";
import useUser from "../hooks/useUser";
import { addThousandSeparator } from '../util/addThousandSeprator';
import { API_ENDPOINTS } from "../util/apiEndpoints";
import axiosConfig from "../util/axiosConfig";


const Home = () => {
  useUser();

  const navigate = useNavigate();
  const [dashboardData , setDashboardData]=useState([]);
  const [loading ,setLoading] = useState(false);


  const fetchDashboardData = async () =>{
    if(loading)return;
    setLoading(true);

    try{
      const response = await axiosConfig.get(API_ENDPOINTS.DASHBOARD_DATA);
      if(response.status === 200){
        setDashboardData(response.data);
        toast.success("Dashboard loaded");
          }
    }catch(err){
      
      toast.error("Something went wrong");
    }finally{
      setLoading(false);
    }
  }

  useEffect(()=>{
    fetchDashboardData();
    return () => {};
  },[]);


  return (
    <div>
      <Dashboard  activeMenu="Dashboard" >
        <div className="my-5 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* display three cards */}
            <InfoCard
             icon={<WalletCards/>}
             label="Total Balance"
             value={addThousandSeparator(dashboardData?.totalBalance || 0)}
             color="bg-[#F1B02D]"
            />
            <InfoCard
             icon={<HandCoins/>}
             label="Total Income"
             value={addThousandSeparator(dashboardData?.totalIncome || 0)}
             color="bg-green-500"
            />
            <InfoCard
             icon={<Coins/>}
             label="Total Expense"
             value={addThousandSeparator(dashboardData?.totalExpense || 0)}
             color="bg-red-500"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {/* Recent Transaction */}
            <RecentTransactions transactions={dashboardData.recent5Transactions}
            onMore={()=> navigate("/expense")}
            />

            {/* finance overview chart */}
            <Financeoverview totalBalance={dashboardData?.totalBalance} 
                 totalExpense={dashboardData?.totalExpense}
                 totalIncome={dashboardData?.totalIncome}
              />
            {/* expense transaction */}

             <Transactions transactions={dashboardData?.recent5Expenses} onMore={()=> navigate("/expense")} type="expense" name="Expense"/> 
            {/* income Transaction */}

            <Transactions transactions={dashboardData?.recent5Incomes} onMore={()=> navigate("/income")  }  type="income" name="Income"/>
          </div>


        </div>
      </Dashboard>
    </div>
  )
}

export default Home
