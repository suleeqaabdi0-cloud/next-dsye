export const dynamic = "force-static";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-6">

      <div className="max-w-xl rounded-xl bg-white p-10 text-center shadow-lg">

        <h1 className="mb-5 text-4xl font-bold text-blue-600">
          About Us
        </h1>

        <p className="text-lg leading-8 text-gray-600">
          Welcome to our website. We are dedicated to
          providing high-quality services and the best
          experience for our customers.
        </p>

      </div>
    </div>
  );
}