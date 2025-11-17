import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { otpStore } from "../send-Otp/route"; // Import same in-memory OTP store

export async function POST(req: Request) {
  try {
    const { email, otp } = await req.json();

    if (!email || !otp) {
      return NextResponse.json({ error: "Email and OTP are required" }, { status: 400 });
    }

    const storedOtp = otpStore[email];

    if (!storedOtp) {
      return NextResponse.json({ error: "OTP expired or not sent" }, { status: 400 });
    }

    if (storedOtp !== otp) {
      return NextResponse.json({ error: "Invalid OTP" }, { status: 400 });
    }

    // Generate JWT token on successful OTP verification
    const token = jwt.sign({ email }, process.env.JWT_SECRET!, { expiresIn: "1h" });

    // Clear OTP after verification
    delete otpStore[email];

    return NextResponse.json({ success: true, token });
  } catch (error) {
    console.error("Error verifying OTP:", error);
    return NextResponse.json({ error: "Failed to verify OTP" }, { status: 500 });
  }
}

