"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  UserRoundCheck,
  MapPin,
  Building2,
  CalendarCheck,
  UsersRound,
  ArrowRight
} from "lucide-react";

const tabs = {
  renters: [
    {
      icon: <Search />,
      title: "Simplified Process",
      text: "Search hundreds of listings in areas that suit your unique requirements - all in one place.",
    },
    {
      icon: <UserRoundCheck />,
      title: "Personalized Service",
      text: "Filter by date, availability, location, or price to find the rental that suits your needs best.",
    },
    {
      icon: <MapPin />,
      title: "Heimishe Neighborhoods",
      text: "Choose among a variety of Jewish locales with the shuls and kosher amenities that you require.",
    },
  ],

  owners: [
    {
      icon: <Building2 />,
      title: "Simplified Process",
      text: "The hassle-free way of getting your apartment in front of thousands of potential renters.",
    },
    {
      icon: <CalendarCheck />,
      title: "Personalized Service",
      text: "The ability to decide on the availability of your rental and exactly how and when renters contact you.",
    },
    {
      icon: <UsersRound />,
      title: "Heimishe Renters",
      text: "The patronage of like-minded community members who appreciate and respect your values.",
    },
  ],
};

export default function AdvantageSection() {
  const [activeTab, setActiveTab] = useState("renters");

  return (
    <section className="advantage-section">
      <div className="advantage-container">

        <motion.div
          className="advantage-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span>THE DIRALEADS ADVANTAGE</span>

          <h2>
            A Better Way To Find
            <br />
            Your Perfect Rental
          </h2>

          <p>
            Simplifying the listing and letting of rentals for owners and renters
          </p>
        </motion.div>

        <div className="advantage-tabs">
          <button
            className={activeTab === "renters" ? "active" : ""}
            onClick={() => setActiveTab("renters")}
          >
            Renters
          </button>

          <button
            className={activeTab === "owners" ? "active" : ""}
            onClick={() => setActiveTab("owners")}
          >
            Owners
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            className="advantage-cards"
            key={activeTab}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {tabs[activeTab].map((item, index) => (
              <motion.div
                className="advantage-card"
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
              >
                <div className="advantage-icon">
                  {item.icon}
                </div>

                <h3>
                  {item.title}
                </h3>

                <p>
                  {item.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
             <motion.div
  className="advantage-bottom"
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
  viewport={{ once: true }}
>
  <p>
    Ready to find your next short-term rental or list your property
    with a trusted community?
  </p>

 <button className="advantage-cta">
  <span>See More</span>
  <ArrowRight className="cta-icon" size={18} />
</button>

</motion.div>

      </div>
    </section>
  );
}