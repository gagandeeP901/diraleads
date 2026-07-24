"use client";

export default function Features() {
  return (
    <section className="features">

      <div className="container">

        <h2>DiraLeads Features</h2>

        <div className="top-cards">

          <div className="card big blue">
            <div className="card-content">
              <h3>One-Time Subscription Charge</h3>
              <ul>
                <li>No agent or commission fees</li>
                <li>Free daily emails of curated rental options</li>
                <li>Free subscription for general Diraleads news and updates</li>
              </ul>
            </div>
          </div>

          <div className="card big purple">
            <div className="card-content">
              <h3>Search smarter, find faster</h3>
              <ul>
                <li>Search by dates</li>
                <li>Search by neighborhood</li>
                <li>Search by price</li>
                <li>Search by rental features</li>
              </ul>
            </div>
          </div>

        </div>

        <div className="bottom-cards">

          <div className="card small">
            <h4>Up-to-date listings</h4>
            <ul>
              <li>Accurate rental descriptions</li>
              <li>Automatic takedown of unavailable rentals</li>
              <li>Site updated daily for optimal results</li>
            </ul>
          </div>

          <div className="card small">
            <h4>Neighborhood Favorites</h4>
            <ul>
              <li>Guarantee your specific needs</li>
              <li>Explore nearby attractions</li>
              <li>Find neighborhood services</li>
            </ul>
          </div>

          <div className="card small">
            <h4>Client-focused service</h4>
            <ul>
              <li>Multiple booking options</li>
              <li>Calls/Emails answered promptly</li>
              <li>Focused on the neighborhoods you frequent most</li>
              <li>Client satisfaction is our top priority!</li>
            </ul>
          </div>

        </div>

        <button className="feature-btn">
          Create My Account →
        </button>

      </div>

    </section>
  );
}