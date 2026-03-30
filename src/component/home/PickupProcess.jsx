import React from 'react';
import { Link } from 'react-router-dom';
import { FaCalendarCheck } from "react-icons/fa";
import { IoFlashOutline } from "react-icons/io5";
import { IoMdCheckmark } from "react-icons/io";
import { HiOutlineShoppingBag } from "react-icons/hi";
import { FaPlus } from "react-icons/fa6";

const steps = [
  {
    id: 1,
    icon: FaCalendarCheck,
    title: "Schedule Your Pickup",
    desc: "Book through our app, WhatsApp, or website. We offer flexible 2-hour pickup windows.",
    features: ["24/7 booking availability", "Recurring pickup scheduling available"],
    video: "/firstVideo.mp4",
    position: "left"
  },
  {
    id: 2,
    icon: HiOutlineShoppingBag,
    title: "Professional Collection",
    desc: "Our uniformed valets arrive in discreet luxury vehicles with garment bags.",
    features: ["Contactless pickup available", "Digital receipt provided"],
    video: "/secondVideo.mp4",
    position: "right"
  },
  {
    id: 3,
    icon: IoFlashOutline,
    title: "Expert Processing",
    desc: "Your garments receive specialized care at our state-of-the-art facility.",
    features: ["Individual garment tracking", "Quality control at every stage"],
    video: "/thirdVideo.mp4",
    position: "left"
  },
  {
    id: 4,
    icon: IoMdCheckmark,
    title: "Luxury Delivery",
    desc: "Impeccably packaged garments returned at your preferred time.",
    features: ["Same-day delivery available", "Hanger-ready with protective covers"],
    image: "/packing-img.jpg",
    position: "right"
  }
];

const PickupProcess = () => {
  return (
    <div className="relative bg-[#f6f0e9] py-20 px-6 md:px-16 lg:px-24">
      <div className="text-center mb-20" data-aos="fade-down">
        <h2 className="text-3xl md:text-4xl font-light text-[#1c1c1c] mb-3 tracking-tight">How It Works</h2>
        <div className="flex justify-center items-center mb-8">
          <div className="w-16 h-px bg-[#D4AF37] mx-4"></div>
          <p className="text-lg text-[#D4AF37] tracking-widest font-medium">SEAMLESS PICKUP PROCESS</p>
          <div className="w-16 h-px bg-[#D4AF37] mx-4"></div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 relative">
        <div className="hidden md:block absolute left-1/2 top-0 h-full w-0.5 bg-[#E6D7A3]" />

        {steps.map((step, index) => (
          <div key={step.id} className={`grid md:grid-cols-2 gap-20 items-center mb-28 relative ${index % 2 !== 0 ? '' : ''}`}>
            
            {step.position === "left" ? (
              <>
                <div className="relative rounded-2xl shadow-lg" data-aos="fade-right">
                  <video autoPlay muted loop playsInline className="w-full h-72 object-cover rounded-2xl hover:scale-105 transition-all duration-1000">
                    <source src={step.video} />
                  </video>
                  <span className="absolute -right-6 top-1/2 -translate-y-1/2 bg-[#D4AF37] text-white w-12 h-12 rounded-full flex items-center justify-center font-bold">{step.id}</span>
                </div>
                <div className="bg-white rounded-2xl shadow-md p-8" data-aos="fade-left">
                  <div className="flex items-center gap-3 mb-3">
                    <step.icon className="text-[#D4AF37] w-5 h-5" />
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-4">{step.desc}</p>
                  <div className="border border-gray-200 mb-4"></div>
                  <ul className="space-y-2 text-sm text-gray-700">
                    {step.features.map((feature) => (
                      <li key={feature} className="flex gap-2"><IoMdCheckmark className="text-[#D4AF37]" />{feature}</li>
                    ))}
                  </ul>
                </div>
              </>
            ) : (
              <>
                <div className="bg-white rounded-2xl shadow-md p-8 order-2 md:order-1" data-aos="fade-right">
                  <div className="flex items-center gap-3 mb-3">
                    <step.icon className="text-[#D4AF37] w-6 h-6" />
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-4">{step.desc}</p>
                  <div className="border border-gray-200 mb-4"></div>
                  <ul className="space-y-2 text-sm text-gray-700">
                    {step.features.map((feature) => (
                      <li key={feature} className="flex gap-2"><IoMdCheckmark className="text-[#D4AF37]" />{feature}</li>
                    ))}
                  </ul>
                </div>
                <div className="group relative rounded-2xl shadow-lg order-1 md:order-2" data-aos="fade-left">
                  {step.video ? (
                    <video autoPlay muted loop playsInline className="w-full h-72 object-cover rounded-2xl group-hover:scale-105 transition-transform duration-1000">
                      <source src={step.video} />
                    </video>
                  ) : (
                    <img src={step.image} alt="Delivery" className="w-full h-72 object-cover rounded-2xl group-hover:scale-105 transition-transform duration-1000" />
                  )}
                  <div className="bg-gray-900/40 absolute inset-0 rounded-2xl group-hover:scale-105 transition-transform duration-1000"></div>
                  <span className="absolute -left-6 top-1/2 -translate-y-1/2 bg-[#D4AF37] text-white w-12 h-12 rounded-full flex items-center justify-center font-bold">{step.id}</span>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      <Link to=''>
        <div className="flex justify-center mt-20">
          <button className="flex items-center gap-2 border px-8 py-3 rounded-full bg-black text-white transition duration-1000 text-lg hover:scale-105">
            Schedule Your Pickup <FaPlus />
          </button>
        </div>
      </Link>
    </div>
  );
};

export default PickupProcess;