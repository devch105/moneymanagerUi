import { LoaderPinwheel } from 'lucide-react';
import { useEffect, useState } from 'react';
import EmojiPickerPopUp from './EmojiPickerPopUp';
import Input from "./Input";

   



   const AddCategoryForm = ({
  onAddCategory,
  initialCategoryData,
  isEditing = false,
}) => {


    const [loading, setloading] = useState(false);
   const [category , setCategory] = useState({
        name:"",
        type:"income",
        icon:""
    });
    const categoryTypeOptions = [
        {value:"income",label:"Income"},
        {value:"expense",label:"Expense"}
    ]

    const handleChange = (key, value) => {
        setCategory({...category, [key]: value})
    }
    const handleSubmit= async()=>{
        setloading(true);
        try{
            await onAddCategory(category);
        }finally{
            setloading(false);
        }
        
    }

    useEffect ( 
        ()=>{
            if(isEditing && initialCategoryData){
                setCategory(initialCategoryData);
            }else{
                setCategory({name:"",type:"income",icon:""})
            }
        }
        ,
        [isEditing,initialCategoryData]
    )

  return (
    <div className='p-4'>
        
        <EmojiPickerPopUp
        icon={category.icon}
        onSelect={(selectedIcon) => handleChange("icon", selectedIcon)}
        />


        <Input
         value={category.name}
         onChange={({target}) => handleChange( "name", target.value)}  
         label="Category Name"
         placeholder="e.g., Freelance , Salaray , Bonus"
         type="text"    
        />

        <Input 
        label="Category Type"
        value={category.type}
        onChange={({target})=> handleChange("type", target.value)}
        isSelect={true}
        options={categoryTypeOptions}
        />

        <div className="flex justify-end mt-6">
            
            <button
            type='button'
            onClick={handleSubmit}
            disabled={loading}
            className='add-btn flex items-center gap-1'
            >
                {loading ?(
                    <>
                    <LoaderPinwheel className="animate-spin mr-2" size={20} />
                   {isEditing? "Updating ...":" Adding ..."}
                    </>
                ):(
                    <>
                    {isEditing ? "Update Category":"Add Category"}
                    </>
                )}
            </button>

            
        </div>
    </div>
  )
}

export default AddCategoryForm
