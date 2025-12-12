import React, { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { db } from '../firebase'; // Import Firestore
import { collection, addDoc } from 'firebase/firestore'; // Import Firestore functions
import FadeIn from '../components/FadeIn';
import SectionHeading from '../components/SectionHeading';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';

export default function Apply() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'Business Associate',
    resumeLink: '',
    coverLetter: ''
  });

  const [status, setStatus] = useState('idle');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    // --- EMAILJS CONFIGURATION ---
    // You will get these IDs from your EmailJS Dashboard later
    const SERVICE_ID = "service_chase-inc"; 
    const TEMPLATE_ID_USER = "template_mcyinvf";
    const PUBLIC_KEY = "lJBPEZckdbi5wF2do";

    try {
      // 1. Save to Firebase (For HR)
      await addDoc(collection(db, "applications"), {
        ...formData,
        date: new Date().toISOString(), // Store the date
        status: "New" // Initial status
      });

      // 2. Send Auto-Reply to Candidate (Costs 1 Request)
      await emailjs.send(SERVICE_ID, TEMPLATE_ID_USER, {
        to_name: formData.name,
        to_email: formData.email, 
        role_applied: formData.role
      }, PUBLIC_KEY);

      setStatus('success');
      setFormData({ name: '', email: '', phone: '', role: 'Business Associate', resumeLink: '', coverLetter: '' });
    } catch (error) {
      console.error("Error:", error);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 pt-20">
        <FadeIn>
          <div className="bg-white p-10 rounded-3xl shadow-xl text-center max-w-lg mx-auto border border-teal-100">
            <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-teal-600" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Application Received!</h2>
            <p className="text-slate-600 mb-8">
              Thank you for your interest in <span className="font-bold text-teal-600">Chase Inc.</span>. 
              We have saved your application and sent a confirmation email to your inbox.
            </p>
            <button 
              onClick={() => setStatus('idle')}
              className="px-8 py-3 bg-slate-900 text-white rounded-full font-semibold hover:bg-slate-800 transition-colors"
            >
              Submit Another Application
            </button>
          </div>
        </FadeIn>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <SectionHeading subtitle="Join Our Team" title="Start Your Journey" align="center" />
        
        <FadeIn>
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
            <div className="p-8 md:p-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name & Email */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                    <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-slate-200 outline-none focus:border-teal-500" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                    <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-slate-200 outline-none focus:border-teal-500" placeholder="john@example.com" />
                  </div>
                </div>

                {/* Phone & Role */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                    <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-slate-200 outline-none focus:border-teal-500" placeholder="+91 98765 43210" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Position Applied For</label>
                    <select name="role" value={formData.role} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-slate-200 outline-none focus:border-teal-500 bg-white">
                      <option>Business Associate</option>
                    </select>
                  </div>
                </div>

                {/* Resume Link */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Resume Link (Google Drive Link: Applicants must ensure that 'Anyone with the link' is enabled.)</label>
                  <input type="url" name="resumeLink" required value={formData.resumeLink} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-slate-200 outline-none focus:border-teal-500" placeholder="https://..." />
                </div>

                <button type="submit" disabled={status === 'sending'} className={`w-full py-4 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-2 ${status === 'sending' ? 'bg-slate-400' : 'bg-teal-600 hover:bg-teal-700'}`}>
                  {status === 'sending' ? "Sending..." : "Submit Application"}
                </button>
              </form>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}