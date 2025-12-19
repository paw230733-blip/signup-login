import { NextResponse } from "next/server";
import { connectDB } from "../../lib/mongodb";
import User from "../../models/User";
import jwt from "jsonwebtoken";

export async function GET(req: Request) {
  await connectDB();  

  const token = req.headers.get("authorization")?.split(" ")[1];
  
  if (!token) {
    return NextResponse.json({ message: "Token missing" }, { status: 401 });
  }

  try {
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);

    // ⚠️ No middleware → check admin here
    if (decoded.role !== "admin") {
      return NextResponse.json(
        { message: "Only admin can view users" },
        { status: 403 }
      );
    }

    // ✔ Only admin can fetch database data
    const users = await User.find({});
    return NextResponse.json(users);

  } catch (err) {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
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