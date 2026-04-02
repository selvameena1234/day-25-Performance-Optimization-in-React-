import React, { useState, useMemo, useCallback } from "react";

/* ================================
   Mini Project 2: Memoized Button
================================ */
const Button = React.memo(({ onClick }) => {
  console.log("🔁 Button Rendered");
  return <button onClick={onClick}>Increment</button>;
});

/* ================================
   Mini Project 3: Suggestions
================================ */
const Suggestions = React.memo(({ results }) => {
  console.log("🔍 Suggestions Rendered");
  return (
    <ul>
      {results.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
});

const App = () => {
  /* ================================
     1. List Filtering (useMemo)
  ================================= */
  const [filter, setFilter] = useState("");
  const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

  const filteredFruits = useMemo(() => {
    console.log("📌 Filtering...");
    return fruits.filter((f) =>
      f.toLowerCase().includes(filter.toLowerCase())
    );
  }, [filter]);

  /* ================================
     2. Counter + Memo Button
  ================================= */
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  /* ================================
     3. Search Suggestion (useMemo)
  ================================= */
  const [query, setQuery] = useState("");
  const tech = ["React", "Redux", "JavaScript", "Node", "MongoDB"];

  const results = useMemo(() => {
    console.log("🔍 Searching...");
    return tech.filter((item) =>
      item.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  /* ================================
     4. Expensive Calculation (useMemo)
  ================================= */
  const [num, setNum] = useState(0);

  const heavyCalc = (n) => {
    console.log("💡 Calculating...");
    let total = 0;
    for (let i = 0; i < 30000000; i++) {
      total += n;
    }
    return total;
  };

  const result = useMemo(() => heavyCalc(num), [num]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>🚀 4 Mini Projects (One File)</h1>

      {/* 1. List Filtering */}
      <h2>1️⃣ List Filtering</h2>
      <input
        placeholder="Search fruits..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
      <ul>
        {filteredFruits.map((f, i) => (
          <li key={i}>{f}</li>
        ))}
      </ul>

      <hr />

      {/* 2. Counter */}
      <h2>2️⃣ Counter</h2>
      <p>Count: {count}</p>
      <Button onClick={increment} />

      <hr />

      {/* 3. Search Suggestion */}
      <h2>3️⃣ Search Suggestion</h2>
      <input
        placeholder="Search tech..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <Suggestions results={results} />

      <hr />

      {/* 4. Expensive Calculation */}
      <h2>4️⃣ Expensive Calculation</h2>
      <input
        type="number"
        value={num}
        onChange={(e) => setNum(Number(e.target.value))}
      />
      <p>Result: {result}</p>
    </div>
  );
};

export default App;