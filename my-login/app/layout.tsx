"use client";
import "./globals.css";


import { Provider } from "react-redux";
import { store } from "./component/Store";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* ✅ Wrap your app inside Provider */}
        <Provider store={store}>{children}</Provider>
      </body>
    </html>
  );
}
