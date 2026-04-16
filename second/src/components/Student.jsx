import React, { useState } from 'react'

const Student = () => {
    const [student,setStudent]= useState({
        name:"Nouman",
        grade:"A",
        city:"Peshawar"
    })
        const changeName = () => {
        setStudent({ ...student, name: "Nouman Ahmad" })
    }
  return (
    <div>
        <h2>Name: {student.name}</h2>
        <h2>Grade: {student.grade}</h2>
        <h2>Grade: {student.city}</h2>
      <button onClick={changeName}>Change Name</button>
    </div>
  )
}

export default Student