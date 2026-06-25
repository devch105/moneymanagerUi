import { Trash2, TrendingDown, TrendingUp, UtensilsCrossed } from "lucide-react";


const TransactionInfoCard = ( {icon, name, date, amount, type, hideDeleteBtn, onDelete}) => {

   const getAmountStyles = (type) =>
  type ==="income" 
    ? "bg-green-50 text-emerald-700 border border-emerald-200"
    : "bg-rose-50 text-rose-700 border border-rose-200";
  return (
    <div className="group relative flex items-center gap-4 mt-2 p-3 rounded-lg hover:bg-gray-100/60">
          <div className="w-12 h-12 flex items-center justify-center text-xl text-gray-800 bg-gray-100 rounded-full">
            {icon? (
                <img src={icon} alt={name} className="w-6 h-6" />
            ):(
                <UtensilsCrossed className="text-[#203239] "/>
            )}
          </div>

          <div className="flex-1 flex item-center justify-between">
                <div>
                  <p className="text-sm text-gray-700 font-light">{name}</p>
                  <p className="text-xs text-gray-400 mt-1">{date}</p>
                </div>

                <div className="flex items-center gap-2">
                     {!hideDeleteBtn && (

                      <button 
                      onClick={onDelete}
                      className="text-gray-400 hover:text-red-800 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                        <Trash2 size={18}/>
                      </button>
                     )}

                    <div
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-md ${getAmountStyles(type)}`}
                                                                                        >
                          <h6 className="text-xs font-medium ">
                            {type === "income" ? '+': '-'}${(amount)}
                          </h6>
                          {type === "income" ? (
                             <TrendingUp size={15}
                             />
                          ):(<TrendingDown size={15}
                          />
                          )
                        }

                     </div>
                </div>
          </div>

    </div>
  )
}

export default TransactionInfoCard
