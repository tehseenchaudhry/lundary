import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RxCross1 } from "react-icons/rx";
import { toast } from 'react-toastify';
import { removeItem, increaseQty, decreaseQty, setIncense, setPerfume, setSelectedService, setSelectedPackaging, setCouponCode } from '../BookNow-Redux/Features/BookingSlice';
import GuestModal from './GuestModal';

const INCENSE_PRICE = 8;
const FRAGRANCE_PRICE = 4;

const OrderSummary = () => {
  const dispatch = useDispatch();
  const { selectedService, cart, steam, incense, perfume, perfumeConfirmed, selectedPackaging, couponCode, step, cardFrom } = useSelector((state) => state.booknow);
  const [showGuestModal, setShowGuestModal] = useState(false);

  const itemsTotal = cart.reduce((sum, i) => sum + Number(i.price) * Number(i.qty), 0);
  const finalTotal = itemsTotal + (incense ? INCENSE_PRICE : 0) + (perfume && perfumeConfirmed ? FRAGRANCE_PRICE : 0) + (selectedPackaging ? Number(selectedPackaging.price) : 0);

  const handleBookNow = () => {
    if (step === 6 && !cardFrom?.trim()) {
      toast.error("Please enter your name for the personalized card.");
      return;
    }
    setShowGuestModal(true);
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow flex flex-col h-fit">
        <div className="p-6 pb-3 border-b">
          <div className="text-2xl flex justify-center items-center gap-3 font-semibold text-[#D4AF37]">
            <h3>Order Summary</h3>
          </div>
        </div>

        {(selectedService || cart.length > 0 || steam || incense || perfume || selectedPackaging) && (
          <div className="overflow-y-auto px-6 py-4 hide-scrollbar max-h-[40vh]">
            {selectedService && (
              <div className="flex justify-between pb-2 border-b mb-3">
                <p>Service Type:</p>
                <div className="flex items-center gap-2">
                  {selectedService.icon} {selectedService.title}
                  <RxCross1 onClick={() => dispatch(setSelectedService(null))} className="text-red-500 cursor-pointer" />
                </div>
              </div>
            )}

            {cart.map((i) => (
              <div key={i.id} className="bg-gray-100 rounded p-3 mb-3">
                <div className="flex justify-between text-sm">
                  <span>{i.name}</span>
                  <button onClick={() => dispatch(removeItem(i.id))} className="text-red-500"><RxCross1 /></button>
                </div>
                <div className="flex justify-between mt-2">
                  <div className="flex gap-2 items-center">
                    <button onClick={() => dispatch(decreaseQty(i.id))} className="bg-gray-300 px-2 rounded">-</button>
                    <span>{i.qty}</span>
                    <button onClick={() => dispatch(increaseQty(i.id))} className="bg-gray-300 px-2 rounded">+</button>
                  </div>
                  <span className="text-sm">{i.price * i.qty} QAR</span>
                </div>
              </div>
            ))}

            {steam && (
              <div className="flex justify-between text-sm border-b pb-2 mb-3">
                <span>Steam Finishing</span>
                <span className="text-green-600">Included</span>
              </div>
            )}

            {incense && (
              <div className="flex justify-between text-sm border-b pb-2 mb-3">
                <span>Incense</span>
                <span>+8 QAR <button onClick={() => dispatch(setIncense(false))} className="text-red-500 ml-2"><RxCross1 /></button></span>
              </div>
            )}

            {perfume && perfumeConfirmed && (
              <div className="flex justify-between text-sm border-b pb-2 mb-3">
                <span>Fragrance</span>
                <span>+4 QAR <button onClick={() => dispatch(setPerfume(false))} className="text-red-500 ml-2"><RxCross1 /></button></span>
              </div>
            )}

            {selectedPackaging && (
              <div className="border-b pb-2 mb-3 text-sm">
                <div className="flex justify-between">
                  <span>Packaging</span>
                  <span>{selectedPackaging.price === 0 ? "Free" : `+${selectedPackaging.price} QAR`}
                    <button onClick={() => dispatch(setSelectedPackaging(null))} className="text-red-500 ml-2"><RxCross1 /></button>
                  </span>
                </div>
                <p className="text-xs text-gray-600 mt-1">{selectedPackaging.title}</p>
              </div>
            )}
          </div>
        )}

        <div className="border-t bg-gray-100 p-4">
          <div className="flex gap-2 mb-4">
            <input 
              type="text" 
              placeholder="Enter coupon code" 
              value={couponCode} 
              onChange={(e) => dispatch(setCouponCode(e.target.value))} 
              className="flex-1 border rounded px-3 py-2 text-sm" 
            />
            <button 
              disabled={!couponCode.trim()} 
              className={`px-3 rounded text-sm ${couponCode.trim() ? "bg-[#3a2c17] text-white" : "bg-gray-300 text-white cursor-not-allowed"}`}
            >
              Apply
            </button>
          </div>
          
          <div className="flex justify-between font-bold text-lg mb-4">
            <span>Final Price</span>
            <span className="text-[#D4AF37]">{finalTotal} QAR</span>
          </div>

          {/* Book Now Button */}
          <button
            onClick={handleBookNow}
            disabled={step === 6 && !cardFrom?.trim()}
            className={`w-full py-3 rounded font-semibold text-white transition ${step === 6 && !cardFrom?.trim() 
              ? "bg-gray-300 cursor-not-allowed" 
              : "bg-[#D4AF37] hover:bg-[#c9a227]"
            }`}
          >
            Book Now
          </button>
        </div>
      </div>

      {/* Guest Modal */}
      {showGuestModal && <GuestModal setShowGuestModal={setShowGuestModal} />}
    </>
  );
};

export default OrderSummary;