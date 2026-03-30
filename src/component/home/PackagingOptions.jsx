import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCheck } from "react-icons/fa";
import { HiOutlineShoppingBag } from "react-icons/hi";

const packagingCards = [
  {
    id: 1,
    title: "Plastic Wrap",
    price: "Included",
    img: "/home-packing1.jpg",
    desc: "Crystal-clear protective wrapping with our embossed gold seal for discreet luxury.",
    features: [
      "Medical-grade transparency",
      "Anti-static interior",
      "Recyclable material",
      "Tamper-evident closure",
    ],
  },
  {
    id: 2,
    title: "Luxury Fabric Wrap",
    price: "+10 QAR",
    img: "/services-img4.jpg",
    desc: "Cashmere-lined protective casing with magnetic closure and monogram option.",
    features: [
      "Italian wool exterior",
      "Silk-lined interior",
      "Magnetic seal",
      "Reusable design",
    ],
  },
  {
    id: 3,
    title: "Premium Gift Box",
    price: "+4 QAR",
    img: "/home-packing3.jpg",
    desc: "Handcrafted wooden presentation case with velvet interior and scent capsule.",
    features: [
      "Sandalwood construction",
      "French velvet lining",
      "Integrated scent capsule",
      "Heirloom quality",
    ],
  },
];

const PackagingOptions = () => {
  const [activeId, setActiveId] = useState(null);

  return (
    <div className="relative bg-[#f8f5f2] py-20 px-6 md:px-16 lg:px-24">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-light text-[#1c1c1c] mb-3 tracking-tight">The Final Touch</h2>
        <div className="flex justify-center items-center">
          <div className="w-16 h-px bg-[#D4AF37] mx-4"></div>
          <p className="text-lg text-[#D4AF37] tracking-widest font-medium">PACKAGING OPTIONS</p>
          <div className="w-16 h-px bg-[#D4AF37] mx-4"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {packagingCards.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveId(activeId === item.id ? null : item.id)}
              className={`bg-white rounded-2xl shadow-xl h-full flex flex-col ring-1 ring-black/10 overflow-visible group hover:scale-105 transition-transform duration-500 cursor-pointer 
              ${activeId === item.id ? "border-3 border-[#D4AF37]" : ""}`}
              data-aos="zoom-in"
            >
              <div className="relative overflow-hidden h-96">
                <img src={item.img} alt={item.title} className="mx-auto rounded-t h-96 bg-cover bg-center object-contain transition-all duration-500 group-hover:scale-110 relative z-10" />
                <div className="absolute inset-0 rounded-t-xl bg-black/30 z-20 pointer-events-none"></div>
                <span className="absolute left-4 bottom-6 bg-[#D4AF37] text-black group-hover:text-[#D4AF37] group-hover:bg-[#1c1c1c] px-5 py-1 rounded-full text-sm font-medium z-30">{item.price}</span>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-medium text-[#1c1c1c] mb-2">{item.title}</h3>
                <p className="text-sm text-[#2c2c2c] mb-4 leading-relaxed">{item.desc}</p>
                <ul className="mt-auto space-y-2.5">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <FaCheck className="text-[#D4AF37] mt-0.5 h-4 w-4" />
                      <span className="text-[#1c1c1c]">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Link to='/booknow'>
        <div className="flex justify-center">
          <button className="flex items-center gap-2 border px-8 py-3 rounded-full bg-black text-white transition duration-1000 text-lg hover:scale-105">
            Book Your Order <HiOutlineShoppingBag />
          </button>
        </div>
      </Link>
    </div>
  );
};

export default PackagingOptions;