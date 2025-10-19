import React from 'react'
import { useContext } from 'react'
import { myLoginContext } from './LoginContext.jsx'
const AuthApp = () => {

    const {user,logout}=useContext(myLoginContext)
  return (
    <div>

  <h1> Welcome {user.name} : <button  onClick={()=>logout()}>Logout</button> </h1>

  
      
    </div>
  )
}

export default AuthApp
