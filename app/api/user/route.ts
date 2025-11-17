import { NextResponse } from "next/server";
import User from "../../models/User";
import { connectDB } from "../../lib/mongodb";

export async function GET() {
  try {
    await connectDB();

    const users = await User.find().select("-password");

    return NextResponse.json({
      success: true,
      users,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to fetch users" },
      { status: 500 }
    );
  }
}




/*
import { NextResponse } from "next/server";
import { connectDB } from "../../lib/mongodb";
import User from "../../models/User"; // user model import karo

export async function GET() {
  try {
    await connectDB(); // database connect
    const users = await User.find(); // saare users fetch
    return NextResponse.json({ success: true, users });
  } catch (error) {
    console.error("Error fetching users:", error);
    return NextResponse.json({ success: false, message: "Failed to fetch users" }, { status: 500 });
  }
}*/