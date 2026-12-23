"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState<number>(0);

  return (
    <div className="rounded-xl bg-white p-8 text-center shadow-lg">

      <h1 className="mb-4 text-2xl font-bold text-gray-800">
        Counter App
      </h1>

      <p className="mb-6 text-5xl font-bold text-blue-600">
        {count}
      </p>

      <div className="flex justify-center gap-3">

        <button
          onClick={() => setCount(count + 1)}
          className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Increment +
        </button>

        <button
          onClick={() => setCount(count - 1)}
          className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700"
        >
          Decrement -
        </button>

        <button
          onClick={() => setCount(0)}
          className="rounded-lg bg-gray-600 px-6 py-3 font-semibold text-white hover:bg-gray-700"
        >
          Reset
        </button>

      </div>
    </div>
  );
}