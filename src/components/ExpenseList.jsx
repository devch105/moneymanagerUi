import { Download, LoaderPinwheel, Mail } from "lucide-react";
import moment from "moment";
import { useState } from "react";
import TransactionInfoCard from "./TransactionInfoCard";

const ExpenseList = ({
  transactions,
  onDelete,
  onDownload,
  onEmail
}) => {

 
  const [loading  , setLoading ] = useState(false);
  const[emailLoading , setEmailLoading] = useState(false);

  const handleEmail = async () => {
    setEmailLoading(true);
    try{
      await onEmail();

    }finally{
setEmailLoading(false);
    }
  }

  const handleDownload = async () => {
 setLoading(true);
    try{
    await onDownload();
  console.log("Downloading");
    }finally{
setLoading(false);
    }
  }


  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg font-medium">
          Expense Sources
        </h5>

        <div className="flex items-center justify-end gap-5">
          <button   

          disabled={emailLoading}
          onClick={handleEmail} 
          className="card-btn hover:bg-red-100">
           {emailLoading ? (
            <>
              <LoaderPinwheel/> Emailing...
            </>
           ):(
            <>
             <Mail
              size={15}
              className="text-red-500"
            />
            Mail
            </>
           )}
          </button>

          <button 

          disabled={loading}
          onClick={handleDownload}
          className="card-btn hover:bg-green-100">
           {loading ? (
            <>
            <LoaderPinwheel/>  Downloading...
            </>
           ):(
            <>
             <Download
              size={15}
              className="text-green-500"
            />
            Download
            </>
           )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2">
        {transactions?.map((transaction) => (
          <TransactionInfoCard
            key={transaction.id}
            icon={transaction.icon}
            name={transaction.name}
            date={moment(
              transaction.date
            ).format("Do MMM YYYY")}
            amount={transaction.amount}
            type="income"
            onDelete={() =>
              onDelete(transaction.id)
            }
          />
        ))}
      </div>
    </div>
  );
};

export default ExpenseList;