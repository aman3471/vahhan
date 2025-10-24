
import React, { useState, useEffect } from 'react';
import { Ride } from '../types';
import { BikeIcon, AutoIcon, CabIcon } from './IconComponents';
import { generateRideDescription } from '../services/geminiService';

interface RideCardProps {
  ride: Ride;
  onSelectRide: (ride: Ride) => void;
}

const rideIcons: { [key: string]: React.ReactNode } = {
  bike: <BikeIcon className="h-8 w-8 text-primary" />,
  auto: <AutoIcon className="h-8 w-8 text-primary" />,
  cab: <CabIcon className="h-8 w-8 text-primary" />,
};

export const RideCard: React.FC<RideCardProps> = ({ ride, onSelectRide }) => {
  const [description, setDescription] = useState('Fetching details...');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDescription = async () => {
      setIsLoading(true);
      const desc = await generateRideDescription(ride.driver.name, ride.vehicle);
      setDescription(desc);
      setIsLoading(false);
    };

    fetchDescription();
  }, [ride.driver.name, ride.vehicle]);

  return (
    <div 
      className="bg-secondary p-4 rounded-lg flex items-center space-x-4 cursor-pointer hover:bg-gray-700 transition-colors"
      onClick={() => onSelectRide(ride)}
    >
      <div>{rideIcons[ride.icon]}</div>
      <div className="flex-1">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold text-white">{ride.type}</h3>
          <p className="text-lg font-bold text-primary">₹{ride.fare}</p>
        </div>
        <p className="text-sm text-gray-400">{ride.eta} min away</p>
        {isLoading ? (
             <div className="mt-1 h-4 bg-gray-600 rounded w-3/4 animate-pulse"></div>
        ) : (
            <p className="text-xs text-gray-300 mt-1 italic">"{description}"</p>
        )}
      </div>
    </div>
  );
};
