"use client";
/*

import React, { useEffect, useState } from "react";

export default function AllUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (role !== "admin") {
      alert("Only admin can view this page!");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/user", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (data.success) setUsers(data.users);

    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h1>All Registered Users</h1>

      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        users.map((u, i) => (
          <div key={i}>
            <h3>{u.name}</h3>
            <p>{u.email}</p>
            <p>{u.department}</p>
            <p>{u.phoneNo}</p>
          </div>
        ))
      )}
    </div>
  );
}
  */


     "use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AllUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchUsers = async () => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token) {
      alert("Please login first!");
      router.push("/login");
      return;
    }

    if (role !== "admin") {
      alert("Only admins can access this page!");
      router.push("/login");
      return;
    }

    try {
      const res = await fetch("/api/user", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (data.success) setUsers(data.users);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleOnClick = async () => {
    setLoading(true);
    const token = localStorage.getItem("token");

    try {
      const res = await fetch("/api/user", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      if (data.success) {
        setUsers(data.users);
        alert("Users refreshed!");
      }
    } catch (err) {
      alert("Error fetching users");
    }

    setLoading(false);
  };

  if (loading) {
    return <p className="text-center mt-20 text-gray-500 text-lg animate-pulse">Loading users...</p>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col items-center py-12">
      <div className="w-full max-w-5xl">
        <h2 className="text-3xl font-extrabold mb-8 text-center text-blue-700 drop-shadow-md">
          All Registered Users
        </h2>

        <div className="flex justify-center mb-8">
          <button
            onClick={handleOnClick}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-full shadow-lg transform hover:scale-105 transition duration-300"
          >
            Refresh Users
          </button>
        </div>

        {users.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">No users found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {users.map((user, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 transform hover:-translate-y-1"
              >
                <h3 className="text-xl font-bold text-blue-600 mb-2">{user.name}</h3>
                <p className="text-gray-700 mb-1">
                  <span className="font-semibold">Email:</span> {user.email}
                </p>
                <p className="text-gray-700 mb-1">
                  <span className="font-semibold">Department:</span> {user.department}
                </p>
                <p className="text-gray-700">
                  <span className="font-semibold">Phone:</span> {user.phoneNo || "N/A"}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
