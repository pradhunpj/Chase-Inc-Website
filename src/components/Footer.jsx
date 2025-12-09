import React from 'react';
import { MapPin, Mail, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          
          {/* Left Col: Contact Info */}
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">C</span>
              </div>
              <span className="text-2xl font-bold text-white">
                Chase <span className="text-teal-500">Inc.</span>
              </span>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-teal-500 mt-1 flex-shrink-0" />
                <p className="leading-relaxed">
                  Building No: 5 Crestis Avenue,<br />
                  Behind Bharat Petrol Pump, Kannur Rd,<br />
                  Amalapuri, Kozhikode, Kerala 673001
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="w-6 h-6 text-teal-500 flex-shrink-0" />
                <a href="mailto:chaseincorporation.official@gmail.com" className="hover:text-white transition-colors">chaseincorporation.official@gmail.com</a>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-teal-500 hover:text-white transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Col: Map Placeholder */}
          <a
            href="https://www.google.com/maps/place/11%C2%B015'43.0%22N+75%C2%B046'38.6%22E/@11.2618284,75.7774071,21z/data=!4m4!3m3!8m2!3d11.261932!4d75.777397?entry=ttu&g_ep=EgoyMDI1MTEyMy4xIKXMDSoASAFQAw%3D%3D"
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full h-64 bg-slate-800 rounded-2xl overflow-hidden relative group">
            <div className="absolute inset-0 bg-[url('[https://commons.wikimedia.org/wiki/File:Google_Maps_icon_(2020).svg]] bg-cover bg-center opacity-10 grayscale group-hover:grayscale-0 transition-all duration-500"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center p-6 bg-slate-900/80 backdrop-blur-sm rounded-xl border border-slate-700">
                <MapPin className="w-8 h-8 text-teal-500 mx-auto mb-2 animate-bounce" />
                <p className="text-white font-semibold">View on Google Maps</p>
                <p className="text-xs mt-1">Kozhikode, Kerala</p>
              </div>
            </div>
          </a>
        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; 2025 Chase Incorporation.
            Powered by Pradhun : ) </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}