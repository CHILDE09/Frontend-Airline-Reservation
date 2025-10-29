import React, { useState } from 'react';
import Header from './components/Header';
import FlightSearch from './components/FlightSearch';
import FlightList from './components/FlightList';
import BookingModal from './components/BookingModal';
import flightsData from './data/flights.json'; // your mock data

function App() {
  const [flights, setFlights] = useState([]);
  const [selectedFlight, setSelectedFlight] = useState(null);

  const handleSearch = (criteria) => {
    const results = flightsData.filter(flight =>
      flight.from.toLowerCase() === criteria.from.toLowerCase() &&
      flight.to.toLowerCase() === criteria.to.toLowerCase() &&
      flight.date === criteria.date
    );
    setFlights(results);
  };

  return (
    <div className="container mx-auto p-4">
      <Header />
      <FlightSearch onSearch={handleSearch} />
      <FlightList flights={flights} onBook={setSelectedFlight} />
      <BookingModal flight={selectedFlight} onClose={() => setSelectedFlight(null)} />
    </div>
  );
}

export default App;
