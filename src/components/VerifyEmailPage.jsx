import toast from "react-hot-toast";
import {
  HiOutlineCheckCircle,
  HiOutlineClock,
  HiOutlineMail,
} from "react-icons/hi";
import { LuFolderX } from "react-icons/lu";
import { Link, useLocation } from "react-router-dom";
import { assets } from "../assets/assets";
import { API_ENDPOINTS } from "../util/apiEndpoints";
import axiosConfig from "../util/axiosConfig";
export default function VerifyEmailPage() {
  const location = useLocation();

  const email = location.state?.email;

  const handleResend = async () => {
    try {
      const response = await axiosConfig.post(
        API_ENDPOINTS.RESEND_VERIFICATION,
        {
          email,
        },
      );
      if (response.status === 200) {
        toast.success(response.data.message);
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Error in resending email");
    }
  };

  return (
    <div className="min-h-screen relative bg-slate-100 flex items-center justify-center px-4">
      <img
        src={assets.login_bg}
        alt="background"
        className="absolute inset-0 w-full h-full object-cover scale-110 blur-md"
      />
      <div className="w-full z-10 max-w-md rounded-2xl bg-white p-8 shadow-xl">
        {/* Icon */}
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-100">
          <HiOutlineMail className="h-10 w-10 text-[#3d3e3e]" />
        </div>

        {/* Heading */}
        <h1 className="mt-6 text-center text-3xl font-bold text-gray-900">
          Verify your email
        </h1>

        <p className="mt-3 text-center text-gray-500">
          We've sent a verification link to
        </p>

        <p className="mt-2 break-all text-center text-lg font-semibold text-[#3d3e3e]">
          {email}
        </p>

        <p className="mt-5 text-center text-sm leading-6 text-gray-600">
          Please check your inbox and click the verification link to activate
          your account before logging in.
        </p>

        {/* Resend Button */}
        <button
          onClick={handleResend}
          className="mt-8 w-full rounded-lg bg-emerald-600 px-4 py-3 font-medium text-white transition hover:bg-blue-700"
        >
          Resend Verification Email
        </button>

        {/* Tips */}
        <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-4">
          <h3 className="mb-3 font-semibold text-gray-800">
            Didn't receive the email?
          </h3>

          <ul className="space-y-3 text-sm text-gray-600">
            <li className="flex items-center gap-2">
              <HiOutlineMail className="h-5 w-5 text-blue-500" />
              <span>Check your Inbox.</span>
            </li>

            <li className="flex items-center gap-2">
              <LuFolderX className="h-5 w-5 text-yellow-500" />
              <span>Check your Spam or Junk folder.</span>
            </li>

            <li className="flex items-center gap-2">
              <HiOutlineClock className="h-5 w-5 text-green-500" />
              <span>Wait 1–2 minutes for delivery.</span>
            </li>

            <li className="flex items-center gap-2">
              <HiOutlineCheckCircle className="h-5 w-5 text-indigo-500" />
              <span>Make sure you entered the correct email address.</span>
            </li>
          </ul>
        </div>

        {/* Login */}
        <div className="mt-8 text-center">
          <Link
            to="/login"
            className="font-medium text-emerald-600 transition  hover:underline"
          >
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}
