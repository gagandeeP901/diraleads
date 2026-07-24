"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(false);

  return (
    <header className="navbar">

      <div className="logo">
        <img
          src="/images/diraleads-logo.svg"
          alt="logo"
          width={150}
          height={40}
        />
      </div>
      
      <button
        className="menuBtn"
        onClick={() => setMobileMenu(!mobileMenu)}
      >
        {mobileMenu ? <X size={28} /> : <Menu size={28} />}
      </button>

      <nav className={`nav ${mobileMenu ? "active" : ""}`}>

        <div
          className="dropdown"
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >

          <button
            className="dropBtn"
            onClick={() => setMobileDropdown(!mobileDropdown)}
          >
            Why DiraLeads 
            <ChevronDown size={18} />
          </button>

          <div
            className={`dropdownMenu ${
              open || mobileDropdown ? "show" : ""
            }`}
          >

            <Link href="/renters">
              The Renter's View
            </Link>

            <Link href="/owners">
              The Owner's Perch
            </Link>

          </div>

        </div>

        <Link href="/properties">View Rentals</Link>
        <Link href="/list-rental">List Your Rental</Link>
        <Link href="/subscribe">Subscribe</Link>

        <button className="loginBtn">
         <a href="/login"> Login / Signup</a>
        </button>

      </nav>

    </header>
  );
}