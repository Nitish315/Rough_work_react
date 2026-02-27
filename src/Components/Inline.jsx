import React from 'react'
import Array from './Array'

const Inline = () => {
    const username = "Nitish Singh"
    const userage = 21;
    const section = "C"
    const RollNumber = 2337721
    const Field = "Computer Science and Engineering"
  return (
    <div>
      <Array name={username} age={userage} section={section} RollNumber={RollNumber} Field={Field}/>
    </div>
  )
}

export default Inline
