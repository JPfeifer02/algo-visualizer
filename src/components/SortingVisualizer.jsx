import React, { useState, useEffect } from "react";
import "./SortingVisualizer.css";

const SortingVisualizer = () => {
  const [array, setArray] = useState([]);

  // Generate random array on mount
  useEffect(() => {
    resetArray();
  }, []);

  const resetArray = () => {
    const arr = Array.from({ length: 30 }, () => Math.floor(Math.random() * 100) + 5);
    setArray(arr);
  };

  const bubbleSort = async () => {
    let arr = [...array];
    for (let i = 0; i < arr.length - 1; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          setArray([...arr]);
          await new Promise((resolve) => setTimeout(resolve, 50));
        }
      }
    }
  };

  return (
    <div className="visualizer">
      <h1>Bubble Sort Visualizer</h1>
      <div className="bar-container">
        {array.map((value, idx) => (
          <div
            key={idx}
            className="bar"
            style={{ height: `${value * 3}px` }}
          ></div>
        ))}
      </div>
      <div className="controls">
        <button onClick={resetArray}>Reset Array</button>
        <button onClick={bubbleSort}>Start Sort</button>
      </div>
    </div>
  );
};

export default SortingVisualizer;
