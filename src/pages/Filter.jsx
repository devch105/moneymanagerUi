import { Search } from "lucide-react";
import moment from "moment";
import { useState } from "react";
import { toast } from 'react-hot-toast';
import Dashboard from "../components/Dashboard";
import TransactionInfoCard from '../components/TransactionInfoCard';
import useUser from "../hooks/useUser";
import { API_ENDPOINTS } from "../util/apiEndpoints";
import axiosConfig from "../util/axiosConfig";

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
  const [resultType , setResultType]= useState("");

  const handleSearch = async (e) => {
    e.preventDefault();

    console.log(
      "Data : ",
      type,
      startDate,
      endDate,
      keyword,
      sortOrder,
      sortField,
      transactions
    );
    setResultType(type);

    setLoading(true);

    try{
      const response =   await axiosConfig.post(API_ENDPOINTS.APPLY_FILTERS,{
        type,
        startDate,
        endDate,
        keyword,
        sortField,
        sortOrder, 
      });
      setTransactions(response.data);
      console.log("data ",response.data)
      toast.success("Filter applied successfully")
    }catch(err){
      console.error("Error : ",err);
    }finally{
      setLoading(false);
    }
  };

  const fixType=type;

  const inputClass =
    "w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#4B6A73] focus:border-transparent transition-all";

  return (
    <Dashboard activemenu="Filters">
      <div className="my-5 w-full">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
          <h2 className="text-2xl font-bold text-slate-800">
            Filter Transactions
          </h2>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
            <h5 className="text-lg font-semibold text-slate-800">
              Select Filters
            </h5>
          </div>

          <form
            onSubmit={handleSearch}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 items-end"
          >
            {/* Type */}
            <div>
              <label
                htmlFor="type"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Type
              </label>

              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                id="type"
                className={inputClass}
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>

            {/* Start Date */}
            <div>
              <label
                htmlFor="startdate"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Start Date
              </label>

              <input
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                id="startdate"
                type="date"
                className={inputClass}
              />
            </div>

            {/* End Date */}
            <div>
              <label
                htmlFor="enddate"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                End Date
              </label>

              <input
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                id="enddate"
                type="date"
                className={inputClass}
              />
            </div>

            {/* Sort Order */}
            <div>
              <label
                htmlFor="sortorder"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Sort Order
              </label>

              <select
                value={sortOrder}
                id="sortorder"
                onChange={(e) => setSortorder(e.target.value)}
                className={inputClass}
              >
                <option value="asc">Ascending</option>
                <option value="desc">Descending</option>
              </select>
            </div>

            {/* Sort Field */}
            <div>
              <label
                htmlFor="sortfield"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Sort Field
              </label>

              <select
                value={sortField}
                id="sortfield"
                onChange={(e) => setSortField(e.target.value)}
                className={inputClass}
              >
                <option value="date">Date</option>
                <option value="amount">Amount</option>
                <option value="category">Category</option>
              </select>
            </div>

            {/* Search */}
            <div className="col-span-1">
  <label
    htmlFor="keyword"
    className="block text-sm font-medium text-slate-700 mb-1"
  >
    Search
  </label>

  <div className="flex flex-col sm:flex-row gap-2">
    <input
      value={keyword}
      id="keyword"
      onChange={(e) => setKeyword(e.target.value)}
      type="text"
      placeholder="Search..."
      className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#4B6A73]"
    />

    <button
      type="submit"
      className="h-[42px] sm:w-[42px] w-full bg-[#4B6A73] hover:bg-[#203239] text-white rounded-lg flex items-center justify-center transition-all duration-200"
    >
      <Search size={18} />
    </button>
  </div>
</div>
          </form>
        </div>

        {/* Results Section */}
          <div className="mt-6 bg-white rounded-2xl shadow-sm border border-slate-100 p-5">

            { transactions.length <=0 ? (
                <>
                <p className="text-gray-500 font-semibold">
                              Select the filters and click apply to filter transactions
                </p>
                </>
                ):(

                  <>
                  <h3 className="text-lg font-semibold text-slate-800 mb-4">
                  Transactions
                  </h3>
                  {loading ? (
                    <>
                    <p className="text-gray-500">Loading Transactions ....</p>
                    </>
                  ):(
                    <>
                    <div className="overflow-x-auto">
                    {/* Your transaction table/list component goes here */}
                    {transactions.map((transaction) => (
                      <TransactionInfoCard
                      key={transaction.id}
                      title={transaction.name}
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