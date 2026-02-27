import React, { useState } from 'react'

const Form = () => {

    const[name, setName]= useState("")
    const[age, setAge]= useState("")
    const[email, setEmail]= useState("")
  return (
    <div>
      <form>
        <h3>Login Form</h3>
        <input type='text' placeholder='Enter Name' name={name}/>
        <input type='text' placeholder='Enter Age' name={age}/>
        <input type='text' placeholder='Enter Email' name={email}/>

      </form>
      
    </div>
  )
}

export default Form
