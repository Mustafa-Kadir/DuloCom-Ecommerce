import style from  "./product.module.css";
import { useState, useEffect} from "react";
import Loading from "../Pages/home/Loading";
import CartContext from "../src/context/CartContext";
import {Link} from 'react-router-dom'
import {toast} from 'react-toastify';
import { createContext,useContext } from "react";
export default function ProductContainer() {

  const [product, setProduct] = useState([]);
 
  const [loading, setLoading] = useState(true);
  const [clicked, setClicked] = useState(false);
  const [quantity, setQuantity] = useState(1);
const [price,setPrice]=useState(0);
  const {cartitems,setCartitems}=useContext(CartContext);
const {count,setCount}=useContext(CartContext);
  async function GetProduct() {
    let response = await fetch("https://fakestoreapi.com/products");
    let data = await response.json();
   
    setProduct(data);
    setLoading(false);
  }
  useEffect(() => {
    GetProduct();
  }, []);



  

  async function AddtoCart(item) {
  let respoonse =await fetch("https://fakestoreapi.com/products")
  let data=respoonse.json()
  
  setCartitems((prev) => [...prev, item]);
setCount(prev=>prev+1);
setPrice((prevPrice)=>prevPrice+item.price)

  toast.success("Item added to the cart successfully!");


  


  }

  function StarRating({ rate }) {
    let star = [];

    for (let i = 1; i < 5; i++) {
      star.push(
        <span key={i} className={i < rate ? "filled" : "empty"}>
          ⭐
        </span>
      );
    }
    return <div className={style.starRow}>{star}</div>;
  }

  if (loading) {
    return <div><Loading/> </div>;
  }
  return (
    <CartContext prodiver="response">
    <div className={style.allContainer}>
      <h2 className={style.topH2}>Dulo Com</h2>
      <div className={style.mycont}>
        {product.map((item,index) => (
          <div className= {style.cardContainer} key={index}>
            <div>
              <img src={item.image} className= {style.imageContainer}/>
            </div>

            <div className={style.cardContent} key={item.id}>
              <strong> {item.category}</strong>
              
              Price={item.price}
           
              <p style= {{color:"#003366"}} > ⭐={Math.ceil(item.rating.rate)} </p>
        
               
              <strong><Link to="/reviews">{item.rating.count} reviews</Link></strong>
             
              <p style={{color:"#003366"}}> Quantity</p>
                <select>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                </select>
              
              <button
                className={style.addButton}
                onClick={() => AddtoCart(item)}
            
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
    </CartContext>
  );
}
