
export enum BookingStep {
  IDLE,
  SEARCHING,
  RESULTS,
  CONFIRMING,
  CONFIRMED,
  IN_PROGRESS,
  COMPLETED,
}

export type RideType = 'Bike' | 'Auto' | 'Cab';

export interface Driver {
  name: string;
  rating: number;
}

export interface Ride {
  id: number;
  type: RideType;
  eta: number;
  fare: number;
  driver: Driver;
  vehicle: string;
  icon: 'bike' | 'auto' | 'cab';
  image: string;
}

export interface Location {
  pickup: string;
  destination: string;
}
