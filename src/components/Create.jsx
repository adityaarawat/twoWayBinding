import React from 'react'
import { useState } from "react";
const Create = (props) => {
    const userProfiles=props.userProfiles;
   const setUSerProfiles= props.setUSerProfiles;
  const [userName,setUserName]=useState("");
  const [userAge,setUserAge]=useState("");
const formSubmitHandler=(e)=>{
  e.preventDefault();
  const newUser={
    name:userName,
    age:userAge
  }
  setUSerProfiles((previousData)=>{
    return [...previousData,newUser]
  })
  setUserName("");
  setUserAge("");
}
  return (
    <>
    <h1>User RegisTration</h1>
  <form onSubmit={formSubmitHandler}>
    <input value={userName} onChange={(e)=>{
      setUserName(e.target.value);
    }}  type="text" placeholder="Username" />
    <input value={userAge} onChange={(e)=>{
      setUserAge(e.target.value);
    }} type="text" placeholder="Age" />
    <button>Click</button>
  </form>
    </>
  )
}

export default Create