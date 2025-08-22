import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'

function App() {
 const[products,setProducts]=useState([])
 useEffect(()=>{

  const fetchData = async()=>{
  const response = await axios.get(`http://localhost:3000/api/products`)
  setProducts(response.data)
  }
  fetchData();
 },[])

  return (
    <div>
      <h2>Welcome</h2>
      {products.map((product)=>{
        return(
          <>
          <div>
            <h2>{product.title}</h2>
            <img src={product.image} />
            <h4>${product.price}</h4>
            </div>
          
          </>
        )
      })}
    </div>
  )
        
}
export default App
