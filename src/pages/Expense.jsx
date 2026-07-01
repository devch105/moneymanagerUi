import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import AddExpenseForm from "../components/AddExpenseForm";
import Dashboard from "../components/Dashboard";
import DeleteAlert from "../components/DeleteAlert";
import ExpenseList from "../components/ExpenseList";
import ExpenseOverview from "../components/ExpenseOverview";
import Modal from "../components/Modal";
import useUser from "../hooks/useUser";
import { API_ENDPOINTS } from "../util/apiEndpoints";
import axiosConfig from "../util/axiosConfig";

const Expense = () => {
  useUser();
  const [expenseData, setExpenseData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [openAddExpenseModal, setOpenAddExpenseModal] = useState(false);
  const [openDeleteAlert, setOpenDeleteAlert] = useState({
    show: false,
    data: null,
  });

  const [selectedMonth, setSelectedMonth] = useState(new Date());
  // expense  details
  // const fetchExpenseDetails= async()=>{
  //   if(loading)return;
  //   setLoading(true);

  //   try{
  //     const response = await axiosConfig.get(API_ENDPOINTS.GET_ALL_EXPENSE);
  //     if(response.status === 200){

  //       setExpenseData(response.data);
  //     }
  //   }catch(error){
  //     toast.error(error.response?.data?.message || "Failed to fetch Expense");
  //   }finally{
  //     setLoading(false);
  //   }
  // };

  const fetchExpenseDetails = async (date = selectedMonth) => {
    if (loading) return;
    setLoading(true);

    try {
      const year = date.getFullYear();
      const month = date.getMonth() + 1;

      const response = await axiosConfig.get(
        API_ENDPOINTS.GET_EXPENSE_BY_MONTH(year, month),
      );
      if (response.status === 200) {
        setExpenseData(response.data);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch Expense");
    } finally {
      setLoading(false);
    }
  };

  const fetchExpenseCategories = async () => {
    try {
      const response = await axiosConfig.get(
        API_ENDPOINTS.CATEGORY_BY_TYPE("expense"),
      );
      if (response.status === 200) {
        setCategories(response.data);
      }
    } catch (error) {
      toast.error("Error in fetching categories");
    }
  };

  useEffect(() => {
    fetchExpenseDetails();
  }, [selectedMonth]);

  useEffect(() => {
    fetchExpenseCategories();
  }, []);

  const handleDelete = (expenseId) => {
    setOpenDeleteAlert({
      show: true,
      data: expenseId,
    });
  };

  // delete expense
  const confirmDeleteExpense = async (id) => {
    setLoading(true);

    try {
      const response = await axiosConfig.delete(
        API_ENDPOINTS.DELETE_EXPENSE(id),
      );
      if (response.status === 204) {
        toast.success("Expense Delete Succesfully");
        setOpenDeleteAlert({ show: false, data: null });
        await fetchExpenseDetails();
      }
    } catch (error) {
      toast.error("Error in Deleting Expense");
    } finally {
      setLoading(false);
    }
  };

  // add expense
  const handleAddExpense = async (expense) => {
    const { name, amount, date, icon, categoryId } = expense;
    if (!name.trim()) {
      toast.error("Please enter a name");
      return;
    }
    if (!amount || isNaN(amount || Number(amount) <= 0)) {
      toast.error("Amount should be valid and greater than 0.");
      return 0;
    }
    if (!date) {
      toast.error("Please select a Date");
      return;
    }
    const today = new Date().toISOString().split("T")[0];

    if (date > today) {
      toast.error("Please select a date in future");
      return;
    }

    if (!categoryId) {
      toast.error("please select a category");
      return;
    }

    try {
      const response = await axiosConfig.post(API_ENDPOINTS.ADD_EXPENSE, {
        name,
        amount: Number(amount),
        date,
        icon,
        categoryId,
      });

      if (response.status === 201) {
        toast.success("Expense added Successfully");
        setOpenAddExpenseModal(false);
        fetchExpenseDetails();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Error Adding Expense");
    }
  };

  // handle email
  const handleEmailExpenseDetails = async () => {
    try {
      const response = await axiosConfig.get(API_ENDPOINTS.EXPENSE_EMAIL);
      if (response.status === 200) {
        toast.success("Email Send Successfully");
      }
    } catch (err) {
      toast.error("Error Occured sending mail");
    }
  };
  const handleDownloadExpenseDetails = async () => {
    try {
      const response = await axiosConfig.get(
        API_ENDPOINTS.EXPENSE_EXCEL_DOWNLOAD,
        {
          responseType: "blob",
        },
      );

      const filename = "expense_details.xlsx";

      const url = window.URL.createObjectURL(response.data);

      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", filename);

      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      toast.success("Download Expense Details Successfully");
    } catch (error) {
      toast.error("Error Occurred");
    }
  };

  return (
    <Dashboard activeMenu="Expense">
      <div className="my-5 mx-auto">
        <div className="grid grid-cols-1 gap-6">
          <div>
            <ExpenseOverview
              transactions={expenseData}
              selectedMonth={selectedMonth}
              setSelectedMonth={setSelectedMonth}
              onAddExpense={() => setOpenAddExpenseModal(true)}
            />
          </div>

          <ExpenseList
            transactions={expenseData}
            onDelete={handleDelete}
            onDownload={handleDownloadExpenseDetails}
            onEmail={handleEmailExpenseDetails}
          />
          {openAddExpenseModal && (
            <Modal
              isOpen={openAddExpenseModal}
              onClose={() => setOpenAddExpenseModal(false)}
              title="Add Expense"
            >
              <AddExpenseForm
                onAddExpense={handleAddExpense}
                categories={categories}
              />
            </Modal>
          )}

          {openDeleteAlert.show && (
            <Modal
              isOpen={openDeleteAlert.show}
              onClose={() =>
                setOpenDeleteAlert({
                  show: false,
                  data: null,
                })
              }
              title="Delete Expense"
            >
              <DeleteAlert
                content="Are you sure you want to delete this Expense?"
                onDelete={() => confirmDeleteExpense(openDeleteAlert.data)}
                onClose={() =>
                  setOpenDeleteAlert({
                    show: false,
                    data: null,
                  })
                }
              />
            </Modal>
          )}
        </div>
      </div>
    </Dashboard>
  );
};

export default Expense;
