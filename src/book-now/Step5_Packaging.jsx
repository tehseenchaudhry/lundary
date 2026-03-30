import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedPackaging } from '../BookNow-Redux/Features/BookingSlice';

const packagingOptions = [
  { id: 1, title: "Plastic Packaging", desc: "Standard plastic bag packaging", price: 0, label: "Free", img: "/home-packing1.jpg" },
  { id: 2, title: "Premium Fabric Packaging", desc: "Luxury fabric bag packaging", price: 10, label: "+10 QAR", img: "/services-img4.jpg" },
  { id: 3, title: "Luxury Gift Box", desc: "Elegant gift box packaging", price: 4, label: "+4 QAR", img: "/home-packing3.jpg" },
];

const Step5_Packaging = () => {
  const dispatch = useDispatch();
  const selectedPackaging = useSelector((state) => state.booknow.selectedPackaging);

  return (
    <>
      <h3 className="text-xl font-light mb-6 pt-5">How would you like us to package your garments?</h3>
      <div className="grid md:grid-cols-3 gap-6">
        {packagingOptions.map((p) => (
          <div
            key={p.id}
            onClick={() => dispatch(setSelectedPackaging(p))}
            className={`border w-[95%] h-[60vh] rounded-xl p-4 cursor-pointer transition-all hover:scale-105 ${selectedPackaging?.id === p.id ? "border-[#D4AF37] shadow-lg bg-[#D4AF37]/20" : "border-gray-200"}`}
          >
            <img src={p.img} alt={p.title} className="w- mx-auto h-[30vh] bg-cover rounded-lg mb-3" />
            <h4 className="font-semibold text-center">{p.title}</h4>
            <p className="text-sm text-gray-600 text-center">{p.desc}</p>
            <p className={`text-center mt-2 font-medium ${p.price === 0 ? "text-green-600" : "text-yellow-600"}`}>
              {p.label}
            </p>
          </div>
        ))}
      </div>
    </>
  );
};

export default Step5_Packaging;