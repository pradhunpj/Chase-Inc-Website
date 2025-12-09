import React from 'react';
import { Users, Handshake, Target } from 'lucide-react'; // Import suitable icons
import FadeIn from './FadeIn';
import SectionHeading from './SectionHeading';

const points = [
  {
    icon: Users,
    title: "A Community of Ambition",
    description: "We're a community of ambitious individuals who are passionate about personal and professional growth. We support each other, challenge each other, and celebrate each other's successes.",
  },
  {
    icon: Handshake,
    title: "The Power of Mentorship",
    description: "We believe in the power of mentorship and are dedicated to providing you with the guidance and support you need to achieve your goals. Our mentors are industry veterans committed to your growth.",
  },
  {
    icon: Target,
    title: "Committed to Your Success",
    description: "We're committed to your success and will work tirelessly to help you realize your full potential. We provide the resources, tools, and opportunities you need to thrive.",
  },
];

const FeatureCard = ({ icon: Icon, title, description, index }) => (
  <FadeIn delay={index * 200} className="h-full">
    <div className="group relative p-8 rounded-3xl bg-white border border-slate-100 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 h-full flex flex-col">
      
      {/* Icon with a decorative background blob */}
      <div className="relative z-10 mb-6">
        <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg shadow-teal-500/30 group-hover:scale-110 transition-transform duration-500">
          <Icon className="w-8 h-8 text-white" />
        </div>
        <div className="absolute -inset-4 bg-teal-500/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
      </div>

      {/* Title & Description */}
      <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-teal-600 transition-colors duration-300">
        {title}
      </h3>
      <p className="text-slate-600 leading-relaxed flex-grow">
        {description}
      </p>

      {/* Decorative corner */}
      <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-teal-50 to-transparent rounded-br-3xl -z-10 group-hover:from-teal-100/50 transition-colors duration-500"></div>
    </div>
  </FadeIn>
);

export default function AboutPoints() {
  return (
    <section id="about-points" className="py-24 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-64 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading
          subtitle="Who We Are"
          title="Our Core Philosophy"
          align="center"
        />

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {points.map((point, index) => (
            <FeatureCard key={index} {...point} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}