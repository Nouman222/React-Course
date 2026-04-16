import React, { useState } from 'react'

const ToggleText = () => {
 const [isVisible, setIsVisible] = useState(false)
  return (
<>
    {
        isVisible && <div className=''>ToggleText</div>
    }
    <button onClick={ ()=> setIsVisible(!isVisible) } > 
    {
        isVisible ? "Hide":"Show"
    }
      </button>

</>
  )
}

export default ToggleText