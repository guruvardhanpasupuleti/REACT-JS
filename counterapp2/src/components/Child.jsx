import React from 'react'

const Child = (prop) => {
    function increase()
    {
        prop.counter(prop.count+1);
    }
    function decrease()
    {
        prop.counter(prop.count-1);
    }
  return (
    <div>
        <button onClick={increase}>Increase</button>
        <button onClick={decrease}>Decrease</button>
    </div>
  )
}

export default Child