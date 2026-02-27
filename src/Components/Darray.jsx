import React, { useState } from 'react'

const Darray = () => {
    const[state, setState] = useState([10,20,30,40,50])
    const addnumber = ()=>{
        setState((prev) =>{
            [...prev,60]
        })
    }
  return (
    <div>
      <p>Simple Array : {state}</p>
      <button onClick={addnumber}>Click</button>
    </div>
  )
}

export default Darray
