import { useState,useEffect } from 'react'
import axios from 'axios';
import './App.css'

function App() {
  const[students,setStudents]=useState([]);

  useEffect(()=>{
    axios.get("http://localhost:9001/students")
    .then(response=>setStudents(response.data));

  },[]);
  return(
    <>
    {
      students.map(std=><p key={std.id}>{std.id}+{std.name}+{std.course}+{std.fee}</p>)
    }
    </>
  )
  
}

export default App
