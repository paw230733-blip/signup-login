/*
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    console.log("📩 Received email:", email);

    // ✅ Check if email exists
    if (!email) {
      return NextResponse.json(
        { error: "Email is missing" },
        { status: 400 }
      );
    }

    // ✅ Generate JWT
    const token = jwt.sign({ email }, process.env.JWT_SECRET!, {
      expiresIn: "1h",
    });

    return NextResponse.json({ token });
  } catch (error) {
    console.error("JWT Error:", error);
    return NextResponse.json({ error: "Failed to verify OTP" }, { status: 500 });
  }
}
*/



import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

let tempOTPs: Record<string, string> = {}; // if using in-memory store from send-otp

export async function POST(req: Request) {
  try {
    const { email, otp } = await req.json();

    // check against your server-side store (tempOTPs or DB)
    if (!otp || !email) return NextResponse.json({ error: "Missing email or otp" }, { status: 400 });

    // Example: tempOTPs[email] must match otp
    if (!tempOTPs[email] || tempOTPs[email] !== otp) {
      console.log("Server: invalid otp", { email, otp, expected: tempOTPs[email] });
      console.log("  this is otp", otp);
      
      return NextResponse.json({ error: "Invalid OTP"}, { status: 400 });
    }

    delete tempOTPs[email];

    const token = jwt.sign({ email }, process.env.JWT_SECRET || "devsecret", { expiresIn: "1h" });
    return NextResponse.json({ token });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Verification failed" }, { status: 500 });
  }
}
