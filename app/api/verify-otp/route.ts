import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { otpStore } from "../send-Otp/route";
import { connectDB } from "../../lib/mongodb";
import User from "../../models/User";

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
    /*
     if 
    */

    if (storedOtp !== otp) {
      return NextResponse.json({ error: "Invalid OTP" }, { status: 400 });
    }

    await connectDB();
    const user = await User.findOne({ email }).select("-password");

    if (!user) {
      return NextResponse.json({ error: "User does not exist" }, { status: 404 });
    }

    // ✔ FIX: Token should include USER ID
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET!,
      { expiresIn: "1h" }
    );

    delete otpStore[email];

    return NextResponse.json({
      success: true,
      token,
      user
    });

  } catch (error) {
    console.error("Error verifying OTP:", error);
    return NextResponse.json({ error: "Failed to verify OTP" }, { status: 500 });
  }
}

