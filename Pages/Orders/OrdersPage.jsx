
import Footer from "../../Components/Footer"
import { useLocation } from "react-router"
import Header from "../../Components/Header"
import { Outlet } from "react-router"
import styles from  './Orders.module.css'
import { useContext } from "react"

import CartContext from "../../src/context/CartContext.jsx"

import { useEffect,useReducer,useState } from "react"
export default function  OrdersPage(){

    const {cartitems,setCartitems}=useContext(CartContext);
   
const {price,setPrice}=useContext(CartContext);

    console.log(cartitems)
    async function GetOrder() {
        try{


        }
        catch(event){

        }
    }
    
    return (
     
        <div>

            <title>Orders Page</title>
            <Header/>
            

<div className={styles.topContainer}>


<div className=  {styles.orderContainer}>
{cartitems.length===0?(<p>No items found</p>):(
    cartitems.map((item,index)=>(
        <div className={styles.orders}>
             <img src={item.image} alt="" className={styles.image} />
           <p>{item.title}</p> 
           
        <p>Price:{item.price}</p>
        {item.rate}
        <button className={styles.restbtn}>Reset</button>
            




       
        </div>
        
    ))
)}

        </div>
         <table className={styles.ordersTable} style={{border:"1px;"}} rows={4} cols={5}>
    <tr><th>id</th>
    <th>Products</th>
    <th>Prices</th>
    </tr>
{cartitems.map((item,index)=>(
    <tbody>
     <tr>


        <td>{item.id}</td>
        <td>{item.title}</td>
        <td>{item.price}</td>
     </tr>
    
  
       
  
     <tfooter>Total={item.id} {price}</tfooter>
       
    </tbody>
     ))}
     
        </table>
       
       
</div>
 <Footer/>
        </div>
    )
}