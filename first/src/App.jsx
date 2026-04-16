import React from 'react'
import Hello from './components/Hello'
import By from './components/By'
import Button from './components/Button'

const App = () => {

  const click = ()=> alert("Button clicked")
  const thanks = ()=> alert("Button clicked thanks to learn")
  
  
  return (
   <>
     {/* <h1>React JS</h1> */}
     {/* <Hello /> */}
     {/* <By/> */}
     <Button lable="BTN" handleClick={click} />
     <Button lable="Thanks" handleClick={thanks} />

    </>
  )
}

export default App