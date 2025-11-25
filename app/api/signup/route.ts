 
 import { NextResponse } from "next/server";
import { connectDB } from "../../lib/mongodb";
import bcrypt from "bcryptjs";
import User from "../../models/User";

export async function POST(req: Request) {
  try {
    await connectDB();

    const { name, email, password, department, phoneNo, role } =
      await req.json();

    // check existing user
    const existing = await User.findOne({ email });
    if (existing) {
      return NextResponse.json(
        { success: false, message: "Email already registered" },
        { status: 400 }
      );
    }
    /*
     const { eamail, passowrd , name , departement, phoneNO, role}= await res.json();
    const existion = await User.findON({ email});
     if (existing ){
      return NextResponse.json(
       { success: false, message: " Email already registered"},
        { status: 400}
         );
         } const hashedPassword = await bcrypt.hash(password, 10);
    */

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create user
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      department,
      phoneNo,
      role: role || "user",
    });

    return NextResponse.json({
      success: true,
      message: "Signup successful",
      user: newUser,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}

/*import { NextResponse } from "next/server";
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
  

  return NextResponse.json({ success: true, message: "User registered successfully!" });
}

*/