import React, { useState } from 'react'
import Child from './Child'
import Input from './Input'
import Preview from './Preview'

function Parent() {
    const [count,setCount] = useState(0)
    const [name,setName] = useState("")
    
    const increment = ()=>{
        setCount(count+1)
    }
    console.log("Inside Parent");
    
  return (
    <div className='container my-5'>
       <div className='mb-5'>
            <h1>Parent Count : {count} </h1>
            <Child count={count} onIncrement={increment} />
       </div>
       {/* Input & Preview */}
       <div className="row">
        <div className="col-lg-6">
            <Input name={name} setName={setName}/>
        </div>
        <div className="col-lg-6">
            <Preview name={name}/>
        </div>
       </div>
    </div>
  )
}

export default Parent