import React, { useState } from 'react'
import './App.css'
const App = () => {
  const [count ,setCount] = useState(0);
  function increment()
  {    
    setCount(count+1);
  }
  function decrement()
  {
    setCount(count-1);
  }
  return (
    <div className='card'>
      <h1>Counter App</h1>
      <h1>{count}</h1>
      <div className='btns'>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      </div>
    </div>
  )
}

export default App