import { LoaderPinwheel } from 'lucide-react'
import { useEffect, useState } from 'react'
import EmojiPickerPopUp from './EmojiPickerPopUp'
import Input from './Input'

const AddExpenseForm = ({onAddExpense, categories}) => {

    const [expense , setExpense] = useState({
        name:'',
        amount:'',
        date:'',
        icon:'',
        categoryId:''
    })

  const [loading, setLoading] = useState(false);

    const categoryOptions =   categories.map(category => ({
        value: category.id,
        label: category.name,
    }))

    const handleChange = (key,value) =>{
        setExpense({...expense, [key]:value});
    }


    const handleSubmit = async () => {
  try {
    setLoading(true);

    await onAddExpense(expense);
  } finally {
    setLoading(false);
  }
};



useEffect(()=>{
    if(categories.length > 0  && !expense.categoryId){
        setExpense((prev)=> ({...prev, categoryId: categories[0].id}))
    }
} ,[categories,expense.categoryId]);
  return (
    <div>
     <EmojiPickerPopUp icon={expense.icon} onSelect={(selectedIcon) => handleChange('icon',selectedIcon)}/>

        <Input 
        value={expense.name}
        onChange={({target})=> handleChange('name',target.value)}
        label="Expense Source"
        placeholder="e.g., Travel, Food, Shopping."
        type="text"
        />

        <Input
        label="Category"
        value={expense.categoryId}
        onChange={({target})=> handleChange('categoryId',target.value)}
        isSelect={true}
        options={categoryOptions}
        />

        <Input
        label="Amount"
        value={expense.amount}
        onChange={({target})=>handleChange('amount',target.value)}
        placeholder="e.g., 500 , 1000 "
        />

        <Input
        value={expense.date}
        onChange={({target})=>handleChange('date',target.value)}
        label="Date"
        placeholder=""
        type="date"
        />


        <div className="flex justify-end mt-6">
            <button
                disabled={loading}
                onClick={handleSubmit}
                className="add-btn-expense add-btn-fill disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {loading ? (
                <>
                    <LoaderPinwheel
                    className="animate-spin mr-2"
                    size={20}
                    />
                    Adding...
                </>
                ) : (
                "Add Expense"
                )}
            </button>
        </div>



        
    </div>
  )
}

export default AddExpenseForm;
