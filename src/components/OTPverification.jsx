import { useRef, useState } from "react";
import { IoMailOutline } from "react-icons/io5";
export default function OTPVerification({ to, handleVerify }) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputs = useRef([]);
  const [isVerifying, setIsVerifying] = useState(false);
  const handleChange = (value, index) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < otp.length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const data = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);

    if (!data) return;

    const values = data.split("");
    const newOtp = [...otp];

    values.forEach((digit, i) => {
      newOtp[i] = digit;
    });

    setOtp(newOtp);
    inputs.current[Math.min(values.length, 5)]?.focus();
  };

  const handleVerifyEmail = async () => {
    const newotp = otp.join("");
    try {
      setIsVerifying(true);

      await handleVerify(newotp);
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="w-full max-w-md rounded-2xl bg-white shadow-xl p-8">
      {/* Icon */}
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
        <IoMailOutline className="h-8 w-8 text-slate-600" />
      </div>

      <h2 className="text-2xl font-bold text-center text-slate-800">
        OTP Verification
      </h2>

      <p className="mt-2 text-center text-slate-500">
        Enter the 6-digit code sent to
        <br />
        <span className="font-medium text-slate-700">{to}</span>
      </p>

      <div className="mt-8 flex justify-between gap-3" onPaste={handlePaste}>
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => (inputs.current[index] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(e.target.value, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className="h-14 w-14 rounded-xl border-2 border-gray-300 text-center text-xl font-semibold outline-none transition-all focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
          />
        ))}
      </div>

      <button
        onClick={handleVerifyEmail}
        disabled={otp.join("").length !== 6}
        className="mt-8 w-full rounded-xl bg-emerald-600 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-emerald-300"
      >
        {isVerifying ? "Verifying..." : "Verify OTP"}
      </button>

      <div className="mt-6 text-center text-sm text-slate-500">
        Didn't receive the code?
        <button className="ml-1 font-semibold text-emerald-600 hover:underline">
          Resend
        </button>
      </div>
    </div>
  );
}
