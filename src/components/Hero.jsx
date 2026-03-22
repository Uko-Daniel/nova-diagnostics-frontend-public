import React from "react";
import "../styles/hero.css";

const Hero = ({promo}) => {
  return (
    <div className="h-div relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] bg-gradient-to-r from-[#252774] to-[#4c4f91] text-white">
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
          {promo || "Special Offer: 10% Off All Tests!"}
        </h1>
        <p className="text-lg sm:text-xl mb-6">
          Book your appointment today and experience premium diagnostics at discounted rates.
        </p>
        <button onClick={() => (window.location.href = "/book-test")}
         className="px-6 py-3 bg-white text-[#252774] font-bold rounded-lg shadow-md hover:bg-gray-100 transition duration-300">
          Book Now
        </button>
      </div>
    </div>
  );
};

export default Hero;
