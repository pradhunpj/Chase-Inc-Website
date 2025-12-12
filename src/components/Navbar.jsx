import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom'; // Import Link
import Button from './Button';
import { useNavigate } from 'react-router-dom'; // Import useNavigate

 // Hook for navigation

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation(); // To check which page we are on
  const navigate = useNavigate();
  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Use Link for internal pages
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    // Note: Hash links (#) work best on the same page. 
    // For now, we will link them to Home page sections.
    { name: 'Opportunities', path: '/opportunities' }, 
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/#footer' },
  ];

  // Helper to determine if we should show the solid background
  // Always show solid background on inner pages (like /about)
  const isHome = location.pathname === '/';
  const showSolidNav = !isHome || isScrolled;

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        showSolidNav ? 'bg-white/95 backdrop-blur-xl shadow-lg py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-white font-extrabold text-xl">C</span>
          </div>
          <span className={`text-2xl font-bold tracking-tight transition-colors ${showSolidNav ? 'text-slate-900' : 'text-white'}`}>
            Chase <span className="text-teal-500">Inc.</span>
          </span>
        </Link>

        {/* DESKTOP NAV */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className={`text-sm font-semibold transition-all hover:text-teal-400 ${
                showSolidNav ? 'text-slate-600' : 'text-slate-200'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/apply">
            <Button 
            variant={showSolidNav ? 'primary' : 'outline'} 
            className={!showSolidNav && 'text-white border-white hover:bg-white hover:text-slate-900'}
            onClick={() => navigate('/apply')}
          >
            Apply Now
          </Button>
          
          </Link>
          
        </div>

        {/* MOBILE MENU BUTTON */}
        <button 
          className="lg:hidden text-2xl p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? 
            <X className={showSolidNav ? 'text-slate-900' : 'text-white'} /> : 
            <Menu className={showSolidNav ? 'text-slate-900' : 'text-white'} />
          }
        </button>
      </div>

      {/* MOBILE MENU */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-2xl py-8 px-6 flex flex-col gap-4 lg:hidden">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className="text-lg font-semibold text-slate-800 py-3 border-b border-slate-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Button className="justify-center mt-4">Apply Now</Button>
        </div>
      )}
    </nav>
  );
}