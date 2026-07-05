import { LoaderPinwheel } from "lucide-react";
import { useContext, useState } from "react";
import { toast } from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { assets, FEATURES } from "../assets/assets";
import Input from "../components/Input";
import LoginFooter from "../components/LoginFooter";
import SplitText from "../components/SplitText";

import { AppContext } from "../context/AppContext";
import { API_ENDPOINTS } from "../util/apiEndpoints";
import { axiosConfig } from "../util/axiosConfig";
import { validateEmail, validatePassword } from "../util/validation";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [isloading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const { setUser } = useContext(AppContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    // basic validation
    const emailError = validateEmail(email);
    if (emailError) {
      setError(emailError);
      setIsLoading(false);
      return;
    }
    const passwordError = validatePassword(password);
    if (passwordError) {
      toast.error(passwordError);
      setIsLoading(false);
      return;
    }

    try {
      const response = await axiosConfig.post(API_ENDPOINTS.LOGIN, {
        email,
        password,
      });

      if (response.status === 200) {
        toast.success("Login successful!");
        localStorage.setItem("token", response.data.token);
        // localStorage.setItem("user",JSON.stringify(response.data.User));

        setUser(response.data.User);
        navigate("/dashboard");
      }
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Invalid email or password";

      toast.error(message);
      setError(message);
    } finally {
      setIsLoading(false);
    }

    setEmail("");
    setPassword("");
  };

  const renderIcon = (iconName, iconColor) => {
    const iconProps = { size: 25, className: iconColor };

    switch (iconName) {
      case "ArrowUpCirlce":
        return <ArrowUpCircle {...iconProps} />;
      case "Shield":
        return <Shield {...iconProps} />;
      case "Share2":
        return <Share2 {...iconProps} />;
      case "CreditCard":
        return <CreditCard {...iconProps} />;
      case "FileText":
        return <FileText {...iconProps} />;
      case "Clock":
        return <Clock {...iconProps} />;
      default:
        return <FileText {...iconProps} />;
    }
  };

  return (
    <div className="min-h-screen w-full relative  bg-slate-50 overflow-hidden">
      {/* {Background Image  with blur } */}
      <img
        src={assets.login_bg}
        alt="background"
        className="absolute inset-0 w-full h-full object-cover scale-110 blur-md"
      />
      {/* hero section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className=" mt-12 mb-12 pt-8 pb-8">
          <div className="text-center">
            <SplitText
              text="Manage Your"
              className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-gray-900"
              splitType="chars"
              delay={80}
              duration={3}
              ease="power3.out"
              from={{ opacity: 0, y: 40 }}
              to={{ opacity: 1, y: 0 }}
            />
            <br />
            <div className="flex items-center justify-center gap-1">
              <div>
                <SplitText
                  text="Money "
                  className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-emerald-600"
                  splitType="chars"
                  delay={100}
                  duration={2}
                  ease="power3.out"
                  from={{ opacity: 0, y: 40 }}
                  to={{ opacity: 1, y: 0 }}
                />
              </div>

              <div className="ml-3">
                <SplitText
                  text=" Smarter"
                  className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-gray-900"
                  splitType="chars"
                  delay={100}
                  duration={2}
                  ease="power3.out"
                  from={{ opacity: 0, y: 40 }}
                  to={{ opacity: 1, y: 0 }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* feature section */}

      <div className="pt-8 pb-16 bg-transparent relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Everything you need to track your earnings and spendings
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
              MoneyManager provides all the tools you need to manage your
              expenses
            </p>
          </div>
          <div className="mt-16">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="pt-5 w-fit rounded-lg p-6 shadow-sm hover:shadow-lg transition duration-300"
                  >
                    <div className=" ">
                      <div className="inline-flex items-center justify-center gap-1">
                        <Icon className={`w-5 h-5 ${feature.color}`} />
                        <h3 className="font-semibold text-lg">
                          {feature.title}
                        </h3>
                      </div>

                      <p className="mt-2 text-sm text-slate-500 leading-6">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-5 relative z-10 w-full mx-auto">
        <div className="w-full max-w-3xl bg-opacity-95 backdrop-blur-sm rounded-lg shadow-2xl p-8 max-h-[95vh] bg-transparent overflow-auto">
          <div className="w-full max-w-3xl mx-auto">
            <h3 className="text-2xl font-semibold text-black text-center mb-2">
              Good to See You Again!
            </h3>
            <p className="text-sm text-slate-700 text-center mb-5">
              Your financial insights are just login away.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex justify-center mb-6">
                {/* {profile image} */}
              </div>
              <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
                <div className="col-span-2">
                  <Input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    label="Email"
                    placeholder="fullname@example.com"
                    type="text"
                  />
                </div>

                <div className="col-span-2">
                  <Input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    label="Password"
                    placeholder="***********"
                    type="password"
                  />
                </div>
              </div>

              {error && (
                <p className="text-red-800 text-sm text-center bg-red-50 p-2 rounded">
                  {error}
                </p>
              )}

              <button
                disabled={isloading}
                className={`w-full py-2 cursor-pointer text-md bg-[#203239] text-white font-medium  rounded-md flex items-center justify-center gap-2 ${isloading ? `opacity-60  cursor-not-allowed` : ``}`}
                type="submit"
              >
                {isloading ? (
                  <>
                    <LoaderPinwheel className="animate-spin mr-2" size={20} />
                    Logging in...
                  </>
                ) : (
                  "Login"
                )}
              </button>

              <p className="text-sm text-slate-800 text-center mt-6">
                Don`t have an account?{" "}
                <Link
                  to="/signup"
                  className="font-medium text-primary underline hover:text-primary-dark transition-colors"
                >
                  Sign Up
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-15 pt-2">
        <LoginFooter />
      </div>
    </div>
  );
};

export default Login;
