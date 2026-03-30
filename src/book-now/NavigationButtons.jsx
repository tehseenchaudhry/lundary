import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { prevStep, nextStep } from '../BookNow-Redux/Features/BookingSlice';

const NavigationButtons = () => {
  const dispatch = useDispatch();
  const { step, selectedService, cart, incense, oudConfirmed, perfume, selectedFragrance, perfumeConfirmed, selectedPackaging, cardFrom } = useSelector((state) => state.booknow);

  const isNextDisabled = 
    (step === 1 && !selectedService) ||
    (step === 2 && cart.length === 0) ||
    (step === 3 && incense && !oudConfirmed) ||
    (step === 4 && perfume && (!selectedFragrance || !perfumeConfirmed)) ||
    (step === 5 && !selectedPackaging) ||
    (step === 6 && !cardFrom.trim());

  return (
    <div className={`flex justify-${step === 1 ? "end" : "between"} p-6 bg-gray-100`}>
      {step > 1 && (
        <button onClick={() => dispatch(prevStep())} className="px-6 py-2 bg-white border rounded">
          Back
        </button>
      )}
      {step < 6 && (
        <button
          disabled={isNextDisabled}
          onClick={() => dispatch(nextStep())}
          className={`px-6 py-2 rounded text-white transition ${isNextDisabled ? "bg-gray-300 cursor-not-allowed" : "bg-[#D4AF37]"}`}
        >
          Next
        </button>
      )}
    </div>
  );
};

export default NavigationButtons;