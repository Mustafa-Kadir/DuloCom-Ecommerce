import { useState,useEffect } from "react";
import AdminDashboard from "../Admin/Admindashboard";

import Login from "./Login";

export default function AuthProvider(){
const [islogged,setIslogged]=useState(false)

function Handlelogin(){
    
}



islogged?<AdminDashboard/>:<Login/>


    return (
        <div className="">


        </div>
    )
}