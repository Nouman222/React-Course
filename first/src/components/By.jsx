import React from "react";

const By = () => {
  // const myName = "Nouman";
  //  const byStyle={
  // fontSize: "25px",
  // color:"blue",
  // backgroundColor:"green"
  // }

  // const user = {firstName:"Jogn",lastName:"ki",age:28}
  const users = [
    { firstName: "Jogn", lastName: "ki", age: 48 },
    { firstName: "srgn", lastName: "ui", age: 18 },
    { firstName: "zogn", lastName: "ygi", age: 50 },
    { firstName: "yogn", lastName: "hvf", age: 98 },
  ];
  const fullName = (user) => user.firstName + "" + user.lastName;

  return (
    <>
      {/* <h2 style={{ fontSize: "25px", color: "blue", backgroundColor: "red" }}>
        By {myName}
      </h2> */}
      {/* <h2>
        By {myName}
      </h2> */}
      {/* <p>FirstName: {user.firstName}</p>
      <p> LastName: {user.lastName}</p>
      <p> Age: {user.age}</p> */}
      <div>
        <h2>User Details</h2>
        <ul>
          {users.map((user, index) => (
            <li key={index}> 
              {fullName(user)} is {user.age} years old
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default By;
