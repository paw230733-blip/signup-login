import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../../../models/User";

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
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

     /* 
     

    
  
  */

    // ✔ FIX: Include all user data inside token
    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        role: user.role,
        name: user.name,
        department: user.department,
        phoneNo: user.phoneNo
      },
      process.env.JWT_SECRET!,
      { expiresIn: "1h" }
    
    );
    console.log("Logged in user:", user.email, user.role);

    /*  
    
         })
    */
    // ✔ Clean user
    const cleanUser = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      department: user.department,
      phoneNo: user.phoneNo,
      role: user.role
    };

    return NextResponse.json({
      success: true,
      token,
      user: cleanUser,
    });
    /*  
    return NextResponse.json({
     success: true, 
     token, 
     user: cleanUser,
     } catch (error){
       return NextResponse.json({
        message:" Server error"},
        {status: 500})})
    
    */

  } catch (error) {
    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}

