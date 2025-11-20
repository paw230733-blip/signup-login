 import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connectDB } from "../../lib/mongodb";
import User from "../../models/User";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";
const TOKEN_EXPIRY = "1h";

export async function GET(req: Request) {
  try {
    await connectDB();

    // 1⃣ token fetch
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { success: false, message: "No token provided" },
        { status: 401 }
      );
    }

    const oldToken = authHeader.split(" ")[1];
    let decoded: any;

    // 2⃣ verify token
    try {
      decoded = jwt.verify(oldToken, JWT_SECRET);
    } catch (err: any) {
      if (err.name === "TokenExpiredError") {
        return NextResponse.json(
          { success: false, message: "Token expired. Login again." },
          { status: 401 }
        );
      }
      return NextResponse.json(
        { success: false, message: "Invalid token" },
        { status: 401 }
      );
    }

    // 3⃣ fetch correct logged-in user
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found!" },
        { status: 404 }
      );
    }

    // 4⃣ create new token
    const newToken = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: TOKEN_EXPIRY }
    );

    return NextResponse.json({
      success: true,
      user,
      token: newToken,
    });

  } catch (error) {
    console.error("Profile fetch error:", error);
    return NextResponse.json(
      { success: false, message: "Server Error" },
      { status: 500 }
    );
  }
}

/*import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connectDB } from "../../lib/mongodb";
import User from "../../models/User";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";
const TOKEN_EXPIRY = "1h"; // access token expiry

export async function GET(req: Request) {
  try {
    await connectDB();

    // 1️⃣ Get token from header
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { success: false, message: "No token provided" },
        { status: 401 }
      );
    }

    const oldToken = authHeader.split(" ")[1];
    let decoded: any;

    // 2️⃣ Verify token and handle expired case
    try {
      decoded = jwt.verify(oldToken, JWT_SECRET);
    } catch (err: any) {
      if (err.name === "TokenExpiredError") {
        return NextResponse.json(
          { success: false, message: "Token expired. Please login again." },
          { status: 401 }
        );
      } else {
        return NextResponse.json(
          { success: false, message: "Invalid token" },
          { status: 401 }
        );
      }
    }

    // 3️⃣ Fetch user from DB
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    // 4️⃣ Generate a NEW token to send to frontend
    const newToken = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: TOKEN_EXPIRY }
    );

    // 5️⃣ Return user data + new token
    return NextResponse.json({
      success: true,
      user,
      token: newToken, // frontend can update token automatically
    });
  } catch (error) {
    console.error("Profile fetch error:", error);
    return NextResponse.json(
      { success: false, message: "Error fetching profile" },
      { status: 500 }
    );
  }
}
*/