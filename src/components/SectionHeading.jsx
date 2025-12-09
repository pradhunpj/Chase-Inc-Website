import React from 'react';
import FadeIn from './FadeIn';

const SectionHeading = ({ subtitle, title, align = 'center', light = false }) => (
  <FadeIn>
    <div className={`mb-20 ${align === 'center' ? 'text-center' : 'text-left'} max-w-4xl mx-auto`}>
      <span className={`font-bold tracking-widest uppercase text-sm mb-3 block ${light ? 'text-teal-400' : 'text-teal-600'}`}>
        {subtitle}
      </span>
      <h2 className={`text-4xl md:text-5xl font-extrabold leading-tight mb-6 ${light ? 'text-white' : 'text-slate-900'}`}>
        {title}
      </h2>
      <div className={`h-1.5 w-24 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-full ${align === 'center' ? 'mx-auto' : ''}`}></div>
    </div>
  </FadeIn>
);

export default SectionHeading;