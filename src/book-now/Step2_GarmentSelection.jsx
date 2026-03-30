import React from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../BookNow-Redux/Features/BookingSlice';

const garments = {
  men: [
    { id: 1, name: "Thobe", price: 10 },
    { id: 2, name: "Bisht", price: 15 },
    { id: 3, name: "Men's Suit", price: 20 },
    { id: 4, name: "Ghutra", price: 5 },
  ],
  women: [
    { id: 5, name: "Jalabiya", price: 6 },
    { id: 6, name: "Scarf", price: 2 },
  ],
};

const Step2_GarmentSelection = () => {
  const dispatch = useDispatch();

  return (
    <>
      <h3 className="text-2xl font-light mb-6 pt-5">What clothes are you sending us?</h3>
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h4 className="font-semibold mb-4">Men's</h4>
          {garments.men.map((g) => (
            <div
              key={g.id}
              onClick={() => dispatch(addItem(g))}
              className="flex justify-between border p-3 rounded mb-3 hover:bg-gray-200 cursor-pointer"
            >
              <span>{g.name}</span>
              <button className="text-xl text-[#D4AF37]">+</button>
            </div>
          ))}
        </div>
        <div>
          <h4 className="font-semibold mb-4">Women's</h4>
          {garments.women.map((g) => (
            <div
              key={g.id}
              onClick={() => dispatch(addItem(g))}
              className="flex justify-between border p-3 rounded mb-3 hover:bg-gray-200 cursor-pointer"
            >
              <span>{g.name}</span>
              <button className="text-xl text-[#D4AF37]">+</button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Step2_GarmentSelection;