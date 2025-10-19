import React from 'react'
import { myContext } from './App';
import { useContext } from 'react';
const Cmp2 = () => {



    const data=useContext(myContext)
    console.log('data is', data);
  return (
    <div>

        <p>{data.data}</p>

      
    </div>
  )
}

export default Cmp2
