

import styles from './admin.module.css'

import { MdProductionQuantityLimits } from "react-icons/md";

import { RiProductHuntFill } from "react-icons/ri";
import { FaUsers } from "react-icons/fa6";
export default function CardContainer(){



    return (
        
            <div className={styles.CardContainer}>
                <div className={styles.card4}>
                    <MdProductionQuantityLimits className=  {styles.icons} />

Orders=4
                </div>
                

                 <div className={styles.card3}>
                    <RiProductHuntFill  className={styles.icons}/>
products=100

                </div>
                 <div className={styles.card1}>
                     <FaUsers className= {styles.icons} />
users=5

                </div>
                 <div className={styles.card2}>
                     <FaUsers className= {styles.icons} />
compliants=7

                </div>
               <div className={styles.card}>
                 <FaUsers className= {styles.icons} />
compliants=7

                </div>  


        </div>
    )
}