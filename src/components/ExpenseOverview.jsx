import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { prepareLineChartData } from "../util/utilities";
import CustomLineChart from "./CustomLineChart";

const ExpenseOverview = ({
  transactions,
  onAddExpense,
  selectedMonth,
  setSelectedMonth,
}) => {
  const chartData = prepareLineChartData(transactions);

  const handlePreviousMonth = () => {
    setSelectedMonth((prev) => {
      const date = new Date(prev);
      date.setMonth(date.getMonth() - 1);
      return date;
    });
  };

  const handleNextMonth = () => {
    const today = new Date();

    setSelectedMonth((prev) => {
      const date = new Date(prev);

      // Don't allow navigating beyond the current month
      if (
        date.getFullYear() === today.getFullYear() &&
        date.getMonth() === today.getMonth()
      ) {
        return prev;
      }

      date.setMonth(date.getMonth() + 1);
      return date;
    });
  };

  const monthLabel = selectedMonth.toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="card mt-2">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h5 className="text-xl font-semibold">Income Overview</h5>

          <p className="text-xs text-gray-400 mt-1">
            Track your earnings over time and analyze your income trends.
          </p>

          <div className="flex items-center gap-2 mt-4 bg-gray-50 border border-gray-200 rounded-full px-2 py-1 w-fit">
            <button
              onClick={handlePreviousMonth}
              className="w-8 h-8 rounded-full hover:bg-white transition flex items-center justify-center"
            >
              <ChevronLeft size={18} />
            </button>

            <span className="px-3 text-sm font-semibold">{monthLabel}</span>

            <button
              onClick={handleNextMonth}
              className="w-8 h-8 rounded-full hover:bg-white transition flex items-center justify-center"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
        <button
          className="add-btn-expense flex items-center justify-center gap-2"
          onClick={onAddExpense}
        >
          <Plus size={15} />
          Add Expense
        </button>
      </div>

      <CustomLineChart data={chartData} type="expense" />
    </div>
  );
};

export default ExpenseOverview;
