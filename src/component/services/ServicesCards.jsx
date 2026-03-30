import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const categories = [
  "All", "Dry Cleaning", "Pressing", "Speciality", "Traditional", "Express", "Add-On",
];

const serviceData = [
  { id: 1, img: '/services-img1.jpg', icon: '🧥', title: 'Dry Cleaning', QAR: 'From 6 QAR', desc: 'Expert care for suits and delicate fabrics using eco-friendly solvents', category: 'Dry Cleaning' },
  { id: 2, img: '/services-img2.jpg', icon: '👔', title: 'Executive Pressing', QAR: 'From 3 QAR', desc: 'Crisp finishes for business attire with precision steam technology', category: 'Pressing' },
  { id: 3, img: '/services-img3.jpg', icon: '👗', title: 'Couture Care', QAR: 'From 7 QAR', desc: 'Hand-cleaning for designer garments and delicate fabrics', category: 'Speciality' },
  { id: 4, img: '/services-img4.jpg', icon: '🕌', title: 'Bisht Restoration', QAR: 'From 25 QAR', desc: 'Traditional cleaning and pressing for Qatari formal wear', category: 'Speciality' },
  { id: 5, img: '/services-img5.jpg', icon: '⚡', title: 'Express Service', QAR: '+30% Premium', desc: '3-hour turnaround for urgent garment needs', category: 'Express' },
  { id: 6, img: '/services-img6.jpg', icon: '🌸', title: 'Fragrance Infusion', QAR: '5 QAR', desc: 'Luxury scent options for your garments', category: 'Add-On' },
  { id: 7, img: '/services-img7.jpg', icon: '👳‍♂️', title: 'Dishdasha', QAR: 'From 4 QAR', desc: "Professional care for men's traditional Qatari garment", category: 'Traditional' },
  { id: 8, img: '/services-img8.jpg', icon: '👦', title: 'Child Dishdasha', QAR: 'From 3 QAR', desc: "Specialized care for children's traditional garments", category: 'Traditional' },
  { id: 9, img: '/services-img9.jpg', icon: '🪔', title: 'Bisht', QAR: 'From 25 QAR', desc: 'Premium care for ceremonial cloak with gold detailing', category: 'Traditional' },
  { id: 10, img: '/services-img10.jpg', icon: '🧕', title: 'Ghutra', QAR: 'From 3 QAR', desc: 'Gentle cleaning for traditional headwear', category: 'Traditional' },
  { id: 11, img: '/services-img11.jpg', icon: '👘', title: 'Kurta', QAR: 'From 4 QAR', desc: 'Care for traditional South Asian tunic', category: 'Traditional' },
  { id: 12, img: '/services-img12.jpg', icon: '👖', title: 'Kurta Pyjama (Set)', QAR: 'From 6 QAR', desc: 'Complete set cleaning for traditional attire', category: 'Traditional' },
  { id: 13, img: '/services-img13.jpg', icon: '👕', title: 'Kameez', QAR: 'From 4 QAR', desc: 'Professional care for traditional long shirts', category: 'Traditional' },
  { id: 14, img: '/services-img14.jpg', icon: '👚', title: 'Jalabiya', QAR: 'From 6 QAR', desc: 'Specialized care for flowing traditional gowns', category: 'Traditional' },
  { id: 15, img: '/services-img15.jpg', icon: '🧕', title: 'Abaya', QAR: 'From 10 QAR', desc: 'Professional cleaning for everyday abayas', category: 'Traditional' },
  { id: 16, img: '/services-img16.jpg', icon: '✨', title: 'Abaya Special', QAR: 'From 12 QAR', desc: 'Premium care for embellished abayas', category: 'Traditional' },
  { id: 17, img: '/services-img17.jpg', icon: '🧣', title: 'Hijab', QAR: 'From 3 QAR', desc: 'Delicate cleaning for headscarves', category: 'Traditional' },
  { id: 18, img: '/services-img18.jpg', icon: '👔', title: 'Gent Suit (3pcs)', QAR: 'From 12 QAR', desc: 'Complete care for 3-piece suits', category: 'Dry Cleaning' },
  { id: 19, img: '/services-img19.jpg', icon: '👗', title: 'Dress (Short)', QAR: 'From 10 QAR', desc: 'Care for cocktail and summer dresses', category: 'Dry Cleaning' },
  { id: 20, img: '/services-img20.jpg', icon: '👰', title: 'Dress (Long)', QAR: 'From 15 QAR', desc: 'Specialized care for evening gowns', category: 'Dry Cleaning' },
  { id: 21, img: '/services-img21.jpg', icon: '🧥', title: 'Overcoat', QAR: 'From 11 QAR', desc: 'Winter coat cleaning and preservation', category: 'Dry Cleaning' },
  { id: 22, img: '/services-img22.jpg', icon: '🎖️', title: 'Military Uniform', QAR: 'From 9 QAR', desc: 'Regimental standard cleaning and pressing', category: 'Speciality' },
  { id: 23, img: '/services-img23.jpg', icon: '👚', title: 'Blouse (Special)', QAR: 'From 4 QAR', desc: 'Delicate care for embellished tops', category: 'Speciality' },
  { id: 24, img: '/services-img24.jpg', icon: '🛁', title: 'Bath Robe', QAR: 'From 4 QAR', desc: 'Deep cleaning for plush bathrobes', category: 'Speciality' },
];

const ServicesCards = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  
  const filteredServices = activeCategory === "All" 
    ? serviceData 
    : serviceData.filter((item) => item.category === activeCategory);

  return (
    <div className="relative bg-[#f8f5f2] py-20 px-6 md:px-16 lg:px-24">
      {/* Heading */}
      <div className="text-center mb-20">
        <h2
          className="text-3xl md:text-4xl font-light text-[#1c1c1c] mb-3 tracking-tight"
          data-aos="fade-up"
        >
          Our Services
        </h2>
        <div className="flex justify-center items-center mb-8" data-aos="fade-up" data-aos-delay="150">
          <div className="w-16 h-px bg-[#D4AF37] mx-4"></div>
          <p className="text-lg text-[#D4AF37] tracking-widest font-medium">LUXURY GARMENT CARE</p>
          <div className="w-16 h-px bg-[#D4AF37] mx-4"></div>
        </div>
      </div>

      {/* Categories */}
      <div className="flex justify-center items-center gap-3 flex-wrap bg-[#f7f4ef] px-0 md:px-24 py-10 rounded-full mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition
              ${activeCategory === cat
                ? "bg-black text-[#D4AF37]"
                : "bg-white text-black hover:bg-gray-200"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Service Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-12 max-w-7xl mx-auto">
        {filteredServices.map((item, index) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            {/* Image */}
            <div
              className="relative h-44 bg-center bg-cover transition-all duration-500 hover:scale-105"
              style={{ backgroundImage: `url(${item.img})` }}
            >
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#d4af37] flex items-center justify-center">
                {item.icon}
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-xl font-medium">{item.title}</h3>
                <span className="text-[#d4af37] font-medium text-sm">{item.QAR}</span>
              </div>
              <p className="text-gray-600 text-sm mb-6">{item.desc}</p>
              <div className="w-full h-px bg-[#D4AF37] mb-3"></div>
              <button className="w-full bg-[#D4AF37] hover:bg-gray-900 transition text-black hover:text-[#D4AF37] font-medium py-1.5 rounded-xl flex items-center justify-center gap-2">
                Order <span className="text-xl">+</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesCards