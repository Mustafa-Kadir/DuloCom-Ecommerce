import SideBar from "./Sidebar"
import styles from './admin.module.css'
import Adminheader from "./Adminheader"
import Adminfooter from "./Adminfooter"
import CardContainer from "./CardContainer"
import Graphs from "./Graps"
export default function AdminDashboard(){


    
return (
    <div>

        <div className={styles.DashboardContainer}>

        
          <SideBar/>
          <div className={styles.Dashboard}>
          <Adminheader/>
         <CardContainer/>
         <Graphs/>
         <Adminfooter/>
         </div>
          
                    </div>

        
    
      

  

    
    </div>
)
}