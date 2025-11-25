"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch("/api/showall/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (!res.ok) {
      setErrorMsg(data.message);
      return;
    }

    localStorage.setItem("token", data.token);
    router.push("/profile");
  };

 return (
  <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 to-purple-600">
    <div className="bg-white/20 backdrop-blur-xl shadow-2xl rounded-2xl p-8 w-full max-w-md border border-white/30 transform transition duration-500 hover:scale-105">
      
      <h2 className="text-3xl font-extrabold text-center text-white mb-6 drop-shadow-md">
        Welcome Back 👋
      </h2>

      <form onSubmit={handleLogin}>
        <label className="text-white font-semibold mb-1 block">
          Email Address
        </label>
        <input
          type="email"
          placeholder="Enter Email"
          className="w-full p-3 rounded-lg mb-4 bg-white/80 text-gray-800 focus:ring-2 focus:ring-purple-400 outline-none"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label className="text-white font-semibold mb-1 block">
          Password
        </label>
        <input
          type="password"
          placeholder="Enter Password"
          className="w-full p-3 rounded-lg mb-6 bg-white/80 text-gray-800 focus:ring-2 focus:ring-purple-400 outline-none"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full py-3 text-white font-bold rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90 transition-all shadow-lg"
        >
          Login
        </button>
      </form>

      {errorMsg && (
        <p className="text-yellow-200 text-center mt-4 font-semibold">
          {errorMsg}
        </p>
      )}

<button
            onClick={() => router.push("/showall/login")}
            className="text-red-600  font-semibold hover:underline ml-40 mx-10"
          >
            ForGet Email
          </button>
      <p className="text-white text-center mt-5">
        Don’t have an account?{" "}
         <button
            onClick={() => router.push("/signup")}
            className="text-blue-600 font-semibold hover:underline"
          >
            signup
          </button>
      </p>
    </div>
  </div>
);
}