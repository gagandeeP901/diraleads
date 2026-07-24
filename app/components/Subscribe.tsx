"use client";

import { motion } from "framer-motion";

export default function GetawayCTA() {
  return (
    <section className="getaway-section">

      <div className="getaway-container">

        {/* Left Content */}
        <motion.div
          className="getaway-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <span className="small-heading">
            PLAN YOUR NEXT ESCAPE
          </span>

          <h2>
            Looking to get
            <br />
            away for a bit?
          </h2>

          <p>
            Discover beautiful vacation rentals in
            neighborhoods you'll love. We help you
            find the perfect place for your next getaway.
          </p>


          <button className="getaway-btn">
            Plan My Getaway
            <span>→</span>
          </button>


        </motion.div>



        {/* Right Image */}
        <motion.div
          className="getaway-image-wrapper"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <img
            src="/images/looking-bg.webp"
            alt="Vacation Home"
            className="getaway-image"
          />


          <div className="stats-card">

            <div>
              <h3>120+</h3>
              <p>Available Homes</p>
            </div>


            <div>
              <h3>15+</h3>
              <p>Locations</p>
            </div>

          </div>


        </motion.div>


      </div>

    </section>
  );
}