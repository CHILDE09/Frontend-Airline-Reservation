import React from 'react';

const BookingModal = ({ flight, onClose }) => {
  if (!flight) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-6 rounded">
        <h2 className="text-xl mb-2">Booking Confirmation</h2>
        <p>Flight: {flight.from} → {flight.to}</p>
        <p>Date: {flight.date}</p>
        <p>Price: ${flight.price}</p>
        <button onClick={onClose} className="bg-red-600 text-white p-2 rounded mt-4">
          Close
        </button>
      </div>
    </div>
  );
};

export default BookingModal;
