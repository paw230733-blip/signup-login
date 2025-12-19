"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: " ",
    email: " ",
    password: " ",
    department: " ",
    number:" ",
    role: "",
  });

  // 👉 Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 👉 Submit form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (data.success) {
      localStorage.setItem(" email", form.email);
      localStorage.setItem("password", form.password);
      localStorage.setItem(" department", form .department);
      localStorage.setItem(" role", form.role);
      console.log(form);
      alert("Signup successful!");
      router.push("/login");
    } else {
      alert(data.message || "Signup failed!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white p-6">
      <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md transform hover:scale-105 transition duration-300">

        <h2 className="text-3xl font-extrabold text-center text-blue-700 mb-8 drop-shadow-md">
          Signup
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            name="name"
            placeholder="Name"
            onChange={handleChange}
            className="w-full px-5 py-3 border border-gray-300 rounded-xl 
              focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm placeholder-gray-400"
          />

          <input
            name="department"
            placeholder="Department"
            onChange={handleChange}
            className="w-full px-5 py-3 border border-gray-300 rounded-xl 
              focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm placeholder-gray-400"
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full px-5 py-3 border border-gray-300 rounded-xl 
              focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm placeholder-gray-400"
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full px-5 py-3 border border-gray-300 rounded-xl 
              focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm placeholder-gray-400"
          />
            <input
            name="number"
            type="number"
            placeholder="Number"
            onChange={handleChange}
            className="w-full px-5 py-3 border border-gray-300 rounded-xl 
              focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm placeholder-gray-400"
          />

      <button
            type="submit"
            className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl 
              hover:bg-blue-700 shadow-lg hover:shadow-xl transition duration-300"
          >
            sumbit
          </button>

          <button
            type="button"
            onClick={() => router.push("/showall")}
            className="w-full mt-2 bg-blue-100 text-blue-600 font-semibold py-3 rounded-xl 
              hover:bg-blue-200 hover:underline shadow-sm transition duration-200"
          >
          Show All Users
          </button>

        </form>
      </div>
    </div>
  );
}
