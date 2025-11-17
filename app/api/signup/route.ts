import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import User from "../../models/User";
import { connectDB } from "../../lib/mongodb";

export async function POST(req: Request) {
  await connectDB();
  const { name, email, password, department, phoneNo } = await req.json();

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return NextResponse.json({ error: "User already exists!" }, { status: 400 });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = new User({ name, email, password: hashedPassword, department, phoneNo });
  await newUser.save();
  /*  

  */

  return NextResponse.json({ success: true, message: "User registered successfully!" });
}
