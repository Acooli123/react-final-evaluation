import { useState, useEffect } from "react";

function Counter() {
  // 1. Track a numeric count starting at 0
  const [count, setCount] = useState(0);

  // 3. Update the document title whenever count changes
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  // Increment the count by 1
  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };

  // Decrement the count by 1, but never below 0
  const handleDecrement = () => {
    setCount((prev) => (prev > 0 ? prev - 1 : 0));
  };

  // Reset the count back to 0
  const handleReset = () => {
    setCount(0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Counter</h1>

      {/* 2. Render the current count */}
      <h2>Current Count: {count}</h2>

      {/* Buttons */}
      <button onClick={handleIncrement}>Increment</button>{" "}
      <button onClick={handleDecrement} disabled={count === 0}>
        Decrement
      </button>{" "}
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default Counter;
