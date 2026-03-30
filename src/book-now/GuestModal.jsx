import React, { useState } from 'react';
import { RxCross1 } from "react-icons/rx";
import { FiUser } from "react-icons/fi";
import { toast } from 'react-toastify';

const GuestModal = ({ setShowGuestModal }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    whatsapp: "",
    unitNumber: "",
    zone: "",
    street: "",
    building: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!formData.fullName || !formData.whatsapp || !formData.zone || !formData.street || !formData.building) {
      toast.error("Please fill all required fields!");
      return;
    }
    toast.success("Order placed successfully!");
    setShowGuestModal(false);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-md z-50">
      <div className="w-[50vh] md:w-[80vh]">
        <div className="bg-[#6b5530] text-white px-4 py-2 rounded-t-2xl flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#D4AF37] text-white rounded-full flex items-center justify-center">
              <FiUser className="h-7 w-7" />
            </div>
            <div className="flex flex-col pt-5">
              <h3 className="font-semibold text-lg">Guest Order Information</h3>
              <p className="text-sm mb-4 text-gray-300">Please provide your contact details to place the order</p>
            </div>
          </div>
          <button onClick={() => setShowGuestModal(false)} className="rounded-full flex justify-center items-center text-white hover:bg-gray-300 hover:text-black h-8 w-8">
            <RxCross1 className="h-5 w-5" />
          </button>
        </div>
        <div className="bg-gray-100 rounded-b-2xl shadow-lg py-3 px-6 h-[60vh] overflow-y-auto hide-scrollbar">
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-sm mb-1">Full Name *</label>
                <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Enter your full name" className="w-full text-sm border-2 border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#D4AF37] bg-white mb-3" />
              </div>
              <div>
                <label className="block font-semibold text-sm mb-1">Email Address (Optional)</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="your@email.com (optional)" className="w-full border-2 border-gray-300 text-sm rounded px-3 py-2 focus:outline-none focus:border-[#D4AF37] mb-3 bg-white" />
              </div>
            </div>
            <div>
              <label className="block font-semibold text-sm mb-1">WhatsApp Number *</label>
              <input type="tel" name="whatsapp" value={formData.whatsapp} onChange={handleChange} placeholder="+974" className="w-full rounded px-3 py-2 text-sm focus:outline-none focus:border-[#D4AF37] border-2 border-gray-300 bg-white mb-3" />
            </div>
            <div>
              <label className="block font-semibold text-sm mb-1">Delivery Address *</label>
            </div>
            <div>
              <label className="block font-semibold text-sm mb-1">Unit Numbers <span className="text-gray-400">(optional)</span></label>
              <input type="text" name="unitNumber" value={formData.unitNumber} onChange={handleChange} placeholder="e.g., 101" className="w-full rounded px-3 py-2 text-sm focus:outline-none focus:border-[#D4AF37] border-2 border-gray-300 bg-white mb-3" />
            </div>
            <div className="grid grid-1 md:grid-cols-3 gap-2">
              <div>
                <label className="block font-semibold text-sm mb-1">Zone *</label>
                <input type="text" name="zone" value={formData.zone} onChange={handleChange} placeholder="e.g., Zone 38" className="w-full rounded px-3 py-2 text-sm focus:outline-none focus:border-[#D4AF37] border-2 border-gray-300 bg-white mb-3" />
              </div>
              <div>
                <label className="block font-semibold text-sm mb-1">Street *</label>
                <input type="text" name="street" value={formData.street} onChange={handleChange} placeholder="e.g., Al Sadd Street" className="w-full rounded px-3 py-2 text-sm focus:outline-none focus:border-[#D4AF37] border-2 border-gray-300 bg-white mb-3" />
              </div>
              <div>
                <label className="block font-semibold text-sm mb-1">Building Number*</label>
                <input type="text" name="building" value={formData.building} onChange={handleChange} placeholder="e.g., 25" className="w-full rounded px-3 py-2 text-sm focus:outline-none focus:border-[#D4AF37] border-2 border-gray-300 bg-white mb-3" />
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-6 text-sm md:text-xl">
            <button onClick={() => setShowGuestModal(false)} className="px-4 py-2 rounded border text-gray-700 hover:bg-gray-100 w-[50vh] text-sm">Cancel</button>
            <button onClick={handleSubmit} className="px-4 py-2 rounded bg-[#D4AF37] text-white hover:bg-[#D4AF37]/90 w-[50vh] text-sm">Proceed with Order</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuestModal;