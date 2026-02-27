import React from "react";
import Child1 from "./Child1";
import Drilling from "./Drilling";

const Parent = () => {
  const students = {
    name: "Nitish Singh",
    age: 21,
    tech: "MERN",
  };
  return (
    <div>
      <Drilling.Provider value={students}>
        <Child1/>
      </Drilling.Provider>
    </div>
  );
};

export default Parent;
