"use client";

import { useState, useEffect } from "react";

const slides = [
  {
    title: "The Jewish Short-term Rental Marketplace",
    subtitle:
      "Connecting renters with property owners for short-term stays in heimishe neighborhoods worldwide",
    image: "/images/slide1.webp",
  },
  {
    title: "The Jewish Short-term Rental Marketplace",
    subtitle:
      "Connecting renters with property owners for short-term stays in heimishe neighborhoods worldwide",
    image: "/images/slide2.webp",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(interval);
  }, [index]);

  const handleNext = () => {
    setDirection("next");
    setIndex((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setDirection("prev");
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-[100vh] overflow-hidden bg-black flex items-center">
      
      {/* BACKGROUND */}
      <div className="absolute inset-0">
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-all duration-[1400ms] ease-[cubic-bezier(.77,0,.18,1)]
            ${
              i === index
                ? "translate-x-0 scale-100 opacity-100 z-10"
                : direction === "next"
                ? "-translate-x-full scale-110 opacity-0"
                : "translate-x-full scale-110 opacity-0"
            }`}
          >
            <img
              src={slide.image}
              className="w-full h-full object-cover"
              alt=""
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>
        ))}
      </div>

      {/* CONTENT */}
      <div className="relative z-20 w-full flex items-center justify-center">
        <div className="max-w-6xl mx-auto px-6 w-full">
          
          {/* PERFECT CENTER AREA */}
          <div className="min-h-[calc(100vh-250px)] flex items-center">
            
            {slides.map((slide, i) => (
              <div
                key={i}
                className={`w-full transition-all duration-[1000ms] ease-out
                ${
                  i === index
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10 absolute"
                }`}
              >
                {i === index && (
                  <>
                    <h1 className="text-white text-5xl md:text-7xl font-bold leading-tight mb-6">
                      {slide.title}
                    </h1>

                    <p className="text-gray-200 max-w-xl text-lg mb-8">
                      {slide.subtitle}
                    </p>

                    <div className="flex gap-4">
                      <button className="bg-yellow-500 px-7 py-3 rounded-full font-semibold hover:scale-105 transition">
                        Explore
                      </button>

                      <button className="border border-white px-7 py-3 rounded-full text-white hover:bg-white hover:text-black transition">
                        List Property
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}

          </div>
        </div>
      </div>

      {/* ARROWS */}
      <div className="absolute bottom-[120px] right-10 z-30 flex gap-3">
        <button
          onClick={handlePrev}
          className="w-12 h-12 border border-white/40 text-white rounded-full hover:bg-white hover:text-black transition"
        >
          ←
        </button>

        <button
          onClick={handleNext}
          className="w-12 h-12 border border-white/40 text-white rounded-full hover:bg-white hover:text-black transition"
        >
          →
        </button>
      </div>

      {/* PROGRESS BAR */}
      <div className="absolute bottom-0 left-0 w-full h-[3px] bg-white/20">
        <div key={index} className="h-full bg-yellow-500 animate-progress"></div>
      </div>
    </section>
  );
}