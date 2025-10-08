import React, { useState } from "react";

const App=()=>{
  const [userProfiles,setUSerProfiles]=useState([
    {
      name:"Aditya",
      age:23
    },
    {
      name:"Vasu",
      age:21
    },
    {
      name:"Aryan",
      age:21
    }
  ])

 const userData= userProfiles.map((user,id)=>{
    return <li key={id}>
       <span>{user.name}</span> | <small>{user.age}</small>
    </li>
  })
 return <>
 <h1>User RegisTration</h1>
  <form >
    <input type="text" placeholder="Username" />
    <input type="text" placeholder="Age" />
    <button>Click</button>
  </form>
  <hr />
  <h2>USer Data</h2>
  <ol>
   {userData}
  </ol>
  </>
}
export default App;