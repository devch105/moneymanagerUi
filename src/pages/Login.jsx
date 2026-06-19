import { LoaderPinwheel } from 'lucide-react';
import { useContext, useState } from "react";
import { toast } from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import Input from "../components/Input";
import { AppContext } from "../context/AppContext";
import { API_ENDPOINTS } from "../util/apiEndpoints";
import { axiosConfig } from "../util/axiosConfig";
import { validateEmail } from "../util/validation";

const Login = () =>{
  const [email, setEmail] = useState("");
  const [password , setPassword] = useState("");
  const [error, setError] = useState(null);
  const [isloading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const {setUser} = useContext(AppContext);


     const handleSubmit =  async(e) => {
       e.preventDefault();
       setIsLoading(true);
       // basic validation
        const emailError = validateEmail(email);
        if(emailError){
          setError(emailError);
          setIsLoading(false);
          return;
        }
       if(!password.trim()){
        setError("Password is required");
        setIsLoading(false);
        return;
       }
       console.log({email,password});
       
      try{
       const response = await axiosConfig.post(API_ENDPOINTS.LOGIN, {email,password});
  
       if(response.status === 200){
        toast.success("Login successful!");
        localStorage.setItem("token",response.data.token);
        // localStorage.setItem("user",JSON.stringify(response.data.User));
       
        setUser(response.data.User);
        navigate("/dashboard");
      }

      }catch(err){
  console.log(err.response.data);

  const message = Object.values(err.response.data)[0];

  setError(message);
  toast.error(message);
}finally{
        setIsLoading(false);
      }
      
      setEmail("");
      setPassword("");
    }
 


return ( 


<div className="h-screen w-full relative flex items-center justify-center overflow-hidden">
      {/* {Background Image  with blur } */}
      <img src={assets.login_bg} alt="background" className="absolute inset-0 w-full h-full object-cover filter blur-sm" />
       <div className="relative z-10 w-full max-w-lg px-6">
        <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-lg shadow-2xl p-8 max-h-[90vh] overflow-auto">
          <h3 className="text-2xl font-semibold text-black text-center mb-2">
            Welcome Back Start Tracking Your Spendings
          </h3>
          <p className="text-sm text-slate-700 text-center mb-8">
            Start tracking your spendings by joining with us.
          </p>

          <form   onSubmit={handleSubmit} className="space-y-4">
            <div className="flex justify-center mb-6">
              {/* {profile image} */}              
            </div>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
               


              <div className="col-span-2">
               <Input 
              value={email} 

              onChange={(e)=>setEmail(e.target.value)}
              label="Email"
              placeholder="fullname@example.com"
              type="text"
              />
                </div> 

              <div className="col-span-2">
                 <Input 
              value={password} 

              onChange={(e)=>setPassword(e.target.value)}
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
            <button disabled={isloading}
              className={`w-full py-2 text-md bg-[#203239] text-white font-medium  rounded-md flex items-center justify-center gap-2 ${isloading ? `opacity-60  cursor-not-allowed` : ``}`} type="submit"
              >
             {isloading ? (<>
              <LoaderPinwheel className="animate-spin mr-2" size={20} />  
                             Logging in...
                       </>):
                        "Login"
             }
            </button>

            <p className="text-sm text-slate-800 text-center mt-6">
              Don`t have an account?      <Link to="/signup" className="font-medium text-primary underline hover:text-primary-dark transition-colors">Sign Up</Link>
            </p>
          </form>
        </div>
       </div>
    </div>
  )
}

export default Login;