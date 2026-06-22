import { Plus } from "lucide-react";
import { prepareLineChartData } from "../util/utilities";
import CustomLineChart from "./CustomLineChart";

const ExpenseOverview = ({transactions , onAddExpense}) => {

    
    const chartData = prepareLineChartData(transactions);
      

  return (
     <div className="card mt-2">
      <div className="flex items-center justify-between mb-6">
            <div>
                <h5 className="text-xl font-semibold">
            Expense Overview
            </h5>

            <p className="text-xs text-gray-400 mt-1">
            Track your Expense over time and analyze
            your Expenses here.
            </p>
            </div>
            <button
              className="add-btn-expense flex items-center justify-center gap-2"
              onClick={onAddExpense
              }
            >
              <Plus size={15} />
              Add Expense
            </button>
      </div>

      <CustomLineChart data={chartData} type="expense" />
    </div>
  )
}

export default ExpenseOverview;
