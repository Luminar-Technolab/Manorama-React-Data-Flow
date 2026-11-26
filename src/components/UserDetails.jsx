import React from 'react'

function UserDetails({user}) {
  return (
    <div>
        <h3>Inside UserDetails</h3>
        <h5>User Info : {user.name} </h5>
    </div>
  )
}

export default UserDetails