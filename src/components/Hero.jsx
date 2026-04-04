import React, { useEffect, useState } from "react";
import "../styles/hero.css";
import slide1 from "../assets/slide1.jpg";
import slide2 from "../assets/slide2.jpg";
import slide3 from "../assets/slide3.jpg";

const heroSlides = [
  {
    id: 1,
    image: slide1,
    eyebrow: "Advanced Diagnostics",
    title: "Early answers for smarter treatment decisions",
    description:
      "Access reliable laboratory testing, clear reporting, and responsive care support from one trusted diagnostics partner.",
    highlight: "Fast turnaround",
  },
  {
    id: 2,
    image: slide2,
    eyebrow: "Home Convenience",
    title: "Book sample collection without leaving home",
    description:
      "Choose the tests you need, schedule quickly, and let our team bring premium diagnostics to your doorstep.",
    highlight: "Home sample pickup",
  },
  {
    id: 3,
    image: slide3,
    eyebrow: "Specialist Support",
    title: "Featured services built around your health needs",
    description:
      "From preventive screening to specialist-led diagnostics, discover services designed to keep care simple and dependable.",
    highlight: "Trusted specialists",
  },
];

const Hero = ({ promo }) => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveSlide((currentSlide) => (currentSlide + 1) % heroSlides.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, []);

  const currentSlide = heroSlides[activeSlide];
  const heading = promo || currentSlide.title;

  return (
    <div className="h-div relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden text-white">
      {heroSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === activeSlide ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={index !== activeSlide}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#12133fcc] via-[#252774b8] to-[#4c4f9185]" />
        </div>
      ))}

      <div className="absolute inset-0 flex items-center">
        <div className="w-full px-4 sm:px-5 md:px-8 lg:px-16">
          <div className="max-w-[78%] sm:max-w-[68%] md:max-w-[58%] lg:max-w-2xl rounded-[22px] border border-white/20 bg-white/5 p-3 sm:p-4 md:p-5 lg:p-7 backdrop-blur-[1px] shadow-2xl">
            <p className="mb-2 inline-flex w-fit rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/85 sm:mb-3 sm:text-sm">
              {currentSlide.eyebrow}
            </p>
            <h1 className="mb-2 text-lg font-bold leading-tight sm:mb-2 sm:text-2xl md:mb-3 md:text-3xl lg:mb-4 lg:text-5xl">
              {heading}
            </h1>
            <p className="mb-3 max-w-md text-xs leading-5 text-white/90 sm:text-sm sm:leading-5 md:mb-4 md:max-w-lg md:text-base md:leading-6 lg:mb-5 lg:max-w-2xl lg:text-xl">
              {currentSlide.description}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <button
                onClick={() => (window.location.href = "/book-test")}
                className="w-fit rounded-lg bg-white px-4 py-2 text-xs font-bold text-[#252774] shadow-md transition duration-300 hover:bg-gray-100 sm:px-5 sm:py-2.5 sm:text-sm md:text-sm lg:px-6 lg:py-3 lg:text-base"
              >
                Book Now
              </button>
              <div className="inline-flex w-fit max-w-full rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-medium text-white/90 sm:px-3 sm:py-1.5 sm:text-xs md:text-sm">
                {currentSlide.highlight}
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3 sm:mt-6">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveSlide(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === activeSlide
                    ? "w-10 bg-white"
                    : "w-2.5 bg-white/45 hover:bg-white/70"
                }`}
                aria-label={`Show slide ${index + 1}: ${slide.title}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
