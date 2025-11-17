import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connectDB } from "../../lib/mongodb";
import User from "../../models/Users";
import nodemailer from "nodemailer";
export async function POST(req: Request) {
  await connectDB();

  try {
    const { name, department, emailId, password, phoneNo } = await req.json();

    const existing = await User.findOne({ emailId });
    if (existing) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    const user = new User({ name, department, emailId, password, phoneNo, otp });
    await user.save();

    // send OTP email
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: emailId,
      subject: "Your OTP Code",
      text: `Your OTP is ${otp}`,
    });

    return NextResponse.json({ success: true, message: "OTP sent to email." });
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}