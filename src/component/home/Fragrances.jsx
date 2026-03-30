import React from 'react';
import { Link } from 'react-router-dom';

const fragranceCards = [
  {
    id: 1,
    img: '/fragrance-card1.jpg',
    title: 'Maknoun',
    desc: 'A luxurious fragrance that embodies the charm of a confident man. A refined blend of fresh fruits, elegant florals, and a warm base of musk and amber, leaving an unforgettable signature.',
  },
  {
    id: 2,
    img: '/fragrance-card2.jpg',
    title: 'Mad',
    desc: 'A powerful masculine fragrance that radiates prestige and luxury. Its unique composition blends saffron, jasmine, and incense, with a leathery amber base for a timeless presence.',
  },
  {
    id: 3,
    img: '/fragrance-card3.jpg',
    title: 'Lulwa',
    desc: 'The fragrance of radiant femininity, combining modern freshness with timeless elegance. A stunning blend of bergamot, ginger, and patchouli with a soft musky touch, leaving a memorable sparkle.',
  },
  {
    id: 4,
    img: '/fragrance-card4.jpg',
    title: 'Sadf',
    desc: 'A refreshing fragrance for both men and women, featuring bright citrus notes, warm ginger, and ambergris for an elegant and long-lasting touch.',
  }
];

const Fragrances = () => {
  return (
    <div className="py-12 bg-gray-200 px-4 md:px-12" data-aos="fade-up">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Akoya Signature Fragrances</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">Premium scents crafted to elevate your laundry experience</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {fragranceCards.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition duration-1000 flex flex-col hover:scale-105" data-aos="zoom-in">
            <img src={item.img} alt="" className='w-full h-48 object-cover' />
            <div className="p-5 flex flex-col">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 mb-4">{item.desc}</p>
              <div className="flex justify-between gap-28 mx-auto">
                <span className='text-lg font-bold text-[#D4AF37]'>7 QAR</span>
                <Link to='/booknow'>
                  <button className="px-4 py-1 bg-[#D4AF37] text-white rounded-full text-sm hover:opacity-90 transition">Add</button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Fragrances;