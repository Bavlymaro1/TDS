import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle, Calendar, Car, CreditCard, ChevronRight, ChevronLeft } from 'lucide-react';
import { MOCK_SERVICES, ServiceItem, User } from '../types';

interface BookingProps {
  user: User | null;
}

export const Booking: React.FC<BookingProps> = ({ user }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    date: '',
    time: '',
    selectedServices: [] as string[],
    paymentMethod: 'card'
  });
  
  // Pre-fill if user has vehicles
  useEffect(() => {
    if (user && user.vehicles && user.vehicles.length > 0) {
      setFormData(prev => ({
        ...prev,
        brand: user.vehicles![0].brand,
        model: user.vehicles![0].model
      }));
    }
  }, [user]);

  const toggleService = (id: string) => {
    setFormData(prev => ({
      ...prev,
      selectedServices: prev.selectedServices.includes(id) 
        ? prev.selectedServices.filter(s => s !== id)
        : [...prev.selectedServices, id]
    }));
  };

  const selectedServiceDetails = MOCK_SERVICES.filter(s => formData.selectedServices.includes(s.id));
  const totalPrice = selectedServiceDetails.reduce((acc, curr) => acc + curr.price, 0);

  const canProceedFromDetails = formData.brand && formData.model && formData.selectedServices.length > 0;
  
  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  if (step === 4) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-neutral-950 px-4 py-12">
        <div className="max-w-md w-full bg-neutral-900 border border-white/10 p-8 rounded-2xl text-center shadow-2xl">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-green-500" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Booking Confirmed!</h2>
          <p className="text-gray-400 mb-6">Your reference ID is <span className="text-brand-red font-mono font-bold">#TDS-{Math.floor(Math.random() * 10000)}</span></p>
          
          <div className="bg-black/50 p-4 rounded-lg text-left text-sm text-gray-300 mb-8 space-y-2">
            <div className="flex justify-between">
              <span>Date:</span>
              <span className="text-white">{formData.date || 'TBD'}</span>
            </div>
            <div className="flex justify-between">
              <span>Vehicle:</span>
              <span className="text-white">{formData.brand} {formData.model}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-white/10 mt-2">
              <span>Total Paid:</span>
              <span className="text-brand-red font-bold">EGP {totalPrice}</span>
            </div>
          </div>

          <div className="space-y-3">
             {user ? (
               <Link to="/dashboard" className="block w-full bg-brand-red text-white py-3 rounded font-bold uppercase text-sm hover:bg-red-700 transition">
                 View in Dashboard
               </Link>
             ) : (
               <Link to="/" className="block w-full bg-brand-red text-white py-3 rounded font-bold uppercase text-sm hover:bg-red-700 transition">
                 Return Home
               </Link>
             )}
            <p className="text-xs text-gray-500 mt-4">
              Cancellation Policy: Free cancellation up to 24 hours before your appointment.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      {/* Steps Indicator */}
      <div className="flex justify-center mb-8">
        <div className="flex items-center space-x-4">
          <div className={`flex items-center gap-2 ${step >= 1 ? 'text-brand-red' : 'text-gray-600'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 1 ? 'bg-brand-red text-white' : 'bg-gray-800'}`}>1</div>
            <span className="hidden sm:inline font-medium uppercase text-sm">Details</span>
          </div>
          <div className="w-12 h-px bg-gray-800"></div>
          <div className={`flex items-center gap-2 ${step >= 2 ? 'text-brand-red' : 'text-gray-600'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 2 ? 'bg-brand-red text-white' : 'bg-gray-800'}`}>2</div>
            <span className="hidden sm:inline font-medium uppercase text-sm">Review</span>
          </div>
          <div className="w-12 h-px bg-gray-800"></div>
          <div className={`flex items-center gap-2 ${step >= 3 ? 'text-brand-red' : 'text-gray-600'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 3 ? 'bg-brand-red text-white' : 'bg-gray-800'}`}>3</div>
            <span className="hidden sm:inline font-medium uppercase text-sm">Payment</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Form Area */}
        <div className="lg:col-span-2 space-y-8">
          
          {step === 1 && (
            <div className="bg-neutral-900 border border-white/5 rounded-xl p-5 animate-fade-in">
              <h2 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <Car className="text-brand-red" size={24} /> Vehicle & Services
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-gray-400 text-xs font-bold mb-1.5">Car Brand</label>
                  <select 
                    value={formData.brand} 
                    onChange={e => setFormData({...formData, brand: e.target.value})}
                    className="w-full bg-black border border-white/20 rounded p-2 text-sm text-white focus:border-brand-red focus:outline-none"
                  >
                    <option value="">Select Brand</option>
                    <option value="BMW">BMW</option>
                    <option value="Mercedes">Mercedes</option>
                    <option value="Audi">Audi</option>
                    <option value="Porsche">Porsche</option>
                    <option value="Toyota">Toyota</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-400 text-xs font-bold mb-1.5">Model</label>
                  <input 
                    type="text" 
                    placeholder="e.g. X5, C-Class"
                    value={formData.model}
                    onChange={e => setFormData({...formData, model: e.target.value})}
                    className="w-full bg-black border border-white/20 rounded p-2 text-sm text-white focus:border-brand-red focus:outline-none"
                  />
                </div>
              </div>

              <h3 className="text-base font-bold text-white mb-2">Select Services</h3>
              <div className="grid grid-cols-1 gap-2">
                {MOCK_SERVICES.map(service => (
                  <label 
                    key={service.id} 
                    className={`flex items-center justify-between p-2.5 rounded-lg border cursor-pointer transition-all ${
                      formData.selectedServices.includes(service.id) 
                        ? 'bg-red-900/10 border-brand-red' 
                        : 'bg-black/40 border-white/10 hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input 
                        type="checkbox" 
                        checked={formData.selectedServices.includes(service.id)}
                        onChange={() => toggleService(service.id)}
                        className="w-4 h-4 accent-brand-red"
                      />
                      <div>
                        <div className="text-white font-bold text-sm">{service.name}</div>
                        <div className="text-gray-500 text-xs">{service.description}</div>
                      </div>
                    </div>
                    <div className="text-brand-red font-bold text-sm">EGP {service.price}</div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
             <div className="bg-neutral-900 border border-white/5 rounded-xl p-8 animate-fade-in">
               <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <Calendar className="text-brand-red" /> Scheduling & User
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                   <label className="block text-gray-400 text-sm font-bold mb-2">Preferred Date</label>
                   <input 
                    type="date"
                    value={formData.date}
                    onChange={e => setFormData({...formData, date: e.target.value})}
                    className="w-full bg-black border border-white/20 rounded p-3 text-white focus:border-brand-red focus:outline-none" 
                   />
                </div>
                <div>
                   <label className="block text-gray-400 text-sm font-bold mb-2">Preferred Time</label>
                   <select 
                    value={formData.time}
                    onChange={e => setFormData({...formData, time: e.target.value})}
                    className="w-full bg-black border border-white/20 rounded p-3 text-white focus:border-brand-red focus:outline-none"
                   >
                     <option value="">Select Time</option>
                     <option value="09:00">09:00 AM</option>
                     <option value="11:00">11:00 AM</option>
                     <option value="13:00">01:00 PM</option>
                     <option value="15:00">03:00 PM</option>
                   </select>
                </div>
              </div>

              {!user && (
                <div className="bg-blue-900/20 border border-blue-500/30 p-6 rounded-lg mb-6">
                  <h3 className="text-white font-bold mb-2">Continuing as Guest</h3>
                  <p className="text-gray-400 text-sm mb-4">
                    You are not logged in. You can create an account during payment to save your vehicle details for next time.
                  </p>
                  <div className="flex flex-col items-start gap-3">
                    <Link 
                      to="/login" 
                      state={{ initialView: 'signup' }}
                      className="bg-white text-black hover:bg-gray-200 px-6 py-2 rounded font-bold text-sm uppercase tracking-wide transition"
                    >
                      Create Account
                    </Link>
                    <Link to="/login" className="text-brand-red font-bold text-sm hover:underline">
                      Already have an account? Login here.
                    </Link>
                  </div>
                </div>
              )}
             </div>
          )}

          {step === 3 && (
            <div className="bg-neutral-900 border border-white/5 rounded-xl p-8 animate-fade-in">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <CreditCard className="text-brand-red" /> Payment
              </h2>

              {!user && (
                <div className="mb-8 border-b border-white/10 pb-8">
                  <h3 className="text-lg font-bold text-white mb-4">Contact Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" placeholder="Full Name" className="bg-black border border-white/20 rounded p-3 text-white"/>
                    <input type="email" placeholder="Email Address" className="bg-black border border-white/20 rounded p-3 text-white"/>
                    <input type="tel" placeholder="Phone Number" className="bg-black border border-white/20 rounded p-3 text-white"/>
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <input type="checkbox" id="create-acc" className="accent-brand-red" />
                    <label htmlFor="create-acc" className="text-gray-400 text-sm">Create an account for faster checkout next time</label>
                  </div>
                </div>
              )}

              <h3 className="text-lg font-bold text-white mb-4">Payment Method</h3>
              <div className="space-y-3">
                 <label className="flex items-center gap-3 p-4 border border-white/20 rounded-lg cursor-pointer bg-black/40">
                   <input 
                    type="radio" 
                    name="payment" 
                    value="card" 
                    checked={formData.paymentMethod === 'card'}
                    onChange={() => setFormData({...formData, paymentMethod: 'card'})}
                    className="accent-brand-red" 
                   />
                   <span className="text-white font-medium">Credit / Debit Card</span>
                 </label>
                 <label className="flex items-center gap-3 p-4 border border-white/20 rounded-lg cursor-pointer bg-black/40">
                   <input 
                    type="radio" 
                    name="payment" 
                    value="cash" 
                    checked={formData.paymentMethod === 'cash'}
                    onChange={() => setFormData({...formData, paymentMethod: 'cash'})}
                    className="accent-brand-red" 
                   />
                   <span className="text-white font-medium">Cash on Delivery</span>
                 </label>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-32 bg-neutral-900 border border-white/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-wider">Order Summary</h3>
            
            <div className="space-y-4 mb-6">
              {formData.brand && (
                 <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Vehicle</span>
                  <span className="text-white font-medium">{formData.brand} {formData.model}</span>
                </div>
              )}
              {selectedServiceDetails.map(s => (
                <div key={s.id} className="flex justify-between text-sm">
                  <span className="text-gray-500">{s.name}</span>
                  <span className="text-white font-medium">EGP {s.price}</span>
                </div>
              ))}
            </div>
            
            <div className="border-t border-white/10 pt-4 mb-8">
              <div className="flex justify-between items-end">
                <span className="text-gray-400 font-bold uppercase text-sm">Total</span>
                <span className="text-3xl font-bold text-brand-red">EGP {totalPrice}</span>
              </div>
            </div>

            <div className="flex gap-4">
              {step > 1 && (
                <button 
                  onClick={handleBack}
                  className="flex-1 bg-transparent border border-white/20 text-white py-3 rounded hover:bg-white/5 transition font-bold"
                >
                  Back
                </button>
              )}
              <button 
                onClick={handleNext}
                disabled={!canProceedFromDetails}
                className={`flex-1 bg-brand-red text-white py-3 rounded font-bold uppercase transition flex items-center justify-center gap-2 ${!canProceedFromDetails ? 'opacity-50 cursor-not-allowed' : 'hover:bg-red-700'}`}
              >
                {step === 3 ? 'Pay & Confirm' : 'Next'} <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};