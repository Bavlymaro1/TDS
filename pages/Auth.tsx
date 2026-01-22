import React, { useState, useEffect } from 'react';
import { UserRole } from '../types';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

interface AuthProps {
  onLogin: (role: UserRole) => void;
}

type AuthView = 'login' | 'signup' | 'forgot-password';

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const location = useLocation();
  const navigate = useNavigate();
  // Determine initial view from navigation state or default to login
  const [view, setView] = useState<AuthView>(location.state?.initialView || 'login');
  const [resetSent, setResetSent] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  // Update view when location/state changes (e.g. clicking Register in navbar while on Login page)
  useEffect(() => {
    if (location.state?.initialView) {
      setView(location.state.initialView);
    } else {
      // If navigating to /login without state (e.g. Login button), default to login
      setView('login');
    }
    // Reset flow states on navigation
    setResetSent(false);
    setResetEmail('');
  }, [location]);

  // Mock handlers
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (view === 'forgot-password') {
      setResetSent(true);
      return;
    }

    // Simulate role selection for demo purposes via hidden secret or just default
    // For this demo, clicking login always logs in as USER, unless email contains 'admin'
    const emailInput = (document.getElementById('email') as HTMLInputElement)?.value;
    if (emailInput?.includes('admin')) {
        onLogin(UserRole.ADMIN);
    } else {
        onLogin(UserRole.USER);
    }
  };

  const getTitle = () => {
    switch (view) {
      case 'login': return 'Welcome Back';
      case 'signup': return 'Join TDS';
      case 'forgot-password': return 'Reset Password';
    }
  };

  const getSubtitle = () => {
    switch (view) {
      case 'login': return 'Access your garage and bookings';
      case 'signup': return 'Create an account to get started';
      case 'forgot-password': return 'Enter your email to receive instructions';
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 pb-12">
      <div className="max-w-md w-full bg-neutral-900 border border-white/10 p-8 rounded-2xl shadow-2xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white uppercase">{getTitle()}</h2>
          <p className="text-gray-500 mt-2">{getSubtitle()}</p>
        </div>

        {view === 'forgot-password' && resetSent ? (
          <div className="text-center animate-fade-in">
             <div className="bg-green-500/10 text-green-500 border border-green-500/20 p-4 rounded-lg mb-6">
                <p className="font-bold">Check your email</p>
                <p className="text-sm">We've sent password reset instructions to {resetEmail}</p>
             </div>
             <button 
              onClick={() => navigate('/login', { state: { initialView: 'login' } })}
              className="text-brand-red font-bold hover:underline"
             >
               Back to Login
             </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {view === 'signup' && (
              <div className="animate-fade-in">
                <label className="block text-sm font-bold text-gray-400 mb-2">Full Name</label>
                <input type="text" required className="w-full bg-black border border-white/20 rounded p-3 text-white focus:border-brand-red outline-none transition" />
              </div>
            )}
            
            <div className="animate-fade-in">
              <label className="block text-sm font-bold text-gray-400 mb-2">Email Address</label>
              <input 
                id="email" 
                type="email" 
                required 
                placeholder={view === 'login' ? "admin@tds.com for Admin" : "you@example.com"}
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                className="w-full bg-black border border-white/20 rounded p-3 text-white focus:border-brand-red outline-none transition" 
              />
            </div>

            {view !== 'forgot-password' && (
              <div className="animate-fade-in">
                <div className="flex justify-between mb-2">
                  <label className="block text-sm font-bold text-gray-400">Password</label>
                  {view === 'login' && (
                    <button type="button" onClick={() => setView('forgot-password')} className="text-xs text-brand-red hover:underline">
                      Forgot Password?
                    </button>
                  )}
                </div>
                <input type="password" required className="w-full bg-black border border-white/20 rounded p-3 text-white focus:border-brand-red outline-none transition" />
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-brand-red text-white font-bold py-3 rounded uppercase tracking-widest hover:bg-red-700 transition"
            >
              {view === 'login' ? 'Login' : view === 'signup' ? 'Create Account' : 'Send Reset Link'}
            </button>
          </form>
        )}

        <div className="mt-6 text-center text-sm text-gray-500 border-t border-white/10 pt-6">
          {view === 'login' && (
            <>
              Don't have an account? {' '}
              <button 
                onClick={() => navigate('/login', { state: { initialView: 'signup' } })} 
                className="text-brand-red font-bold hover:underline"
              >
                Sign Up
              </button>
            </>
          )}
          {view === 'signup' && (
            <>
              Already have an account? {' '}
              <button 
                onClick={() => navigate('/login', { state: { initialView: 'login' } })} 
                className="text-brand-red font-bold hover:underline"
              >
                Login
              </button>
            </>
          )}
           {view === 'forgot-password' && !resetSent && (
            <button 
              onClick={() => navigate('/login', { state: { initialView: 'login' } })} 
              className="flex items-center justify-center gap-1 mx-auto text-gray-400 hover:text-white transition"
            >
              <ChevronLeft size={16} /> Back to Login
            </button>
          )}
        </div>
      </div>
    </div>
  );
};