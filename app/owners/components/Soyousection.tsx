"use client";

import { LineChart, Home, User } from "lucide-react";

const features = [
  {
    icon: <LineChart size={28} />,
    title: "Tried listing it in the Classifieds.",
    desc: "But the costs mounted quickly, and the results didn't quite mirror the effort and expense invested."
  },
  {
    icon: <Home size={28} />,
    title: "Relied on the classic Jewish methodology of doing business.",
    desc: "I know a someone, who knows a someone... In simpler language, word-of-mouth. But the leads that that method brought in were rather disappointing."
  },
  {
    icon: <User size={28} />,
    title: "Nearly called the listing agent, in a mad, last-ditch effort.",
    desc: "But your short-term renting plans didn't jive with his long-term monetary goals."
  }
];

export default function SoyouSection() {
  return (
    <section className="soyou-section">
      <div className="soyou-container">

        <h2 className="soyou-heading">
          So you’re looking for something better
        </h2>

        <div className="soyou-grid">
          {features.map((item, index) => (
            <div className="soyou-card" key={index}>
              <div className="soyou-icon">
                {item.icon}
              </div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}