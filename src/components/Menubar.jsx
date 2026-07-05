import { LogOut, Menu, User, UserRoundPen, X } from "lucide-react";
import { useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";

import Sidebar from "./Sidebar";

const Menubar = ({ activeMenu, onEditProfile }) => {
  const [openSideMenu, setOpenSideMenu] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  
  const dropdownRef = useRef(null);
  const { user, clearUser } = useContext(AppContext);
  console.log("user in menubar", user);

  const navigate = useNavigate();

  const handleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  const handleLogOut = () => {
    localStorage.clear();
    clearUser();
    setShowDropdown(false);
    navigate("/login");
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="flex items-center justify-between gap-5 bg-white border border-b border-gray-200/50 backdrop-blur-[2px] px-4 py-4 sm:px-7 sticky top-0 z-30 ">
      {/* Left Side - Menu Button and title */}
      <div className="flex item-center gap-5">
        <button
          onClick={() => {
            setOpenSideMenu(!openSideMenu);
          }}
          className="block lg:hidden text-black hover:bg-gray-100 p-1 rounded transition-colors"
        >
          {openSideMenu ? (
            <X className="text-2xl" />
          ) : (
            <Menu className="text-2xl" />
          )}
        </button>

        <div className="flex items-center gap-2">
          <img src={assets.logo} alt="Logo" className="h-10 w-10" />
          <span className="text-xl font-bold text-gray-800">MoneyManager</span>
        </div>
      </div>

      {/* Right side - Section Avatar  */}

      <div className="relative" ref={dropdownRef}>
        <button
          onClick={handleDropdown}
          className="flex items-center justify-center w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#203239] focus:ring-offset-2"
        >
          {user?.profileImageUrl ? (
            <img
              src={user?.profileImageUrl}
              alt={user?.fullName}
              className="w-full h-full object-cover rounded-full"
            />
          ) : (
            <User className="text-gray-600" />
          )}
        </button>

        {/* Dropdown Menu */}

        {showDropdown && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
            {/* user info */}
            <div className="px-4 py-4 border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-8 h-8 bg-gray-100 rounded-full">
                  {user?.profileImageUrl ? (
                    <img
                      src={user?.profileImageUrl}
                      alt={user?.fullName}
                      className="w-full h-full object-cover rounded-full"
                    />
                  ) : (
                    <User className="text-gray-600" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">
                    {user?.fullName}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    {user?.email}
                  </p>
                </div>
              </div>
            </div>

            <div className="py-1">
              <button
                onClick={() => {
                  setShowDropdown(false);
                  onEditProfile();
                }}
                className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-150 cursor-pointer"
              >
                <UserRoundPen className="w-4 h-4 text-gray-500" />
                Edit Profile
              </button>
            </div>

            {/*  Dropdown Options  */}
            <div className="py-1">
              <button
                onClick={handleLogOut}
                className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-150 cursor-pointer"
              >
                <LogOut className="w-4 h-4 text-gray-500" />
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
      {/* mobile view  */}
      {openSideMenu && (
        <div className="fixed left-0 right-0 bg-white border-b border-gray-200 lg:hidden z-10  top-[73px]">
          <Sidebar activeMenu={activeMenu} />
        </div>
      )}

     
    </div>
  );
};

export default Menubar;
