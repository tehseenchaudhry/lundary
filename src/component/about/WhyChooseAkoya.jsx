import React from 'react';
import { FaShieldAlt, FaUserCheck, FaClock } from "react-icons/fa";

const whyChooseCards = [
  { 
    title: 'Premium Quality', 
    desc: 'We use only the finest eco-friendly detergents and state-of-the-art equipment', 
    icon: <FaShieldAlt className="text-[#c9a227] mx-auto mb-6 w-10 h-10" /> 
  },
  { 
    title: 'Personalized Service', 
    desc: 'Tailored solutions for each garment with our expert fabric specialists', 
    icon: <FaUserCheck className="text-[#c9a227] mx-auto mb-6 w-10 h-10" /> 
  },
  { 
    title: 'Convenience', 
    desc: '24/7 booking with flexible pickup and delivery options', 
    icon: <FaClock className="text-[#c9a227] mx-auto mb-6 w-10 h-10" /> 
  },
];

const WhyChooseAkoya = () => {
  return (
    <div className="py-20 px-6 md:px-16 lg:px-24 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-light text-center mb-16" data-aos="fade-up">
          Why Choose <span className='text-[#c9a227]'>Akoya</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          {whyChooseCards.map((item, idx) => (
            <div 
              key={idx} 
              className="bg-[#f8f5f2] p-6 rounded-xl text-center" 
              data-aos="fade-up" 
              data-aos-delay={idx * 150}
            >
              {item.icon}
              <h3 className='text-xl font-medium mb-3'>{item.title}</h3>
              <p className='text-[#2c2c2c] text-sm'>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhyChooseAkoya;