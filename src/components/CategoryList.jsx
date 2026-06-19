import { Layers2, Pencil } from "lucide-react"

const CategoryList = ({categories, onEditcategory , onDelete }) => {


  return (
    <div>
      <div className="card p-4">
        <div className="flex items-center mb-4 justify-between">
            <h4 className="text-lg font-semibold">
                Category Sources
            </h4>
        </div>
        {/* category list */}
        { categories.length === 0 ? (
            <p className="text-gray-5000">
                No Categories add yet . Please Add a Category.
            </p>
        ):(
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {categories.map( (category,key) => (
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

        <span className="inline-block mt-1 px-2 py-1 text-xs bg-gray-100 rounded-full text-gray-600">
          {category.type}
        </span>
      </div>
    </div>

    <button
      onClick={() => onEditcategory(category)}
      className="opacity-0 group-hover:opacity-100 p-2 rounded-lg hover:bg-blue-50 transition"
    >
      <Pencil size={16} />
    </button>
  </div>
</div>
                ))}
            </div>

        )}
      </div>
    </div>
  )
}

export default CategoryList
