import { Layers2, Pencil, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

const CategoryList = ({ categories, onEditcategory, onDeleteCategory }) => {
  return (
    <div>
      <div className="card p-4">
        <div className="flex items-center mb-4 justify-between">
          <h4 className="text-lg font-semibold">Category Sources</h4>
        </div>
        {/* category list */}
        {categories.length === 0 ? (
          <p className="text-gray-5000">
            No Categories add yet . Please Add a Category.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {categories.map((category, key) => (
              <div
                key={category.id}
                className="group bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md hover:border-[#203239] transition-all duration-300"
              >
                <div className="flex items-start justify-between">
                  <div className="flex gap-3">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                      {category.icon ? (
                        <img
                          src={category.icon}
                          alt={category.name}
                          className="h-6 w-6"
                        />
                      ) : (
                        <Layers2 className="text-[#203239]" size={22} />
                      )}
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {category.name}
                      </h3>

                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        <span
                          className={`px-2 py-1 text-xs rounded-full ${
                            category.type === "income"
                              ? "bg-green-50 text-green-600"
                              : "bg-red-50 text-red-600"
                          }`}
                        >
                          {category.type}
                        </span>

                        <span className="px-2 py-1 text-xs rounded-full bg-blue-50 text-blue-600">
                          {category.transactionCount || 0} Entries
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 opacity-50 group-hover:opacity-100 transition">
                   
                    <button
                      onClick={() => onEditcategory(category)}
                      className="p-2 rounded-lg hover:bg-blue-50 text-blue-600"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      onClick={() => {
                        if (category.transactionCount > 0) {
                          toast.error("Cannot delete Non-Empty Categories");
                        } else {
                          onDeleteCategory(category);
                        }
                      }}
                      className="p-2 rounded-lg hover:bg-red-50 text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryList;
