import React from 'react';
import { useSelector } from 'react-redux';

const BookNowHeader = () => {
  const step = useSelector((state) => state.booknow.step);

  return (
    <>
      <div className="flex justify-between">
        {[1, 2, 3, 4, 5, 6].map((s) => (
          <div
            key={s}
            className={`flex-1 h-2 transition-colors duration-500 ${step >= s ? "bg-[#D4AF37]" : "bg-white"}`}
          />
        ))}
      </div>
      <div className="bg-[#6b5530] text-center py-6 text-white/60">
        <h2 className="text-[#D4AF37] font-light text-2xl">AKOYA PREMIUM LAUNDRY</h2>
        <p>Step {step} of 6</p>
      </div>
    </>
  );
};

export default BookNowHeader;