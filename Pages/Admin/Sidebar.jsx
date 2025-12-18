


import { useState,use } from "react"
import styles from './admin.module.css'
import { MdProductionQuantityLimits } from "react-icons/md";
import { FaUsers } from "react-icons/fa6";
import { RiProductHuntFill } from "react-icons/ri";

import { MdReviews } from "react-icons/md";
import { IoMenu } from "react-icons/io5";
export default function SideBar(){

    return (
        <div className={styles.SidebarContainer}>
            <h4>Dulocom</h4>


 <div className={styles.menu}>
        <p>
          <RiProductHuntFill className={styles.icons} />
          Products
        </p>

        <ul>
          <li>Add</li>
          <li>View</li>
        </ul>
      </div>


       <div className={styles.menu}>
        <p>
           <MdProductionQuantityLimits className=  {styles.icons} />
          Orders
        </p>

        <ul>
          <li>Add</li>
          <li>View</li>
        </ul>
      </div>


       <div className={styles.menu}>
        <p>
           <MdProductionQuantityLimits className=  {styles.icons} />
          Orders
        </p>

        <ul>
          <li>Add</li>
          <li>View</li>
        </ul>
      </div>
       <div className={styles.menu}>
        <p>
           <MdProductionQuantityLimits className=  {styles.icons} />
          Orders
        </p>

        <ul>
          <li>Add</li>
          <li>View</li>
        </ul>
      </div>
  
   <div className={styles.menu}>
        <p>
          <RiProductHuntFill className={styles.icons} />
          Banners
        </p>

        <ul>
          <li>Add</li>
          <li>View</li>
        </ul>
      </div>


 <div className={styles.menu}>
        <p>
                              <FaUsers className= {styles.icons} />
         
          Users
        </p>

        <ul>
          <li>Add</li>
          <li>View</li>
        </ul>
      </div>

            </div>


     
    )
}