import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import { motion } from "framer-motion";
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

const ContactHero = () => {
  const slides = [
    {
      image: "/crousel-img1.jpg",
      title: "Contact Akoya Laundry",
      subtitle: "Luxury laundry services tailored to your needs in Doha, Qatar"
    },
    {
      image: "/about-bg.jpg",
      title: "Professional Care",
      subtitle: "Expert fabric handling with eco-friendly detergents"
    },
    {
      image: "/crausel-img3.jpg",
      title: "Express Service",
      subtitle: "Quick turnaround without compromising quality"
    }
  ];

  return (
    <Swiper
      className="w-full h-[90vh]"
      speed={2000}
      loop
      autoplay={{ delay: 3500 }}
      effect="fade"
      pagination={{ clickable: true }}
      modules={[Autoplay, EffectFade, Pagination]}
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={index} className="group">
          <div className="w-full h-full relative">
            <img src={slide.image} className="w-full h-full object-cover" alt="" />
            <motion.div 
              className="absolute inset-0 bg-black/70 flex flex-col justify-center items-center text-white text-center p-5"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl font-light mb-5 tracking-tight">
                {slide.title}
              </h1>
              <p className="max-w-xl text-lg text-[#D4AF37]">
                {slide.subtitle}
              </p>
              <motion.div 
                className="w-32 h-px bg-[#D4AF37] mt-5" 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
              />
            </motion.div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}; 

export default ContactHero;