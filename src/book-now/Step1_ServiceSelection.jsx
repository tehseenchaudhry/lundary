import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedService } from '../BookNow-Redux/Features/BookingSlice';

const services = [
  { id: 1, title: "Washing & Ironing", para: 'Complete washing with ironing', icon: "👕" },
  { id: 2, title: "Washing, Ironing & Perfume", para: 'Complete washing with ironing and perfume', icon: "✨" },
  { id: 3, title: "Dry Clean", para: 'Professional dry clean', icon: "🧥" },
];

const Step1_ServiceSelection = () => {
  const dispatch = useDispatch();
  const selectedService = useSelector((state) => state.booknow.selectedService);

  return (
    <>
      <h3 className="text-2xl font-light mb-6 pt-5">Choose Service Type:</h3>
      <div className="grid md:grid-cols-3 gap-6">
        {services.map((s) => (
          <div
            key={s.id}
            onClick={() => dispatch(setSelectedService(s))}
            className={`border text-center rounded-xl py-6 px-3 cursor-pointer ${selectedService?.id === s.id
                ? "border-[#D4AF37] shadow-lg bg-[#D4AF37]/20"
                : "border-gray-200"
              }`}
          >
            <div className="text-4xl mb-3">{s.icon}</div>
            <p className="font-semibold text-xl">{s.title}</p>
            <p className="text-sm text-gray-400">{s.para}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default Step1_ServiceSelection;