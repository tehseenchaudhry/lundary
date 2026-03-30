import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setCardFrom, setCardTo } from '../BookNow-Redux/Features/BookingSlice';

const Step6_PersonalizedCard = () => {
  const dispatch = useDispatch();
  const { cardFrom, cardTo } = useSelector((state) => state.booknow);

  return (
    <>
      <h3 className="text-2xl font-light mb-6 pt-5">Want to include a personalized card?</h3>
      <div className="space-y-4">
        <div>
          <label className="block font-medium mb-1">From *</label>
          <input
            type="text"
            placeholder="Your name (required)*"
            value={cardFrom}
            onChange={(e) => dispatch(setCardFrom(e.target.value))}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:border-yellow-500 border-gray-300"
          />
        </div>
        <div>
          <label className="block font-medium mb-1">To (optional)</label>
          <input
            type="text"
            placeholder="Recipient's name (optional)"
            value={cardTo}
            onChange={(e) => dispatch(setCardTo(e.target.value))}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:border-yellow-500 border-gray-300"
          />
        </div>
      </div>
    </>
  );
};

export default Step6_PersonalizedCard;