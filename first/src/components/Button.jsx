import React from 'react'

const Button = ({lable,handleClick}) => {
  return (
    <>
    <button className='border rounded-[5px] p-2 m-2 w-[100px] font-bold bg-black text-white' onClick={handleClick}>{lable}</button>
    
    </>
  )
}

export default Button