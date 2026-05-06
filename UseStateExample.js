import { useState } from "react";

function UseStateExample() {
  const [count, setCount] = useState(0); // state variable

  // function to increase count
  function increaseCount() {
    setCount(count + 1);
  }

  return (
    <div>
      <h3>Count: {count}</h3>

      <button onClick={increaseCount}>
        Increase
      </button>
    </div>
  );
}

export default UseStateExample;