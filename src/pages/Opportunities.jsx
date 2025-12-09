import React, { useEffect } from 'react';
import { Briefcase, Users, Star, TrendingUp, Award, Globe, CheckCircle2, Clock } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import SectionHeading from '../components/SectionHeading';

const roles = [
  {
    title: "Business Associate",
    icon: Briefcase,
    color: "bg-cyan-500",
    tenure: "3-4 Weeks",
    description: "A business associate is required to attend corporate meetings, tele-calling residential meetings, several training workshops and earn more profitability.",
    responsibilities: [
      "Accredited Product Training",
      "Understanding Application Process",
      "Quality Management",
      "Meeting Client Expectations",
      "Implementing the System Process",
      "Demonstrating a Positive Self-image"
    ],
    benefits: [
      "Conveying a Positive Attitude",
      "Customer Service Skills",
      "Time Management",
      "Work Ethics",
      "Accountability",
      "Consistent Performance Profitability"
    ]
  },
  {
    title: "HRD Trainer",
    icon: Users,
    color: "bg-purple-600",
    tenure: "8-12 Weeks",
    description: "The role of an HRD trainer is to observe people or situations, recruitment and retention of employees, actively conduct training sessions, give corporate presentations, set examples for others to follow and focus on personal recruitment.",
    responsibilities: [
      "Training & Development",
      "Planning for Personal & Team Development",
      "Team Building Activities",
      "Earning the Observation",
      "Understanding the Recruitment Process",
      "Final Evaluation Process",
      "Understanding Key Administrative Procedures"
    ],
    benefits: [
      "Profitability",
      "People Management Skills",
      "Team Management",
      "Problem Solving Skills",
      "Conflict Management Skills"
    ]
  },
  {
    title: "Team Leader",
    icon: Star,
    color: "bg-amber-600",
    tenure: "8-12 Weeks",
    description: "Leadership will be one of the most challenging demanding and rewarding things you will do. It is important that you fully understand the responsibility that leadership carries. Leaders are the back bone of our company and the organisation worldwide. Your goal should be to develop your skills and enhance your abilities to develop others as you pursue a path to management and ownership of your own business.",
    responsibilities: [
      "A leader in our Company is a role model who sets the proper example of work ethics and habits to which new people can follow.",
      "Facilitation is the process of helping participants to learn in the best way possible and to get the most out of an event or activity.",
      "Steering individuals and the group to a new level of understanding."
    ],
    benefits: [] // Image didn't specify benefits for this one, keeping empty or you can add
  },
  {
    title: "Crew Leader",
    icon: TrendingUp,
    color: "bg-pink-600",
    tenure: "8-12 Weeks",
    description: "The Executive trainer / Crew Leader is expected to build a capable team and continuously motivate them, set certain goals, effortlessly manage their territories, practice sharing & networking, inculcate leadership skills and encourage team development.",
    responsibilities: [
      "Team Building",
      "Sales Management",
      "Networking",
      "Territory Management",
      "Goal Setting / Impact Sessions"
    ],
    benefits: [
      "Motivational Skills",
      "Decision Making Skills",
      "Client Interactions",
      "Corporate Presentations"
    ]
  },
  {
    title: "Assistant Manager",
    icon: Award,
    color: "bg-orange-500",
    tenure: "8-12 Weeks",
    description: "An Assistant Manager would be responsible for planning and strategizing, conducting interviews, handling office administration and its dynamics, carrying out sales impact sessions and effectively managing all the finances and accounting work.",
    responsibilities: [
      "Personal Development",
      "Developing & Coaching Trainers",
      "Understanding Ownership",
      "Revenue Management",
      "Monitoring Quality & Performance",
      "Planning & Strategizing",
      "Conducting Interviews"
    ],
    benefits: [
      "Crisis Management",
      "Territory Management",
      "Multitasking Skills",
      "Human Behavioural Pattern"
    ]
  },
  {
    title: "Business Head",
    icon: Globe,
    color: "bg-red-600",
    tenure: "8-12 Weeks",
    description: "An owner partner is accountable for the overall handling and running of a profitable organization, framing a business plan, attending international seminars and networking with several offices globally.",
    responsibilities: [
      "Overall Handling and Running an Organization",
      "Networking with Other Offices Nationally & Internationally",
      "Understanding Recruitment, Administration, Finance & Customer Service Strategies"
    ],
    benefits: [
      "Business Planning",
      "Be Your Own Boss",
      "Income Growth",
      "Chance to Start New Client Portfolios",
      "International Exposure & Travel Opportunities"
    ]
  }
];

export default function Opportunities() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 pb-20 bg-white/50 backdrop-blur min-h-screen">
      <div className="container mx-auto px-6">
        <SectionHeading 
          subtitle="Career Roadmap"
          title="Detailed Roles & Responsibilities"
          align="center"
        />

        <div className="space-y-16 max-w-5xl mx-auto">
          {roles.map((role, index) => (
            <FadeIn key={index} delay={index * 100}>
              <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                <div className="grid md:grid-cols-[250px_1fr] gap-0">
                  
                  {/* Left Side: Visual & Tenure */}
                  <div className={`${role.color} p-8 text-white flex flex-col items-center justify-center text-center`}>
                    <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mb-4 backdrop-blur-sm">
                      <role.icon className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{role.title}</h3>
                    <div className="inline-flex items-center gap-1 bg-black/20 px-3 py-1 rounded-full text-sm font-medium">
                      <Clock className="w-4 h-4" />
                      {role.tenure}
                    </div>
                  </div>

                  {/* Right Side: Details */}
                  <div className="p-8 md:p-10">
                    <p className="text-slate-600 leading-relaxed mb-8 text-lg">
                      {role.description}
                    </p>

                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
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
                          <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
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