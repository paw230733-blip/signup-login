
"use client";

import React, { useEffect, useState } from "react";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token"); // Get JWT from login

      if (!token) {
        
        alert("You are not logged in!");
        window.location.href = "/login";
        return;
      }

      try {
        const res = await fetch("/api/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        if (data.success) {
          setUser(data.user); // Set the user fetched from DB
        } else {
          alert(data.message || "Failed to fetch profile");
          window.location.href = "/login";
        }
      } catch (error) {
        console.error("Error fetching profile:", error);
        alert("Server error. Please try again.");
        window.location.href = "/login";
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-700 text-lg animate-pulse">Loading...</p>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-gray-100 to-blue-200 flex items-center justify-center p-6">
      <div className="relative bg-white/30 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-white/40 max-w-md w-full transition hover:shadow-[0_0_25px_rgba(147,51,234,0.4)] duration-300">
        <h1 className="text-3xl font-extrabold text-center text-gray-900 tracking-wide mb-8">
          Profile Overview
        </h1>

        <div className="space-y-5">
          <div className="p-5 bg-white/80 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition duration-300">
            <p className="text-gray-600 text-sm font-medium">Full Name</p>
            <p className="text-gray-900 font-bold text-xl">{user.name}</p>
          </div>

          <div className="p-5 bg-white/80 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition duration-300">
            <p className="text-gray-600 text-sm font-medium">Email Address</p>
            <p className="text-gray-900 font-bold text-xl">{user.email}</p>
          </div>

          <div className="p-5 bg-white/80 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition duration-300">
            <p className="text-gray-600 text-sm font-medium">Department</p>
            <p className="text-gray-900 font-bold text-xl">{user.department}</p>
          </div>

          <div className="p-5 bg-white/80 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition duration-300">
            <p className="text-gray-600 text-sm font-medium">Phone No</p>
            <p className="text-gray-900 font-bold text-xl">{user.phoneNo}</p>
          </div>
        </div>

        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
          className="mt-10 w-full bg-gradient-to-r from-red-500 to-red-600 text-white font-bold py-3 rounded-2xl shadow-xl hover:opacity-90 hover:scale-[0.98] active:scale-95 transition duration-300"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
