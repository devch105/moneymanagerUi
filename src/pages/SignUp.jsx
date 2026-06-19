import { useState } from "react"
import { Link, useNavigate } from "react-router-dom";
import {assets} from "../assets/assets"
import Input from "../components/Input";
import { validateEmail } from "../util/validation";
import { axiosConfig } from "../util/axiosConfig";
import { API_ENDPOINTS } from "../util/apiEndpoints";
import { toast } from "react-hot-toast";
import { LoaderPinwheel } from 'lucide-react';
import  ProfilePhotoSelector from "../components/ProfilePhotoSelector";
import { uploadProfileImage } from "../util/uploadProfileImage";

const SignUp =()=> {

  const [fullName , setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password , setPassword] = useState("");
  const [error, setError] = useState(null);
  const [isloading, setIsLoading] = useState(false);
const [profileImage, setProfileImage] = useState(null);


  const navigate = useNavigate();
   

   const handleSubmit =  async(e) => {
     e.preventDefault();
     let profileImageUrl = "";

     setIsLoading(true);

     // basic validation

     if(!fullName.trim()){
      setError("Full Name is required");
      setIsLoading(false);
      return;
     }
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

     console.log({fullName,email,password,profileImageUrl});
     
    try{

      // upload image if present 

      if(profileImage){
       const ImageUrl = await uploadProfileImage(profileImage);
       profileImageUrl = ImageUrl || ""; 
      }


     const response = await axiosConfig.post(API_ENDPOINTS.REGISTER, {fullName,email,password,profileImageUrl});
     console.log(response);

     if(response.status === 201){
      toast.success("Account created successfully! Please login.");
      navigate("/login");
     }
    }catch(err){
      console.log(err);
      setError("An error occurred while signing up. Please try again.");
    } finally{
      setIsLoading(false);
    }
     // clear form
     setFullName("");
     setEmail("");
     setPassword("");
     setError(null);
  }



  return (
    <div className="h-screen w-full relative flex items-center justify-center overflow-hidden">
      {/* {Background Image  with blur } */}
      <img src={assets.login_bg} alt="background" className="absolute inset-0 w-full h-full object-cover filter blur-sm" />
       <div className="relative z-10 w-full max-w-lg px-6">
        <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-lg shadow-2xl p-8 max-h-[90vh] overflow-auto">
          <h3 className="text-2xl font-semibold text-black text-center mb-2">
            Create An Account
          </h3>
          <p className="text-sm text-slate-700 text-center mb-8">
            Start tracking your spendings by joining with us.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex justify-center mb-6">
               <ProfilePhotoSelector profileImage={profileImage} setProfileImage={setProfileImage} />             
            </div>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
              <Input 
              value={fullName} 

              onChange={(e)=>setFullName(e.target.value)}
              label="Full Name"
              placeholder="Enter Full Name"
              type="text"
              />
               <Input 
              value={email} 

              onChange={(e)=>setEmail(e.target.value)}
              label="Email"
              placeholder="fullname@example.com"
              type="text"
              />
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
                             Signing up...
                       </>):
                        "Sign Up"
             }
            </button>
            <p className="text-sm text-slate-800 text-center mt-6">
              Already have an account?      <Link to="/login" className="font-medium text-primary underline hover:text-primary-dark transition-colors">Login</Link>
            </p>
             

          </form>
        </div>
       </div>
    </div>
  )
}

export default SignUp
