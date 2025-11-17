"use client";

import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../component/Store";
import { useRouter } from "next/navigation";
import { setEmail, setOtp, setToken, setUser, loadFromStorage, logout } from "../component/loginSlice";
import SignUpPage from "../signUp/page";

export default function LoginPage() {
  const [enteredOtp, setEnteredOtp] = useState("");
  const router = useRouter();
  const [showSignup, setShowSignup] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const auth = useSelector((state: RootState) => state.auth);
  const [profile, setProfile] = useState<any>(null);

  useEffect(( ) => {
    dispatch(loadFromStorage());
  }, [dispatch]);

  const handleSendOtp = async () => {
    if (!auth.email) {
      alert("Please enter your email first!");
      return;
    }


    const res = await fetch("/api/send-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: auth.email }),
    }); 
    /*  useeffect(( )=>{
     dispatch(loaclfromStorage());
  [dispatch] );
   const handleSendotp= async ()=>{
    if (!auth.email){
     alert "plaese enter your email first !");
     return ;}  const res= await fetch("/api/send-otp",{
      method  :" post '
      headers:["})}})
     
    */

    const data = await res.json();
    if (data.otp) {
      dispatch(setOtp(data.otp));
      alert("✅ OTP sent to your email!");
    } else {
      alert("❌ Failed to send OTP");
    }
  };

  const handleVerifyOtp = async () => {
    const savedOtp =
      auth.otp ||
      (typeof window !== "undefined" ? localStorage.getItem("otp") : null) ||
      "";
    const entered = (enteredOtp || "").trim();
    const expected = (savedOtp || "").trim();

    if (!entered) {
      alert("Please enter the OTP");
      return;
    }

    if (expected && entered !== expected) {
      alert("❌ Invalid OTP");
      return;
    }
 /* const handleverfiyopt = async =(){
   const savedotp= auth.otp  || (typeof window!=='undefined' ? localstorage('otp'): null  || " ");
   const entered =(enterotp  || " ").trime();
    const entered = ( saved  || " ").trim();
     if (!enetre){
      alter('plaese enter the opt):
      return ;}
       if (expected && enter !== expected){
        alter (Invalid otp ")");
         return ;
         }
          try { 
          const res =await fetch(" /api/verfiy-otp");
           method :"post ", head
           :{ content-type "; application/json "},
  });
   const data= awit res.json();
    if (res.ok && data.token ){
    }
 */
    try {
      const res = await fetch("/api/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: auth.email, otp: entered }),
      });

      const data = await res.json();

      if (res.ok && data.token) {
        // store token
        dispatch(setToken(data.token));
        localStorage.setItem("token", data.token);
 /*
 */
        // fetch profile using the token
        try {
          const profileRes = await fetch("/api/profile", {
            headers: { Authorization: `Bearer ${data.token}` },
          });
          if (profileRes.ok) {
            const profileData = await profileRes.json();
            // API returns { message, user }, save user to redux (and localStorage via reducer)
            if (profileData.user) {
              dispatch(setUser(profileData.user));
            }
          }
        } catch (profileErr) {
          console.error("Error fetching profile after login:", profileErr);
        }

        alert("✅ Logged in successfully!");
        router.push("/profile");
      } else {
        alert(data.error || "❌ OTP verification failed!");
      }
    } catch (err) {
      console.error("Verify fetch error:", err);
      alert("❌ Network error verifying OTP");
    }
  };

  const handleProfile = async () => {
    const res = await fetch("/api/profile", {
      headers: {
        Authorization: `Bearer ${auth.token}`,
      },
    });
    const data = await res.json();
    setProfile(data);
  }; /*
  const handleprofile = async ()=>{
   const res =await fetch ("/api/profirle",{

    haeders:{
     Authorization : 'ver}})}
  */


  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-gray-900 via-indigo-950 to-gray-800 text-white">
      <div className="w-full md:w-2/3 lg:w-1/2 xl:w-1/3 bg-gray-800/80 p-10 rounded-none shadow-2xl border-t border-gray-700">
        <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-indigo-100 to-purple-500 bg-clip-text text-transparent">
          🔐 Secure Login
        </h2>

        {showSignup ? (
          <>
            <SignUpPage />
            <button
              onClick={() => setShowSignup(false)}
              className="w-full mt-4 bg-gradient-to-r from-gray-700 to-gray-600 hover:from-gray-800 hover:to-gray-700 py-2 rounded-md font-semibold shadow-lg transition-all duration-200"
            >
              🔙 Back to Login
            </button>
          </>
        ) : (
          <>
            {!auth.token ? (
              <>
                {!auth.email || !auth.otp ? (
                  <>
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={auth.email || ""}
                      onChange={(e) => dispatch(setEmail(e.target.value))}
                      className="w-full p-3 mb-5 rounded-md bg-gray-700/70 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder-gray-400"
                    />
                    <button
                      onClick={handleSendOtp}
                      className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 py-3 rounded-md font-semibold shadow-lg transition-all duration-200"
                    >
                      Send OTP
                    </button>
                  </>
                ) : (
                  <>
                    <input
                      type="text"
                      placeholder="Enter the OTP"
                      value={enteredOtp || ""}
                      onChange={(e) => setEnteredOtp(e.target.value)}
                      className="w-full p-3 mb-5 rounded-md bg-gray-700/70 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500 text-white placeholder-gray-400"
                    />
                    <button
                      onClick={handleVerifyOtp}
                      className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 py-3 rounded-md font-semibold shadow-lg transition-all duration-200"
                    >
                      Verify OTP
                    </button>
                  </>
                )}
              </>
            ) : (
              <>
                <p className="text-green-400 mb-5 text-center font-medium">
                  ✅ Logged in as: {auth.email}
                </p>

                <button
                  onClick={handleProfile}
                  className="w-full bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 py-3 mb-3 rounded-md font-semibold shadow-lg transition-all duration-200"
                >
                  View Profile
                </button>

                <button
                  onClick={() => dispatch(logout())}
                  className="w-full bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 py-3 rounded-md font-semibold shadow-lg transition-all duration-200"
                >
                  Logout
                </button>

                {profile && (
                  <div className="mt-6 bg-gray-700/70 p-4 rounded-md border border-gray-600 overflow-x-auto">
                    <h3 className="text-indigo-400 font-semibold mb-2">Profile:</h3>
                    <pre className="text-sm text-gray-300">
                      {JSON.stringify(profile, null, 2)}
                    </pre>
                  </div>
                )}
              </>
            )}

            <button
              onClick={() => setShowSignup(true)}
              className="w-full mt-6 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 py-3 rounded-md font-semibold shadow-lg transition-all duration-200"
            >
              📝 Go to Signup
            </button>
          </>
        )}
      </div>
    </div>
  );
}