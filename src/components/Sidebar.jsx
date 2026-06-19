import { User } from 'lucide-react';
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { SIDE_BAR_DATA } from '../assets/assets';
import AppContext from '../context/AppContext';


const Sidebar = ({activeMenu}) => {

    const {user} = useContext(AppContext);
    const navigate = useNavigate();

     
  return (
    <div  className='w-64 h-[calc(100vh-61px)] bg-white border border-gray-200/5 p-5 sticky top-[61px] z-20'>
        <div className="flex flex-col items-center justify-center gap-3 mt-3 mb-7">
            {user?.profileImageUrl ? (
                <img src={user?.profileImageUrl || ""} alt="ProfileImage"  className='w-20 h-20 bg-slate-400 rounded-full'/>
            ):(
                <User className='w-20 h-20 text-xl'/>
            )
        }
        <h5 className='text-gray-950 font-medium leading-6'> {user?.fullName || ""}</h5>
        </div>
        {
            SIDE_BAR_DATA.map((item,index)=> (
                
               <button
  key={`menu_${index}`}
  onClick={() => navigate(item.path)}
  className={`w-full flex items-center gap-4 text-[15px] py-3 px-6 rounded-lg mb-3 transition-colors duration-200 ${
    activeMenu === item.label
      ? "bg-[#203239] text-white"
      : "text-black hover:bg-gray-100"
  }`}
>
  <item.icon className="text-xl" />
  {item.label}
</button>

            ))
        }
         
    </div>
  )
}

export default Sidebar;
