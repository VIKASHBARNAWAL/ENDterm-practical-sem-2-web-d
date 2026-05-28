import React, { useState } from 'react';
import './count.css'; // This links your styles

export default function Count() {
  const [count, setCount] = useState(0);

  return (
    {/*<div className="counter-container">
      <h3>Counter Value: {count}</h3>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>*/}
  );
}