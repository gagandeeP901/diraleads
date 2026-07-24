"use client";

import {
  Sparkles,
  ArrowRight,
  Search,
  Phone,
} from "lucide-react";
import { SiAgentskills } from "react-icons/si";

const renters = [
  {
    icon: <Search size={32} />,
    title: "Searched the classifieds...",
  },
  {
    icon: <Phone size={32} />,
    title: "Called every single number in your contacts...",
  },
  {
    icon: <SiAgentskills size={32} />,
    title: "Reached out to a real estate agent in desperation...",
  },
];

export default function RentalUniverse() {
  return (
    <section className="shortstay-section">

      <div className="shortstay-blur1"></div>
      <div className="shortstay-blur2"></div>

      <div className="shortstay-container">

        <span className="shortstay-badge">
          You've
        </span>

        <h2>
          You’re looking for a place to stay <br />
          <span>for just a short while.</span>
        </h2>

        <p>
          Simchah, vacation, family obligations - the reason doesn’t matter.
          What does matter to you is the location: in a heimishe neighborhood,
          close enough to a shul, and not too far from a kosher grocery.
          (Fine kosher dining wouldn’t hurt, either.)
        </p>

        <div className="shortstay-wrapper">

          {/* Orb Section */}
          <div className="shortstay-orbArea">

            <div className="shortstay-ring"></div>

            <div className="shortstay-orb">
              <Sparkles size={46} />
            </div>

            <div className="shortstay-line1"></div>
            <div className="shortstay-line2"></div>
            <div className="shortstay-line3"></div>
          </div>

          {/* Cards */}
          <div className="shortstay-cards">
            {renters.map((item, index) => (
              <div key={index} className="shortstay-card">

                <div className="shortstay-icon">
                  {item.icon}
                </div>

                <h3>{item.title}</h3>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}