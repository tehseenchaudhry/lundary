import React from 'react';

const AboutHero = () => {
  return (
    <div className='border'>
      <div className="relative h-[95vh] bg-center w-full" style={{ backgroundImage: 'url(/about-bg.jpg)' }}>
        <div className='absolute inset-0 bg-[#1c1c1c]/50'>
          <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
            <h1 
              className="md:text-5xl text-xl font-light text-white mb-6" 
              data-aos="fade-down"
            >
              Luxury Laundry. Reimagined.
            </h1>
            <div className="flex items-center mb-8" data-aos="fade-up" data-aos-delay={100}>
              <div className="w-16 h-px bg-[#D4AF37] mx-4"></div>
              <p className="text-xl text-[#D4AF37] tracking-widest">AKOYA COLLECTION</p>
              <div className="w-16 h-px bg-[#D4AF37] mx-4"></div>
            </div>
            <button 
              className="bg-[#D4AF37] hover:bg-[#c9a227] text-[#1c1c1c] px-8 py-3 rounded-full text-lg font-medium" 
              data-aos="zoom-in" 
              data-aos-delay={200}
            >
              Schedule Your Pickup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutHero;