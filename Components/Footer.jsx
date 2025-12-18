

import styles from './footer.module.css'
import { useState,useEffect,Link } from 'react'
export default function Footer(){

    const  todaydate=new Date()
    const todayy=todaydate.toDateString()

    return (
        <div className= {styles.allFooter}>
        <div className={styles.footerContainer}>


<div className={styles.footer}>
<p className={styles.footerP}>Social Medias </p>
<p className={styles.footerP}>Faace Book</p>
<p className={styles.footerP}>Twitter</p>
<p className={styles.footerP}>Linkedin</p>

</div>
<div className={styles.footer}>
<p className={styles.footerP}>Products </p>
<p className={styles.footerP}>Womens Cloth</p>
<p className={styles.footerP}>Mens Cloth</p>
<p className={styles.footerP}>Jwelery</p>
</div>
<div className={styles.footer}>
<p className={styles.footerP}>Home </p>
<p className={styles.footerP}>Pages</p>
<p className={styles.footerP}> Orders</p>
<p className={styles.footerP}>Contact</p>


</div>

<div>
   
</div>

            </div>
             <p className={styles.copy}>&copy; {todayy} by Mustefa Kedir</p>
            </div>
    )
}