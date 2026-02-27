//Without a Key

// import React from 'react'

// const Array2 = () => {
//   const arr = [10,20,30,40,50];
//   let res = arr.map((element)=>{
//     return <p>{element}</p>
//   })
//   return (
//     <div>
//       <p>{res}</p>
//     </div>
//   )
// }

// export default Array2

//With a Key
// import React from 'react'

// const Array2 = () => {
//   const arr = [10,20,30,40,50]
//   let res = arr.map((element, i)=>{
//     return <div key={i}>
//       <p>{element}</p>
//     </div>
//   })
//   return (
//     <div>
//       {res}
//     </div>
//   )
// }

// export default Array2

//By using tamplate litral / List Randering Using key
import React from 'react'

const Array2 = () => {
  let arr = [10,20,30,40,50];
  let res = arr.map((element , i)=>{
    let keyValue = `${element}-${i}`;
    return (
      <div key={keyValue}>
         <p>{keyValue}:<span>{element}</span></p>
      </div>
    )
  })
  return (
    <div>
      {res}
    </div>
  )
}

export default Array2






//Array Methods in React
// 1. .map()

// import React from "react";

// const Array2 = () => {
//   const number = [10, 20, 30, 40, 50];
//   return (
//     <div>
//       {number.map((num) => {
//         return num * 2;
//       })}
//     </div>
//   );
// };

// export default Array2;



// //Array of Object
// import React from "react";

// const Array2 = () => {
//   const users = [
//     {
//       id: 1,
//       name: "Nitish",
//       age: 21,
//     },
//     {
//       id: 2,
//       name: "Vikal",
//       age: 21,
//     },
//     {
//       id: 3,
//       name: "Amit",
//       age: 21,
//     },
//     {
//       id: 4,
//       name: "Harry Potter",
//       age: 21,
//     },
//   ];
//   return (
//     <div>
//       {users.map((user) => {
//         return <div key={user.id}>
//             <>{user.id}</>
//           <>{user.name}</>
//           <>{user.age}</>
//         </div>;
//       })}
//     </div>
//   );
// };

// export default Array2;

// import React from "react";

// const Array2 = () => {
//   const fruits = ["Apple", "Mango", "Banana"];
//   return (
//     <div>
//       {fruits.map((fruits, index) => (
//         <p key={index}>{fruits}</p>
//       ))}
//     </div>
//   );
// };

// export default Array2;
