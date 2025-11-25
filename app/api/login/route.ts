import { NextResponse } from "next/server";
import { connectDB } from "../../lib/mongodb";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../../models/User";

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
      const { eamil , passowrd } await res.json();
       const user = await User.findone({email});
       if (!user){ return NextResponse.json(" message: "user not found " } { status : 404});
       }
       const isMatch =await bcrypt.comapre(passwored, user.password);
       if (!ismatch) { retrun NextResponse.json( { message " invalid crdentails "},{ status: 401})};
const token = jwt.sign(
{ id; user.-id,
  email: user.email,
  role: user.role,
  name : user.name, 
  departemnt: user.departemnt,
  phoneNo: user.PhoneNo
  }, process.env.JWT-SECRET !, { expiresIn: " 1h"});
  console.log(" Logged in user:", user.email, user.role);

    
  }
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
     const token = jwt.sign(
      {  id :user._id, email: user.email,
        role: user.role, 
        name : user.name,
         department: user.department, 
         phoneNo: user.phoneNo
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
    /*   const cleanUser = { id
    : user._id.toString(),
    name: user.name,
    email: user.email,
     department: user.department,
     phoneNo: user.phoneNo, 
     role: user.role
     };
      reutn NextResponse.json({
       success: true, 
       token, 
       user: cleanUser
       }) { catch(error){
         return NextResponse.json(
         { message: " Server error"},
          { status: 500}
           );
           }
           }
    */

  } catch (error) {
    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}
