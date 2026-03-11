"use client";

import { useState } from "react";

export default function CounterButton() {
  // const { count, handleIncrement, handleDecrement } = useCounter(
  //   counterId,
  //   initialCount,
  // );

  const [count, setCount] = useState(0);
  return (
    <div className="space-x-4">
      <button
        onClick={() => {
          setCount((prev) => prev - 1);
        }}
      >
        −
      </button>
      <strong>{count}</strong>
      <button
        onClick={() => {
          setCount((prev) => prev + 1);
        }}
      >
        +
      </button>
    </div>
  );
}
