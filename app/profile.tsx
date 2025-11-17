"use client";

import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "./component/store";
import { logout } from "./component/loginSlice";

export default function ProfilePage() {
  const dispatch = useDispatch();
  const token = useSelector((state: RootState) => state.auth.token);
  const [user, setUser] = useState<any>(null);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!token) {
      setError("No token found. Please login first.");
      return;
    }

    const fetchUser = async () => {
      try {
        const res = await fetch("/api/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        if (data.success) {
          setUser(data.user);
        } else {
          setError(data.message || "Failed to fetch user");
        }
      } catch (err) {
        setError("Error fetching profile");
      }
    };

    fetchUser();
  }, [token]);

  const handleLogout = () => {
    dispatch(logout());
    alert("Logged out successfully!");
  };

  if (error) {
    return (
      <div className="p-4">
        <h3 className="text-red-500">{error}</h3>
        <button onClick={handleLogout} className="bg-gray-200 p-2 mt-2 rounded">
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-2">Profile Page</h2>
      {user ? (
        <div className="bg-gray-100 p-4 rounded-lg shadow-md">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
      ) : (
        <p>Loading user info...</p>
      )}

      <button
        onClick={handleLogout}
        className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
}
