import Read from "./components/Read.jsx";
import Create from "./components/Create";
import { useState } from "react";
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




 return <>
  <Create userProfiles={userProfiles} setUSerProfiles={setUSerProfiles}/>
  <hr />
 <Read userProfiles={userProfiles} setUSerProfiles={setUSerProfiles}/>
  </>
}
export default App;