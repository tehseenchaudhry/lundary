import React from 'react';

const fabricSpecialists = [
  { 
    name: 'Ahmed Al‑Mansoori', 
    role: 'Head of Couture Care', 
    desc: '20+ years in luxury garment care', 
    img: '/Ahmed.jpg' 
  },
  { 
    name: 'Layla Hassan', 
    role: 'Fabric Technology Expert', 
    desc: 'Fabric scientist and preservation expert', 
    img: '/layla.jpg' 
  },
  { 
    name: 'Yousef Ibrahim', 
    role: 'Operations Director', 
    desc: 'Ensuring seamless service delivery', 
    img: '/yousef.jpg' 
  },
];

const FabricSpecialists = () => {
  return (
    <div className="py-20 px-6 md:px-16 lg:px-24 bg-white">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-light mb-4" data-aos="fade-up">
          Meet Our Fabric Specialists
        </h2>
        <div 
          className="w-24 h-px bg-[#D4AF37] mx-auto my-6" 
          data-aos="fade-up" 
          data-aos-delay={100}
        ></div>
        <p 
          className="text-[#2c2c2c] max-w-2xl mx-auto mb-12" 
          data-aos="fade-up" 
          data-aos-delay={200}
        >
          Our team of garment care experts brings decades of combined experience in handling luxury fabrics
        </p>
        <div className="grid md:grid-cols-3 gap-10">
          {fabricSpecialists.map((item, idx) => (
            <div 
              key={idx} 
              className="bg-[#f8f5f2] p-8 rounded-xl" 
              data-aos="fade-up" 
              data-aos-delay={idx * 150}
            >
              <img 
                src={item.img} 
                alt={item.name} 
                className='w-32 h-32 rounded-full mx-auto mb-6 object-cover border-4 border-[#D4AF37]' 
              />
              <h4 className="text-xl font-medium">{item.name}</h4>
              <p className="text-[#D4AF37] mb-4">{item.role}</p>
              <p className="text-[#2c2c2c] text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FabricSpecialists;