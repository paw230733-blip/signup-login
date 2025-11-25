import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import User from "../../../models/User";
import { connectDB } from "../../../lib/mongodb";

export async function GET(req: Request) {
  await connectDB();

  const token = req.headers.get("authorization")?.split(" ")[1];

  if (!token) {
    return NextResponse.json({ success: false, message: "Token missing" });
  }

  try {
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);

    if (decoded.role !== "admin") {
      return NextResponse.json({
        success: false,
        message: "Access denied! Only admin can view all users.",
      });
    } 
    /*  
    


    
    */

    const users = await User.find();

    return NextResponse.json({ success: true, users });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Invalid token" });
  }
}
