import React from 'react';
import FadeIn from './FadeIn';
import SectionHeading from './SectionHeading';
import { Quote } from 'lucide-react';

// --- DATA: MENTORS ---
// Replace the 'image' URLs with your local files: import img from '../assets/team/name.jpg'
const mentors = [
  {
    name: "Sai Prakash Kuckain",
    org: "Millenium Organisation",
    image: "src/assets/pics/sai.png"
  },
  {
    name: "Amit Baid",
    org: "Velocity Organisation",
    image: "src/assets/pics/Amit.png"
  },
  {
    name: "Sukesh Khanna",
    org: "Stellar Organisation",
    image: "src/assets/pics/sukesh.png"
  },
  {
    name: "Tamil Vendan",
    org: "Astra Organisation",
    image: "src/assets/pics/tamil.png"
  },
  {
    name: "Surendran Rengasamy",
    org: "Focus Organisation",
    image: "src/assets/pics/sur.png"
  },
  {
    name: "Ahammed Althaf Pottachola",
    org: "Alza Organisation",
    image: "src/assets/pics/aap.png"
  },
];


// --- DATA: OUR TEAM ---
const teamMembers = [
  { name: "Varsha V", role: "HR", image: "src/assets/pics/varsha.png" },
  { name: "Praveen N Rao", role: "Team Leader", image: "src/assets/pics/praveen.png" },
  { name: "Alan T K", role: "Executive Trainer", image: "src/assets/pics/atk.png" },
  { name: "Shimi S Satheesh", role: "Executive Trainer", image: "src/assets/pics/shimi.png" },
  { name: "Augline Mary Joseph", role: "Executive Trainer", image: "src/assets/pics/aug.png" },
  { name: "Sudhin", role: "Executive Trainer", image: "src/assets/pics/sudhin.png" },
  { name: "Sanal S Kumar", role: "Trainer", image: "src/assets/pics/sanal.png" },
];

export default function AboutUs() {
  return (
    <section id="about" className="py-20 bg-white/50 backdrop-blur">
      <div className="container mx-auto px-6">
        
        {/* --- PART 1: MANAGING DIRECTOR'S MESSAGE --- */}
        <div className="mb-32">
          <SectionHeading 
            subtitle="Leadership"
            title="Managing Director's Message"
            align="center"
          />

          <div className="grid lg:grid-cols-2 gap-12 items-center mt-12">
            {/* Image Side */}
            <FadeIn>
              <div className="relative group">
                <div className="absolute -inset-4 bg-teal-500/20 rounded-3xl rotate-6 group-hover:rotate-3 transition-all duration-500"></div>
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  {/* REPLACE THIS SRC WITH YOUR MD'S PHOTO */}
                  <img 
                    src="src\assets\pics\boss.png" 
                    alt="Amrutesh S" 
                    className="w-50 h-50 object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-slate-900/90 to-transparent p-8">
                    <h3 className="text-white text-2xl font-bold">Amrutesh S</h3>
                    <p className="text-teal-400 font-medium">Managing Director</p>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Text Side */}
            <FadeIn delay={200}>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed relative">
                <Quote className="absolute -top-10 -left-6 w-20 h-20 text-teal-100 -z-10" />
                
                <p>
                  <span className="font-bold text-slate-900">Welcome to Chase Inc.</span>, where we're passionate about nurturing the entrepreneurial spirit in young people. As Managing Director, I'm happy to be part of a company that empowers the next generation of business leaders.
                </p>
                <p>
                  At Chase Inc., we believe that <span className="font-bold text-teal-600">every young person has the potential to be an entrepreneur</span>. Our mission is to provide them with the education, resources, and support they need to turn their ideas into successful businesses.
                </p>
                <p>
                  We offer comprehensive training programs, mentorship opportunities, and a vibrant community of like-minded individuals. Our team of experienced professionals is dedicated to helping young entrepreneurs develop the skills and mindset necessary to thrive.
                </p>
                <p className="font-medium text-slate-900 italic border-l-4 border-teal-500 pl-4 py-2 bg-slate-50">
                  "I'm confident that you'll find the support and inspiration you need to embark on your own entrepreneurial journey."
                </p>
                <p className="font-bold text-slate-900 mt-4">Thank you for choosing Chase Inc.</p>
              </div>
            </FadeIn>
          </div>
        </div>


        {/* --- PART 2: OUR MENTORS --- */}
        <div>
          <SectionHeading 
            subtitle="Expert Guidance"
            title="Meet Our Mentors"
            align="center"
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {mentors.map((mentor, index) => (
              <FadeIn key={index} delay={index * 100}>
                <div className="group bg-slate-50 rounded-2xl p-4 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-teal-100">
                  <div className="aspect-[4/5] overflow-hidden rounded-xl mb-6 relative">
                    <div className="absolute inset-0 bg-teal-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                    <img 
                      src={mentor.image} 
                      alt={mentor.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-teal-600 transition-colors">{mentor.name}</h3>
                    <p className="text-slate-500 text-sm uppercase tracking-wider font-semibold">{mentor.org}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
        <div className="mt-20">
          <SectionHeading 
            subtitle="The People Behind the Success"
            title="Meet Our Team"
            align="center"
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12 justify-center">
            {teamMembers.map((member, index) => (
              <FadeIn key={index} delay={index * 100}>
                <div className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
                  {/* Image Container with 4:3 aspect ratio */}
                  <div className="aspect-[3/4] relative">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Black fade gradient at the bottom */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    {/* Name and role on top of the gradient */}
                    <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 z-10">
                        <h3 className="text-lg font-bold text-white">{member.name}</h3>
                        <p className="text-teal-300 font-medium text-sm mt-1">{member.role}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}