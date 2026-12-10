import React from 'react'
import './Child.css'
const Child = ({name,age,country}) => {
  return (
    <div className='card'>
        <p>{name}</p>
        <p>{age}</p>
        <p>{country}</p>
    </div>
  )
}

export default Child