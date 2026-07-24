"use client";

import DLAuthLayout from "../components/DLAuthLayout";
import Link from "next/link";

export default function ListRentalPage() {
  return (
    <DLAuthLayout
      title="Login to Continue"
      bottomText={
        <>
          Don't have an account?{" "}
          <Link href="/register">Register Now</Link>
        </>
      }
    >
      {/* Username */}
      <input type="text" placeholder="Username" />

      {/* Password */}
      <input type="password" placeholder="Password" />

      {/* Forgot password */}
      <div style={{ textAlign: "right", marginBottom: "15px" }}>
        <a href="#" style={{ fontSize: "13px", color: "#666" }}>
          Forgot Password?
        </a>
      </div>

      {/* Button */}
      <button className="dl-auth-btn">LOGIN</button>
    </DLAuthLayout>
  );
}