import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { motion } from "framer-motion";
import 'swiper/css';
import "swiper/css/navigation";
import 'swiper/css/pagination';

const HomeHero = () => {
  const swiperRef = useRef(null);

  const slides = [
    {
      image: "/home-swiper1.jpg",
      title: "Premium Garment Care",
      subtitle: "Expert cleaning for your most delicate fabrics"
    },
    {
      image: "/home-swiper2.jpg",
      title: "Eco-Conscious Cleaning",
      subtitle: "Sustainable methods without compromising quality"
    },
    {
      image: "/home-swiper3.jpg",
      title: "Precision Pressing",
      subtitle: "Impeccable finishes for business and formalwear"
    }
  ];

  return (
    <div className="relative">
      <Swiper 
        onSwiper={(swiper) => (swiperRef.current = swiper)} 
        className="relative w-full h-[90vh]" 
        speed={2000} 
        loop={true} 
        autoplay={{ delay: 3500 }} 
        effect='fade' 
        navigation={{ nextEl: '.custom-next', prevEl: '.custom-prev' }} 
        pagination={{ clickable: true }} 
        modules={[Autoplay, Pagination, Navigation]}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="w-full h-full relative">
              <img src={slide.image} className="w-full h-full object-cover" alt="" />
              <div className='absolute inset-0 bg-[#1c1c1c]/60'>
                <motion.div
                  className="absolute inset-0 flex flex-col items-start justify-center md:px-20 text-left px-6"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <h1 className="md:text-5xl text-4xl font-light text-white mb-6">{slide.title}</h1>
                  <div className="flex items-center mb-8">
                    <p className="text-xl text-[#D4AF37] tracking-widest">{slide.subtitle}</p>
                  </div>
                  <motion.button
                    className="bg-[#D4AF37] hover:bg-[#c9a227] text-[#1c1c1c] px-8 py-3 rounded-full text-lg font-medium"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                  >
                    Schedule Pickup
                  </motion.button>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom navigation buttons */}
      <div className="custom-prev absolute left-4 top-1/2 -translate-y-1/2 z-10 cursor-pointer" onClick={() => swiperRef.current?.slidePrev()}>
        <div className="w-12 h-12 bg-[#1c1c1c]/60 rounded-full flex items-center justify-center shadow-md">
          <FaChevronLeft className="w-8 h-8 text-[#D4AF37]" />
        </div>
      </div>

      <div className="custom-next absolute right-4 top-1/2 -translate-y-1/2 z-10 cursor-pointer" onClick={() => swiperRef.current?.slideNext()}>
        <div className="w-12 h-12 bg-[#1c1c1c]/60 rounded-full flex items-center justify-center shadow-md">
          <FaChevronRight className="w-8 h-8 text-[#D4AF37]" />
        </div>
      </div>
    </div>
  );
};


export default HomeHero