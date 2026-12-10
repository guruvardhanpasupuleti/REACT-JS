import React from 'react'
import './App.css'
import Child from './components/Child.jsx';
import Child1 from './components/Child1.jsx';
const App = () => {
  const name = "Guru Vardhan";
  const age = 21;
  const country = "India";
  return (
    <div>
      <Child name={name} age = {age} country={country}/>
      <Child name={"guru"} age={19} country={"India"}  />
      <Child1 name={"vardhan"} age={19} country={"India"}/>
    </div>
  )
}

export default App