import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSteam, setIncense, setSelectedOud, setOudConfirmed } from '../BookNow-Redux/Features/BookingSlice';

const Step3_SteamIncense = () => {
  const dispatch = useDispatch();
  const { steam, incense, selectedOud, oudConfirmed } = useSelector((state) => state.booknow);

  return (
    <>
      {/* Steam */}
      <div className="mb-6">
        <p className="mb-3 text-xl font-light pt-5">Do you want us to steam the garments?</p>
        <div className="flex gap-4">
          <button
            onClick={() => dispatch(setSteam(true))}
            className={`px-6 w-[50vh] py-2.5 border rounded ${steam && "border-[#D4AF37] shadow-lg bg-[#D4AF37]/20"}`}
          >
            Yes
          </button>
          <button
            onClick={() => dispatch(setSteam(false))}
            className={`px-6 py-2.5 w-[50vh] border rounded ${!steam && "border-[#D4AF37] shadow-lg bg-[#D4AF37]/20"}`}
          >
            No
          </button>
        </div>
      </div>

      {/* Incense */}
      <div className="mb-6">
        <p className="text-xxl font-light mb-3 pt-5">Would you like your clothes to be incensed with Oud?</p>
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => {
              dispatch(setIncense(true));
              dispatch(setOudConfirmed(false));
              dispatch(setSelectedOud(null));
            }}
            className={`px-6 w-[50vh] py-2.5 border rounded ${incense && "border-[#D4AF37] shadow-lg bg-[#D4AF37]/20"}`}
          >
            Yes
          </button>
          <button
            onClick={() => {
              dispatch(setIncense(false));
              dispatch(setOudConfirmed(false));
              dispatch(setSelectedOud(null));
            }}
            className={`px-6 py-2.5 w-[50vh] border rounded ${!incense && "border-[#D4AF37] shadow-lg bg-[#D4AF37]/20"}`}
          >
            No
          </button>
        </div>

        {incense && (
          <div
            className={`border w-72 rounded-xl p-5 space-y-4 cursor-pointer transition-all ${selectedOud === "Premium Cambodian Oud"
                ? "border-[#D4AF37] shadow-lg bg-[#D4AF37]/20"
                : "border-gray-200 bg-gray-50"
              }`}
            onClick={() => dispatch(setSelectedOud("Premium Cambodian Oud"))}
          >
            <img
              src="https://images.unsplash.com/photo-1615634260167-c8cdede054de"
              alt="Premium Cambodian Oud"
              className="h-52 object-cover rounded-lg"
            />
            <div>
              <h4 className="font-semibold text-lg">Premium Cambodian Oud</h4>
              <p className="text-sm text-gray-600">Authentic Cambodian oud with rich, deep aroma</p>
            </div>
          </div>
        )}

        {incense && selectedOud && (
          <div className="p-4 border rounded bg-blue-50 border-blue-200 mt-6">
            <label className="flex gap-3 items-start">
              <input
                type="checkbox"
                checked={oudConfirmed}
                onChange={(e) => dispatch(setOudConfirmed(e.target.checked))}
                className="mt-1"
              />
              <div className="text-sm text-blue-800">
                <p>I confirm that I do not have any allergy to Oud and its components.</p>
                <p className="text-xs text-blue-600 mt-1">This confirmation is required for your safety.</p>
              </div>
            </label>
          </div>
        )}
      </div>
    </>
  );
};

export default Step3_SteamIncense;