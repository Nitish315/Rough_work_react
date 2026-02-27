import React, { useRef, useState } from "react";

const Hook1 = () => {
  const [str, setStr] = useState("JavaScript");
  const [upper, setUpper] = useState(0);

  const initial = useRef(str);

  const handleUpper = () => {
    setUpper((prev) => {
      return (prev + 1) % 3;
    });

    if (upper === 0) {
      return setStr(initial.current.toUpperCase());
    } else if (upper === 1) {
      return setStr(initial.current.toLowerCase());
    } else {
      return setStr(initial.current);
    }
  };

  return <div>
    <p>{str}</p>
    <button onClick={handleUpper}>Click</button>
  </div>;
};

export default Hook1;
