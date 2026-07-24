"use client";

import { useEffect, useRef } from "react";
import { ClipboardCheck, Users, Monitor } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function PromiseSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {

      // TITLE ANIMATION
      gsap.fromTo(
        ".promise-title",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // CARDS ANIMATION
      gsap.fromTo(
        ".promise-card",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          clearProps: "all",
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
    <section className="promise-section" ref={sectionRef}>
      <div className="promise-container">

        <h2 className="promise-title">
          The DiraLeads Promise
        </h2>

        <div className="promise-grid">

          {/* CARD 1 */}
          <div className="promise-card">
            <span className="promise-glow"></span>
            <div className="promise-icon">
              <ClipboardCheck size={42} />
            </div>
            <h3>FREE property listings</h3>
          </div>

          {/* CARD 2 */}
          <div className="promise-card">
            <span className="promise-glow"></span>
            <div className="promise-icon">
              <Users size={42} />
            </div>
            <h3>Access to thousands of clients</h3>
          </div>

          {/* CARD 3 */}
          <div className="promise-card">
            <span className="promise-glow"></span>
            <div className="promise-icon">
              <Monitor size={42} />
            </div>
            <h3>Complete control of your rental throughout</h3>
          </div>

        </div>
      </div>
    </section>
  );
}