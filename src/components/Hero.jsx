import React from 'react';
import { ArrowRight } from 'lucide-react'; 
import { useNavigate } from 'react-router-dom'; // Import the hook
import Button from './Button'; 
import FadeIn from './FadeIn';

export default function Hero() {
  const navigate = useNavigate(); // Initialize navigation

  // Function to handle scroll on Home page
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      
      {/* 1. BACKGROUND IMAGE */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/60 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Business meeting" 
          className="w-full h-full object-cover animate-pulse-slow"
        />
      </div>

      {/* 2. MAIN CONTENT */}
      <div className="container mx-auto px-6 relative z-20 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Text */}
        <div className="space-y-8">
          <FadeIn delay={100}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-teal-300 font-semibold text-sm">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping"></span>
              Welcome to Chase Incorporation
            </div>
          </FadeIn>
          
          <FadeIn delay={300}>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
              Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">Tomorrow's</span><br />
              Business Leaders
            </h1>
          </FadeIn>

          <FadeIn delay={500}>
            <p className="text-xl text-slate-300 max-w-lg leading-relaxed border-l-4 border-teal-500 pl-6">
              The premier destination for resources, expert mentorship, and the networking opportunities you need to redefine success.
            </p>
          </FadeIn>

          <FadeIn delay={700}>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                variant="primary" 
                onClick={() => scrollToSection('opportunities')}
              >
                Explore Opportunities <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              {/* UPDATED BUTTON: Uses navigate() to switch pages */}
              <Button 
                variant="outline" 
                className="text-white border-white hover:bg-white hover:text-slate-900"
                onClick={() => navigate('/about')} 
              >
                Know More About Us
              </Button>
            </div>
          </FadeIn>
        </div>
        
        {/* Right Side: Floating Card */}
        <div className="hidden lg:block relative perspective-1000">
          <FadeIn delay={900}>
            <div className="relative transform rotate-y-12 rotate-x-6 hover:rotate-0 transition-all duration-700 shadow-2xl rounded-2xl overflow-hidden border border-white/10 group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Leadership" 
                className="w-full" 
              />
              <div className="absolute bottom-8 left-8 z-20">
                <p className="text-teal-400 font-mono text-sm mb-2">LATEST EVENT</p>
                <h3 className="text-2xl font-bold text-white">Leadership Summit 2025</h3>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </header>
  );
}