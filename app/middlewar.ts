import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export function middleware(req: any) {
  const authHeader = req.headers.get("authorization");
  if (!authHeader) {
    return NextResponse.json({ success: false, message: "Unauthorized: No token" }, { status: 401 });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
    if (decoded.role !== "admin") {
      return NextResponse.json({ success: false, message: "Access denied: Admin only" }, { status: 403 });
    }
    // token valid and role admin → allow request
    return NextResponse.next();
  } catch (err) {
    return NextResponse.json({ success: false, message: "Invalid or expired token" }, { status: 401 });
  }
}

export const config = { matcher: ["/api/user/:path*", "/api/admin/:path*"] };
