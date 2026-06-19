import { Toaster } from "react-hot-toast";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Category from "./pages/Category.jsx";
import Expense from "./pages/Expense.jsx";
import Filter from "./pages/Filter.jsx";
import Home from "./pages/Home.jsx";
import Income from "./pages/Income.jsx";
import Login from "./pages/Login.jsx";
import SignUp from "./pages/SignUp.jsx";
import { Navigate } from "react-router-dom";


function App() {
 
  return (
    <>
      <Toaster />
    <BrowserRouter>
      <Routes>

         < Route path="/"  element={<Root/>}/>
        <Route path="/dashboard" element={<Home />}/>
         <Route path="/income" element={<Income />}/>
        <Route path="/expense" element={<Expense />}/>
        <Route path="/category" element={<Category />}/>
        <Route path="/filter" element={<Filter />}/>
        <Route path="/signup" element={<SignUp />}/>
        <Route path="/login" element={<Login />}/>


      </Routes>
    </BrowserRouter>

    </>
  )


}


const Root = () =>{
  const isAuthenticated = localStorage.getItem("token");
  return isAuthenticated ? (
    <Navigate to="/dashboard"/>
  ): (
    <Navigate to="/login"/>
  )
}

export default App

