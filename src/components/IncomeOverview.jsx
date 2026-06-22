import { Plus } from "lucide-react";
import { prepareLineChartData } from "../util/utilities";
import CustomLineChart from "./CustomLineChart";
const IncomeOverview = ({transactions , onAddIncome}) => {

    
    const chartData = prepareLineChartData(transactions);
      

  return (
     <div className="card mt-2">
      <div className="flex items-center justify-between mb-6">
            <div>
                <h5 className="text-xl font-semibold">
            Income Overview
            </h5>

            <p className="text-xs text-gray-400 mt-1">
            Track your earnings over time and analyze
            your income trends.
            </p>
            </div>
            <button
              className="add-btn flex items-center justify-center gap-2"
              onClick={onAddIncome
              }
            >
              <Plus size={15} />
              Add Income
            </button>
      </div>

      <CustomLineChart data={chartData}  type="income"/>
    </div>
  )
}

export default IncomeOverview
