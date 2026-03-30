import React from 'react';
import { Link } from 'react-router-dom';
import { RiMessage2Line } from "react-icons/ri";

const ServicesConcierge = () => {
  return (
    <div className="bg-[#1c1c1c] py-20 px-6 md:px-16 lg:px-24 text-center border-b-2 border-white/40">
      <div className="max-w-4xl mx-auto">
        <h3
          className="text-2xl md:text-3xl font-light text-[#D4AF37] mb-6"
          data-aos="fade-up"
        >
          Need Personalized Service?
        </h3>
        <p
          className="text-white/80 mb-8"
          data-aos="fade-up"
          data-aos-delay="150"
        >
          Our VIP concierge team is available 24/7 to handle special requests, delicate items, or bulk orders for businesses and residences.
        </p>
        <Link
          to="/contact"
          className="px-8 py-3 bg-[#D4AF37] text-[#1c1c1c] rounded-full font-medium inline-flex items-center gap-2"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          Contact Concierge <RiMessage2Line className="h-5 w-5" />
        </Link>
      </div>
    </div>
  );
};

export default ServicesConcierge;