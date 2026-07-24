"use client";

export default function Enter() {
  return (
    <section className="enter-section">

      <div className="enter-container">

        {/* LEFT SIDE */}
        <div className="enter-left">
          <img src="/images/bnm.png" alt="illustration" />
        </div>

        {/* RIGHT SIDE */}
        <div className="enter-right">

          <h2>
            Enter DiraLeads
          </h2>

          <p>
            The only hospitality and short-term marketplace that services
            exclusively Jewish neighborhoods. We connect heimishe short-term
            renters with Jewish property owners across the globe.
          </p>

          <p>
            With a filtering option that lets you choose the details both big
            and small — from neighborhoods to number of beds, from price range
            to dates of availability — your short-term getaway planning is now
            hassle-free.
          </p>

          <p>
            In less time than it takes to find the smallest suitcase with the
            biggest capacity, you can browse the neighborhoods we service,
            input your required dates, and tour the always-current listings.
          </p>

          <p className="highlight">
            Enjoy your planning as much as your stay!
          </p>

          <button className="enter-btn">
            Explore Rentals →
          </button>

        </div>

      </div>

    </section>
  );
}