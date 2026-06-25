import { Search, SlidersHorizontal } from "lucide-react";
import moment from "moment";
import { useState } from "react";
import { toast } from "react-hot-toast";
import { GiPayMoney } from "react-icons/gi";
import Dashboard from "../components/Dashboard";
import TransactionInfoCard from "../components/TransactionInfoCard";
import useUser from "../hooks/useUser";
import { API_ENDPOINTS } from "../util/apiEndpoints";
import axiosConfig from "../util/axiosConfig";

import { TbMoneybag } from "react-icons/tb";
const Filter = () => {
  useUser();

  const [type, setType] = useState("income");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [keyword, setKeyword] = useState("");
  const [sortField, setSortField] = useState("date");
  const [sortOrder, setSortorder] = useState("asc");
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [resultType, setResultType] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();

    setResultType(type);

    setLoading(true);

    try {
      const response = await axiosConfig.post(API_ENDPOINTS.APPLY_FILTERS, {
        type,
        startDate,
        endDate,
        keyword,
        sortField,
        sortOrder,
      });
      setTransactions(response.data);

      toast.success("Filter applied successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || "Error in applying filter");
    } finally {
      setLoading(false);
    }
  };

  const fixType = type;

  const inputClass =
    "w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#4B6A73] focus:border-transparent transition-all";

  return (
    <Dashboard activemenu="Filters">
      <div className="my-5 w-full">
        <div className="mb-8">
          <div className="flex items-center gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
                  Search Transactions
                </h2>
              </div>

              <p className="text-slate-500 mt-1 text-sm sm:text-base">
                Find any income or expense using filters, keywords, and date
                ranges.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-3xl border border-slate-200 shadow-lg p-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center justify-start gap-3">
                <SlidersHorizontal size={18} className="text-emerald-600" />

                <h3 className="text-xl font-bold text-slate-800">
                  Search Filters
                </h3>
              </div>

              <p className="text-sm text-slate-500 mt-1">
                Narrow down transactions using keywords, dates, sorting and
                transaction type.
              </p>
            </div>
          </div>

          <form onSubmit={handleSearch} className="space-y-8">
            {/* Search */}
            {transactions.length > 0 && (
              <>
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                    <Search size={16} />
                    Search Transaction
                  </label>

                  <input
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    type="text"
                    placeholder="Search by title of transaction or keyword"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                  />
                </div>
              </>
            )}

            {/* Type */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Transaction Type
              </label>

              <div className="flex flex-col sm:flex-row justify-center gap-10 pt-2">
                <button
                  type="button"
                  onClick={() => setType("income")}
                  className={`flex items-center justify-center gap-2 px-9 py-3 h-11 rounded-xl font-medium text-sm transition-all duration-200d cursor-pointer ${
                    type === "income"
                      ? "bg-emerald-600 text-white shadow-md"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  <TbMoneybag size={15} /> <span> Income</span>
                </button>

                <button
                  type="button"
                  onClick={() => setType("expense")}
                  className={` flex items-center justify-center gap-2  px-9 py-3 h-11 rounded-xl font-medium text-sm transition-all duration-200 cursor-pointer ${
                    type === "expense"
                      ? "bg-red-500 text-white shadow-md"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  <GiPayMoney /> Expense
                </button>
              </div>
            </div>

            {/* Date + Sorting */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Date Range */}
              <div>
                <h4 className="text-sm font-semibold text-slate-700 mb-3">
                  📅 Date Range
                </h4>

                <div className="space-y-3 cursor-pointer">
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    onClick={(e) => e.target.showPicker?.()}
                    className={inputClass}
                  />

                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    onClick={(e) => e.target.showPicker?.()}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Sorting */}
              <div>
                <h4 className="text-sm font-semibold text-slate-700 mb-3">
                  ⇅ Sort Options
                </h4>

                <div className="space-y-3">
                  <select
                    value={sortField}
                    onChange={(e) => setSortField(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option value="date">Date</option>
                    <option value="amount">Amount</option>
                    <option value="category">Category</option>
                  </select>

                  <select
                    value={sortOrder}
                    onChange={(e) => setSortorder(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option value="asc">Ascending</option>
                    <option value="desc">Descending</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setKeyword("");
                  setStartDate("");
                  setEndDate("");
                  setSortField("date");
                  setSortorder("asc");
                  setType("income");
                }}
                className="px-6 py-3 rounded-xl border border-slate-300 hover:bg-slate-100 transition"
              >
                Reset Filters
              </button>

              <button
                type="submit"
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
              >
                <Search size={18} />
                Search Transactions
              </button>
            </div>
          </form>
        </div>

        {/* Results Section */}
        <div className="mt-6 bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
          {transactions.length <= 0 ? (
            <>
              <p className="text-gray-500 font-semibold">
                Select the filters and click apply to filter transactions
              </p>
            </>
          ) : (
            <>
              <h3 className="text-lg font-semibold text-slate-800 mb-4">
                Transactions
              </h3>
              {loading ? (
                <>
                  <p className="text-gray-500">Loading Transactions ....</p>
                </>
              ) : (
                <>
                  <div className="overflow-x-auto">
                    {/* Your transaction table/list component goes here */}
                    {transactions.map((transaction) => (
                      <TransactionInfoCard
                        key={transaction.id}
                        name={transaction.name}
                        amount={transaction.amount}
                        icon={transaction.icon}
                        date={moment(transaction.date).format("Do MMM YYYY")}
                        type={resultType}
                        hideDeleteBtn
                      />
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </Dashboard>
  );
};

export default Filter;
