import { Suspense } from "react";
import { connection } from "next/server";

async function CurrentTime() {
  await connection();
  const currentTime = new Date().toLocaleTimeString();

  return (
    <h2 className="text-4xl font-bold text-blue-600">
      {currentTime}
    </h2>
  );
}

export default function SSRPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="rounded-xl bg-white p-10 text-center shadow-lg">
        <h1 className="mb-4 text-3xl font-bold text-gray-800">
          Server Side Rendering
        </h1>

        <p className="mb-3 text-gray-500">Current Server Time:</p>

        <Suspense fallback={<p className="text-gray-500">Loading...</p>}>
          <CurrentTime />
        </Suspense>
      </div>
    </div>
  );
}