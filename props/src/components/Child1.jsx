import React from 'react'
import './Child1.css';
const Child1 = (prop) => {
  return (
    <div className='card'>
        <h3>Name:  {prop.name}</h3>
        <p>Age:  {prop.age}</p>
        <p>Country:  {prop.country}</p>

    </div>
  )
}

export default Child1