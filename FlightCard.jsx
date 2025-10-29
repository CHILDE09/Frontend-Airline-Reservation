import React from 'react';

const FlightCard = ({ flight, onBook }) => {
  return (
    <div className="border p-4 rounded mb-2 flex justify-between items-center">
      <div>
        <p>{flight.from} → {flight.to}</p>
        <p>Date: {flight.date}</p>
        <p>Price: ${flight.price}</p>
      </div>
      <button onClick={() => onBook(flight)} className="bg-green-600 text-white p-2 rounded">
        Book
      </button>
    </div>
  );
};

export default FlightCard;
