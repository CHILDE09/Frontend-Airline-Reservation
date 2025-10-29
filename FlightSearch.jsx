import React, { useState } from 'react';

const FlightSearch = ({ onSearch }) => {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');

  const handleSearch = () => {
    onSearch({ from, to, date });
  };

  return (
    <div className="p-4 bg-gray-100 rounded mb-4">
      <input
        type="text"
        placeholder="From"
        value={from}
        onChange={e => setFrom(e.target.value)}
        className="border p-2 mr-2"
      />
      <input
        type="text"
        placeholder="To"
        value={to}
        onChange={e => setTo(e.target.value)}
        className="border p-2 mr-2"
      />
      <input
        type="date"
        value={date}
        onChange={e => setDate(e.target.value)}
        className="border p-2 mr-2"
      />
      <button onClick={handleSearch} className="bg-blue-600 text-white p-2 rounded">
        Search Flights
      </button>
    </div>
  );
};

export default FlightSearch;
