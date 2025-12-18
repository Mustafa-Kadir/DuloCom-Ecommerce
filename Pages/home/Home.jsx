import { useState,useEffect } from "react"

import Header from "../../Components/Header"

import ProductContainer from "../../Components/ProductContainer"

import './Home.css'
import Banner from "../../Components/Banner"

import Footer from "../../Components/Footer"

export default function Home({count}){

    return (
        <div>
          <Header count={count}/>
          <Banner/>
        
          <ProductContainer count={count}/>

    
            
              <Footer/>
             </div>
 
    )
}