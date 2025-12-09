import React from 'react';
import { Briefcase, Users, Star, TrendingUp, Award, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import FadeIn from './FadeIn';
import SectionHeading from './SectionHeading';
import Button from './Button';

const careerPath = [
  { title: "Business Associate", icon: Briefcase },
  { title: "HRD Trainer", icon: Users },
  { title: "Team Leader", icon: Star },
  { title: "Crew Leader", icon: TrendingUp },
  { title: "Assistant Manager", icon: Award },
  { title: "Business Head", icon: Globe },
];

export default function Opportunities() {
  const navigate = useNavigate(); // Hook for navigation

  return (
    <section id="opportunities" className="py-24 bg-white/50 backdrop-blur relative overflow-hidden">
      <div className="container mx-auto px-6">
        
        <SectionHeading 
          subtitle="Career Roadmap"
          title="Your Journey to Leadership"
          align="center"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 pt-10">
          {careerPath.map((item, index) => (
            <FadeIn key={index} delay={index * 150} className="relative group">
              {/* Added onClick to navigate to detail page on icon click too */}
              <div 
                className="flex flex-col items-center cursor-pointer"
                onClick={() => navigate('/opportunities')}
              >
                <div className="w-20 h-20 rounded-2xl bg-white shadow-xl flex items-center justify-center mb-6 relative z-10 group-hover:bg-teal-500 transition-colors duration-300 border border-slate-100 group-hover:border-teal-500">
                  <item.icon className="w-10 h-10 text-teal-600 group-hover:text-white transition-colors duration-300" />
                </div>
                
                <h3 className="text-lg font-bold text-slate-800 text-center max-w-[120px] leading-tight group-hover:text-teal-600 transition-colors">
                  {item.title}
                </h3>

                {index !== 5 && (
                  <div className="hidden lg:block absolute top-10 left-1/2 w-full h-1 bg-slate-100 -z-10 ml-10"></div>
                )}
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="mt-20 text-center">
           <p className="text-slate-500 mb-8 max-w-2xl mx-auto">
             Our structured advancement program is designed to take you from entry-level to executive management based entirely on performance.
           </p>
           {/* UPDATED BUTTON: Navigates to /opportunities */}
           <Button 
             variant="dark" 
             className="mx-auto"
             onClick={() => navigate('/opportunities')}
           >
             View Detailed Descriptions
           </Button>
        </div>
      </div>
    </section>
  );
}