"use client";
 
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
 
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
 
import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
 
 
gsap.registerPlugin(ScrollTrigger);
 
 
export default function Footer() {
 
  const footerRef = useRef<HTMLElement>(null);
 
 
  useEffect(() => {
 
    const ctx = gsap.context(() => {
 
      gsap.fromTo(
        ".animate",
        {
          y:60,
          opacity:0,
        },
        {
          y:0,
          opacity:1,
          duration:1,
          stagger:0.15,
          ease:"power3.out",
 
          scrollTrigger:{
            trigger:footerRef.current,
            start:"top 85%",
            once:true,
          }
        }
      );
 
 
    }, footerRef);
 
 
    return () => ctx.revert();
 
  },[]);
 
 
  return (
 
<footer 
className="footer"
ref={footerRef}
>
 
 
<div className="container">
 
 
{/* Newsletter */}
 
<div className="newsletter animate">
 
 
<div className="newsContent">
 
<span className="tag">
Stay Connected
</span>
 
 
<h2>
News & Updates
</h2>
 
 
<p>
Subscribe to receive latest rental updates and property news.
</p>
 
 
</div>
 
 
<form 
className="form"
onSubmit={(e)=>e.preventDefault()}
>
 
 
<input 
type="email"
placeholder="Enter your email"
/>
 
 
<button type="submit">
 
Subscribe
 
<ArrowRight size={18}/>
 
</button>
 
 
</form>
 
 
</div>
 
 
 
{/* Footer Grid */}
 
 
<div className="grid">
 
 
{/* Brand */}
 
 
<div className="animate">
 
 
<Link 
href="/"
className="logo"
>
 
<Image
src="/diraleads-logo-white-gold.svg"
alt="DiraLeads Logo"
width={170}
height={45}
priority
/>
 
</Link>
 
 
<p className="about">
 
Connecting Jewish property owners
and renters worldwide - the hassle-free way.
 
</p>
 
 
 
</div>
 
 
 
 
{/* Quick Links */}
 
 
<div className="animate">
 
 
<h4>
Quick Links
</h4>
 
 
<ul>
 
<li>
<Link href="/renters">
Renters
</Link>
</li>
 
 
<li>
<Link href="/owners">
Owners
</Link>
</li>
 
 
<li>
<Link href="/">
Home
</Link>
</li>
 
 
<li>
<Link href="/properties">
View Rentals
</Link>
</li>
 
 
</ul>
 
 
</div>
 
 
 
 
{/* Services */}
 
 
<div className="animate">
 
 
<h4>
Services
</h4>
 
 
<ul>
 
 
<li>
<Link href="/privacy-policy">
Privacy Policy
</Link>
</li>
 
 
<li>
<Link href="/terms">
T&C
</Link>
</li>
 
 
</ul>
 
 
</div>
 
 
 
 
{/* Contact */}
 
 
<div className="animate">
 
 
<h4>
Contact
</h4>
 
 
<div className="info">
 
<MapPin size={18}/>
 
<span>
California, USA
</span>
 
</div>
 
 
 
<div className="info">
 
<Mail size={18}/>
 
<span>
rentals@diraleads.com
</span>
 
</div>
 
 
 
<div className="info">
 
<Phone size={18}/>
 
<span>
+1 718-313-4643
</span>
 
</div>
 
 
</div>
 
 
</div>
 
 
 
 
{/* Bottom */}
 
 
<div className="bottom animate">
 
 
<p>
© 2026 DiraLeads. All Rights Reserved.
</p>
 
 
<div className="bottomLinks">
 
 
<Link href="/privacy-policy">
Privacy Policy
</Link>
 
 
<Link href="/terms">
Terms & Conditions
</Link>
 
</div>
</div>
</div>
 
</footer>
 
  );
 
}