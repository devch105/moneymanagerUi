import { useContext, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import AppContext from "../context/AppContext";
import { API_ENDPOINTS } from "../util/apiEndpoints";
import axiosConfig from "../util/axiosConfig";
import EditProfileModal from "./EditProfileModal";
import Menubar from "./Menubar";
import Sidebar from "./Sidebar";

const Dashboard = ({ children, activeMenu }) => {
  const { user } = useContext(AppContext);
  const [showEditProfileModal, setShowEditProfileModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const { setUser } = useContext(AppContext);
  const navigate = useNavigate();
  const handleEditProfile = async (profileData) => {
    const {
      fullName,
      email,
      oldPassword,
      newPassword,
      newPasswordConfirm,
      profileImageUrl,
    } = profileData;

    if (!fullName.trim()) {
      toast.error("Full Name is required");
      return;
    }
    if (!email.trim()) {
      toast.error("Email is required");
      return;
    }
    if (!oldPassword.trim()) {
      toast.error("Old Password is required");
      return;
    }
    if (!newPassword.trim()) {
      toast.error("New Password is required");
      return;
    }
    if (!newPasswordConfirm.trim()) {
      toast.error("Confirm New Password is required");
      return;
    }
    if (newPassword !== newPasswordConfirm) {
      toast.error("New Password and Confirm New Password do not match");
      return;
    }

    // Proceed with the profile update logic here

    try {
      const response = await axiosConfig.post(API_ENDPOINTS.UPDATE_PROFILE, {
        fullName,
        email,
        oldPassword,
        newPassword,
        profileImageUrl,
      });
      console.log("response for Profile Update", response);
      if (response?.data?.status === "success") {
        setSuccessMessage("success");
        toast.success(response.data.message);
        setUser(response.data.user);
        setShowEditProfileModal(false);
      }
      if (response?.data?.status === "pending") {
        setSuccessMessage("pending");
        toast(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update profile");
    }
  };

  const handleVerifyEmail = async (otp) => {
    try {
      const response = await axiosConfig.post(API_ENDPOINTS.OTP_VERIFY, {
        otp: otp,
      });
      if (response?.data?.status === "success") {
        setSuccessMessage(response?.data?.status);
        toast.success("Email verified successfully");
        setUser(response.data.user);
        setShowEditProfileModal(false);
        const token = response?.data?.token;
        localStorage.setItem("token", token);
        setUser(response.data.user);
        navigate("/dashboard");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to verify email");
    }
  };
  return (
    <div>
      <Menubar
        activeMenu={activeMenu}
        onEditProfile={() => setShowEditProfileModal(true)}
      />

      {user && (
        <div className="flex">
          <div className="max-[1080px]:hidden">
            {/* Side Bar */}
            <Sidebar activeMenu={activeMenu} />
          </div>
          <div className="grow mx-5">{children}</div>
        </div>
      )}

      {showEditProfileModal && (
        <EditProfileModal
          user={user}
          onClose={() => setShowEditProfileModal(false)}
          onEditProfile={handleEditProfile}
          successMessage={successMessage}
          handleVerifyEmail={handleVerifyEmail}
        />
      )}
    </div>
  );
};

export default Dashboard;
