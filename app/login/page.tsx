"use client";
import styles from "./login.module.css";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async () => {
    const res = await fetch("/api/login", {
      method: "POST",
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await res.json();

    if (data.success) {
      setMessage("Login Successful....");

      // ✅ redirect after 1 second
      setTimeout(() => {
        router.push("/dashboard");
      }, 1000);
    } else {
      setMessage(data.message);
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.overlay}></div>

      <div className={styles.card}>
        <h2>Sign into your account</h2>

        <input
          type="text"
          placeholder="Username (Email)"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className={styles.forgot}>
          <a href="#">Forgot Password?</a>
        </div>

        <button onClick={handleLogin}>LOGIN</button>

        {/* 🔥 MESSAGE SHOW */}
        {message && (
          <p
            style={{
              marginTop: "10px",
              color: message.includes("Success") ? "green" : "red",
            }}
          >
            {message}
          </p>
        )}

        <p>
          Don't have an account?{" "}
          <Link href="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
}