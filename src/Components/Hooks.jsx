import React, { useState } from 'react'

const Hooks = () => {
  const [obj, setObj] = useState([
    {name:"Nitish Singh" , Roll: 2337721, Section:"C"},
    {name:"Navneet Singh" , Roll: 2337718, Section:"C"},
    {name:"Kabir Verma" , Roll: 2236835, Section:"C"}
  ])
  const addobj = ()=>{
    setObj((prev) => [
      ...prev,({name:"FirezDudes", Roll:2337721 , Section:"C"})
    ])
  }
  let res = obj.map((element)=>{
    let keyValue = element.Roll;
    return(
    <ul key={keyValue}>
      
        <>{Object.entries(element).map(([k,v])=>{
            let keyValue1 =k;

            return(<ul key={keyValue1}><li>{k}:{v}</li></ul>)
        })}</>
    </ul>)
  })
  return (
    <div>
      <button onClick={addobj}>Click</button>
      <div>{res}</div>
    </div>
  )
}

export default Hooks





//Object in Ustate
// import React, { useState } from "react";

// const Hooks = () => {
//   const [obj, setobj] = useState([
//     { id: 1, name: "Nitish singh", Roll_No: 2337721 },
//     { id: 2, name: "Navneet singh", Roll_No: 2337718 },
//     { id: 3, name: "Ishan Khanna", Roll_No: 2236820 },
//   ]);
//   const addobj = ()=>{
//    setobj((prev) => [
//       ...prev,({ id: Date.now(), name: "Ashish", Roll_No: 2266587 }),
//     ]);
//   }
//   let res = obj.map((element) => {
//     let keyValue = element.id;
//     return(
//         <ul key={keyValue}>
//             <li> {keyValue}:{JSON.stringify(element)}</li>
//             <>{Object.entries(element).map(([k,v])=>{
//                 let keyValue1 = k;
//                 return(
//                     <ul key={keyValue1}>
//                         <li>{k}:{v}</li>
//                     </ul>
//                 )
//             })}</>
//         </ul>
//     )
//   });
//   return (
//   <div>
//      <button onClick={addobj}>Click</button>
//     <div>{res}</div>
//     </div>
//   )
// };

// export default Hooks;

// import React, { useState } from 'react'
// // using previous
// const Hooks = () => {
//   const [state, setState] = useState(0);
//   const handler = ()=>{
//     setState(prev => prev+1);
//   }
//   return (
//     <div>
//       <p>Count : {state}</p>
//       <button onClick={handlerq}>Click Me</button>
//     </div>
//   )
// }

// export default Hooks

// import React, { useState } from 'react'

// const Hooks = () => {
//   const [state, setState] = useState(0);
//   const handler = ()=>{
//     setState(state + 1);
//   }
//   return (
//     <div>
//       <p>count:{state}</p>
//       <button onClick={handler}> Click Me</button>
//     </div>
//   )
// }

// export default Hooks

// import React, { useState } from 'react'

// const hooks = () => {
//     const [count, SetCount] = useState(0);
//   return (
//     <div>
//       <div>The Count is {count}</div>
//       <button onClick={()=>{SetCount(count +1)}}>Increase Count</button>
//     </div>
//   )
// }

// export default hooks
