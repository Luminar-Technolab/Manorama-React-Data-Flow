import React, { useContext } from 'react'
import { userContext } from '../context/UserContext'

function Preview({name}) {
   const {user,setUser} = useContext(userContext)
   console.log("Inside Preview");
   
  return (
    <div className='p-5'>
        <h3>Preview Component</h3>
        <h1 className="text-danger"> {name} </h1>
        <h2> Data via Context : {user.name} </h2>
    </div>
  )
}

export default Preview