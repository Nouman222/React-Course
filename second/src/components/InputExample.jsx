import React, { useState } from 'react'

const InputExample = () => {
    const [name,setName] = useState("")
   
  return (
    <div>
        <input type="text" value={name} onChange={(e) => 
        setName(e.target.value) 
    } placeholder='write your Name...' />
        <h2>Hello {name || "Guest"} </h2>
    </div>
  )
}

export default InputExample