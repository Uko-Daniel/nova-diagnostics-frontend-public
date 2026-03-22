// src/components/SubscribeCard.js
import React from "react";

const SubscribeCard = () => {
  return (
    <div className=" bg-black text-white py-6 px-4 rounded-lg shadow-md flex flex-col items-center justify-center">
      <h2 className="text-xl font-bold mb-4">Subscribe to NovaCare for FREE</h2>
      <form className="flex items-center w-full max-w-md">
        <input
          type="email"
          placeholder="Enter your email"
          className="flex-grow p-3 rounded-l-lg text-black border-none outline-none"
          required
        />
        <button
          type="submit"
          className="bg-[#252774] hover:bg-blue-800 text-white px-4 py-3 rounded-r-lg font-semibold"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
};

export default SubscribeCard;