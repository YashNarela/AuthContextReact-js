import React, { use } from 'react'
import { useState,useContext } from 'react'

import { myLoginContext } from './LoginContext.jsx'
const UnAuthApp = () => {

    let [data,setData]=useState("")

    const { user,Login }=useContext(myLoginContext)
  return (
    <div>
        
        
          <input type="text" value={data}  onChange={(e)=>setData(e.target.value)} />



         <button onClick={()=>Login(data)}  >Login</button> 
      
    </div>
  )
}

export default UnAuthApp
