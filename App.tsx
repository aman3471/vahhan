
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { BookingForm } from './components/BookingForm';
import { RideOptions } from './components/RideOptions';
import { BookingConfirmation } from './components/BookingConfirmation';
import { TripStatus } from './components/TripStatus';
import { BookingStep, Ride, Location } from './types';

const App: React.FC = () => {
  const [step, setStep] = useState<BookingStep>(BookingStep.IDLE);
  const [locations, setLocations] = useState<Location>({ pickup: '', destination: '' });
  const [availableRides, setAvailableRides] = useState<Ride[]>([]);
  const [selectedRide, setSelectedRide] = useState<Ride | null>(null);

  const handleFindRide = useCallback((pickup: string, destination: string) => {
    setLocations({ pickup, destination });
    setStep(BookingStep.SEARCHING);

    // Simulate API call to find rides
    setTimeout(() => {
      const rides: Ride[] = [
        {
          id: 1,
          type: 'Bike',
          eta: 5,
          fare: 75,
          driver: { name: 'Rajesh', rating: 4.8 },
          vehicle: 'Honda Activa',
          icon: 'bike',
          image: 'https://picsum.photos/seed/rajesh/100/100'
        },
        {
          id: 2,
          type: 'Auto',
          eta: 3,
          fare: 120,
          driver: { name: 'Suresh', rating: 4.6 },
          vehicle: 'Bajaj RE',
          icon: 'auto',
          image: 'https://picsum.photos/seed/suresh/100/100'
        },
        {
          id: 3,
          type: 'Cab',
          eta: 8,
          fare: 250,
          driver: { name: 'Meena', rating: 4.9 },
          vehicle: 'Maruti Dzire',
          icon: 'cab',
          image: 'https://picsum.photos/seed/meena/100/100'
        },
        {
          id: 3,
          type: 'truk',
          eta: 8,
          fare: 250,
          driver: { name: 'Meena', rating: 4.9 },
          vehicle: 'Maruti Dzire',
          icon: 'cab',
          image: 'https://picsum.photos/seed/meena/100/100'
        },
      ];
      setAvailableRides(rides);
      setStep(BookingStep.RESULTS);
    }, 2500);
  }, []);

  const handleSelectRide = useCallback((ride: Ride) => {
    setSelectedRide(ride);
    setStep(BookingStep.CONFIRMING);

    // Simulate booking confirmation
    setTimeout(() => {
      setStep(BookingStep.CONFIRMED);

      // Simulate trip progress
      setTimeout(() => setStep(BookingStep.IN_PROGRESS), 5000);
      setTimeout(() => setStep(BookingStep.COMPLETED), 15000);
    }, 2000);
  }, []);

  const handleNewBooking = useCallback(() => {
    setStep(BookingStep.IDLE);
    setSelectedRide(null);
    setAvailableRides([]);
    setLocations({ pickup: '', destination: '' });
  }, []);


  const renderContent = () => {
    switch (step) {
      case BookingStep.IDLE:
        return <BookingForm onFindRide={handleFindRide} />;
      case BookingStep.SEARCHING:
        return (
          <div className="text-center p-8">
            <div className="animate-pulse text-primary text-lg">Finding your Vahhan...</div>
            <p className="text-gray-400 mt-2">Contacting captains nearby.</p>
          </div>
        );
      case BookingStep.RESULTS:
        return <RideOptions rides={availableRides} onSelectRide={handleSelectRide} />;
      case BookingStep.CONFIRMING:
        return (
          <div className="text-center p-8">
            <div className="animate-pulse text-primary text-lg">Booking your {selectedRide?.type}...</div>
            <p className="text-gray-400 mt-2">Please wait while we confirm your ride.</p>
          </div>
        );
      case BookingStep.CONFIRMED:
        return selectedRide && <BookingConfirmation ride={selectedRide} locations={locations} />;
      case BookingStep.IN_PROGRESS:
      case BookingStep.COMPLETED:
        return selectedRide && <TripStatus ride={selectedRide} status={step} onNewBooking={handleNewBooking} />;
      default:
        return <BookingForm onFindRide={handleFindRide} />;
    }
  };

  return (
    <div className="min-h-screen bg-secondary flex flex-col items-center p-4 font-sans">
      <div className="w-full max-w-md mx-auto">
        <Header />
        <main className="bg-secondary-light rounded-lg shadow-2xl mt-4 overflow-hidden">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App ;
