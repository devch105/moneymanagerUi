import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import AddIncomeForm from "../components/AddIncomeForm";
import Dashboard from "../components/Dashboard";
import IncomeList from "../components/IncomeList";
import Modal from "../components/Modal";

import DeleteAlert from "../components/DeleteAlert";
import IncomeOverview from "../components/IncomeOverview";
import useUser from "../hooks/useUser";
import { API_ENDPOINTS } from "../util/apiEndpoints";
import axiosConfig from "../util/axiosConfig";
const Income = () => {
  useUser();

  
  const [incomeData, setIncomeData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);

  const [openAddIncomeModal, setOpenAddIncomeModal] = useState(false);

  const [openDeleteAlert, setOpenDeleteAlert] = useState({
    show: false,
    data: null,
  });

  const fetchIncomeDetails = async () => {
    if (loading) return;

    setLoading(true);

    try {
      const response = await axiosConfig.get(
        API_ENDPOINTS.GET_ALL_INCOME
      );

      if (response.status === 200) {
        setIncomeData(response.data);
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Failed to fetch incomes"
      );
    } finally {
      setLoading(false);
    }
  };

  const fetchIncomeCategories = async () => {
    try {
      const response = await axiosConfig.get(
        API_ENDPOINTS.CATEGORY_BY_TYPE("income")
      );

      if (response.status === 200) {
        setCategories(response.data);
      }
    } catch (err) {
      toast.error("Failed to fetch income categories");
    }
  };

  useEffect(() => {
    fetchIncomeDetails();
    fetchIncomeCategories();
  }, []);

  const handleDelete = (incomeId) => {
    setOpenDeleteAlert({
      show: true,
      data: incomeId,
    });
  };

  const confirmDeleteIncome = async (id) => {
  //console.log("Delete ID:", id);

  setLoading(true);

  try {
    await axiosConfig.delete(
      API_ENDPOINTS.DELETE_INCOME(id)
    );

    toast.success("Income deleted successfully");

    setOpenDeleteAlert({
      show: false,
      data: null,
    });

    await fetchIncomeDetails();
  } catch (err) {
    console.log(err);

    toast.error(
      err.response?.data?.message ||
      "Failed to delete income"
    );
  } finally {
    setLoading(false);
  }
};
  const handleAddIncome = async (income) => {
    const { name, amount, date, icon, categoryId } = income;

    if (!name.trim()) {
      toast.error("Please enter a name");
      return;
    }

    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      toast.error(
        "Amount should be a valid number greater than 0"
      );
      return;
    }

    if (!date) {
      toast.error("Please select a date");
      return;
    }

    const today = new Date()
      .toISOString()
      .split("T")[0];

    if (date > today) {
      toast.error("Date cannot be in future");
      return;
    }

    if (!categoryId) {
      toast.error("Please select a category");
      return;
    }

    try {
      const response = await axiosConfig.post(
        API_ENDPOINTS.ADD_INCOME,
        {
          name,
          amount: Number(amount),
          date,
          icon,
          categoryId,
        }
      );

      if (response.status === 201) {
        toast.success("Income added successfully");

        setOpenAddIncomeModal(false);

        fetchIncomeDetails();
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Error adding income"
      );
    }
  };


  const handleDownloadIncomeDetails= async()=>{
    console.log("income downloaded")
    try{
       const response =  await axiosConfig.get(API_ENDPOINTS.INCOME_EXCEL_DOWNLOAD,{responseType: "blob"});
       let filename = "income_details.xlsx";
       const url = window.URL.createObjectURL(new Blob([response.data]));
       const link = document.createElement("a");
       link.href=url;
       link.setAttribute("download",filename);
       document.body.appendChild(link);
      link.click(); // <-- REQUIRED
       link.parentNode.removeChild(link);
       window.URL.revokeObjectURL(url);
       toast.success("Download income details successfully");

    }catch(error){
      console.log("error : ",error);
      toast.error("Error occurr");
    }

  }
  const handleEmailIncomeDetails= async()=>{
    console.log("Email send")
    try{
      const response  = await axiosConfig.get(API_ENDPOINTS.EMAIL_INCOME);
      if(response.status == 200){
        toast.success("Email send Successfully");
      }
    }catch(error){
      console.log("error : "+error);
      toast.error("Error Occured");
    }


  }

  return (
    <Dashboard activeMenu="Income">
      <div className="my-5 mx-auto">
        <div className="grid grid-cols-1 gap-6">
          <div>
            <IncomeOverview transactions={incomeData}  onAddIncome={() =>
                setOpenAddIncomeModal(true)} />
          </div>

          <IncomeList
            transactions={incomeData}
            onDelete={handleDelete}

            onDownload={handleDownloadIncomeDetails}
            onEmail={handleEmailIncomeDetails}
          />

          {openAddIncomeModal && (
            <Modal
              isOpen={openAddIncomeModal}
              onClose={() =>
                setOpenAddIncomeModal(false)
              }
              title="Add Income"
            >
              <AddIncomeForm
                onAddIncome={handleAddIncome}
                categories={categories}
              />
            </Modal>
          )}

          {
            openDeleteAlert.show && (

          <Modal
  isOpen={openDeleteAlert.show}
  onClose={() =>
    setOpenDeleteAlert({
      show: false,
      data: null,
    })
  }
  title="Delete Income"
>
  <DeleteAlert
    content="Are you sure you want to delete this income?"
    onDelete={()=>confirmDeleteIncome(openDeleteAlert.data)}
    onClose={() =>
      setOpenDeleteAlert({
        show: false,
        data: null,
      })
    }
  />
</Modal>
            )
          }
        </div>
      </div>
    </Dashboard>
  );
};

export default Income;