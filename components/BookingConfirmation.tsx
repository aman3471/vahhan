
import React from 'react';
import { Ride, Location } from '../types';

interface BookingConfirmationProps {
  ride: Ride;
  locations: Location;
}

export const BookingConfirmation: React.FC<BookingConfirmationProps> = ({ ride, locations }) => {
  const otp = Math.floor(1000 + Math.random() * 9000);

  return (
    <div className="p-6 text-white">
      <h2 className="text-2xl font-bold text-primary text-center">Ride Confirmed!</h2>
      <p className="text-center text-gray-300 mb-6">Your driver is on the way.</p>

      <div className="bg-secondary p-4 rounded-lg">
        <div className="flex items-center space-x-4">
          <img src={ride.image} alt={ride.driver.name} className="w-16 h-16 rounded-full border-2 border-primary" />
          <div>
            <p className="font-bold text-lg">{ride.driver.name} <span className="text-sm font-normal text-gray-400">({ride.driver.rating} ★)</span></p>
            <p className="text-gray-300">{ride.vehicle}</p>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-gray-700 flex justify-between items-center">
            <div>
                <p className="text-sm text-gray-400">OTP</p>
                <p className="text-2xl font-bold tracking-widest text-primary">{otp}</p>
            </div>
            <div className="text-right">
                 <p className="text-sm text-gray-400">Arriving in</p>
                 <p className="text-2xl font-bold text-primary">{ride.eta} mins</p>
            </div>
        </div>
      </div>
      
       <div className="mt-6">
            <h3 className="font-bold text-gray-200 mb-2">Trip Details</h3>
            <div className="text-sm space-y-2 text-gray-400">
                <p><span className="font-semibold text-gray-300">From:</span> {locations.pickup}</p>
                <p><span className="font-semibold text-gray-300">To:</span> {locations.destination}</p>
            </div>
       </div>

    </div>
  );
};
