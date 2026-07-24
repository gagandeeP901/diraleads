"use client";

import { useEffect, useRef } from "react";

export default function Enter() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section?.classList.add("active");
        }
      },
      { threshold: 0.3 }
    );

    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  return (
    <section ref={sectionRef} className="parallax-section">
      <div className="overlay"></div>

      <div className="container">
        <div className="glass-card">
          <h2>Still - you’ve got nothing to show for it.</h2>

          <p>
            The date you’ve circled in red looms ever closer, and the available we’ll-swing-it-in-a-pinch options grow ever slimmer.
And you wish there was a way to simplify the search for that elusive yet should-be-easy-to-find short-term rental.
          </p>

          <button className="cta-btn">Explore Listings</button>
        </div>
      </div>
    </section>
  );
}