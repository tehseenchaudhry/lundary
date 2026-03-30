import React from 'react';
import { FaTshirt, FaBoxOpen, FaGift, FaWhatsapp, FaRobot } from "react-icons/fa";
import { GiBoxUnpacking } from 'react-icons/gi';
import { MdIron } from 'react-icons/md';
import { TbSpray } from 'react-icons/tb';

const serviceCards = [
  { title: 'Select Wash Type', desc: 'Standard or Express wash options to suit your needs', icon: <FaTshirt className="text-[#D4AF37] w-8 h-8 mb-2" /> },
  { title: 'Choose Garments', desc: 'From daily wear to delicate couture - we handle all', icon: <GiBoxUnpacking className="text-[#D4AF37] w-8 h-8 mb-2" /> },
  { title: 'Steam Finishing', desc: 'Professional pressing for impeccable results', icon: <MdIron className="text-[#D4AF37] w-8 h-8 mb-2" /> },
  { title: 'Fragrance Infusion', desc: 'Luxury scents for men and women', icon: <TbSpray className="text-[#D4AF37] w-8 h-8 mb-2" /> },
  { title: 'Packaging', desc: 'Choose from our premium wrapping options', icon: <FaBoxOpen className="text-[#D4AF37] w-8 h-8 mb-2" /> },
  { title: 'Personalization', desc: 'Add a custom card for gifts', icon: <FaGift className="text-[#D4AF37] w-8 h-8 mb-2" /> },
  { title: 'WhatsApp Checkout', desc: 'Easy confirmation via WhatsApp', icon: <FaWhatsapp className="text-[#D4AF37] w-8 h-8 mb-2" /> },
  { title: 'AI Assistance', desc: '3D avatars guide you in Arabic & English', icon: <FaRobot className="text-[#D4AF37] w-8 h-8 mb-2" /> },
];

const ServiceJourney = () => {
  return (
    <div className="py-20 px-6 md:px-16 lg:px-24 bg-[#f8f5f2]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-light text-center mb-16" data-aos="fade-up">
          Our Service Journey
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceCards.map((item, idx) => (
            <div 
              key={idx} 
              className="bg-white p-4 rounded-xl shadow-sm hover:shadow-lg transition" 
              data-aos="fade-up" 
              data-aos-delay={idx * 150}
            >
              <div className="flex justify-center">{item.icon}</div>
              <h3 className="text-lg font-medium mb-2 mt-2 text-center">
                {idx + 1}. {item.title}
              </h3>
              <p className='text-[#2c2c2c] text-sm text-center'>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceJourney;