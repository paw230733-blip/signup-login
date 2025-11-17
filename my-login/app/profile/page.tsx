"use client";
import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../component/Store";
import { useRouter } from "next/navigation";
import { loadFromStorage } from "../component/loginSlice";

export default function ProfilePage() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { user, token, loading } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (!user && !token) {
      dispatch(loadFromStorage());
    }
  }, [dispatch, user, token]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
        <p>Loading...</p>
      </div>
    );
  }

  if (!token || !user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
        <p>⚠️ Please login or sign up first.</p>
        <button
          onClick={() => router.push("/login")}
          className="mt-4 bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
        >
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
      <h1 className="text-3xl font-bold mb-8">👤 Profile Details</h1>

      <div className="bg-gray-800 p-8 rounded-lg shadow-lg w-[400px]">
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Department:</strong> {user.department}</p>
        <p><strong>Phone:</strong> {user.phoneNo}</p>
      </div>

      <button
        onClick={() => router.push("/signUp")}
        className="mt-6 px-4 py-2 bg-blue-600 rounded hover:bg-blue-700 transition"
      >
        ✏️ Edit / Add Details
      </button>
    </div>
  );
}
