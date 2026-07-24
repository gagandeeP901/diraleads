"use client";

export default function DLFeatures() {
  return (
    <section className="dl-features">

      <div className="dl-container">

        <h2 className="dl-title">DiraLeads Features</h2>

        <div className="dl-top-cards">

          <div className="dl-card dl-big dl-gold">
            <div className="dl-card-content">
              <h3>FREE rental listings</h3>
              <ul>
                <li>No agent or commission fees</li>
                <li>Free marketing of your rental to our popular email list</li>
                <li>Free web and print advertising of your rental worldwide</li>
              </ul>
            </div>
          </div>

          <div className="dl-card dl-big dl-purple">
            <div className="dl-card-content">
              <h3>Maximum Flexibility</h3>
              <ul>
                <li>Set your prices</li>
                <li>Set your rental’s availability</li>
                <li>Set your accessibility to renters</li>
                <li>Set your rental terms & conditions</li>
              </ul>
            </div>
          </div>

        </div>

        <div className="dl-bottom-cards">

          <div className="dl-card dl-small">
            <h4>User-friendly site</h4>
            <ul>
              <li>Receive live, detailed reports of your rental views</li>
              <li>Sync to a Jewish calendar for maximum ease</li>
              <li>Revenue optimization feature for peak dates</li>
            </ul>
          </div>

          <div className="dl-card dl-small">
            <h4>Security & Privacy</h4>
            <ul>
              <li>Virtual contact details protect your identity</li>
              <li>Pause options so you can hide/delist anytime</li>
              <li>Choose your preferred contact methods</li>
            </ul>
          </div>

          <div className="dl-card dl-small">
            <h4>Customer Service</h4>
            <ul>
              <li>Responsive and helpful reps</li>
              <li>Agents fluent in English & Yiddish</li>
              <li>Calls and emails answered promptly</li>
              <li>Client satisfaction is our top priority</li>
            </ul>
          </div>

        </div>

        <button className="dl-feature-btn">
          Create My Account →
        </button>

      </div>

    </section>
  );
}