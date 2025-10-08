import React, { useState } from 'react'
import "./creat.css"
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const Create = () => {

    let [name , setName] = useState()
    let [id , setId]  = useState()
    let [role , setRole] = useState()

    let navigate = useNavigate()

    let create =  (e) => {
           e.preventDefault()
           console.log({name , id , role});
           let payload = {name , id , role}
           axios.post("http://localhost:8080/users",payload)
           .then(() => {
            console.log("data is created");
            toast.success("data created successfully")
            navigate("/")
           })
           .catch(() => {
              console.log("error occured");
              
           })
    }

  return (
    <div>
        <div class="container">
        <div class="form_area">
      
        <form action="">
            <div class="form_group">
                <label class="sub_title" for="name">Name</label>
                <input placeholder="Enter your full name" class="form_style" type="text" onChange={(e) => {setName(e.target.value)}} />
            </div>
            <div class="form_group">
                <label class="sub_title" for="id">Id</label>
                <input placeholder="Enter your id"  class="form_style" type="tel" onChange={(e) => {setId(e.target.value)}} />
            </div>
            <div class="form_group">
                <label class="sub_title" for="role">Role</label>
                <input placeholder="Enter your role"  class="form_style" type="text" onChange={(e) => {setRole(e.target.value)}} />
            </div>
            <div>
                <button class="btn" onClick={create} >Create Users</button>
                </div>
                </form></div></div>
    </div>
  )
}

export default Create