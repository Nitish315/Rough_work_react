import React from 'react'
import Array from './Array'

const Inline = () => {
    const username = "Nitish"
    const userage = 21;
    const section = "C"
    const RollNumber = 2337721
  return (
    <div>
      <Array name={username} age={userage} section={section} RollNumber={RollNumber}/>
    </div>
  )
}

export default Inline
