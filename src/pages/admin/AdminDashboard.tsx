import React, { useEffect, useState } from 'react';
import AdminLayout from './AdminLayout';
import { 
  collection, 
  getDocs, 
  query, 
  orderBy, 
  limit,
  where,
  Timestamp
} from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { 
  Users, 
  MessageSquare, 
  Briefcase, 
  TrendingUp, 
  Clock, 
  CheckCircle,
  ChevronRight,
  ArrowUpRight,
  Plus
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

interface Stats {
  totalBookings: number;
  pendingBookings: number;
  totalUsers: number;
  completedBookings: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({
    totalBookings: 0,
    pendingBookings: 0,
    totalUsers: 0,
    completedBookings: 0
  });
  const [recentBookings, setRecentBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch Bookings Stats
        const bookingsSnap = await getDocs(collection(db, 'bookings'));
        const bookings = bookingsSnap.docs.map(doc => doc.data());
        
        // Fetch Users Stats
        const usersSnap = await getDocs(collection(db, 'users'));
        
        setStats({
          totalBookings: bookings.length,
          pendingBookings: bookings.filter(b => b.status === 'pending').length,
          totalUsers: usersSnap.size,
          completedBookings: bookings.filter(b => b.status === 'completed').length
        });

        // Fetch Recent Bookings
        const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'), limit(5));
        const recentSnap = await getDocs(q);
        setRecentBookings(recentSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));

      } catch (error) {
        console.error("Error fetching admin stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const statCards = [
    { label: 'Total Bookings', value: stats.totalBookings, icon: MessageSquare, color: 'bg-blue-500', trend: '+12%' },
    { label: 'Pending Bookings', value: stats.pendingBookings, icon: Clock, color: 'bg-amber-500', trend: 'Needs action' },
    { label: 'Completed', value: stats.completedBookings, icon: CheckCircle, color: 'bg-emerald-500', trend: '84%' },
    { label: 'Total Clients', value: stats.totalUsers, icon: Users, color: 'bg-indigo-500', trend: '+3 new' },
  ];

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-secondary"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Dashboard Overview</h1>
            <p className="text-slate-500">Welcome to your admin control center.</p>
          </div>
          <div className="flex gap-3">
             <Link 
              to="/admin/bookings" 
              className="bg-brand-secondary text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-brand-secondary/20 hover:scale-105 transition-transform"
            >
              <Plus size={20} />
              New Manual Booking
            </Link>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((card, index) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`${card.color} p-3 rounded-2xl text-white`}>
                  <card.icon size={24} />
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider bg-slate-50 px-2 py-1 rounded-lg">
                  {card.trend}
                </span>
              </div>
              <div>
                <h3 className="text-slate-500 text-sm font-medium mb-1">{card.label}</h3>
                <p className="text-3xl font-bold text-slate-900">{card.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">Recent Inquiries</h3>
              <Link to="/admin/bookings" className="text-sm font-bold text-brand-secondary hover:underline flex items-center gap-1">
                View all <ChevronRight size={16} />
              </Link>
            </div>
            <div className="divide-y divide-slate-50">
              {recentBookings.map((booking) => (
                <div key={booking.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-500 font-bold overflow-hidden">
                      {booking.userName?.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{booking.service}</p>
                      <p className="text-sm text-slate-500">{booking.userName} • {new Date(booking.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    booking.status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
                  }`}>
                    {booking.status}
                  </span>
                </div>
              ))}
              {recentBookings.length === 0 && (
                <div className="p-12 text-center text-slate-400 italic">
                  No recent inquiries found.
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions / Info */}
          <div className="space-y-8">
             <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden group">
                <div className="relative z-10 space-y-4">
                  <div className="bg-white/10 w-12 h-12 rounded-2xl flex items-center justify-center">
                    <TrendingUp className="text-brand-secondary" />
                  </div>
                  <h3 className="text-2xl font-bold">Growth Insights</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Your conversion rate has increased by 15% this month. Keep optimizing your service landing pages!
                  </p>
                  <button className="flex items-center gap-2 text-brand-secondary font-bold text-sm hover:translate-x-2 transition-transform">
                    Read Report <ArrowUpRight size={16} />
                  </button>
                </div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-brand-secondary/20 transition-colors"></div>
             </div>

             <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                <h4 className="font-bold text-slate-900 mb-6">Internal Tasks</h4>
                <div className="space-y-4">
                   {[
                     { label: 'Review pending bookings', done: false },
                     { label: 'Update project portfolio', done: true },
                     { label: 'Check team availability', done: false },
                   ].map((task, i) => (
                     <div key={i} className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                          task.done ? 'bg-brand-secondary border-brand-secondary' : 'border-slate-200'
                        }`}>
                          {task.done && <CheckCircle size={12} className="text-white" />}
                        </div>
                        <span className={`text-sm ${task.done ? 'text-slate-400 line-through' : 'text-slate-700 font-medium'}`}>
                          {task.label}
                        </span>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
