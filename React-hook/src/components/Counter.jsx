import React, { useState } from 'react';

const Counter = () => {
  
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <h2>Count number</h2>
        
        <p>Amount now: {count}</p>
        <button onClick={() => setCount(count + 1)}>Add</button>
         <button onClick={() => setCount(count - 1)}>Minus</button>
      </div>
    </>
  );
};

export default Counter;