

import styles from './loadinig.module.css'
import { useEffect, useState } from 'react'

export default function Loading(){
const [loading,setLoading]=useState(false)

    function HandleLoading(){



    }



    useEffect(()=>{
        HandleLoading()
    })


    return (
        <div className={styles.loadingContainer}>

<div className={styles.loading}>

</div>

<div className={styles.loading}>

</div>
<div className={styles.loading}>

</div>

        </div>
    )
}