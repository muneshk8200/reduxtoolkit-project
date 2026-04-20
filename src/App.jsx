 import React from 'react'
 import { useDispatch } from 'react-redux'
 import { setUser } from './redux/slices/userSlice' ;
 import Child from './Child';
 const App = () => {
  const dispatch=useDispatch();

   return (
     <div>
      <button onClick={()=>dispatch(setUser({name:"munesh",email:"m@gmail.com"}))}>send</button> <br />
      <Child/>
     </div>
   )
 }
 
 export default App
 