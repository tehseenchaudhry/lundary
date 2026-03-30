import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import BookNowHeader from '../book-now/BookNowHeader';
import Step1_ServiceSelection from '../book-now/Step1_ServiceSelection';
import Step2_GarmentSelection from '../book-now/Step2_GarmentSelection';
import Step3_SteamIncense from '../book-now/Step3_SteamIncense';
import Step4_Perfume from '../book-now/Step4_Perfume';
import Step5_Packaging from '../book-now/Step5_Packaging';
import Step6_PersonalizedCard from '../book-now/Step6_PersonalizedCard';
import NavigationButtons from '../book-now/NavigationButtons';
import OrderSummary from '../book-now/OrderSummary';
import GuestModal from '../book-now/GuestModal';

const BookNow = () => {
  const step = useSelector((state) => state.booknow.step);
  const [showGuestModal, setShowGuestModal] = useState(false);
  const cardFrom = useSelector((state) => state.booknow.cardFrom);

  const handleBookNow = () => {
    if (step === 6 && !cardFrom.trim()) {
      toast.error("Please enter your name for the personalized card.");
      return;
    }
    setShowGuestModal(true);
  };

  return (
    <div className="min-h-screen bg-[#3a2c17] px-6 py-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow overflow-hidden">
          <BookNowHeader />
          <div className="h-[70vh] overflow-y-auto p-4">
            {step === 1 && <Step1_ServiceSelection />}
            {step === 2 && <Step2_GarmentSelection />}
            {step === 3 && <Step3_SteamIncense />}
            {step === 4 && <Step4_Perfume />}
            {step === 5 && <Step5_Packaging />}
            {step === 6 && <Step6_PersonalizedCard />}
          </div>
          <NavigationButtons />
        </div>
        <OrderSummary />
      </div>
      {showGuestModal && <GuestModal setShowGuestModal={setShowGuestModal} />}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default BookNow;