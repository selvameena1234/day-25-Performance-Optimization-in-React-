import React, { useState, useMemo, useCallback } from "react";

/*
========================================
1. INTRODUCTION (Concept)
Performance optimization avoids unnecessary re-renders
and improves speed and responsiveness.
========================================
*/

/*
========================================
4 & 5. React.memo (Basic + Props)
========================================
*/
const Child = React.memo(({ value, onClick }) => {
  console.log("🔁 Child Rendered");

  return (
    <div style={{ border: "1px solid gray", padding: "10px" }}>
      <h3>Child Component</h3>
      <p>Memo Value: {value}</p>
      <button onClick={onClick}>Child Button</button>
    </div>
  );
});

/*
========================================
12. Pure Function
========================================
*/
const multiply = (num) => num * 2; // Pure function

const App = () => {
  /*
  ========================================
  STATES
  ========================================
  */
  const [count, setCount] = useState(0);
  const [other, setOther] = useState(0);

  /*
  ========================================
  6 & 7. useMemo (Expensive Calculation)
  ========================================
  */
  const expensiveCalculation = (num) => {
    console.log("💡 Expensive Calculation Running...");
    let result = 0;
    for (let i = 0; i < 50000000; i++) {
      result += num;
    }
    return result;
  };

  const memoValue = useMemo(() => {
    return expensiveCalculation(count);
  }, [count]); // Runs only when count changes

  /*
  ========================================
  8 & 9. useCallback
  ========================================
  */
  const handleClick = useCallback(() => {
    console.log("✅ Child Button Clicked");
  }, []);

  /*
  ========================================
  10. Avoid Inline Functions
  ========================================
  */
  const incrementCount = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  const incrementOther = useCallback(() => {
    setOther((prev) => prev + 1);
  }, []);

  /*
  ========================================
  13. Combine All Optimizations
  ========================================
  */
  const finalValue = useMemo(() => {
    return multiply(count);
  }, [count]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>🚀 React Performance Optimization (Tasks 1–13)</h1>

      {/* ========================================
          2 & 3 & 11 → Use React DevTools Profiler
          (Instructions only)
         ======================================== */}
      <p>
        👉 Open React DevTools → Profiler → Record renders to analyze performance
      </p>

      <hr />

      {/* COUNT STATE */}
      <h2>Count: {count}</h2>
      <button onClick={incrementCount}>Increment Count</button>

      {/* OTHER STATE */}
      <h2>Other: {other}</h2>
      <button onClick={incrementOther}>Increment Other</button>

      <hr />

      {/* DISPLAY VALUES */}
      <h3>Expensive Value (useMemo): {memoValue}</h3>
      <h3>Pure Function Value: {finalValue}</h3>

      <hr />

      {/* CHILD COMPONENT */}
      <Child value={memoValue} onClick={handleClick} />
    </div>
  );
};

export default App;