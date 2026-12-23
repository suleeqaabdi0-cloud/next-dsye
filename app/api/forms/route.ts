
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Exercise 1: Email Form
    if (body.type === "email") {
      const { email } = body;

      if (!email) {
        return NextResponse.json(
          { message: "Email is required!" },
          { status: 400 }
        );
      }

      console.log("User Email:", email);

      return NextResponse.json({
        message: "Thanks for submitting!",
      });
    }

    // Exercise 2: Password Validation
    if (body.type === "password") {
      const { password } = body;

      if (!password || password.length < 6) {
        return NextResponse.json(
          { message: "Password must be at least 6 characters!" },
          { status: 400 }
        );
      }

      return NextResponse.json({
        message: "Password submitted successfully!",
      });
    }

    // Exercise 3: Full Name Greeting
    if (body.type === "name") {
      const { firstName, lastName } = body;

      if (!firstName || !lastName) {
        return NextResponse.json(
          { message: "Both names are required!" },
          { status: 400 }
        );
      }

      return NextResponse.json({
        message: `Hello, ${firstName} ${lastName}!`,
      });
    }

    return NextResponse.json(
      { message: "Invalid form type!" },
      { status: 400 }
    );
  } catch {
    return NextResponse.json(
      { message: "Something went wrong!" },
      { status: 500 }
    );
  }
}
