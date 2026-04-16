import React from 'react'
import { useState } from 'react'
const Counter = () => {
    const [count,setCount]= useState(0)
    
    const increase = () => { setCount(count + 1 )}
    const Decrease = () => { setCount(count - 1 )}
  return (
    <div>
        <h2>Count: {count}</h2>
        <button className='border rounded[8px] p-2' onClick={increase}>Increase</button>
        <button className='border rounded[8px] p-2' onClick={Decrease}>Decrease</button>
    </div>
  )
}

export default Counter