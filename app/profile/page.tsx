"use client";

import React, { useEffect, useState } from "react";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");  // ✅ correct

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
          setUser(data.user);   // ✅ save user info from backend
        } else {
          alert(data.message || "Failed to fetch profile");
        }
      } catch (error) {
        console.error("Error fetching profile:", error);
        alert("Network error");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">User Profile</h2>

        <div className="space-y-4">
          <div>
            /*
            <p className="text-gray-600 font-semibold">Name:</p>
            <p className="text-gray-800">{user.name}</p>
            */
          </div>

          <div>
            <p className="text-gray-600 font-semibold">Email:</p>
            <p className="text-gray-800">{user.email}</p>
          </div>

          <div>
            <p className="text-gray-600 font-semibold">Department:</p>
            <p className="text-gray-800">{user.department}</p>
          </div>
        </div>

        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
          className="w-full mt-6 bg-red-600 text-white font-semibold py-2 rounded-lg hover:bg-red-700 transition duration-300"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
