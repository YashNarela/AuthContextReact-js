import React from 'react'
import { useState,createContext } from 'react'

const myLoginContext = createContext()
const LoginContext = ({children}) => {

    let [user,setUser]=useState({ name:"", isLoggedIn:false})


    const Login=(data)=>{

        setUser({name:data,isLoggedIn:true})

    }

    const logout=()=>{
        setUser({name:"",isLoggedIn:false})
    }
  return (
    <div>
        <myLoginContext.Provider value={{user,Login,logout,setUser}} >

            {children}
        </myLoginContext.Provider>


      
    </div>
  )
}


export {myLoginContext}

export default LoginContext
