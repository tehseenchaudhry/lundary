import React from 'react';
import { Link } from 'react-router-dom';

const WashOptions = () => {
  return (
    <div className="relative py-20 px-6 md:px-16 lg:px-20 overflow-x-hidden" data-aos="fade-up">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-[#1c1c1c] mb-3 tracking-tight">How Would You Like It Washed?</h2>
        <p className="text-lg text-[#D4AF37] font-medium mb-8 uppercase">Choose your experience</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
        <div className="bg-[#F5E1DA] py-6 px-8 h-62 md:h-58 rounded-3xl shadow-lg hover:shadow-2xl transition duration-500" data-aos="fade-right">
          <div className="text-5xl mb-4">🧼</div>
          <h3 className="text-2xl font-bold mb-2 text-[#1c1c1c]">Standard Wash</h3>
          <p className="text-[#2c2c2c] mb-4">Our signature 48-hour service with gentle cleaning, eco-friendly detergents, and basic folding.</p>
          <div className="font-medium text-lg text-[#D4AF37]">From 50 QAR</div>
        </div>
        <div className="bg-[#F5E1DA] py-6 px-8 h-58 rounded-3xl shadow-lg hover:shadow-2xl transition duration-500" data-aos="fade-left">
          <div className="text-5xl mb-4">⚡</div>
          <h3 className="text-2xl font-bold mb-2 text-[#1c1c1c]">Express Wash</h3>
          <p className="text-[#2c2c2c] mb-4">Need it fast? Get 24-hour turnaround, priority processing, and premium care.</p>
          <div className="font-medium text-lg text-[#D4AF37]">From 80 QAR</div>
        </div>
      </div>
      <Link to='/services'>
        <div className="flex justify-center mt-14">
          <button className="bg-[#D4AF37] text-[#1c1c1c] px-8 py-3 rounded-full hover:scale-105 transition duration-500 font-semibold">
            Continue to Garment Selection
          </button>
        </div>
      </Link>
    </div>
  );
};

export default WashOptions;