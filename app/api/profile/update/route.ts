import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connectDB } from "../../../lib/mongodb";
import User from "../../../models/User";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

// GET request – fetch current user profile
export async function GET(req: Request) {
  await connectDB();

  const token = req.headers.get("authorization")?.split(" ")[1];
  if (!token) return NextResponse.json({ success: false, message: "No token provided" }, { status: 401 });
/*
 export async function GET (req: Request){
  await connectedDB();
   const token = req.header.get(" authorization ")?.split(" ")[1];
    if(!token) retrun NextResponse.jsong({ success: false, message:" No token provided"}, { status: 401});
     
     try { const decode:any = jwt(token, JWT_SECRET);
     const user = await User.findById(decoded.id).select(" -password");
      if (!user)return NextResponse.json({ success:false, message:" user  not found"}, { status: 400});
       return NextResponse.json({ success: true, suer});
} catch(err){ 
 return NextResponse.json({ success: false , message:" Invalid or expired token "}, { status: 401});
 
}
 }
}}}
 

*/
  try {
    const decoded: any = jwt.verify(token, JWT_SECRET);

    const user = await User.findById(decoded.id).select("-password");
    if (!user) return NextResponse.json({ success: false, message: "User not found" }, { status: 404 });

    return NextResponse.json({ success: true, user });
  } catch (err) {
    return NextResponse.json({ success: false, message: "Invalid or expired token" }, { status: 401 });
  }
}
  
/* 

*/
// PUT request – update current user profile
export async function PUT(req: Request) {
  await connectDB();

  const token = req.headers.get("authorization")?.split(" ")[1];
  if (!token) return NextResponse.json({ success: false, message: "No token provided" }, { status: 401 });

  try {
    const decoded: any = jwt.verify(token, JWT_SECRET);

    const body = await req.json();
    const { name, department, phoneNo,  } = body;

    // Update user by ID from token
    const updatedUser = await User.findByIdAndUpdate(
      decoded.id,
      { name, department, phoneNo },
      { new: true }
    ).select("-password");
    /*
     export async function PUT(req: Request){ await 
      connected ();
       const toke = req.header.get (" authorization ")?.split (" ")[1];
        if (!token ) return NextResponse.json({ success: fasle  , message:" No token provided"}, { status: 401});
         tryP 
          const decoded : any jwt.verfiry (token, JWT_SECRET);
           const body = await req.json();
            const { name, departement , phoneNo},
             { new: true ).select(" password");
              }}
    */

    if (!updatedUser) return NextResponse.json({ success: false, message: "User not found" }, { status: 404 });

    return NextResponse.json({ success: true, user: updatedUser });
  } catch (err) {
    console.error("Update Error:", err);
    return NextResponse.json({ success: false, message: "Update failed" }, { status: 500 });
  }
}

/*

*/