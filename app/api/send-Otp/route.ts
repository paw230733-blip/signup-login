import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Temporary in-memory OTP store
export let otpStore: Record<string, string> = { };

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) { 
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }
    /*   
    
    
     
        
   

    */
    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    otpStore[email] = otp;

    console.log(`Generated OTP for ${email}: ${otp}`);

    // Use nodemailer to send the OTP
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // your gmail id
        pass: process.env.EMAIL_PASS, // your gmail app password
      },
    });
      
// send the otp for email 
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Your OTP Code",
      text: `Your OTP is ${otp}`,
    });
    
    /* 
    

    */

    return NextResponse.json({ success: true, message: "OTP sent successfully" });
  } catch (error) {
    console.error("Error sending OTP:", error);
    return NextResponse.json({ error: "Failed to send OTP" }, { status: 500 });
  }
}
