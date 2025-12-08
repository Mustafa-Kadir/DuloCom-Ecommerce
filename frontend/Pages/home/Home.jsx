import { useState,useEffect } from "react"

import Header from "../../Components/Header"

import ProductContainer from "../../Components/ProductContainer"

import './Home.css'

import Footer from "../../Components/Footer"

export default function Home({count}){

    return (
        <div>
          <Header count={count}/>
          
          <div className="">
           

          <ProductContainer count={count}/>

    
             </div>
             <div>
            
              <Footer/>
             </div>
 
        </div>
    )
}