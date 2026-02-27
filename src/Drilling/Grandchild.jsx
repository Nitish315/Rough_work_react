import React, { useContext } from 'react'
import Drilling from './Drilling'

const Grandchild = () => {
    const user = useContext(Drilling)
  return (
    <div>
      <p>User Name = {user.name}</p>
      <p>User Age = {user.age}</p>
      <p>User Tech = {user.tech}</p>
    </div>
  )
}

export default Grandchild
