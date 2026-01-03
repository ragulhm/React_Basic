import React, { useState } from "react";
import Display from "./Display";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      {/* Display component shows only the count */}
      <Display value={count} />

      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default Counter;
