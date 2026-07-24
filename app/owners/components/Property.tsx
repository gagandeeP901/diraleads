"use client";

export default function ProcessSection() {
  return (
    <section className="process-section">
      <div className="process-container">

        {/* LEFT IMAGE */}
        <div className="process-left">
          <img src="/images/Owners-hand.png" alt="process" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="process-right">

          <h2 className="process-heading">
            List your property on DiraLeads today!
          </h2>

          <p className="process-subheading">
            Our simple, hassle-free process
          </p>

          <ol className="process-steps">
            <li>Sign up to DiraLeads and create your account</li>
            <li>List your rental, asking price, and preferred contact method</li>
            <li>RELAX!</li>
          </ol>

          <div className="process-benefits">
            <p> We do the marketing to heimishe renters worldwide</p>
            <p> We send your rental to our daily email subscribers</p>
            <p> We deal with all general website inquiries... and YOU get to collect the rent.</p>
          </div>

          <a href="#" className="process-btn">
            Create My Account <span>+</span>
          </a>

        </div>

      </div>
    </section>
  );
}