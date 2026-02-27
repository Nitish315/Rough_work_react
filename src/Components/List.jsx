//List Randering On Object

// import React from "react";
// const obj = {
//   Name: "Nitish Singh",
//   Age: 21,
//   RollNo: 2337721,
// };
// let res = Object.entries(obj).map(([k,v])=>{
//     return <React.Fragment key={k}>
//         <p>{k}:{v}</p>
//     </React.Fragment>
// })
// const List = () => {
//   return <div>
//     {res}
//   </div>;
// };

// export default List;

//List Randering on Multiple Objects
import React from 'react'

const List = () => {
    const obj =[
        {
            Name:"Nitish Singh",
            Age:21,
            RollNumber:2337721
        },
        {
            Name:"Navneet Singh",
            Age:21,
            RollNumber:2337718
        },
        {
            Name:"Ishan Khanna",
            Age:21,
            RollNumber:2236820
        },
        {
            Name:"Kabir Verma",
            Age:21,
            RollNumber:2236835
        }
    ]
    let res = obj.map((entries, i)=>{
        return <React.Fragment key={i}>
            <p>Name = {entries.Name}</p>
            <p>Age = {entries.Age}</p>
            <p>RollNumber = {entries.RollNumber}</p>
        </React.Fragment>
    })
  return (
    <div>
      {res}
    </div>
  )
}

export default List


