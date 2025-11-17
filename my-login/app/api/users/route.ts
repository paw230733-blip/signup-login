// app/api/users/route.ts
import { NextResponse } from "next/server";
import { connectDB } from "../../lib/mongodb";
import User from "../../models/Users";



export async function POST(req: Request) {
  try {
    const { name, department, emailId, password, phoneNo } = await req.json();

    await connectDB();
    const existing = await User.findOne({ emailId });
    if (existing) {
      return NextResponse.json({ success: false, message: "User already exists" }, { status: 400 });
    }

    const newUser = await User.create({ name, department, emailId, password, phoneNo });

    return NextResponse.json({ success: true, user: newUser });
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}

export async function GET() {
  await connectDB();
  const users = await User.find();
  return NextResponse.json(users);
}

