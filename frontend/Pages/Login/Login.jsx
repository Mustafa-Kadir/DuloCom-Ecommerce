
import { useEffect ,useState} from 'react'
import styles from  './login.module.css'


export default function Login(){

const [islogged,setIslogged]=useState(false)




    return (
        <div className={styles.loginContainer}>
<h4>Dulocom </h4>
<p>Email</p>
<input type="text" placeholder='Enter your email here ' className={styles.inputt} required="required" />
<p>Password</p>
<input type="password" placeholder='enter your Password here ' className={styles.inputt} required="required" />

<div className="buttonContainer">
<button>Login</button>
<p>Forgot Password</p>
</div>

        </div>
    )
}