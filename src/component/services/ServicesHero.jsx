import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { motion } from "framer-motion";
import 'swiper/css';
import 'swiper/css/pagination';

const ServicesHero = () => {
  const textVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 }
    }
  };

  const lineVariant = {
    hidden: { scaleX: 0 },
    visible: {
      scaleX: 1,
      transition: { duration: 0.6 }
    }
  };

  const btnVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { delay: 0.4, duration: 0.6 }
    }
  };

  return (
    <Swiper
      className="w-full h-[90vh]"
      speed={2000}
      loop={true}
      autoplay={{ delay: 3000 }}
      pagination={{ clickable: true }}
      modules={[Autoplay, Pagination]}
    >
      <SwiperSlide>
        <div className="w-full h-full relative">
          <img
            src="/services-swiper1.jpg"
            className="w-full h-full object-cover"
            alt=""
          />

          <div className="absolute inset-0 bg-[#1c1c1c]/60 flex justify-center items-center">
            <motion.div
              className="text-center px-6"
              variants={textVariant}
              initial="hidden"
              animate="visible"
              key="slide1"
            >
              <motion.h1
                className="md:text-5xl text-xl font-light text-white mb-6"
                variants={textVariant}
              >
                Premium Garment Care
              </motion.h1>

              <div className="flex items-center justify-center mb-8">
                <motion.div
                  className="w-16 h-px bg-[#D4AF37] mx-4 origin-left"
                  variants={lineVariant}
                />
                <motion.p
                  className="text-xl text-[#D4AF37] tracking-widest"
                  variants={textVariant}
                >
                  Experience the Akoya difference
                </motion.p>
                <motion.div
                  className="w-16 h-px bg-[#D4AF37] mx-4 origin-left"
                  variants={lineVariant}
                />
              </div>

              <motion.button
                className="bg-[#D4AF37] hover:bg-[#c9a227] text-[#1c1c1c] px-8 py-2 rounded-full text-lg font-medium"
                variants={btnVariant}
              >
                Book a Collection
              </motion.button>
            </motion.div>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  );
};

export default ServicesHero;