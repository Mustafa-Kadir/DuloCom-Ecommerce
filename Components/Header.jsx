import styless from "./header.module.css";

import { Link } from "react-router";
import { PiShoppingCartSimpleLight } from "react-icons/pi";
import { useState, useEffect, useRef } from "react";
import { IoIosNotifications } from "react-icons/io";
import CartContext from "../src/context/CartContext";
import { useContext } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Header() {
    const [search, setSearch] = useState("");

    const refinput = useRef(null);
    const {count}=useContext(CartContext);

    console.log(count)

    function HandleSearch(event) {
        let myref = refinput.current.focus();
        if (!search.trim()) {
            toast.error("Enter item to search");
            return;
        }
    }
    return (
        
        <div className={styless.headerContainer}>
            <div className={styless.topH2}>
                <Link to="/">
                    <h4>Dulo Com</h4>
                </Link>
            </div>
            <div className={styless.header}>
                <title>Dullo Ecommerce</title>

                <input
                    type="text"
                    placeholder="Search your product here"
                    name="search"
                    ref={refinput}
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    className={styless.searchInput}
                />

                <button onClick={HandleSearch} className={styless.headerbtn}>
                    Search
                </button>
                <IoIosNotifications className={styless.noticon} />
<span>{count}



     <Link to="/orders">
                    <PiShoppingCartSimpleLight className={styless.carts}  />
                 
                </Link>
</span>
<button className={styless.signin}>Sign In</button>
               
            </div>
              <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
        </div>
        
    );
}
