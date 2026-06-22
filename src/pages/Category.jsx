import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import AddCategoryForm from "../components/AddCategoryForm";
import CategoryList from "../components/CategoryList";
import Dashboard from "../components/Dashboard";
import Modal from "../components/Modal";

import DeleteAlert from "../components/DeleteAlert";
import useUser from "../hooks/useUser";
import { API_ENDPOINTS } from "../util/apiEndpoints";
import axiosConfig from "../util/axiosConfig";



const Category = () => {
  useUser();

  const [categoryData, setCategoryData] = useState([]);
  const [loading, setLoading] = useState(false);

  const [openAddCategoryModal, setOpenAddCategoryModal] = useState(false);

  // For future edit functionality
  const [openEditCategoryModal, setOpenEditCategoryModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [openDeleteAlert , setOpenDeleteAlert] = useState({
    show:false,
    data:null,
  });



  const fetchCategoryDetails = async () => {
    if (loading) return;

    setLoading(true);

    try {
      const response = await axiosConfig.get(
        API_ENDPOINTS.GET_ALL_CATEGORIES
      );

      if (response.status === 200) {
        console.log("Categories:", response.data);
        setCategoryData(response.data);
      }
    } catch (err) {
      console.error("Something went wrong:", err);
      toast.error("Failed to load categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategoryDetails();
  }, []);

 const handleAddCategory = async (category) => {
  const { name, type, icon } = category;

  if (!name?.trim()) {
    toast.error("Category name is required");
    return;
  }

  const isDuplicate = categoryData.some(
    (item) =>
      item.name.toLowerCase() ===
      name.trim().toLowerCase()
  );

  if (isDuplicate) {
    toast.error("Category already exists");
    return;
  }

  try {
    const response = await axiosConfig.post(
      API_ENDPOINTS.ADD_CATEGORY,
      {
        name,
        type,
        icon,
      }
    );

    if (response.status === 200 || response.status === 201) {
      toast.success("Category added successfully");
      setOpenAddCategoryModal(false);
      await fetchCategoryDetails();
    }
  } catch (err) {
    toast.error(
      err.response?.data?.message ||
        "Failed to add category"
    );
  }
};



  const handleEditCategory=(category)=>{
    
    setSelectedCategory(category);
    setOpenEditCategoryModal(true);
  }

 const handleUpdateCategory = async (category) => {
  const { id, name, type, icon } = category;

  if (!name?.trim()) {
    toast.error("Category name is required");
    return;
  }

  const isDuplicate = categoryData.some(
    (item) =>
      item.id !== id &&
      item.name.toLowerCase() ===
        name.trim().toLowerCase()
  );

  if (isDuplicate) {
    toast.error("Category already exists");
    return;
  }

  try {
    const response = await axiosConfig.put(
      `${API_ENDPOINTS.UPDATE_CATEGORY}/${id}`,
      {
        name,
        type,
        icon,
      }
    );

    if (response.status === 200) {
      toast.success("Category updated successfully");

      setOpenEditCategoryModal(false);
      setSelectedCategory(null);

      await fetchCategoryDetails();
    }
  } catch (err) {
    toast.error(
      err.response?.data?.message ||
        "Failed to update category"
    );
  }
};

const handleConfirmDelete = async(id)=>{
try{
    const response = await axiosConfig.delete(`${API_ENDPOINTS.DELETE_CATEGORY}/${id}`);
    if(response.status === 200){
      toast.success("Category delete successfully");
      setOpenDeleteAlert({show:false,data:null})
      fetchCategoryDetails();
    }
  }catch(err){
    toast.error(err.response?.data?.message || "Error in Deleting Category")
  }
}

const handleDeleteCategory = (categoryId) => {
  setOpenDeleteAlert({
    show:true,
    data:categoryId,
  })
  
}

  return (
    <Dashboard activeMenu="Category">
      <div className="my-5 mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl font-semibold">
            All Categories
          </h2>

          <button
            onClick={() => setOpenAddCategoryModal(true)}
            className="add-btn flex items-center gap-1"
          >
            <Plus size={15} />
            Add Category
          </button>
        </div>

        {/* Category List */}
        <CategoryList categories={categoryData} onEditcategory={handleEditCategory} onDeleteCategory={handleDeleteCategory} /> 

        {/* Add Category Modal */}
        {openAddCategoryModal && (
          <Modal
            title="Add Category"
            isOpen={openAddCategoryModal}
            onClose={() => setOpenAddCategoryModal(false)}
          >
            <AddCategoryForm
              onAddCategory={handleAddCategory}
            />
          </Modal>
        )}

        {/* Edit Category Modal (Future Use) */}
        {openEditCategoryModal && (
          <Modal
            title="Update Category"
            isOpen={openEditCategoryModal}
            onClose={() => {
              setOpenEditCategoryModal(false);
              setSelectedCategory(null);
            }}
          >
            <AddCategoryForm
              isEditing={true}
              initialCategoryData={selectedCategory}
              onAddCategory={handleUpdateCategory}
            />
          </Modal>
          )}

          {openDeleteAlert.show && (
            <Modal
            
             isOpen={openDeleteAlert.show}
             onClose={()=> {
              setOpenDeleteAlert({
                show:false,
                data:null
              })
             }}
              title="Delete Category"
            >
             <DeleteAlert
             content="Are you sure you want to delete this category?"
             onDelete={() =>handleConfirmDelete(openDeleteAlert.data.id)}
             onClose={()=>setOpenDeleteAlert({
              show:false,
              data:null,
             })}
             />
            </Modal>
          )
          }


      </div>
    </Dashboard>
  );
};

export default Category;