"use client";

import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../component/Store";
import { setToken, setUser } from "../component/loginSlice";
import { useRouter } from "next/navigation";

export default function SignUpPage() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    department: "",
    emailId: "",
    password: "",
    phoneNo: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async () => {
    if (!formData.name || !formData.emailId || !formData.password) {
      alert("Please fill all fields!");
      return;
    }

    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        const userData = {
          email: data.user.emailId,
          name: data.user.name,
          department: data.user.department,
          phoneNo: data.user.phoneNo,
        };

        const localToken = `local-${data.user._id}`;
        dispatch(setUser(userData));
        dispatch(setToken(localToken));

        alert("✅ Signup successfull (saved in MongoDB)!");
        setFormData({
          name: "",
          department: "",
          emailId: "",
          password: "",
          phoneNo: "",
        });
        router.push("/login");
      } else {
        alert(`❌ Signup failed: ${data.message}`);
      }
    } catch (error) {
      console.error("Signup error:", error);
      alert("⚠️ Error saving user");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-gray-900 via-indigo-950 to-gray-800 text-white">
      <div className="w-full md:w-2/3 lg:w-1/2 xl:w-1/3 bg-gray-800/80 p-10 rounded-none shadow-2xl border-t border-gray-700">
        <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-indigo-100 to-purple-500 bg-clip-text text-transparent">
          📝 Create Account
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded-md bg-gray-700/70 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <input
          type="text"
          name="department"
          placeholder="Department"
          value={formData.department}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded-md bg-gray-700/70 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <input
          type="email"
          name="emailId"
          placeholder="Email Address"
          value={formData.emailId}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded-md bg-gray-700/70 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded-md bg-gray-700/70 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <input
          type="text"
          name="phoneNo"
          placeholder="Phone Number"
          value={formData.phoneNo}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded-md bg-gray-700/70 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <button
          onClick={handleSignup}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 py-3 rounded-md font-semibold shadow-lg transition-all duration-200"
        >
          Sign Up
        </button>
      </div>
    </div>
  );
}
