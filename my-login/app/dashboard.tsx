"use client";
/*
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "./component/Store";
 ///import { setProfile, setAuth } from "./component/loginSlice";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DashboardPage() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const { profile, auth } = useSelector((state: RootState) => state.user);

  // If user not verified, redirect to login
  if (!auth.isVerified) {
    if (typeof window !== "undefined") router.push("/login");
    return null;
  }

  // Editable profile state
  const [formData, setFormData] = useState(profile);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    dispatch(setProfile(formData));
    alert("Profile updated successfully!");
  };

  const handleLogout = () => {
    dispatch(setAuth({ email: "", otp: "", isVerified: false }));
    router.push("/login");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-4">👤 Profile Dashboard</h2>

        <div className="space-y-3">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-2 border rounded-md"
          />
          <input
            type="email"
            name="emailId"
            placeholder="Email"
            value={formData.emailId}
            onChange={handleChange}
            className="w-full p-2 border rounded-md"
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full p-2 border rounded-md"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-2 border rounded-md"
          />

          <button
            onClick={handleSave}
            className="w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
          >
            Save Profile
          </button>

          <button
            onClick={handleLogout}
            className="w-full bg-red-500 text-white p-2 rounded-md hover:bg-red-600 mt-3"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
*/