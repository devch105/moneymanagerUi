import { LoaderPinwheel } from 'lucide-react'
import { useEffect, useState } from 'react'
import EmojiPickerPopUp from './EmojiPickerPopUp'
import Input from './Input'

const AddIncomeForm = ({onAddIncome, categories}) => {

    const [income , setIncome] = useState({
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
        setIncome({...income, [key]:value});
    }


    const handleSubmit = async () => {
  try {
    setLoading(true);

    await onAddIncome(income);
  } finally {
    setLoading(false);
  }
};



useEffect(()=>{
    if(categories.length > 0  && !income.categoryId){
        setIncome((prev)=> ({...prev, categoryId: categories[0].id}))
    }
} ,[categories,income.categoryId]);
  return (
    <div>
     <EmojiPickerPopUp icon={income.icon} onSelect={(selectedIcon) => handleChange('icon',selectedIcon)}/>

        <Input 
        value={income.name}
        onChange={({target})=> handleChange('name',target.value)}
        label="Income Source"
        placeholder="e.g., Salary, FreeLance , Bonus"
        type="text"
        />

        <Input
        label="Category"
        value={income.categoryId}
        onChange={({target})=> handleChange('categoryId',target.value)}
        isSelect={true}
        options={categoryOptions}
        />

        <Input
        label="Amount"
        value={income.amount}
        onChange={({target})=>handleChange('amount',target.value)}
        placeholder="e.g., 500 , 1000 "
        />

        <Input
        value={income.date}
        onChange={({target})=>handleChange('date',target.value)}
        label="Date"
        placeholder=""
        type="date"
        />


        <div className="flex justify-end mt-6">
            <button
                disabled={loading}
                onClick={handleSubmit}
                className="add-btn add-btn-fill disabled:opacity-50 disabled:cursor-not-allowed"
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
                "Add Income"
                )}
            </button>
        </div>



        
    </div>
  )
}

export default AddIncomeForm
