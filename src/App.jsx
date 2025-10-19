import { useState, createContext } from 'react'
const myContext = createContext()
import { useContext } from 'react';

import AuthApp from './AuthApp';

import UnAuthApp from './UnAuthApp';
import { myLoginContext } from './LoginContext.jsx';


const App = () => {
  let [data, setData] = useState("hello from app.jsx")

  let { user } = useContext(myLoginContext)
  return (
    <div>


      {user.isLoggedIn ? <AuthApp /> : <UnAuthApp />}





    </div>
  )
}
export { myContext }
export default App
