import React from 'react'

const Array = (props) => {
  return (
    <div>
      <p>Name Of Student = {props.name}</p>
      <p>Age Of Student = {props.age}</p>
      <p>Section Of Student = {props.section}</p>
      <p>Age Of Student = {props.RollNumber}</p>
      <p>Field Of Student = {props.Field}</p>
    </div>
  )
}

export default Array

// const Array = ({name , age , section,RollNumber}) => {
//   return (
//     <div>
//       <p>Name Of Student = {name}</p>
//       <p>Age Of Student = {age}</p>
//       <p>Section Of Student = {section}</p>
//       <p>Age Of Student = {RollNumber}</p>
//     </div>
//   )
// }

// export default Array
