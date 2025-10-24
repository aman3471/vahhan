
import React from 'react';
import { Ride, BookingStep } from '../types';

interface TripStatusProps {
  ride: Ride;
  status: BookingStep.IN_PROGRESS | BookingStep.COMPLETED;
  onNewBooking: () => void;
}

export const TripStatus: React.FC<TripStatusProps> = ({ ride, status, onNewBooking }) => {
  const isInProgress = status === BookingStep.IN_PROGRESS;

  return (
    <div className="p-6 text-center text-white">
      {isInProgress ? (
        <>
          <h2 className="text-2xl font-bold text-primary animate-pulse">Trip in Progress</h2>
          <p className="text-gray-300 mt-2">Enjoy your ride with {ride.driver.name}!</p>
          <div className="mt-6">
            <img src="https://i.imgur.com/uN9t2oI.png" alt="Map" className="rounded-lg opacity-75" />
          </div>
          <p className="text-sm text-gray-500 mt-4">You will reach your destination soon.</p>
        </>
      ) : (
        <>
          <h2 className="text-2xl font-bold text-green-400">Trip Completed!</h2>
          <p className="text-gray-300 mt-2">You have reached your destination.</p>
          <div className="my-6 p-4 bg-secondary rounded-lg">
            <p className="text-gray-400">Amount Paid</p>
            <p className="text-4xl font-bold text-primary">₹{ride.fare}</p>
          </div>
          <p className="text-gray-400 mb-4">We hope you had a pleasant journey!</p>
          <button
            onClick={onNewBooking}
            className="w-full bg-primary text-secondary font-bold py-3 rounded-md hover:bg-yellow-400 transition-colors duration-300"
          >
            Book Another Ride
          </button>
        </>
      )}
    </div>
  );
};
