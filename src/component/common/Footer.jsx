import React from 'react';
import { Link } from 'react-router-dom';
import { FaTwitter, FaInstagram, FaFacebook } from "react-icons/fa";
import { FiChevronRight } from "react-icons/fi";
import { IoLocationOutline, IoCallOutline } from "react-icons/io5";
import { MdOutlineMailOutline } from "react-icons/md";


const Footer = () => {
 

  return (
    <footer className='bg-[#1C1C1C] px-4 md:px-6'>
      <div className="py-16 px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Logo & Social - Zoom In */}
        <div data-aos="zoom-in">
          <div className="flex item-center gap-2 mb-6">
            <img src="akoya-logo.jpg" alt="" className='w-36 h-12 mt-4 mx-auto md:ml-4' />
          </div>
          <p className="text-white/70 mb-4 leading-relaxed">
            Luxury garment care redefined. Serving Doha's discerning clients with unparalleled quality and service.
          </p>
          <div className="flex gap-4 mt-6">
            <Link to='/' className='text-white/70 transition-colors'>
              <FaTwitter className='h-5 w-5 hover:text-[#D4AF37]' />
            </Link>
            <Link to='/' className='text-white/70 hover:text-[#D4AF37] transition-colors'>
              <FaInstagram className='h-5 w-5' />
            </Link>
            <Link to='/' className='text-white/70 hover:text-[#D4AF37] transition-colors'>
              <FaFacebook className='h-5 w-5' />
            </Link>
          </div>
        </div>

        {/* Services - Zoom In */}
        <div data-aos="zoom-in" data-aos-delay="100">
          <h3 className='text-lg font-medium text-[#D4AF37] mb-6 tracking-wide'>OUR SERVICES</h3>
          <ul className="space-y-3">
            {[
              "Premium Laundry",
              "Dry Cleaning",
              "Steam Pressing",
              "Fragrance Infusion",
              "Couture Care",
              "VIP Club",
            ].map((service, idx) => (
              <li key={idx} className="transform transition-transform duration-300 hover:translate-x-1">
                <Link
                  to="/services"
                  className="flex items-center gap-2 text-white/70 hover:text-[#D4AF37] transition-colors duration-300"
                >
                  <FiChevronRight className="w-4 h-4 text-[#D4AF37]" />
                  <span className="tracking-wide">{service}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact - Zoom In */}
        <div data-aos="zoom-in" data-aos-delay="200">
          <h3 className='text-lg font-medium text-[#D4AF37] mb-6 tracking-wide'>CONTACT US</h3>
          <address className='not-italic text-white/70 space-y-3'>
            <div className="flex items-start gap-2">
              <IoLocationOutline className='h-5 w-5 text-[#D4AF37] mt-0.5' />
              <span>West Bay, Doha, Qatar</span>
            </div>
            <div className="flex items-start gap-2">
              <IoCallOutline className='h-5 w-5 text-[#D4AF37] mt-0.5' />
              <span>+974 3368 9993</span>
            </div>
            <div className="flex items-center gap-3 text-white/70">
              <MdOutlineMailOutline className="h-5 w-5 text-[#D4AF37] flex-shrink-0" />
              <a
                href="mailto:Akoyaluxurylaundry@gmail.com"
                className="transition-colors break-all text-sm"
              >
                Akoyaluxurylaundry@gmail.com
              </a>
            </div>
          </address>
        </div>

        {/* Newsletter - Zoom In */}
        <div data-aos="zoom-in" data-aos-delay="300">
          <h3 className='text-lg font-medium text-[#D4AF37] mb-6 tracking-wide'>NEWSLETTER</h3>
          <p className="text-white/70 mb-6 text-sm">Subscribe for exclusive offers and garment care tips.</p>
          <form action="" className="space-y-3">
            <input type="email" placeholder='Your Email address' className='text-sm w-full px-3 py-3 bg-[#2C2C2C] border border-[#D4AF37]/30 rounded focus:outline-none focus:ring-1 focus:ring-[#D4AF37] text-white placeholder-white/50' />
            <button className='w-full px-6 py-3 bg-[#D4AF37] text-[#1C1C1C] font-medium rounded transition-colors'>Subscribe</button>
          </form>
        </div>
      </div>

      <div className="border-t border-[#D4AF37]/10 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-white/50 text-sm">
          <p>© 2026 Akoya Luxury Laundry. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="" className="hover:text-[#D4AF37]">
              Privacy Policy
            </a>
            <a href="" className="hover:text-[#D4AF37]">
              Terms of Service
            </a>
            <a href="" className="hover:text-[#D4AF37]">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;