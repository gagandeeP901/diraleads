"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {

  const heroRef = useRef<HTMLDivElement | null>(null);


  useEffect(() => {

    const ctx = gsap.context(() => {

      const tl = gsap.timeline();

      tl.from(".inner-hero-title", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      })
      .from(".inner-breadcrumbs", {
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
      className="inner-hero"
      ref={heroRef}
    >

      {/* Background Overlay */}
      <div className="inner-hero-overlay"></div>


      <div className="inner-hero-content">


        <h1 className="inner-hero-title">
          Why rent through DiraLeads?
        </h1>


        <div className="inner-breadcrumbs">

          <span>
            Home
          </span>

          <span>
            /
          </span>

          <span>
            Renters
          </span>

        </div>


      </div>


    </section>

  );
}