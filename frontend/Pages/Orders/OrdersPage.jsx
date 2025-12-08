
import Footer from "../../Components/Footer"

import Header from "../../Components/Header"

import styles from  './Orders.module.css'

import { useEffect,useState } from "react"
export default function  OrdersPage(){
    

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

<div className={styles.orders}>
 <img src="/men.png" alt="" className={styles.image}/>
<p>mens cloth</p>
   <p>price $76</p>
<p>⭐⭐⭐⭐⭐</p>
<button className={styles.restbtn}>Reset</button>
</div>
<div className={styles.orders}>
   
<p>womens cloth</p>
 <img src="/womens.png" alt="" className={styles.image} />
   <p>price 265 Birr </p>
<p>⭐⭐⭐⭐⭐</p>
<button className={styles.restbtn}>Reset</button>
</div>
<div className={styles.orders}>
    <img src="/jew.png" alt="" className={styles.image} />
<p>Jwelery </p>
   <p>price 200Birr</p>
<p>⭐⭐⭐⭐⭐</p>
<button className={styles.restbtn}>Reset</button>
</div>
<div className={styles.orders}>
    <img src="/comp.png" alt="" className={styles.image} />
<p>Computer</p>
   <p>price 	300Birr</p>
<p>⭐⭐⭐⭐⭐</p>
<button className={styles.restbtn}>Reset</button>
</div>


</div>
<div className={styles.prices}>
<table className={styles.ordertable}>
    <tr>
        <th>id</th>
        <th>product</th>
        <th>price</th>

    </tr>
    <tr>
        <td>1</td>
        <td>womens cloth</td>
        <td>265 Birr</td>
    </tr>
      <tr>
        <td>2</td>
        <td>womens cloth</td>
        <td>200Birr</td>
    </tr>
      <tr>
        <td>3</td>
        <td>womens cloth</td>
        <td>300Birr</td>
    </tr>
      <tr>
        <td>4</td>
        <td>womens cloth</td>
        <td>400 Birr</td>
    </tr>
    <tr><td colSpan={4}>Total=1165 Birr</td></tr>
    <tr>
        <td colSpan={4}><button>Checkout</button></td>
    </tr>
</table>
</div>
</div>


<Footer/>

        </div>
    )
}