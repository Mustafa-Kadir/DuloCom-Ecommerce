import { StrictMode } from "react";
import { useState } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.jsx";
import CartContext from "./context/CartContext.jsx";


function Main(){
        const [cartitems,setCartitems]=useState([])
        const [count,setCount]=useState(0)
        const [price,setPrice]=useState(0)
        return (
                <>
                <CartContext.Provider value ={{cartitems,setCartitems,count,setCount,price,setPrice}}>

                        <App/>
                </CartContext.Provider>
                </>
        );
}


createRoot(document.getElementById("root")).render(
   
        <Main />);
