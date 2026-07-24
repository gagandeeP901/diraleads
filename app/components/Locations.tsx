"use client";
import { useRef, useEffect } from "react"; // 👈 bas ye add kiya

const cities = [
  {
    name: "Williamsburg, Brooklyn",
    image: "/images/gal1.webp",
  },
  {
    name: "Monsey & Rockland, NY",
    image: "/images/gal2.webp",
  },
  {
    name: "Linden, NJ",
    image: "/images/gal1.webp",
  },
  {
    name: "Los Angeles, CA",
    image: "/images/gal2.webp",
  },
  {
    name: "Seagate, Brooklyn",
    image: "/images/gal1.webp",
  },
  {
    name: "Blooming Grove, NY",
    image: "/images/gal2.webp",
  },
  {
    name: "New Square, NY",
    image: "/images/gal1.webp",
  },
  {
    name: "Toms river, NJ",
    image: "/images/gal2.webp",
  },
  {
    name: "Flatbush, Brooklyn",
    image: "/images/gal1.webp",
  },
  {
    name: "Borough Park, Brooklyn",
    image: "/images/gal2.webp",
  },
  {
    name: "Bloomingburg, NY",
    image: "/images/gal1.webp",
  },
  {
    name: "Kensington & Parkville, Brooklyn",
    image: "/images/gal2.webp",
  },
];

export default function Locations() {
  const sliderRef = useRef(null);

  const scroll = (dir) => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: dir === "next" ? 300 : -300,
      behavior: "smooth",
    });
  };

  // 🔥 AUTOPLAY (ONLY ADDITION)
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const interval = setInterval(() => {
      slider.scrollBy({
        left: 300,
        behavior: "smooth",
      });

      // end pe reset
      if (
        slider.scrollLeft + slider.clientWidth >=
        slider.scrollWidth - 5
      ) {
        slider.scrollTo({
          left: 0,
          behavior: "smooth",
        });
      }
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="explore">
      <div className="explore-header">
        <div>
          <span className="explore-sub">// EXPLORE NEIGHBORHOODS</span>
          <h2>
            Explore The Neighborhood<span>.</span>
          </h2>
          <p>
            Curious to learn more about the amenities and attractions of the
            heimishe areas we service?
          </p>
        </div>

        <div className="explore-arrows">
          <button onClick={() => scroll("prev")}>‹</button>
          <button onClick={() => scroll("next")}>›</button>
        </div>
      </div>

      <div className="explore-slider" ref={sliderRef}>
        {cities.map((city, i) => (
          <div
            key={i}
            className="explore-card"
            style={{ backgroundImage: `url(${city.image})` }}
          >
            <div className="explore-overlay"></div>

            <span className="explore-tag">{city.properties}</span>

            <div className="explore-content">
              <h3>{city.name}</h3>
              <p className="explore-extra">Explore All →</p>
            </div>
          </div>
        ))}
      </div>

      <div className="explore-btn-wrap">
        <button className="explore-btn">Explore More</button>
      </div>

    </section>
  );
}