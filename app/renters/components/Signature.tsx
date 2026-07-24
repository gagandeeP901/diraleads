"use client";

import { useEffect, useRef } from "react";
import { Home, Building2, KeyRound } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SignatureSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {

      // TITLE ANIMATION
      gsap.fromTo(
        ".dls-title",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          clearProps: "all", // 🔥 IMPORTANT
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // CARDS ANIMATION
      gsap.fromTo(
        ".dls-card",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          clearProps: "all", // 🔥 opacity reset fix
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="dls-section" ref={sectionRef}>
      <div className="dls-container">

        <h2 className="dls-title">
          The DiraLeads Signature
        </h2>

        <div className="dls-grid">

          <div className="dls-card">
            <span className="dls-glow"></span>
            <div className="dls-icon"><Home size={42} /></div>
            <h3>Desirable <br /> Neighborhoods</h3>
            <p>Carefully selected communities designed for comfortable living.</p>
          </div>

          <div className="dls-card">
            <span className="dls-glow"></span>
            <div className="dls-icon"><Building2 size={42} /></div>
            <h3>Hundreds of <br /> Options</h3>
            <p>Explore premium rentals matching every lifestyle and budget.</p>
          </div>

          <div className="dls-card">
            <span className="dls-glow"></span>
            <div className="dls-icon"><KeyRound size={42} /></div>
            <h3>Hassle-free <br /> Process</h3>
            <p>From search to move-in, everything stays smooth and effortless.</p>
          </div>

        </div>
      </div>
    </section>
  );
}