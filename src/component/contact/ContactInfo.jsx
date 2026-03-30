import React from 'react';
import { CiLocationOn } from "react-icons/ci";
import { IoCallOutline } from "react-icons/io5";
import { MdOutlineMailOutline } from "react-icons/md";
import { FaInstagram, FaTwitter, FaFacebookMessenger } from "react-icons/fa";

const ContactInfo = () => {
  const contactDetails = [
    {
      icon: CiLocationOn,
      title: "Location",
      value: "West Bay, Doha, Qatar",
      delay: 0
    },
    {
      icon: IoCallOutline,
      title: "Phone",
      value: "+974 1234 5678",
      delay: 100
    },
    {
      icon: MdOutlineMailOutline,
      title: "Email",
      value: "info@akoyalaundry.com",
      delay: 200
    }
  ];

  const socialIcons = [
    { icon: FaInstagram, label: "Instagram" },
    { icon: FaTwitter, label: "Twitter" },
    { icon: FaFacebookMessenger, label: "Messenger" }
  ];

  return (
    <div data-aos="fade-right">
      <h3 className="text-xl font-medium text-[#1c1c1c] mb-6">How to reach us</h3>
      <p className="text-[#2c2c2c] leading-relaxed mb-8">
        Our concierge team is available to assist you with any inquiries.
      </p>

      <div className="space-y-6">
        {contactDetails.map((item, idx) => (
          <div key={idx} className="flex items-start" data-aos="fade-up" data-aos-delay={item.delay}>
            <div className="bg-[#D4AF37]/10 p-3 rounded-lg mr-4">
              <item.icon className="text-[#D4AF37] h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-medium">{item.title}</h3>
              <p>{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* SOCIAL ICONS */}
      <h3 className="text-lg font-medium mt-10 mb-4" data-aos="fade-up">
        Follow Us
      </h3>
      <div className="flex gap-4" data-aos="zoom-in">
        {socialIcons.map((social, idx) => (
          <div 
            key={idx}
            className="w-10 h-10 flex items-center justify-center bg-[#1c1c1c] text-white rounded-full hover:bg-[#D4AF37] cursor-pointer transition-colors duration-300"
          >
            <social.icon />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactInfo;