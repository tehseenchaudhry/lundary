import React from 'react';
import { Link } from 'react-router-dom';
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { FaArrowRightLong } from "react-icons/fa6";

const signatureCards = [
  {
    id: 1,
    title: "The Platinum Care",
    icon: '🧥',
    desc: "Our highest tier service for your most precious garments. Hand-washed, steamed, and wrapped in protective tissue.",
    img: "/home-swiper1.jpg",
  },
  {
    id: 2,
    title: "Executive Collection",
    icon: '✨',
    desc: "Precision care for business attire. Perfect creases, stain removal, and fabric revitalization.",
    img: "/signature-card2.jpg",
  },
  {
    id: 3,
    title: "Couture Preservation",
    icon: '👔',
    desc: "Specialized care for designer pieces and delicate fabrics. Museum-quality cleaning to maintain texture and color integrity.",
    img: "/signature-card3.jpg",
  },
];

const SignatureLines = () => {
  return (
    <div className="relative bg-[#f8f5f2] py-20 px-6 md:px-16 lg:px-24">
      <div className="text-center mb-12" data-aos="fade-down">
        <h2 className="text-3xl md:text-4xl font-light text-[#1c1c1c] mb-3 tracking-tight">Signature Lines</h2>
        <div className="flex justify-center items-center">
          <div className="w-16 h-px bg-[#D4AF37] mx-4"></div>
          <p className="text-lg text-[#D4AF37] tracking-widest font-medium">THE AKOYA COLLECTION</p>
          <div className="w-16 h-px bg-[#D4AF37] mx-4"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {signatureCards.map((item) => (
            <div key={item.id} className="relative h-[40vh] md:h-[50vh] rounded-3xl overflow-hidden group shadow-lg transition duration-1000 ease-out hover:-translate-y-3 hover:shadow-xl" data-aos="zoom-in">
              <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale transition" />
              <div className="absolute inset-0 bg-black/50"></div>
              <div className="relative z-10 h-full flex flex-col justify-end p-6 text-white">
                <div className="absolute top-12 left-4 w-12 h-12 rounded-full bg-[#d4af37] flex items-center justify-center">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
                <p className="text-sm text-white/80 mb-6">{item.desc}</p>
                <Link to='/services'>
                  <div className="h-8 flex items-center gap-1 bg-[#D4AF37] text-[#1c1c1c] px-4 py- rounded-full w-fit font-medium hover:text-[#D4AF37] transition duration-2000 hover:bg-[#1c1c1c]">
                    <span className="leading-none text-sm">Discover</span>
                    <MdOutlineKeyboardArrowRight className="pt-0.5" />
                  </div>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <Link to='/services'>
          <div className="flex justify-center mt-14">
            <button className="flex items-center gap-2 border px-8 py-3 rounded-full hover:bg-black hover:text-white transition duration-500 text-sm">
              View All Collections <FaArrowRightLong className='pt-0.5' />
            </button>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default SignatureLines;