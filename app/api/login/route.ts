 import { NextResponse } from "next/server";
import { connectDB } from "../../lib/mongodb";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../../models/User";

/*
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  department: String,
  phoneNo: String,
  role: String
});

const User = mongoose.models.User || mongoose.model("User", userSchema);
*/
export async function POST(req: Request) {
  try {
    await connectDB();

    const { email, password } = await req.json();

    const user = await User.findOne({ email });

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: "1h" }
    );

    // ✔ Send full user (except password)
    const cleanUser = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      department: user.department,
      phoneNo: user.phoneNo,
      role: user.role,
    };

    return NextResponse.json({
      success: true,
      token,
      user: cleanUser
    });

  } catch (error) {
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

/*
import { NextResponse } from "next/server";
import { connectDB } from "../../lib/mongodb";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
});

const User = mongoose.models.User || mongoose.model("User", userSchema);

export async function POST(req: Request) {
  try {
    await connectDB();

    const { email, password } = await req.json();

    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
    }

    // Create token
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: "1h" }
    );

    // 🟢 FIX: Mongoose object cannot be returned directly
    const cleanUser = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
    };

    return NextResponse.json({
      success: true,
      token,
      user: cleanUser, // 🟢 Now frontend gets clean usable data
    });

  } catch (error) {
    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}
*/