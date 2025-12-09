import React from 'react';
import FadeIn from './FadeIn';
import SectionHeading from './SectionHeading';


const TestimonialCard = ({ quote, author, role, image, index }) => (
  <FadeIn delay={index * 200}>
    <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 relative h-full flex flex-col hover:-translate-y-2 transition-transform duration-300">
      <div className="absolute top-8 right-8 opacity-10">
        <span className="text-6xl font-serif text-teal-600">"</span>
      </div>
      <div className="flex-grow">
        <p className="text-slate-600 italic leading-relaxed mb-8 text-lg relative z-10">
          {quote}
        </p>
      </div>
      <div className="flex items-center gap-4 pt-6 border-t border-slate-100">
        <img src={image} alt={author} className="w-20 h-20 rounded-full object-cover border-2 " />
        <div>
          <h4 className="font-bold text-slate-900">{author}</h4>
          <p className="text-sm text-teal-600 font-medium">{role}</p>
        </div>
      </div>
    </div>
  </FadeIn>
);

export default function Testimonials() {
    return (
    <section id="testimonials" className="py-24 bg-gradient-to-br from-slate-900 to-slate-800 text-white relative">
        <div className="absolute top-0 right-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
            <div className="absolute -top-20 -right-20 w-[500px] h-[500px] bg-teal-500 rounded-full blur-[100px]"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
            <SectionHeading
                subtitle="Success Stories"
                title="Hear From Our Leaders"
                light={true}
            />

            <div className="grid md:grid-cols-3 gap-8">
                <TestimonialCard
                    index={0}
                    quote="To the people who are starting afresh and who are looking for new opportunities I can say, Chase Inc offers a great place to grow and develop. As you continue to challenge yourself, you can envision new areas in which you can succeed."
                    author="Dhivya Sreedharan"
                    role="Organisational HR Head"
                    image="src\assets\pics\image.png"
                />
                <TestimonialCard
                    index={1}
                    quote="Coming from a completely different industry, I was nervous about my career shift. But Chase Inc welcomed me with open arms. Their commitment to employee development is unparalleled. Here, you're not just filling a role – you're constantly discovering new strengths."
                    author="Alan T K"
                    role="Senior Leader"
                    image="src\assets\pics\20250922_091408.jpg"
                />
                <TestimonialCard
                    index={2}
                    quote="Chase Inc is more than just a workplace; it's a launchpad for those seeking new beginnings. When I joined, I had no idea how much potential I had. The mentorship and growth opportunities here have helped me uncover talents I never knew I possessed."
                    author="Augline Mary Joseph"
                    role="Senior Leader"
                    image="src\assets\pics\20251026_121348.jpg"
                />
            </div>
        </div>
    </section>
)}