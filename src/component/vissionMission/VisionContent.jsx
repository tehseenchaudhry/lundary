import React from 'react';

const coreValues = [
  {
    title: "Excellence",
    desc: "Every item, every wash, every fragrance meets the highest standards.",
    delay: 0
  },
  {
    title: "Innovation",
    desc: "We use advanced systems and smart logistics to deliver faster and cleaner results.",
    delay: 100
  },
  {
    title: "Sustainability",
    desc: "We commit to eco-friendly methods and responsible operations.",
    delay: 200
  },
  {
    title: "Customer Focus",
    desc: "Your satisfaction drives everything we do.",
    delay: 300
  }
];

const VisionContent = () => {
  return (
    <div className="lg:col-span-2 space-y-8">
      {/* VISION */}
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden" data-aos="fade-left">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
          <div className="lg:col-span-2 bg-[#D4AF37] p-8 sm:p-12 flex items-center justify-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-white text-center">
              Our Vision
            </h2>
          </div>
          <div className="lg:col-span-3 p-8 flex items-center">
            <p className="text-md text-gray-700 leading-relaxed">
              To redefine fabric care and personal luxury in Qatar through innovation,
              fragrance, and flawless service — making Akoya Premium Laundry the symbol
              of elegance and trust in every home.
            </p>
          </div>
        </div>
      </div>

      {/* MISSION */}
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden" data-aos="fade-left" data-aos-delay="100">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
          <div className="lg:col-span-3 p-8 flex items-center">
            <p className="text-md text-gray-700 leading-relaxed">
              At Akoya Premium Laundry, we strive to offer premium laundry, delivery,
              and custom perfume solutions that combine technology, artistry, and care.
            </p>
          </div>
          <div className="lg:col-span-2 bg-gray-900 p-8 sm:p-12 flex items-center justify-center">
            <h2 className="text-4xl lg:text-5xl font-bold text-white text-center">
              Our Mission
            </h2>
          </div>
        </div>
      </div>

      {/* CORE VALUES */}
      <div
        className="bg-white rounded-2xl shadow-xl overflow-hidden p-8 sm:p-12"
        data-aos="fade-up"
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-10 text-center">
          Our Core Values
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {coreValues.map((value, idx) => (
            <div 
              key={idx}
              className="relative p-3 rounded-xl bg-gray-100 border-l-4 border-[#D4AF37] hover:shadow-lg transition-all duration-300"
              data-aos="fade-up"
              data-aos-delay={value.delay}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#D4AF37] rounded-lg flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{value.title}</h3>
                  <p className="text-gray-700 leading-relaxed text-sm">{value.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VisionContent;