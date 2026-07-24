"use client";

import Image from "next/image";

export default function OwnersIntroSection() {
  return (
    <section className="owners-intro">
      <div className="owners-intro-container">

        {/* LEFT IMAGE */}
        <div className="owners-intro-image">
          <Image
            src="/images/owners-tower.png"
            alt="Property Owner"
            fill
            className="owners-intro-img"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="owners-intro-content">

          <h2 className="owners-intro-heading">
            You already have the asset
          </h2>

          <p>
            You're the proud owner of a beautiful property - somewhere in the heart and hub of a bustling heimishe neighborhood.
          </p>

          <p>
            You have a well-kept piece of valuable real estate, and your neighbor (who needed to put up his new couple) suggested that you rent it out.
          </p>

          <p>
            You have unused, empty space, and it's finally occurred to you that you wouldn't mind putting it to good, profitable use.
          </p>

        </div>
      </div>
    </section>
  );
}