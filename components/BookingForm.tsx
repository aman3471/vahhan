
import React, { useState } from 'react';

interface BookingFormProps {
  onFindRide: (pickup: string, destination: string) => void;
}

export const BookingForm: React.FC<BookingFormProps> = ({ onFindRide }) => {
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pickup || !destination) {
      setError('Please enter both pickup and destination.');
      return;
    }
    setError('');
    onFindRide(pickup, destination);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold text-white mb-4">Where to?</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="pickup" className="text-sm font-medium text-gray-400">Pickup Location</label>
          <input
            id="pickup"
            type="text"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            placeholder="Enter pickup location"
            className="w-full mt-1 p-3 bg-secondary border border-gray-600 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <div>
          <label htmlFor="destination" className="text-sm font-medium text-gray-400">Destination</label>
          <input
            id="destination"
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Enter destination"
            className="w-full mt-1 p-3 bg-secondary border border-gray-600 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        {error && <p className="text-red-400 text-sm">{error}</p>}
        <button
          type="submit"
          className="w-full bg-primary text-secondary font-bold py-3 rounded-md hover:bg-yellow-400 transition-colors duration-300"
        >
          Find Vahhan
        </button>
      </form>
    </div>
  );
};
