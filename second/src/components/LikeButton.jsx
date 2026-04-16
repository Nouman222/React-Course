import React, { useState } from 'react'

const LikeButton = () => {
    const [isLike,setIsLike]= useState(false)
    
  return (
    <div>
        <button onClick={()=> setIsLike(!isLike)}>{isLike ? <h3 style={{color:'blue'}}>Like</h3>:<h3 style={{color:'black'}}>Like</h3>}</button>
    </div>
  )
}

export default LikeButton