import React from 'react'

import { useState,useEffect } from 'react'
import style from './banner.module.css'

export default  function Banner() {
const [getimage,setGetimage]=useState([])
const [banner,setBanner]=useState("")
const [currentindex,setCurrentindex]=useState("")


async function GetBannerdata(item){
try {
    const response= await fetch("https://fakestoreapi.com/products")
    const data = await response.json()
    setGetimage(data)

}
catch(error){
console.log(error)
}
}





useEffect(()=>{
    GetBannerdata()


})





  return (
    <div className={style.container}>

  
    <div className={style.bannerContainer}>
   {getimage.map((item,index)=>(
    
    <div className={style.imageContainer} key={index}>
    
        <img src={item.image} alt="image-container" className={currentindex?"currentimage":"otherimage"} />

        </div>
   ))}
   
    </div>


      </div>
  )
}


