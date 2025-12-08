import style from  "./product.module.css";
import { useState, useEffect } from "react";
import Loading from "../Pages/home/Loading";

export default function ProductContainer() {
  const [product, setProduct] = useState([]);
  const [count, setCount] = useState(1);
  const [loading, setLoading] = useState(true);
  const [clicked, setClicked] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [carts, setCarts] = useState([]);
  async function GetProduct() {
    let response = await fetch("https://fakestoreapi.com/products");
    let data = await response.json();
    console.log(data);
    setProduct(data);
    setLoading(false);
  }
  useEffect(() => {
    GetProduct();
  }, []);




  

  function AddtoCart(itemId) {
    setCount((prevCount) => prevCount + 1);

    let orders = [];

    setClicked(true);
    const cartedproduct = orders.filter((prevId) => prevId != prevId);
    let carteddata = orders.push(cartedproduct);
  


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
    return <div>{star}</div>;
  }

  if (loading) {
    return <div><Loading/> </div>;
  }
  return (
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
              <StarRating rate={item.rate} />
              <strong>{item.rating.count} reviews</strong>
              <p>
                Quantity
                <select>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                </select>
              </p>
              <button
                className={style.addButton}
                onClick={(itemId) => AddtoCart(item.id)}
                onChange={(event) => setAddtocart(event.target.value)}
              >
                Add to Cart{" "}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
