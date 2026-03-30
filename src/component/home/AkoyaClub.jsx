import React from 'react';
import { FaCheck, FaPlus, FaInfoCircle } from "react-icons/fa";
import { MdOutlineAutoAwesome } from "react-icons/md";

const AkoyaClub = () => {
  const benefits = [
    "Priority scheduling with 2-hour pickup windows",
    "Dedicated garment concierge",
    "Complimentary fragrance infusion",
    "Luxury packaging as standard",
    "Bi-annual complimentary couture care",
    "Exclusive seasonal offers"
  ];

  return (
    <div className="bg-[#1c1c1c] border-t-2 border-b-3 border-t-[#D4AF37] border-b-[#D4AF37]/70 text-white py-16 px-4 overflow-x-hidden">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">

        <div className="relative" data-aos="fade-right" data-aos-delay="100">
          <img src="/akoya-club.jpg" alt="Akoya Club" className="rounded-2xl shadow-lg w-full" />
          <span className="absolute -top-3 -right-3 bg-[#D4AF37] flex items-center gap-2 text-black font-semibold px-4 py-2 rounded-full shadow-lg">
            EXCLUSIVE <MdOutlineAutoAwesome />
          </span>
        </div>

        <div className="flex flex-col gap-6" data-aos="fade-left" data-aos-delay="200">
          <h2 className="text-3xl font-light text-[#D4AF37]">Akoya Club</h2>
          <h4 className="text-sm font-bold tracking-widest text-gray-300">FOR THE FEW WHO KNOW</h4>
          <div className="w-18 h-0.5 bg-[#D4AF37]"></div>
          <p className="text-gray-300">
            Our invitation-only membership program offers unparalleled benefits for those who demand the absolute best in garment care and convenience.
          </p>
          <ul className="flex flex-col gap-2">
            {benefits.map((benefit, index) => (
              <li key={index} className="flex items-center gap-2">
                <FaCheck className="text-[#D4AF37]" />{benefit}
              </li>
            ))}
          </ul>
          <div className="flex gap-4 mt-4">
            <button className="flex items-center gap-2 border border-[#D4AF37] text-[#D4AF37] px-4 py-2 rounded-full hover:bg-[#D4AF37] hover:text-black transition" data-aos="zoom-in" data-aos-delay="300">
              Request Invitation <FaPlus />
            </button>
            <button className="flex items-center gap-2 bg-[#D4AF37] text-black px-4 py-2 rounded-full hover:bg-yellow-600 transition" data-aos="zoom-in" data-aos-delay="400">
              Learn More <FaInfoCircle />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AkoyaClub;