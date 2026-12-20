export default async function SlowComponent() {

  await new Promise((resolve) =>
    setTimeout(resolve, 3000)
  );

  return (
    <div className="rounded-xl bg-green-100 p-8 text-center">

      <h2 className="text-2xl font-bold text-green-700">
        Data Loaded Successfully!
      </h2>

      <p className="mt-3 text-gray-600">
        This component took 3 seconds to load.
      </p>

    </div>
  );
}