import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { collection, query, where, orderBy, getDocs, Timestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { Clock, MessageSquare, User, Calendar, RefreshCcw } from 'lucide-react';

interface Booking {
  id: string;
  service: string;
  message: string;
  status: string;
  createdAt: string;
  userName: string;
  userEmail: string;
}

export default function Dashboard() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchBookings = async () => {
    if (!user) return;
    
    setRefreshing(true);
    try {
      const q = query(
        collection(db, 'bookings'),
        where('userId', '==', user.uid),
        orderBy('createdAt', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      const fetchedBookings: Booking[] = [];
      querySnapshot.forEach((doc) => {
        fetchedBookings.push({ id: doc.id, ...doc.data() } as Booking);
      });
      
      setBookings(fetchedBookings);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [user]);

  if (loading) {
    return (
      <div className="pt-32 flex justify-center items-center h-screen bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-secondary"></div>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-slate-50 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold font-display text-slate-900 leading-tight">
              Welcome back, <span className="text-gradient">{user?.displayName || 'Client'}</span>
            </h1>
            <p className="text-slate-500 text-lg">Manage your project inquiries and bookings.</p>
          </div>
          <button 
            onClick={fetchBookings}
            disabled={refreshing}
            className="flex items-center gap-2 bg-white border border-slate-200 px-6 py-3 rounded-2xl font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm disabled:opacity-50"
          >
            <RefreshCcw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </header>

        {bookings.length === 0 ? (
          <div className="bg-white rounded-[2.5rem] p-16 text-center shadow-xl border border-slate-100 flex flex-col items-center gap-6">
            <div className="bg-slate-50 p-8 rounded-full text-slate-300">
              <MessageSquare size={64} />
            </div>
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-slate-900">No Bookings Yet</h2>
              <p className="text-slate-500 max-w-sm mx-auto">
                Any inquiries you send through the contact form will appear here.
              </p>
            </div>
            <a 
              href="/contact" 
              className="mt-4 bg-brand-primary text-white px-10 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg"
            >
              Contact Us Now
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {bookings.map((booking, index) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all group"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="bg-brand-secondary/10 p-3 rounded-2xl group-hover:scale-110 transition-transform">
                    <Calendar className="text-brand-secondary" size={24} />
                  </div>
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                    booking.status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
                  }`}>
                    {booking.status}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-2 truncate">{booking.service}</h3>
                
                <div className="flex items-center gap-2 text-slate-400 text-sm mb-6">
                  <Clock size={14} />
                  <span>{new Date(booking.createdAt).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}</span>
                </div>

                <div className="bg-slate-50 rounded-2xl p-5 mb-6">
                  <div className="flex items-start gap-3">
                    <MessageSquare size={18} className="text-slate-400 mt-1 shrink-0" />
                    <p className="text-slate-600 text-sm line-clamp-3">
                      {booking.message || 'No message provided.'}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-50 flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-500 font-bold overflow-hidden">
                    {booking.userName?.charAt(0) || <User size={20} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">{booking.userName}</p>
                    <p className="text-xs text-slate-400 truncate">{booking.userEmail}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
