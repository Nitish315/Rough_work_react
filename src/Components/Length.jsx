import React, { useState } from 'react'

const Length = () => {
    const [len, setLen] = useState(0)
    let text = "Nitish Singh";

    const getLen = ()=>{
        setLen(text.length)
    }
  return (
    <div>
      <p>String : {text}</p>
      <button onClick={getLen}>Get Length</button>
      <p>Length of String : {len}</p>
    </div>
  )
}

export default Length
