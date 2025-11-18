"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = async () => {
    const res = await fetch("/api/showall/login", {
      method: "POST",
      body: JSON.stringify({ email, password }), // ✅ FIXED
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();

    if (data.success) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      router.push("/showall");
    } else {
      alert(data.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white p-6">

      <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md 
          transform hover:scale-105 transition duration-300">

        <h1 className="text-3xl font-extrabold text-center text-blue-700 mb-8 drop-shadow-md">
          Login
        </h1>

        <div className="space-y-5">

          <input
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-5 py-3 border border-gray-300 rounded-xl 
            focus:outline-none focus:ring-2 focus:ring-blue-500 
            shadow-sm placeholder-gray-400"
          />

          <input
            placeholder="Password"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-5 py-3 border border-gray-300 rounded-xl 
            focus:outline-none focus:ring-2 focus:ring-blue-500 
            shadow-sm placeholder-gray-400"
          />

          <button
            onClick={handleSubmit}
            className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl 
            hover:bg-blue-700 shadow-lg hover:shadow-xl transition duration-300"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

