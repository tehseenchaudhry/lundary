import React from 'react';

const VisionSidebar = () => {
  return (
    <div className="lg:col-span-1" data-aos="fade-right">
      <div className="sticky top-8">
        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
          <img 
            src="/vision-img.jpg" 
            alt="Akoya Vision" 
            className='w-full h-[700px] object-cover'
          />
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <h3 className="text-2xl font-bold mb-2">
              Excellence in Every Detail
            </h3>
            <p className='text-sm opacity-90'>
              Technology, Artistry, and Care
            </p>
          </div>
        </div>

        <div
          className="mt-6 bg-[#D4AF37] rounded-xl shadow-lg p-6 text-white"
          data-aos="zoom-in"
        >
          <h4 className="font-bold text-lg mb-3">
            Experience Excellence Today
          </h4>
          <button className="w-full bg-white text-[#D4AF37] hover:bg-gray-100 font-bold py-3 px-4 rounded-lg transition-all duration-300 hover:scale-105">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default VisionSidebar;