"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface User {
  name: string;
  email: string;
  department: string;
  phoneNo: string;
}

export default function EditProfilePage() {
  const [formData, setFormData] = useState<User>({
    name: "",
    email: "",
    department: "",
    phoneNo: "",
  });
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Fetch user data on page load
  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        router.push("/login");
        return;
      }
      /*
      
      */


      try {
        const res = await fetch("/api/profile/update", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (data.success) {
          setFormData(data.user);
          if (data.token) localStorage.setItem("token", data.token); // Save new token
        } else {
          alert(data.message || "Failed to fetch profile");
          localStorage.removeItem("token");
          router.push("/login");
        }
      } catch (err) {
        console.error(err);
        alert("Server error. Try again.");
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };
/* 
*/
    fetchProfile();
  }, [router]);

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle save
  const handleSave = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch("/api/profile/update", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    if (data.success) {
      alert("Profile updated successfully!");
      if (data.token) localStorage.setItem("token", data.token); // Save new token
      router.push("/profile"); // Go back to profile page
    } else {
      alert(data.message || "Update failed");
    }
  };

  if (loading) return <p className="p-10 text-center">Loading...</p>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-gray-100 to-blue-200 p-6">
      <div className="bg-white/30 backdrop-blur-xl p-10 rounded-3xl shadow-2xl max-w-md w-full">
        <h1 className="text-3xl font-extrabold mb-8 text-center">Edit Profile</h1>

        {["name", "email", "department", "phoneNo"].map((field: string) => (
          <div key={field} className="mb-5">
            <label className="block text-gray-600 mb-1">
              {field.replace("phoneNo", "Phone Number")}
            </label>
            <input
              type="text"
              name={field}
              value={(formData as any)[field]}
              onChange={handleChange}
              className="w-full p-2 border rounded border-gray-300"
              disabled={field === "email"} // Email cannot be changed
            />
          </div>
        ))}

        <button
          onClick={handleSave}
          className="w-full bg-green-500 text-white py-3 rounded-2xl font-bold hover:opacity-90 transition duration-300"
        >
          Save
        </button>
      </div>
    </div>
  );
}
