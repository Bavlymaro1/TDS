import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, User as UserIcon, LogOut, LayoutDashboard, Calendar, Phone, MapPin, Instagram } from 'lucide-react';
import { User, UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  logout: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, user, logout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsProfileOpen(false);
  };

  const handleNavClick = (path: string, sectionId?: string) => {
    setIsMobileMenuOpen(false);
    
    if (path === '/') {
      if (location.pathname === '/') {
        // We are already on home page
        if (sectionId) {
          const element = document.getElementById(sectionId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        } else {
          // Scroll to top for "Home"
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else {
        // Not on home page, navigate to home with state to trigger scroll
        navigate('/', { state: { scrollTo: sectionId || 'top' } });
      }
    } else {
      // Normal navigation
      navigate(path);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/', sectionId: 'home' },
    { name: 'Services', path: '/', sectionId: 'services' },
    { name: 'Gallery', path: '/', sectionId: 'gallery' },
    { name: 'About Us', path: '/about', sectionId: undefined },
  ];

  const isHomePage = location.pathname === '/';

  // Determine active state for Auth links
  const isLoginPage = location.pathname === '/login';
  const isRegisterActive = isLoginPage && (location.state as any)?.initialView === 'signup';
  const isLoginActive = isLoginPage && !isRegisterActive;

  // Scroll Spy Effect
  useEffect(() => {
    if (isHomePage) {
      const handleScroll = () => {
        const sections = ['home', 'services', 'gallery', 'location'];
        // Trigger logic: Check which section is covering the top part of the screen.
        // Adding window.innerHeight / 3 helps activate the section before it hits the very top,
        // or keeps the previous one active until the next one is sufficiently visible.
        const scrollPosition = window.scrollY + window.innerHeight / 3;

        let current = 'home';
        for (const section of sections) {
          const element = document.getElementById(section);
          if (element && element.offsetTop <= scrollPosition) {
            current = section;
          }
        }
        setActiveSection(current);
      };

      window.addEventListener('scroll', handleScroll);
      // Initial check in case we load at a specific scroll position
      handleScroll();
      return () => window.removeEventListener('scroll', handleScroll);
    } else {
      setActiveSection(''); // Reset if not on home
    }
  }, [isHomePage]);

  return (
    <div className="min-h-screen flex flex-col bg-neutral-950 text-gray-100 font-sans">
      
      {/* Floating Navbar Container */}
      <div className="fixed top-2 md:top-4 left-0 right-0 z-50 flex justify-center px-2 md:px-4">
        <nav className="w-full max-w-7xl bg-[#0f0f0f]/85 backdrop-blur-xl border border-white/10 rounded-xl md:rounded-2xl shadow-2xl h-[70px] md:h-[80px] transition-all duration-300">
          <div className="h-full px-4 md:px-8 flex items-center justify-between">
            
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group" onClick={(e) => { e.preventDefault(); handleNavClick('/'); }}>
                <img 
                  src="/logo.png" 
                  alt="The Detailing Studio" 
                  className="h-8 md:h-10 w-auto object-contain"
                  onError={(e) => {
                    // Fallback if image not found
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling?.classList.remove('hidden');
                  }}
                />
                <div className="hidden flex-col">
                  {/* Fallback Text Logo */}
                  <span className="text-2xl md:text-3xl font-black italic text-brand-red tracking-tighter leading-none">TDS</span>
                </div>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center justify-center space-x-8">
              {navLinks.map((link) => {
                 // Determine if this link is active
                 // 1. If it's a home page section, check if we are on home page AND it matches activeSection
                 // 2. If it's a separate page (like About Us), check if pathname matches
                 const isActive = 
                    (link.path === '/' && isHomePage && link.sectionId === activeSection) ||
                    (link.path !== '/' && location.pathname === link.path);

                 return (
                  <div key={link.name} className="relative group">
                    <button
                      onClick={() => handleNavClick(link.path, link.sectionId)}
                      className={`text-xs font-bold transition-colors uppercase tracking-widest py-2 ${isActive ? 'text-white' : 'text-gray-300 hover:text-white'}`}
                    >
                      {link.name}
                    </button>
                    {/* Active Indicator */}
                    <div 
                      className={`absolute -bottom-1 left-0 h-[2px] bg-brand-red transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}
                    ></div>
                  </div>
                );
              })}
            </div>

            {/* Actions */}
            <div className="hidden md:flex items-center gap-6">
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center gap-2 text-sm font-medium hover:text-brand-red transition"
                  >
                    <UserIcon size={18} />
                    <span className="uppercase tracking-wide text-xs">{user.name}</span>
                  </button>
                  
                  {isProfileOpen && (
                    <div className="absolute right-0 mt-4 w-56 bg-neutral-900 border border-white/10 rounded-xl shadow-2xl py-2 overflow-hidden">
                      {user.role === UserRole.ADMIN ? (
                        <Link to="/admin" className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-white/5 transition-colors">
                          <LayoutDashboard size={16} /> Admin Dashboard
                        </Link>
                      ) : (
                        <Link to="/dashboard" className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-white/5 transition-colors">
                          <LayoutDashboard size={16} /> My Dashboard
                        </Link>
                      )}
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm text-left hover:bg-white/5 text-red-500 transition-colors"
                      >
                        <LogOut size={16} /> Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex gap-4 items-center">
                  <Link 
                    to="/login" 
                    className={`text-xs font-bold uppercase tracking-wider ${isLoginActive ? 'text-white' : 'text-gray-400 hover:text-white'}`}
                  >
                    Login
                  </Link>
                  <span className="text-gray-700 text-xs">|</span>
                  <Link 
                    to="/login" 
                    state={{ initialView: 'signup' }}
                    className={`text-xs font-bold uppercase tracking-wider ${isRegisterActive ? 'text-white' : 'text-gray-400 hover:text-white'}`}
                  >
                    Register
                  </Link>
                </div>
              )}
              
              <Link
                to="/booking"
                className="bg-brand-red hover:bg-red-700 text-white px-8 py-3 rounded-lg font-bold text-xs uppercase tracking-widest transition-all shadow-[0_0_15px_rgba(211,47,47,0.3)] hover:shadow-[0_0_25px_rgba(211,47,47,0.5)] transform hover:scale-105"
              >
                Book Now
              </Link>
            </div>

            {/* Mobile Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white p-2">
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu Dropdown */}
          {isMobileMenuOpen && (
            <div className="absolute top-[80px] left-0 right-0 mx-2 bg-[#0f0f0f]/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl overflow-hidden animate-fade-in-down">
              <div className="px-4 pt-4 pb-6 space-y-2">
                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => handleNavClick(link.path, link.sectionId)}
                    className="block w-full text-left px-4 py-3 rounded-lg text-sm font-bold uppercase tracking-wide hover:bg-white/5 hover:text-brand-red text-gray-300 transition-colors"
                  >
                    {link.name}
                  </button>
                ))}
                <div className="border-t border-white/10 my-4"></div>
                {!user && (
                  <div className="grid grid-cols-2 gap-4 px-2">
                    <Link
                      to="/login"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-center py-3 rounded-lg bg-white/5 hover:bg-white/10 text-sm font-bold uppercase tracking-wider"
                    >
                      Login
                    </Link>
                     <Link
                      to="/login"
                      state={{ initialView: 'signup' }}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-center py-3 rounded-lg bg-white/5 hover:bg-white/10 text-sm font-bold uppercase tracking-wider"
                    >
                      Register
                    </Link>
                  </div>
                )}
                {user && (
                   <Link
                   to={user.role === UserRole.ADMIN ? "/admin" : "/dashboard"}
                   onClick={() => setIsMobileMenuOpen(false)}
                   className="block w-full text-center px-4 py-3 rounded-lg bg-white/5 text-sm font-bold hover:bg-white/10 text-brand-red uppercase tracking-wide"
                 >
                   Dashboard
                 </Link>
                )}
              </div>
            </div>
          )}
        </nav>
      </div>

      {/* Main Content */}
      <main className={`flex-grow ${!isHomePage ? 'pt-28 md:pt-32' : ''}`}>
        {children}
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-neutral-900 border-t border-white/10 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-1 md:col-span-1">
               <div className="flex items-center gap-2 mb-4">
                 <img 
                    src="/logo.png" 
                    alt="TDS" 
                    className="h-8 w-auto" 
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextElementSibling?.classList.remove('hidden');
                    }}
                  />
                 <span className="hidden text-3xl font-black italic text-brand-red tracking-tighter leading-none">TDS</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Unrivaled excellence in automotive care. We treat every vehicle like a masterpiece.
              </p>
            </div>
            
            <div>
              <h3 className="text-brand-red font-bold uppercase tracking-wider mb-4">Contact</h3>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-center gap-2"><MapPin size={16} className="text-brand-red"/> P1-Clinico-New Cairo</li>
                <li className="flex items-center gap-2"><Phone size={16} className="text-brand-red"/> +011 1655 7733</li>
                <li className="flex items-center gap-2"><Calendar size={16} className="text-brand-red"/> Mon-Sat: 9am - 7pm</li>
              </ul>
            </div>

            <div>
              <h3 className="text-brand-red font-bold uppercase tracking-wider mb-4">Links</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/booking" className="hover:text-white">Book Now</Link></li>
                <li><Link to="/about" className="hover:text-white">About Us</Link></li>
                <li><button onClick={() => handleNavClick('/', 'services')} className="hover:text-white">Services</button></li>
                <li><Link to="/login" className="hover:text-white">Client Portal</Link></li>
              </ul>
            </div>

             <div>
              <h3 className="text-brand-red font-bold uppercase tracking-wider mb-4">Follow Us</h3>
              <div className="flex gap-4">
                {/* WhatsApp */}
                <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-brand-red transition group">
                   <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                    </svg>
                </a>
                {/* Instagram */}
                <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-brand-red transition">
                  <Instagram size={20} className="text-white"/>
                </a>
                {/* TikTok */}
                <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-brand-red transition group">
                   <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" className="text-white">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                    </svg>
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-8 text-center text-xs text-gray-500">
            <p>&copy; {new Date().getFullYear()} The Detailing Studio. All rights reserved.</p>
            <div className="mt-2 space-x-4">
              <a href="#" className="hover:text-gray-300">Privacy Policy</a>
              <a href="#" className="hover:text-gray-300">Terms & Conditions</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};