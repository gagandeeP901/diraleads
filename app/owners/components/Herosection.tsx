"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Herosection() {

  const heroRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {

    const ctx = gsap.context(() => {

      const tl = gsap.timeline();

      tl.from(".herosection-title", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      })
      .from(".herosection-breadcrumbs", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out"
      }, "-=0.5");

    }, heroRef);

    return () => ctx.revert();

  }, []);

  return (

    <section 
      className="herosection-wrapper"
      ref={heroRef}
    >

      {/* Background Overlay */}
      <div className="herosection-overlay"></div>

      <div className="herosection-content">

        <h1 className="herosection-title">
          Why list with DiraLeads?
        </h1>

        <div className="herosection-breadcrumbs">

          <span>Home</span>
          <span>/</span>
          <span>Owners</span>

        </div>

      </div>

    </section>

  );
}