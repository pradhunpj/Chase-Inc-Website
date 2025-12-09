import React from 'react';
import Hero from '../components/Hero';
import AboutPoints from '../components/Points';
import Opportunities from '../components/Opportunities';
import Clients from '../components/Clients';
import Testimonials from '../components/Testimonials'

export default function Home() {
  return (
    <>
      <Hero />
      <AboutPoints />
      <Opportunities />
          <Clients />
          <Testimonials />
          </>
  );
}