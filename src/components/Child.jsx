import React from 'react'

function Child({count,onIncrement}) {
  return (
    <div>
        <h1>Callback Based Communication</h1>
        <h2>Child Count : {count} </h2>
        <button className='btn btn-primary' onClick={onIncrement}>Increment</button>
    </div>
  )
}

export default Child