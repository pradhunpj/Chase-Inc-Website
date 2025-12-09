import React from 'react';
import FadeIn from './FadeIn';
import SectionHeading from './SectionHeading';

// --- IMPORT YOUR LOGOS HERE ---
// Make sure these files exist in src/assets/logos/
import unicefLogo from '../assets/Logos/Logo_of_UNICEF.svg';
import sosLogo from '../assets/Logos/sos.png';
import cryLogo from '../assets/Logos/cry.png'
import stcLogo from '../assets/Logos/STC.svg'
import wwfLogo from '../assets/Logos/wwf.svg'
import g360logo from '../assets/Logos/google.svg'
// ... import the rest of your logos here ...

const clients = [
    { name: 'Unicef', src: unicefLogo },
    { name: 'SOS', src: sosLogo },
    { name: 'CRY', src: cryLogo },
    { name: 'stc', src: stcLogo },
    { name: 'wwf', src: wwfLogo },
    { name:'google',src:g360logo}
];

export default function Clients() {
  return (
    <section id="clients" className="py-24 bg-white/50 backdrop-blur border-y border-slate-200">
      <div className="container mx-auto px-6">
        <SectionHeading 
          subtitle="Trusted Partners"
          title="Our Clients"
          align="center"
        />
        
        <FadeIn>
          {/* We use 'items-center' to center them vertically */}
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {clients.map((client, i) => (
              <div 
                key={i} 
                // 1. BOUNDING BOX: Fixed width (w-36) and height (h-24)
                className="group w-30 h-24 flex items-center justify-center p-2"
              >
                <img 
                  src={client.src} 
                  alt={client.name} 
                  // 2. MAGIC FIX: 'object-contain' forces the image to fit INSIDE the box without stretching
                  className="w-full h-full object-contain opacity-  transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}


