import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setPerfume, setSelectedFragrance, setPerfumeConfirmed } from '../BookNow-Redux/Features/BookingSlice';
import { FaCheck } from "react-icons/fa6";

const womenFragrances = [
  { img: "/fragrance-card3.jpg", title: "Rose Blossom", desc: "Soft & elegant fragrance" },
  { img: "/fragrance-card4.jpg", title: "Lavender Mist", desc: "Fresh calming scent" },
];

const menFragrances = [
  { img: "/fragrance-card1.jpg", title: "Ocean Breeze", desc: "Fresh & strong fragrance" },
  { img: "/fragrance-card2.jpg", title: "Woody Musk", desc: "Deep masculine scent" },
  { img: "/fragrance-card3.jpg", title: "Citrus Power", desc: "Energetic & bold aroma" },
];

const Step4_Perfume = () => {
  const dispatch = useDispatch();
  const { perfume, selectedFragrance, perfumeConfirmed } = useSelector((state) => state.booknow);

  return (
    <>
      <h3 className="text-xl font-light mb-3 pt-5">Would you like your clothes to be perfumed?</h3>
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => {
            dispatch(setPerfume(true));
            dispatch(setPerfumeConfirmed(false));
            dispatch(setSelectedFragrance(null));
          }}
          className={`px-6 w-[50vh] py-2.5 border rounded ${perfume && "border-[#D4AF37] shadow-lg bg-[#D4AF37]/20"}`}
        >
          Yes
        </button>
        <button
          onClick={() => {
            dispatch(setPerfume(false));
            dispatch(setPerfumeConfirmed(false));
            dispatch(setSelectedFragrance(null));
          }}
          className={`px-6 w-[50vh] py-2.5 border rounded ${!perfume && "border-[#D4AF37] shadow-lg bg-[#D4AF37]/20"}`}
        >
          No
        </button>
      </div>

      {perfume && (
        <>
          <h2 className="mb-2 font-medium">Choose your preferred fragrance:</h2>
          <div className="gap-6 grid md:grid-cols-2 grid-cols-1">
            {/* Women */}
            <div className="flex-1 space-y-4">
              <p className="font-medium mb-0 text-sm text-[#D4AF37] text-center">Women's</p>
              <div className="bg-gray-200 h-px"></div>
              <div className="grid grid-cols-1 gap-4">
                {womenFragrances.map((item, idx) => {
                  const isSelected = selectedFragrance === item.img;
                  return (
                    <div
                      key={idx}
                      className={`border-2 rounded-lg p-2 cursor-pointer ${isSelected ? "border-[#D4AF37] shadow-lg bg-[#D4AF37]/20" : "border-gray-200"}`}
                      onClick={() => {
                        dispatch(setSelectedFragrance(item.img));
                        dispatch(setPerfumeConfirmed(false));
                      }}
                    >
                      <img src={item.img} alt={item.title} className="w-full h-64 bg-cover rounded-xl" />
                      <p className="text-xl font-medium mt-2 text-center">{item.title}</p>
                      <p className="text-sm text-gray-600 text-center">{item.desc}</p>
                      {isSelected && (
                        <div className="pt-3 flex items-center justify-center gap-1 text-[#D4AF37] text-xs">
                          <FaCheck className="text-xs" />
                          <span>Selected</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Men */}
            <div className="flex-1 space-y-4">
              <p className="font-medium mb-0 text-sm text-[#D4AF37] text-center">Men's</p>
              <div className="bg-gray-200 h-px"></div>
              <div className="grid grid-cols-1 gap-4">
                {menFragrances.map((item, idx) => {
                  const isSelected = selectedFragrance === item.img;
                  return (
                    <div
                      key={idx}
                      className={`border-2 rounded-lg p-2 cursor-pointer ${isSelected ? "border-[#D4AF37] shadow-lg bg-[#D4AF37]/20" : "border-gray-200"}`}
                      onClick={() => {
                        dispatch(setSelectedFragrance(item.img));
                        dispatch(setPerfumeConfirmed(false));
                      }}
                    >
                      <img src={item.img} alt={item.title} className="w-full h-64 bg-cover rounded-xl" />
                      <p className="text-xl font-medium mt-2 text-center">{item.title}</p>
                      <p className="text-sm text-gray-600 text-center">{item.desc}</p>
                      {isSelected && (
                        <div className="pt-3 flex items-center justify-center gap-1 text-[#D4AF37] text-xs">
                          <FaCheck className="text-xs" />
                          <span>Selected</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </>
      )}

      {perfume && selectedFragrance && (
        <div className="p-4 rounded bg-blue-50 mt-6 border border-blue-200">
          <label className="flex gap-3 items-start">
            <input
              type="checkbox"
              checked={perfumeConfirmed}
              onChange={(e) => dispatch(setPerfumeConfirmed(e.target.checked))}
              className="mt-1 border-gray-300"
            />
            <div className="text-sm text-blue-800">
              <p>I confirm that I do not have any allergy to this fragrance.</p>
              <p className="text-xs text-blue-600 mt-1">This confirmation is required for your safety.</p>
            </div>
          </label>
        </div>
      )}
    </>
  );
};

export default Step4_Perfume;