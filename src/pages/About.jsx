import React, { useEffect } from 'react';
import AboutUs from '../components/AboutUs';

export default function About() {
  // Ensure the page starts at the top when loaded
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20"> {/* Add padding-top because Navbar is fixed */}
      <AboutUs />
    </div>
  );
}