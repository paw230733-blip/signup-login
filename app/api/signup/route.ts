 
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
     export async functio Post (req: Request){
      try { 
      await connectedDB();
       const { name , email ,password , departemetn , phoenNo role }= 
        awwait req.json();
        const existiong = await User.findOne({ emiald });
         if (existing ){ return NextResponse.json(
         )}}}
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
/*
import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:3001");

export default function Chat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<string[]>([]);

  useEffect(() => {
    socket.on("receiveMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => socket.off("receiveMessage");
  }, []);

  const sendMessage = () => {
    socket.emit("sendMessage", message);
    setMessage("");
  };

  return (
    <>
      <input value={message} onChange={(e) => setMessage(e.target.value)} />
      <button onClick={sendMessage}>Send</button>

      {messages.map((msg, i) => (
        <p key={i}>{msg}</p>
      ))}
    </>
  );
}



*/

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