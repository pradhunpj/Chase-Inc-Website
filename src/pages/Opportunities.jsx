import React, { useEffect } from 'react';
import { CheckCircle2, Star, Clock } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import SectionHeading from '../components/SectionHeading';

const roles = [
  { 
    title: "Business Associate", 
    image: "https://images.unsplash.com/photo-1664575602276-acd073f104c1?q=80&w=2070&auto=format&fit=crop",
    color: "bg-cyan-500", 
    tenure: "3-4 Weeks", 
    description: "A business associate is required to attend corporate meetings, tele-calling residential meetings, several training workshops and earn more profitability.", 
    responsibilities: ["Accredited Product Training", "Understanding Application Process", "Quality Management", "Meeting Client Expectations"], 
    benefits: ["Conveying a Positive Attitude", "Customer Service Skills", "Time Management", "Work Ethics"] 
  },
  { 
    title: "HRD Trainer", 
    image: "https://images.unsplash.com/photo-1544531696-281385d55947?auto=format&fit=crop&w=800&q=80", 
    color: "bg-purple-600", 
    tenure: "8-12 Weeks", 
    description: "The role of an HRD trainer is to observe people or situations, recruitment and retention of employees, actively conduct training sessions, and give corporate presentations.", 
    responsibilities: ["Training & Development", "Planning for Personal & Team Development", "Team Building Activities", "Recruitment Process"], 
    benefits: ["Profitability", "People Management Skills", "Team Management", "Problem Solving Skills"] 
  },
  { 
    title: "Team Leader", 
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80", 
    color: "bg-amber-600", 
    tenure: "8-12 Weeks", 
    description: "Leadership will be one of the most challenging, demanding, and rewarding things you will do. Leaders are the backbone of our company.", 
    responsibilities: ["Role Model for Work Ethics", "Facilitation of Learning", "Steering Individuals to New Levels"], 
    benefits: ["Leadership Skills", "Mentorship Opportunities", "Career Growth"] 
  },
  { 
    title: "Crew Leader", 
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80", 
    color: "bg-pink-600", 
    tenure: "8-12 Weeks", 
    description: "The Executive trainer / Crew Leader is expected to build a capable team and continuously motivate them, set goals, and manage territories.", 
    responsibilities: ["Team Building", "Sales Management", "Networking", "Territory Management"], 
    benefits: ["Motivational Skills", "Decision Making Skills", "Client Interactions"] 
  },
  { 
    title: "Assistant Manager", 
    image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=800&q=80", 
    color: "bg-orange-500", 
    tenure: "8-12 Weeks", 
    description: "An Assistant Manager responsible for planning and strategizing, conducting interviews, handling office administration, and managing finances.", 
    responsibilities: ["Personal Development", "Developing & Coaching Trainers", "Revenue Management", "Monitoring Quality"], 
    benefits: ["Crisis Management", "Territory Management", "Multitasking Skills"] 
  },
  { 
    title: "Business Head", 
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80", 
    color: "bg-red-600", 
    tenure: "8-12 Weeks", 
    description: "An owner partner accountable for the overall handling and running of a profitable organization, framing business plans, and networking globally.", 
    responsibilities: ["Overall Handling of Organization", "Networking with Other Offices", "Recruitment & Finance Strategies"], 
    benefits: ["Business Planning", "Be Your Own Boss", "Income Growth", "International Exposure"] 
  }
];

export default function Opportunities() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  
  return (
    <div className="pt-24 pb-20 bg-white/60 backdrop-blur-sm min-h-screen">
      <div className="container mx-auto px-6">
        <SectionHeading subtitle="Career Roadmap" title="Detailed Roles & Responsibilities" align="center" />
        
        <div className="space-y-16 max-w-5xl mx-auto">
          {roles.map((role, index) => (
            <FadeIn key={index} delay={index * 100}>
              <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border border-white/50 overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                <div className="grid md:grid-cols-[300px_1fr] gap-0 min-h-[300px]">
                  
                  {/* --- LEFT SIDE: COLORED AREA WITH IMAGE --- */}
                  <div className={`${role.color} p-8 text-white flex flex-col items-center justify-center text-center relative overflow-hidden`}>
                    
                    {/* Decorative Circle behind image */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
                    
                    {/* The Image */}
                    <div className="relative z-10 w-40 h-40 mb-6 bg-white/20 rounded-full p-0 flex items-center justify-center backdrop-blur-sm shadow-inner overflow-hidden">
                      <img 
                        src={role.image} 
                        alt={role.title} 
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <h3 className="text-2xl font-bold mb-2 relative z-10">{role.title}</h3>
                    <div className="inline-flex items-center gap-1 bg-black/20 px-3 py-1 rounded-full text-sm font-medium relative z-10">
                      <Clock className="w-4 h-4" />
                      {role.tenure}
                    </div>
                  </div>

                  {/* --- RIGHT SIDE: CONTENT --- */}
                  <div className="p-8 md:p-10 flex flex-col justify-center">
                    <p className="text-slate-600 leading-relaxed mb-8 text-lg">{role.description}</p>

                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2 border-b border-slate-100 pb-2">
                          <span className="w-2 h-2 rounded-full bg-teal-500"></span>
                          Responsibilities
                        </h4>
                        <ul className="space-y-2">
                          {role.responsibilities.map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-slate-600 text-sm">
                              <CheckCircle2 className="w-4 h-4 text-teal-500 mt-1 flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {role.benefits && role.benefits.length > 0 && (
                        <div>
                          <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2 border-b border-slate-100 pb-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                            Benefits
                          </h4>
                          <ul className="space-y-2">
                            {role.benefits.map((item, i) => (
                              <li key={i} className="flex items-start gap-2 text-slate-600 text-sm">
                                <Star className="w-4 h-4 text-emerald-500 mt-1 flex-shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}