import React from 'react'

const Read = (props) => {
    const userProfiles=props.userProfiles;
   const setUSerProfiles= props.setUSerProfiles;
     const userData= userProfiles.map((user,id)=>{
    return <li key={id}>
       <span>{user.name}</span> | <small>{user.age}</small>
    </li>
  })
  return (
    <>
     <h2>USer Data</h2>
  <ol>
   {userData}
  </ol>
    </>
  )
}

export default Read