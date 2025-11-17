"use client";
import React from "react";


import LoginPage from "./login/page";

import SignupPage from "./signup/page";
 // 👈 make sure path is correct

export default function Page() {
  return (
    <div>
       <LoginPage/>
    <SignupPage/>
      
    </div>
  );
}