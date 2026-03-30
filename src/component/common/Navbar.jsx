import React, { useState } from 'react'
import { Link, useLocation  } from 'react-router-dom'
import { FaBars } from "react-icons/fa6";
import { RxCross1 } from "react-icons/rx";
import { useEffect } from "react";


const Navbar = () => {
  const [icon, setIcon] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation(); 

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) setScrolled(true);
      else setScrolled(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  // Pages jahan background dark constant ho
  const darkBgPages = ["/login", "/signup", "/forgot", "/vision"];
  const isDarkBg = darkBgPages.includes(location.pathname);



  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 flex items-center justify-between p-2 px-10 transition-all duration-300
        ${isDarkBg 
          ? "bg-gray-900/95" 
          : scrolled 
            ? "bg-black/40 backdrop-blur-md shadow-xl border-b border-white/10" 
            : "bg-transparent"}
      `}
    >

      {/* Logo */}
      <img
        src="/akoya-logo.jpg"
        alt="logo"
        className="w-24 h-10 cursor-pointer  rounded"
      />


      {/* Menu */}
      <ul className={icon === true ? "hidden lg:flex items-center font-medium text-white/80" : "flex flex-col absolute top-20 right-10  w-4/5  p-5 gap-y-3 bg-black/70 backdrop-blur-md  rounded-2xl  text-left text-white/80 "}>

        <Link to="/" onClick={()=>setIcon(true)}>
          <li className="md:hover:text-white md:hover:scale-105 md:hover:bg-transparent hover:bg-[#D4AF37]/20 p-4 rounded-lg md:text-sm text-lg transition ">HOME</li>
        </Link>

        <Link to="/services" onClick={()=>setIcon(true)}>
          <li className="md:hover:text-white md:hover:scale-105 md:hover:bg-transparent hover:bg-[#D4AF37]/20 p-4 rounded-lg md:text-sm text-lg transition">SERVICES</li>
        </Link>

        <Link to="/about" onClick={()=>setIcon(true)}>
          <li className="md:hover:text-white md:hover:scale-105 md:hover:bg-transparent hover:bg-[#D4AF37]/20 p-4 rounded-lg md:text-sm text-lg transition">ABOUT</li>
        </Link>

        <Link to="/vision" onClick={()=>setIcon(true)}>
          <li className="md:hover:text-white md:hover:scale-105 md:hover:bg-transparent hover:bg-[#D4AF37]/20 p-4 rounded-lg md:text-sm text-lg transition">VISION & MISSION</li>
        </Link>

        <Link to="/contact" onClick={()=>setIcon(true)}>
          <li className="md:hover:text-white md:hover:scale-105 md:hover:bg-transparent hover:bg-[#D4AF37]/20 p-4 rounded-lg md:text-sm text-lg transition mr-16">CONTACT</li>
        </Link>


        <div className=' flex flex-col gap-8 lg:flex lg:flex-row '>

          <Link to="/login" onClick={()=>setIcon(true)}>
            <button className="border border-[#D4AF37] w-full rounded-xl  text-white px-3 py-3  md:py-1.5 md:rounded-full font-medium transition-all duration-300  md:hover:scale-105 hover:bg-[#D4AF37]/20  md:text-sm text-lg">
              Client Login
            </button>
          </Link>

          <Link to="/booknow" onClick={()=>setIcon(true)} >
            <button className="border w-full rounded-xl border-[#c9a227] bg-[#c9a227] text-[#1C1C1C] px-3 py-3 md:py-1.5 md:rounded-full hover:bg-[#D4AF37] transition-all duration-300 font-medium md:text-sm text-lg ">
              Book Now
            </button>
          </Link>
        </div>

      </ul>


      <div className='lg:hidden cursor-pointer text-3xl text-white/80'>
        {icon ?
          <FaBars onClick={() => setIcon(!icon)} /> :
          <RxCross1 onClick={() => setIcon(!icon)} />
        }
      </div>

    </nav>
  )
}

export default Navbar