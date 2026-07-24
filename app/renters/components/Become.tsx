"use client";

export default function Become() {
  return (
    <section className="become-section">

      <div className="become-container">

        {/* LEFT CONTENT */}
        <div className="become-left">
          <h2>Become a DiraLeads Renter Today</h2>

          <div className="step-item">
            <span>01</span>
            <p>Log on to the DiraLeads website</p>
          </div>

          <div className="step-item">
            <span>02</span>
            <p>Browse neighborhoods, tour rentals, and dream a little</p>
          </div>

          <div className="step-item">
            <span>03</span>
            <p>Email or call to book that perfect getaway rental</p>
          </div>

          <button className="become-btn">
            Create My Account →
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="become-right">
          <img src="/images/nature-home.png" alt="house" />
        </div>

      </div>

    </section>
  );
}