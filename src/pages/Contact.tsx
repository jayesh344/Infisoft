import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle, Lock, ArrowRight } from 'lucide-react';
import { db, auth } from '../lib/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export default function Contact() {
  const { user } = useAuth();
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formData, setFormData] = useState({
    name: user?.displayName || '',
    email: user?.email || '',
    service: 'General Inquiry',
    message: ''
  });

  React.useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.displayName || '',
        email: user.email || ''
      }));
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setFormState('submitting');
    const path = 'bookings';
    try {
      await addDoc(collection(db, path), {
        userId: user.uid,
        userName: formData.name,
        userEmail: formData.email,
        service: formData.service,
        message: formData.message,
        status: 'pending',
        createdAt: new Date().toISOString()
      });
      setFormState('success');
      setFormData({ 
        name: user.displayName || '', 
        email: user.email || '', 
        service: 'General Inquiry', 
        message: '' 
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-slate-50">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-sm font-bold text-brand-secondary uppercase tracking-[0.2em]">Contact Us</h2>
              <h3 className="text-5xl font-bold font-display text-slate-900 leading-tight">
                Let's Build Something <br /><span className="text-gradient">Extraordinary</span> Together
              </h3>
              <p className="text-slate-500 text-lg">
                Have a project in mind? We'd love to hear from you. Our team will get back to you within 24 hours.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                  <MapPin size={24} className="text-brand-secondary" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Our Location</h4>
                  <p className="text-slate-500">5, Ratnamala Complex, Near Shivaji Putala, Tanaji Chowk, Kothrud, Pune 411 038, India</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                  <Phone size={24} className="text-brand-secondary" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Call Us</h4>
                  <p className="text-slate-500">+91 9405651181 / +91 8779786313</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                  <Mail size={24} className="text-brand-secondary" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Email Us</h4>
                  <p className="text-slate-500">sales@infisoft.co.in</p>
                </div>
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-brand-primary p-10 rounded-[2.5rem] text-white relative overflow-hidden">
               <div className="relative z-10 space-y-4">
                  <h4 className="text-2xl font-bold">Stay Updated</h4>
                  <p className="text-slate-400 text-sm">Get the latest technology insights and Infisoft Technologies news delivered to your inbox.</p>
                  <div className="flex gap-2">
                     <input type="email" placeholder="Email address" className="bg-white/10 border border-white/20 rounded-xl px-4 py-2 flex-grow focus:outline-hidden" />
                     <button className="bg-brand-secondary text-white px-6 py-2 rounded-xl font-bold">Join</button>
                  </div>
               </div>
               <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-secondary/20 rounded-full blur-3xl"></div>
            </div>
          </div>

          <div className="bg-white p-12 rounded-[2.5rem] shadow-xl border border-slate-100">
            {!user ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-8 py-12">
                <div className="bg-slate-50 p-6 rounded-full text-slate-400">
                  <Lock size={64} />
                </div>
                <div className="space-y-4">
                  <h3 className="text-3xl font-bold text-slate-900">Sign In Required</h3>
                  <p className="text-slate-500 max-w-sm mx-auto">Please login or create an account to book a consultation and track your project requests.</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xs">
                  <Link 
                    to="/login"
                    className="flex-1 bg-brand-primary text-white py-4 rounded-2xl font-bold text-center hover:bg-slate-800 transition-all"
                  >
                    Log In
                  </Link>
                  <Link 
                    to="/signup"
                    className="flex-1 bg-white border border-slate-200 text-brand-primary py-4 rounded-2xl font-bold text-center hover:bg-slate-50 transition-all"
                  >
                    Sign Up
                  </Link>
                </div>
              </div>
            ) : formState === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12"
              >
                <div className="bg-green-100 p-6 rounded-full text-green-600">
                  <CheckCircle size={64} />
                </div>
                <h3 className="text-3xl font-bold text-slate-900">Message Sent!</h3>
                <p className="text-slate-500 max-w-sm">Thank you for reaching out. We will review your request and get back to you shortly.</p>
                <button 
                  onClick={() => setFormState('idle')}
                  className="bg-brand-primary text-white px-8 py-3 rounded-xl font-bold"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Anil Joshi" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-secondary focus:outline-hidden transition-all"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="anil@company.com" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-secondary focus:outline-hidden transition-all"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Service Interested In</label>
                  <select 
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-secondary focus:outline-hidden transition-all appearance-none cursor-pointer"
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                  >
                    <option>General Inquiry</option>
                    <option>Web Development</option>
                    <option>Mobile App Development</option>
                    <option>Cloud Consulting</option>
                    <option>AI Solutions</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Your Message</label>
                  <textarea 
                    required
                    rows={4} 
                    placeholder="Tell us about your project or goals..." 
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-secondary focus:outline-hidden transition-all resize-none"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  />
                </div>

                <button 
                  disabled={formState === 'submitting'}
                  type="submit" 
                  className="w-full bg-brand-primary text-white py-5 rounded-2xl text-lg font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-3 drop-shadow-xl disabled:opacity-70"
                >
                  {formState === 'submitting' ? (
                    'Sending Message...'
                  ) : (
                    <>
                      Send Message
                      <Send size={20} />
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-slate-400">
                  By clicking send, you agree to our <a href="#" className="underline">Terms</a> and <a href="#" className="underline">Privacy Policy</a>.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
