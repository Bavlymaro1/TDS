import React, { useState } from 'react';
import { User, Booking, BookingStatus } from '../types';
import { Calendar, Clock, Car, Settings, LogOut } from 'lucide-react';

interface UserDashboardProps {
  user: User;
}

// Mock user bookings
const MOCK_BOOKINGS: Booking[] = [
  {
    id: 'BK-001',
    userId: 'u1',
    userName: 'John Doe',
    serviceDate: '2023-10-25',
    serviceTime: '14:00',
    vehicle: { id: 'v1', brand: 'BMW', model: 'X5' },
    services: [{ id: '1', name: 'Standard Wash', description: '', price: 25, duration: '45m' }],
    totalPrice: 25,
    status: BookingStatus.PENDING,
    createdAt: '2023-10-20'
  },
  {
    id: 'BK-002',
    userId: 'u1',
    userName: 'John Doe',
    serviceDate: '2023-09-10',
    serviceTime: '10:00',
    vehicle: { id: 'v1', brand: 'BMW', model: 'X5' },
    services: [{ id: '3', name: 'Full Detailing', description: '', price: 150, duration: '4h' }],
    totalPrice: 150,
    status: BookingStatus.COMPLETED,
    createdAt: '2023-09-01'
  }
];

export const UserDashboard: React.FC<UserDashboardProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'active' | 'history' | 'profile'>('active');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="bg-neutral-900 border border-white/10 rounded-xl p-6 text-center mb-6">
            <div className="w-20 h-20 bg-brand-red rounded-full flex items-center justify-center text-3xl font-bold text-white mx-auto mb-4">
              {user.name.charAt(0)}
            </div>
            <h2 className="text-white font-bold text-lg">{user.name}</h2>
            <p className="text-gray-500 text-sm">{user.email}</p>
          </div>

          <nav className="space-y-2">
            <button 
              onClick={() => setActiveTab('active')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${activeTab === 'active' ? 'bg-brand-red text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
            >
              <Calendar size={18} /> Active Bookings
            </button>
             <button 
              onClick={() => setActiveTab('history')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${activeTab === 'history' ? 'bg-brand-red text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
            >
              <Clock size={18} /> Booking History
            </button>
             <button 
              onClick={() => setActiveTab('profile')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${activeTab === 'profile' ? 'bg-brand-red text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
            >
              <Settings size={18} /> Profile Settings
            </button>
          </nav>
        </div>

        {/* Content Area */}
        <div className="flex-grow">
          <h1 className="text-3xl font-bold text-white uppercase mb-8">
            {activeTab === 'active' && 'Upcoming Appointments'}
            {activeTab === 'history' && 'Past Services'}
            {activeTab === 'profile' && 'Account Settings'}
          </h1>

          {activeTab === 'active' && (
            <div className="space-y-4">
              {MOCK_BOOKINGS.filter(b => b.status === BookingStatus.PENDING || b.status === BookingStatus.CONFIRMED).map(booking => (
                <div key={booking.id} className="bg-neutral-900 border border-white/10 rounded-xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="bg-yellow-500/20 text-yellow-500 text-xs px-2 py-1 rounded border border-yellow-500/30 uppercase font-bold">{booking.status}</span>
                      <span className="text-gray-400 text-sm">{booking.id}</span>
                    </div>
                    <h3 className="text-white font-bold text-lg">{booking.services[0].name} {booking.services.length > 1 && `+ ${booking.services.length - 1} others`}</h3>
                    <p className="text-gray-400 text-sm mt-1">
                      {booking.vehicle.brand} {booking.vehicle.model} • {booking.serviceDate} at {booking.serviceTime}
                    </p>
                  </div>
                  <div className="flex gap-3 w-full md:w-auto">
                    <button className="flex-1 md:flex-none border border-red-500/50 text-red-500 px-4 py-2 rounded text-sm hover:bg-red-500/10 transition">Cancel</button>
                    <button className="flex-1 md:flex-none bg-white text-black px-4 py-2 rounded text-sm font-bold hover:bg-gray-200 transition">Reschedule</button>
                  </div>
                </div>
              ))}
              {MOCK_BOOKINGS.filter(b => b.status === BookingStatus.PENDING).length === 0 && (
                <div className="text-center py-12 bg-neutral-900 rounded-xl border border-white/5 border-dashed">
                  <p className="text-gray-500 mb-4">No upcoming appointments.</p>
                  <a href="/#/booking" className="text-brand-red font-bold hover:underline">Book a service now</a>
                </div>
              )}
            </div>
          )}

          {activeTab === 'history' && (
             <div className="space-y-4">
              {MOCK_BOOKINGS.filter(b => b.status === BookingStatus.COMPLETED || b.status === BookingStatus.CANCELLED).map(booking => (
                <div key={booking.id} className="bg-neutral-900 border border-white/5 rounded-xl p-6 flex justify-between items-center opacity-75 hover:opacity-100 transition">
                  <div>
                    <h3 className="text-white font-bold">{booking.services.map(s => s.name).join(', ')}</h3>
                    <p className="text-gray-500 text-sm">{booking.serviceDate} • {booking.vehicle.brand} {booking.vehicle.model}</p>
                  </div>
                  <div className="text-right">
                    <span className="block text-brand-red font-bold">EGP {booking.totalPrice}</span>
                    <span className="text-xs text-green-500 uppercase">{booking.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="bg-neutral-900 border border-white/10 rounded-xl p-8 max-w-2xl">
              <h3 className="text-white font-bold mb-6 border-b border-white/10 pb-2">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-gray-500 text-sm mb-2">Full Name</label>
                  <input type="text" value={user.name} readOnly className="w-full bg-black border border-white/10 rounded p-3 text-gray-300"/>
                </div>
                <div>
                  <label className="block text-gray-500 text-sm mb-2">Email</label>
                  <input type="email" value={user.email} readOnly className="w-full bg-black border border-white/10 rounded p-3 text-gray-300"/>
                </div>
                <div>
                  <label className="block text-gray-500 text-sm mb-2">Phone</label>
                  <input type="tel" value="+1 234 567 8900" className="w-full bg-black border border-white/10 rounded p-3 text-white focus:border-brand-red outline-none"/>
                </div>
              </div>

              <h3 className="text-white font-bold mb-6 border-b border-white/10 pb-2">Saved Vehicles</h3>
              <div className="space-y-4 mb-8">
                {user.vehicles?.map((v, i) => (
                   <div key={i} className="flex justify-between items-center bg-black p-4 rounded border border-white/5">
                     <span className="text-white">{v.brand} {v.model}</span>
                     <button className="text-red-500 text-sm hover:underline">Remove</button>
                   </div>
                ))}
                <button className="text-brand-red text-sm font-bold hover:underline">+ Add New Vehicle</button>
              </div>

              <div className="flex justify-end">
                <button className="bg-brand-red text-white px-6 py-2 rounded font-bold hover:bg-red-700 transition">Save Changes</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};