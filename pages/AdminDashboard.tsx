import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, DollarSign, Calendar, TrendingUp } from 'lucide-react';
import { MOCK_SERVICES, BookingStatus } from '../types';

const data = [
  { name: 'Mon', revenue: 400 },
  { name: 'Tue', revenue: 300 },
  { name: 'Wed', revenue: 550 },
  { name: 'Thu', revenue: 450 },
  { name: 'Fri', revenue: 800 },
  { name: 'Sat', revenue: 1200 },
  { name: 'Sun', revenue: 900 },
];

export const AdminDashboard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <div className="flex justify-between items-center mb-8">
        <div>
           <h1 className="text-3xl font-bold text-white uppercase">Admin Dashboard</h1>
           <p className="text-gray-500">Overview of business performance</p>
        </div>
        <div className="text-sm text-gray-400">Last updated: Just now</div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-neutral-900 border border-white/10 p-6 rounded-xl">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-gray-500 text-sm uppercase font-bold">Total Revenue</p>
              <h3 className="text-2xl font-bold text-white mt-1">EGP 12,450</h3>
            </div>
            <div className="p-2 bg-green-500/10 rounded text-green-500"><DollarSign size={20} /></div>
          </div>
          <span className="text-xs text-green-500 flex items-center gap-1"><TrendingUp size={12}/> +12% from last week</span>
        </div>

        <div className="bg-neutral-900 border border-white/10 p-6 rounded-xl">
           <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-gray-500 text-sm uppercase font-bold">New Bookings</p>
              <h3 className="text-2xl font-bold text-white mt-1">45</h3>
            </div>
            <div className="p-2 bg-blue-500/10 rounded text-blue-500"><Calendar size={20} /></div>
          </div>
          <span className="text-xs text-gray-400">Past 7 days</span>
        </div>

        <div className="bg-neutral-900 border border-white/10 p-6 rounded-xl">
           <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-gray-500 text-sm uppercase font-bold">Active Clients</p>
              <h3 className="text-2xl font-bold text-white mt-1">128</h3>
            </div>
            <div className="p-2 bg-purple-500/10 rounded text-purple-500"><Users size={20} /></div>
          </div>
        </div>

        <div className="bg-neutral-900 border border-white/10 p-6 rounded-xl">
           <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-gray-500 text-sm uppercase font-bold">Pending Actions</p>
              <h3 className="text-2xl font-bold text-brand-red mt-1">8</h3>
            </div>
            <div className="p-2 bg-red-500/10 rounded text-brand-red">!</div>
          </div>
          <span className="text-xs text-gray-400">Requires attention</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart */}
        <div className="lg:col-span-2 bg-neutral-900 border border-white/10 p-6 rounded-xl">
          <h3 className="text-white font-bold mb-6">Revenue Overview</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="name" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111', borderColor: '#333', color: '#fff' }}
                  cursor={{fill: '#ffffff10'}}
                />
                <Bar dataKey="revenue" fill="#D32F2F" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity / Feed */}
        <div className="bg-neutral-900 border border-white/10 p-6 rounded-xl">
          <h3 className="text-white font-bold mb-6">Recent Bookings</h3>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center justify-between pb-4 border-b border-white/5 last:border-0 last:pb-0">
                <div>
                  <p className="text-white font-medium text-sm">Booking #BK-0{i}9</p>
                  <p className="text-xs text-gray-500">Standard Wash • Today</p>
                </div>
                <div className="text-right">
                  <span className={`text-xs px-2 py-1 rounded font-bold uppercase ${i === 1 ? 'bg-yellow-500/20 text-yellow-500' : 'bg-green-500/20 text-green-500'}`}>
                    {i === 1 ? 'Pending' : 'Confirmed'}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 bg-white/5 text-gray-400 text-sm rounded hover:bg-white/10 hover:text-white transition">View All Bookings</button>
        </div>
      </div>

      {/* Quick Service Management Mockup */}
      <div className="mt-8 bg-neutral-900 border border-white/10 p-6 rounded-xl">
        <h3 className="text-white font-bold mb-6">Service Management</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-400">
            <thead className="text-xs text-gray-500 uppercase bg-black/40">
              <tr>
                <th className="px-4 py-3">Service Name</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Duration</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_SERVICES.map((s) => (
                <tr key={s.id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="px-4 py-3 text-white font-medium">{s.name}</td>
                  <td className="px-4 py-3">EGP {s.price}</td>
                  <td className="px-4 py-3">{s.duration}</td>
                  <td className="px-4 py-3">
                    <button className="text-blue-400 hover:text-blue-300 mr-3">Edit</button>
                    <button className="text-red-400 hover:text-red-300">Disable</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};