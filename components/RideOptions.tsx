
import React from 'react';
import { Ride } from '../types';
import { RideCard } from './RideCard';

interface RideOptionsProps {
  rides: Ride[];
  onSelectRide: (ride: Ride) => void;
}

export const RideOptions: React.FC<RideOptionsProps> = ({ rides, onSelectRide }) => {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold text-white mb-4 px-2">Choose your ride</h2>
      <div className="space-y-3">
        {rides.map((ride) => (
          <RideCard key={ride.id} ride={ride} onSelectRide={onSelectRide} />
        ))}
      </div>
    </div>
  );
};
