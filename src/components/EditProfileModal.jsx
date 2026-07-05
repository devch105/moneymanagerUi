import { LoaderPinwheel, OctagonX } from "lucide-react";
import { useState } from "react";

import Input from "./Input";
import OTPVerification from "./OTPverification";
import ProfilePhotoSelector from "./ProfilePhotoSelector";

import { uploadProfileImage } from "../util/uploadProfileImage";

const EditProfileModal = ({
  onClose,
  user,
  onEditProfile,
  successMessage,
  handleVerifyEmail,
}) => {
  const [profileData, setProfileData] = useState({
    fullName: user?.fullName || "",
    email: user?.email || "",
    oldPassword: "",
    newPassword: "",
    newPasswordConfirm: "",
    profileImageUrl: user?.profileImageUrl || "",
  });

  const [profileImage, setProfileImage] = useState(null);
  const [isLoading, setLoading] = useState(false);

  const handleChange = (key, value) => {
    setProfileData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      let updatedData = { ...profileData };

      if (profileImage) {
        const profileImageUrl = await uploadProfileImage(profileImage);

        updatedData.profileImageUrl = profileImageUrl || "";
      }

      await onEditProfile(updatedData);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl flex flex-col max-h-[90vh]">
        {/* OTP Screen */}
        {successMessage === "pending" ? (
          <div className="p-6">
            <div className="flex items-center justify-between px-6 py-5 border-b">
              <h2 className="text-xl font-semibold text-gray-800">
                OTP Verification
              </h2>

              <button
                onClick={onClose}
                className="rounded-full bg-red-100 p-2 text-red-500 transition hover:bg-red-200"
              >
                <OctagonX size={22} />
              </button>
            </div>

            <OTPVerification handleVerify={handleVerifyEmail} />
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b">
              <h2 className="text-xl font-semibold text-gray-800">
                Edit Profile
              </h2>

              <button
                onClick={onClose}
                className="rounded-full bg-red-100 p-2 text-red-500 transition hover:bg-red-200"
              >
                <OctagonX size={22} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <div className="flex flex-col items-center mb-6">
                <ProfilePhotoSelector
                  profileImage={profileImage}
                  setProfileImage={setProfileImage}
                />

                {!profileImage ? (
                  <>
                    <p className="mt-2 text-sm text-red-500">
                      Add Profile Photo
                    </p>
                  </>
                ) : (
                  ""
                )}
              </div>

              <Input
                label="Email"
                type="email"
                placeholder="Enter new email"
                value={profileData.email}
                onChange={(e) => handleChange("email", e.target.value)}
              />

              <Input
                label="Full Name"
                type="text"
                placeholder="Enter your full name"
                value={profileData.fullName}
                onChange={(e) => handleChange("fullName", e.target.value)}
              />

              <Input
                label="Old Password"
                type="password"
                placeholder="Enter your old password"
                onChange={(e) => handleChange("oldPassword", e.target.value)}
              />

              <Input
                label="New Password"
                type="password"
                placeholder="Enter your new password"
                value={profileData.newPassword}
                onChange={(e) => handleChange("newPassword", e.target.value)}
              />

              <Input
                label="Confirm New Password"
                type="password"
                placeholder="Confirm your new password"
                value={profileData.newPasswordConfirm}
                onChange={(e) =>
                  handleChange("newPasswordConfirm", e.target.value)
                }
              />
            </div>

            {/* Footer */}
            <div className="border-t px-6 py-4">
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="w-full bg-[#203239] hover:bg-[#16242a] text-white font-medium py-3 rounded-lg transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isLoading ? (
                  <>
                    <LoaderPinwheel className="animate-spin mr-2" size={20} />
                    Saving...
                  </>
                ) : (
                  "Save Changes"
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default EditProfileModal;
