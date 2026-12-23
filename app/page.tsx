
"use client";

// @ts-expect-error React type declarations are unavailable in this project.
import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const [emailMessage, setEmailMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [nameMessage, setNameMessage] = useState("");

  async function submitForm(
    type: string,
    data: object,
    setMessage: (message: string) => void
  ) {
    setMessage("Submitting...");

    try {
      const response = await fetch("/api/forms", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ type, ...data }),
      });

      const result = await response.json();

      setMessage(result.message);
    } catch {
      setMessage("Something went wrong!");
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-xl space-y-8">

        <h1 className="text-center text-3xl font-bold text-gray-800">
          Next.js Form Exercises
        </h1>

        {/* Exercise 1: Basic Form */}
        <section className="rounded-xl bg-white p-6 shadow-md">
          <h2 className="mb-4 text-xl font-bold">
            1. Basic Form
          </h2>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitForm("email", { email }, setEmailMessage);
            }}
            className="space-y-4"
          >
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
            />

            <button className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700">
              Submit Email
            </button>
          </form>

          <p className="mt-3 text-green-600">
            {emailMessage}
          </p>
        </section>

        {/* Exercise 2: Required Field */}
        <section className="rounded-xl bg-white p-6 shadow-md">
          <h2 className="mb-4 text-xl font-bold">
            2. Required Password
          </h2>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitForm(
                "password",
                { password },
                setPasswordMessage
              );
            }}
            className="space-y-4"
          >
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
            />

            <button className="w-full rounded-lg bg-purple-600 p-3 font-semibold text-white hover:bg-purple-700">
              Submit Password
            </button>
          </form>

          <p className="mt-3 text-red-600">
            {passwordMessage}
          </p>
        </section>

        {/* Exercise 3: Full Name Greeting */}
        <section className="rounded-xl bg-white p-6 shadow-md">
          <h2 className="mb-4 text-xl font-bold">
            3. Full Name Greeting
          </h2>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitForm(
                "name",
                { firstName, lastName },
                setNameMessage
              );
            }}
            className="space-y-4"
          >
            <input
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
              className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
            />

            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
              className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
            />

            <button className="w-full rounded-lg bg-green-600 p-3 font-semibold text-white hover:bg-green-700">
              Submit Name
            </button>
          </form>

          <p className="mt-3 font-semibold text-green-600">
            {nameMessage}
          </p>
        </section>

      </div>
    </main>
  );
}
