import React, { useEffect } from 'react';
import FadeIn from '../components/FadeIn';
import SectionHeading from '../components/SectionHeading';

// --- ADD YOUR IMAGE LINKS HERE ---
// Simply add more objects to this array to add more photos
const galleryImages = [
  { id: 1, src: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&q=80" },
  { id: 2, src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80" },
  { id: 3, src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80" },
  { id: 4, src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80" },
  { id: 5, src: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80" },
  { id: 6, src: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&q=80" },
  // Example of adding a new one:
  // { id: 7, src: "https://your-image-link.com/photo.jpg" },
];

export default function Gallery() {
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* HEADER SECTION */}
      <div className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900/60 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Gallery Header" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-20 text-center px-6 mt-10">
          <FadeIn>
             <h1 className="text-5xl font-bold text-white mb-4">Our Gallery</h1>
             <p className="text-xl text-slate-200">Capturing the moments that define us.</p>
          </FadeIn>
        </div>
      </div>

      {/* GALLERY CONTENT */}
      <div className="container mx-auto px-6 py-20">
        <SectionHeading subtitle="Our Moments" title="Life at Chase Inc." align="center" />

        {/* GALLERY GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((img, index) => (
            <FadeIn key={img.id} delay={index * 50}>
              <div className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md cursor-pointer bg-slate-200">
                <img 
                  src={img.src} 
                  alt="Gallery Moment" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Subtle dark overlay on hover */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </FadeIn>
          ))}
        </div>
        
        {/* Empty State */}
        {galleryImages.length === 0 && (
          <p className="text-center text-slate-500 mt-10">No photos added yet.</p>
        )}

      </div>
    </div>
  );
}