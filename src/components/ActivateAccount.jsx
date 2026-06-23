import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axiosConfig from "../util/axiosConfig";
import { API_ENDPOINTS } from "../util/apiEndpoints";

const ActivateAccount = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState("Activating account...");

  useEffect(() => {
    const token = searchParams.get("token");

    const activateAccount = async () => {
      try {
        await axiosConfig.get(
          API_ENDPOINTS.ACTIVATE_ACCOUNT(token)
        );

        setMessage("✅ Account activated successfully");

        setTimeout(() => {
          navigate("/login");
        }, 3000);

      } catch (error) {
        setMessage("❌ Invalid or expired activation link");
      }
    };

    if (token) {
      activateAccount();
    }
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="card p-8 text-center">
        <h2 className="text-2xl font-semibold">
          {message}
        </h2>
        <p className="text-gray-400">Keep Track of your money with us.</p>
      </div>
    </div>
  );
};

export default ActivateAccount;