import React from 'react'

const Arrowfunction = () => {
    const name = ["Nitish Singh", "Vikas","Amit","Harry Potter"];

  return (
    <div>
      {name.map((std)=>{
        return <h1>{std}</h1>
      })}
    </div>
  )
}

export default Arrowfunction
