import React from "react";
import {Route, Routes} from "react-router-dom"
import Homepage from "../Pages/Homepage";
import Aboutpage from "../Pages/Aboutpage";
import Navbar from "../Components/Navbar";
import Signup from "../Pages/Createaccount";
import Login from "../Pages/Login";
import ForgotPassword from "../Pages/ForgotPassword";
import Services from "../Pages/Services";
import Appointment from "../Pages/Appointment";
import Contact from "../Pages/Contact";
import Doctors from "../Pages/Doctors";
   
function AppRoutes(){
    return(
        <Routes>
            <Route path="/"element={<Homepage/>}/>
            <Route path="/about"element={<Aboutpage/>}/>
           <Route path="/Navbar" element={<Navbar />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/services" element={<Services />} />
            <Route path="/appointment" element={<Appointment />} />
            <Route path="/appointmentA.html" element={<Appointment />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/doctors" element={<Doctors />} />
         
        </Routes>
    );
}

export default AppRoutes;
