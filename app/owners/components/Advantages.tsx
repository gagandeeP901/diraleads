"use client";

export default function Advantages() {
  return (
    <section className="adv-section">
      <div className="adv-container">

        {/* LEFT */}
        <div className="adv-left">

          <h2 className="adv-heading">
            The DiraLeads Advantage
          </h2>

          <div className="adv-item">
            <h4>List on your own terms</h4>
            <p>
              You choose the dates of availability, your contact method of
              choice, and the price of your rental. It's your property, and you
              get to decide when and how you want to rent it out.
            </p>
          </div>

          <div className="adv-item">
            <h4>List in privacy</h4>
            <p>
              All listings are assigned a virtual email and phone number, and
              all calls/emails are routed through our sophisticated system.
              This way, potential renters never get the opportunity to badger
              or harass you.
            </p>
          </div>

          <div className="adv-item">
            <h4>List with confidence</h4>
            <p>
              Know that we have a proven record with over 350 rentals listed
              to date, and over 2,197 satisfied DiraLeads fans singing our praises.
            </p>
          </div>

          {/* BUTTON */}
          <a href="#" className="adv-btn">
            List My Rental <span>+</span>
          </a>

        </div>

        {/* RIGHT */}
        <div className="adv-right">
          <img src="/images/owners-home.png" alt="advantage" />
        </div>

      </div>
    </section>
  );
}