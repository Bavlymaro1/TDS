export enum UserRole {
  GUEST = 'GUEST',
  USER = 'USER',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  vehicles?: Vehicle[];
}

export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  plate?: string;
}

export enum BookingStatus {
  PENDING = 'Pending',
  CONFIRMED = 'Confirmed',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled'
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
}

export interface Booking {
  id: string;
  userId: string;
  userName: string; // Denormalized for admin ease
  serviceDate: string;
  serviceTime: string;
  vehicle: Vehicle;
  services: ServiceItem[];
  totalPrice: number;
  status: BookingStatus;
  createdAt: string;
}

export const MOCK_SERVICES: ServiceItem[] = [
  { id: '1', name: 'Standard Wash', description: 'Exterior wash and dry, tire dressing.', price: 350, duration: '45m' },
  { id: '2', name: 'Interior Cleaning', description: 'Vacuum, leather care, steam cleaning.', price: 900, duration: '2h' },
  { id: '3', name: 'Full Services Wash', description: 'Premium exterior wash, interior vacuum, and dashboard care.', price: 1200, duration: '1h 30m' },
  { id: '4', name: 'Wax & Polish', description: 'Removes light scratches/swirls followed by a protective wax layer.', price: 1200, duration: '3h' },
  { id: '5', name: 'Engine Cleaning', description: 'Degreasing and dressing engine bay.', price: 400, duration: '30m' },
  { id: '6', name: 'Full Detailing', description: 'Complete interior and exterior package.', price: 3500, duration: '6h' },
];