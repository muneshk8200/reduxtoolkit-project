import React from 'react'
import { useSelector } from 'react-redux'
const Child = () => {
    const data=useSelector((state)=>state.user); 
    
  return (
    <div>
      <h1>{data?.name}</h1>
         <h1>{data?.email}</h1>
    </div>
  )
}

export default Child
