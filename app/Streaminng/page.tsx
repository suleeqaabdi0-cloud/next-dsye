import { Suspense } from "react";

async function SlowComponent() {
  await new Promise((resolve) => setTimeout(resolve, 3000));

  return (
    <div className="rounded-xl bg-white p-8 text-center shadow">
      <h2 className="text-xl font-bold text-gray-800">Content loaded</h2>
      <p className="mt-2 text-gray-600">
        The slow component has finished loading.
      </p>
    </div>
  );
}

export default function StreamingPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">

      <div className="mx-auto max-w-2xl">

        <h1 className="mb-8 text-center text-3xl font-bold text-gray-800">
          Streaming Exercise
        </h1>

        <Suspense
          fallback={
            <div className="rounded-xl bg-yellow-100 p-8 text-center">

              <h2 className="text-xl font-bold text-yellow-700">
                Loading...
              </h2>

              <p className="mt-2 text-gray-600">
                Please wait 3 seconds.
              </p>

            </div>
          }
        >

          <SlowComponent />

        </Suspense>

      </div>
    </main>
  );
}