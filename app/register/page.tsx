"use client";
import styles from "./register.module.css";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneCode, setPhoneCode] = useState("+1");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      setMessage("Passwords do not match");
      setSuccess(false);
      return;
    }

    const res = await fetch("/api/register", {
      method: "POST",
      body: JSON.stringify({
        name,
        email,
        phone: phoneCode + phone,
        password,
      }),
    });

    const data = await res.json();

    setMessage(data.message);
    setSuccess(data.success);

    // ✅ success hone pe redirect
    if (data.success) {
      setTimeout(() => {
        router.push("/login");
      }, 2000); // 2 sec delay
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.overlay}></div>

      <div className={styles.card}>
        <h2>Create an account</h2>

        <input type="text" placeholder="Full Name" onChange={(e) => setName(e.target.value)} />
        <input type="email" placeholder="Email Address" onChange={(e) => setEmail(e.target.value)} />

        <div className={styles.phoneRow}>
          <select value={phoneCode} onChange={(e) => setPhoneCode(e.target.value)}>
            <option value="+1">+1</option>
            <option value="+91">+91</option>
          </select>

          <input type="text" placeholder="Mobile Number" onChange={(e) => setPhone(e.target.value)} />
        </div>

        <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
        <input type="password" placeholder="Confirm Password" onChange={(e) => setConfirmPassword(e.target.value)} />

        <div className={styles.checkbox}>
          <input type="checkbox" />
          <span>Accept Terms & Conditions & Privacy Policy</span>
        </div>

        <button onClick={handleRegister}>SIGNUP</button>

        {/* 🔥 MESSAGE SHOW */}
        {message && (
          <p style={{ color: success ? "green" : "red", marginTop: "10px" }}>
            {message}
          </p>
        )}

        <p>
          Already a member? <Link href="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
}