import React, { useContext } from 'react'
import { userContext } from '../context/UserContext'

function Input({setName}) {
    const {user,setUser} = useContext(userContext)
    const addName = (e)=>{
        setName(e.target.value)
      
    }
    console.log("Inside Input");
    
  return (
    <div className='p-5'>
        <h3>Input Component</h3>
        <input  onChange={e=>addName(e)} type="text" placeholder='Enter your name' className="form-control" />
        <input value={user.name} onChange={e=>setUser({...user,name:e.target.value})} type="text" placeholder='Enter your name' className="form-control mt-2" />
    </div>
  )
}

export default Input