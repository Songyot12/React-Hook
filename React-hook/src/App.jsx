import React from 'react'
import Counter from "./components/Counter";     
import NameInput from "./components/Nameinput"; 
import Clock from "./components/Clock";         

const App = () => {
  return (
    <div>
      <Counter />
      <hr /> 
      <NameInput />
      <hr />
      <Clock />
    </div>
  )
}

export default App