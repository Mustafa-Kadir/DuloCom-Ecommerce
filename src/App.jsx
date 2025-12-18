import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Checkout from '../Pages/Checkout';
import Home from '../Pages/home/Home';
import Login from '../Pages/Login/Login.jsx';
import Practice from '../Components/Practices/Pracice.jsx';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'
import OrdersPage from '../Pages/Orders/OrdersPage';
import AdminDashboard from '../Pages/Admin/Admindashboard.jsx';
import AuthProvider from '../Pages/Login/Authprovider.jsx';


import CartContext from './context/CartContext.jsx';
 function App() {
  const [count, setCount] = useState(0)


  return (
<BrowserRouter>
      <Routes>
       
      <Route path="/" element={<Home/>}/>
      
      <Route path="checkout" element={<Checkout/>}/>

      <Route path="/admindashboard" element={<AdminDashboard/>}/>
        <Route path="/practice" element={<Practice/>}/>
      <Route path='/orders' element={<OrdersPage/>}/>

 
    
          <Route path='/login' element={<Login/>}/>
      </Routes>
   </BrowserRouter>
  )
}

export default App
