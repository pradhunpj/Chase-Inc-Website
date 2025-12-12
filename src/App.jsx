import React from 'react';
// We use BrowserRouter for clean URLs (e.g., /about). 
// If you deploy to GitHub Pages later, you might switch this to HashRouter.
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import your Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import UploadWidget from './components/UploadWidget';
// Import your Pages
import Home from './pages/Home';
import About from './pages/About';
import Opportunities from './pages/Opportunities';
import Gallery from './pages/Gallery';
import Background from './components/Background';
import AdminApplications from './pages/AdminApplications';
import Apply from './pages/Apply';


export default function App() {
  return (
    <Router>
      <div className="font-sans text-slate-900  min-h-screen flex flex-col">
        
        {/* Navbar stays fixed at the top */}
        <Navbar />
        <Background />
        {/* The 'flex-grow' ensures the footer is pushed to the bottom even if content is short */}
        <div className="flex-grow">
          <Routes>
            {/* Route for the Home Page */}
            <Route path="/" element={<Home />} />
            
            {/* Route for the About Us Page */}
            <Route path="/about" element={<About />} />
            <Route path="/opportunities" element={<Opportunities />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/app-check" element={<AdminApplications />} />
            <Route path="/apply" element={<Apply />} />
          </Routes>
        </div>
        
        {/* Footer stays at the bottom */}
        <Footer />
        
      </div>
    </Router>
  );
}