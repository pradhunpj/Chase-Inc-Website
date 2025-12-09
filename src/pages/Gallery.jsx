import React, { useEffect, useState } from 'react';
import FadeIn from '../components/FadeIn';
import SectionHeading from '../components/SectionHeading';
import { collection, getDocs } from 'firebase/firestore'; 
import { db } from '../firebase.js'; 

export default function Gallery() {
  const [galleryImages, setGalleryImages] = useState([]); 
  const [loading, setLoading] = useState(true);

  // Fetch data from Firebase when page loads
  useEffect(() => {
    const fetchImages = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "gallery"));
        const imagesData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data() 
        }));
        setGalleryImages(imagesData);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching gallery:", error);
        setLoading(false);
      }
    };

    fetchImages();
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

        {/* LOADING STATE */}
        {loading && (
          <div className="text-center py-20">
            <div className="w-16 h-16 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-500">Loading memories...</p>
          </div>
        )}

        {/* GALLERY GRID (No Filters) */}
        {!loading && (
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
        )}
        
        {/* Empty State */}
        {!loading && galleryImages.length === 0 && (
          <p className="text-center text-slate-500 mt-10">No photos uploaded yet.</p>
        )}

      </div>
    </div>
  );
}