import React from 'react';
import ContactHero from '../component/contact/ContactHero';
import ContactInfo from '../component/contact/ContactInfo';
import ContactForm from '../component/contact/ContactForm';


const Contact = () => {
 

  return (
    <>
      <ContactHero />

      {/* CONTACT SECTION */}
      <div className="relative bg-[#f8f5f2] py-20 px-6 md:px-10 lg:px-24 overflow-x-hidden">
        <div className="text-center mb-20" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-light text-[#1c1c1c] mb-3">Contact us</h2>
          <div className="flex justify-center items-center mb-8">
            <div className="w-16 h-px bg-[#D4AF37] mx-4"></div>
            <p className="text-lg text-[#D4AF37] tracking-widest font-medium">GET IN TOUCH</p>
            <div className="w-16 h-px bg-[#D4AF37] mx-4"></div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          <ContactInfo />
          <ContactForm />
        </div>
      </div>
    </>
  );
};

export default Contact;