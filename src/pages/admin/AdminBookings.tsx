import React, { useEffect, useState } from 'react';
import AdminLayout from './AdminLayout';
import { 
  collection, 
  getDocs, 
  query, 
  orderBy, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  Timestamp 
} from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  Mail, 
  Clock, 
  CheckCircle, 
  XCircle,
  X,
  User,
  MessageSquare,
  Calendar
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Booking {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  service: string;
  message: string;
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: string;
}

export default function AdminBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filteredBookings, setFilteredBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null);
  const [formData, setFormData] = useState({
    userName: '',
    userEmail: '',
    service: 'General Inquiry',
    message: '',
    status: 'pending' as const
  });

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      const data = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Booking));
      setBookings(data);
      setFilteredBookings(data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  useEffect(() => {
    const results = bookings.filter(b => 
      b.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.userEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.service.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredBookings(results);
  }, [searchTerm, bookings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingBooking) {
        await updateDoc(doc(db, 'bookings', editingBooking.id), {
          ...formData
        });
      } else {
        await addDoc(collection(db, 'bookings'), {
          ...formData,
          userId: 'admin_created',
          createdAt: new Date().toISOString()
        });
      }
      setIsModalOpen(false);
      setEditingBooking(null);
      setFormData({ userName: '', userEmail: '', service: 'General Inquiry', message: '', status: 'pending' });
      fetchBookings();
    } catch (error) {
      console.error("Error saving booking:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this booking?')) return;
    try {
      await deleteDoc(doc(db, 'bookings', id));
      fetchBookings();
    } catch (error) {
      console.error("Error deleting booking:", error);
    }
  };

  const openEditModal = (booking: Booking) => {
    setEditingBooking(booking);
    setFormData({
      userName: booking.userName,
      userEmail: booking.userEmail,
      service: booking.service,
      message: booking.message,
      status: booking.status
    });
    setIsModalOpen(true);
  };

  const updateStatus = async (id: string, newStatus: 'pending' | 'completed' | 'cancelled') => {
    try {
      await updateDoc(doc(db, 'bookings', id), { status: newStatus });
      fetchBookings();
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Manage Bookings</h1>
            <p className="text-slate-500">Track and manage client inquiries and consultations.</p>
          </div>
          <button 
            onClick={() => {
              setEditingBooking(null);
              setFormData({ userName: '', userEmail: '', service: 'General Inquiry', message: '', status: 'pending' });
              setIsModalOpen(true);
            }}
            className="bg-brand-secondary text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-brand-secondary/20 hover:scale-105 transition-transform"
          >
            <Plus size={20} />
            Add Manual Booking
          </button>
        </header>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search by name, email or service..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-2xl pl-12 pr-6 py-3.5 focus:ring-2 focus:ring-brand-secondary focus:outline-hidden transition-all shadow-sm"
            />
          </div>
          <button className="bg-white border border-slate-200 px-6 py-3.5 rounded-2xl font-bold text-slate-700 flex items-center gap-2 shadow-sm hover:bg-slate-50 transition-colors">
            <Filter size={18} />
            Filter
          </button>
        </div>

        {/* Table/List */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Client</th>
                  <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Service</th>
                  <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Date</th>
                  <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredBookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 font-bold">
                          {booking.userName?.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 leading-none mb-1">{booking.userName}</p>
                          <p className="text-xs text-slate-400 flex items-center gap-1">
                            <Mail size={12} /> {booking.userEmail}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-sm font-medium text-slate-700 bg-slate-100 px-3 py-1 rounded-lg">
                        {booking.service}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <p className="text-sm text-slate-600 font-medium">
                        {new Date(booking.createdAt).toLocaleDateString()}
                      </p>
                    </td>
                    <td className="px-8 py-6">
                       <select 
                        value={booking.status}
                        onChange={(e) => updateStatus(booking.id, e.target.value as any)}
                        className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border-none focus:ring-0 cursor-pointer ${
                          booking.status === 'pending' ? 'bg-amber-100 text-amber-700' : 
                          booking.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}
                      >
                        <option value="pending">Pending</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => openEditModal(booking)}
                          className="p-2 text-slate-400 hover:text-brand-secondary hover:bg-brand-secondary/5 rounded-lg transition-all"
                          title="Edit"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button 
                          onClick={() => handleDelete(booking.id)}
                          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredBookings.length === 0 && (
            <div className="py-20 text-center">
              <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-200">
                <Search size={40} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">No Bookings Found</h3>
              <p className="text-slate-500">Try adjusting your search terms or filters.</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setIsModalOpen(false)}
               className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-[2.5rem] p-8 lg:p-12 shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-3xl font-bold text-slate-900">
                  {editingBooking ? 'Edit Booking' : 'New Manual Booking'}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                  <X size={32} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Client Name</label>
                    <div className="relative">
                      <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        required
                        type="text" 
                        value={formData.userName}
                        onChange={(e) => setFormData({...formData, userName: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-14 pr-6 py-4 focus:ring-2 focus:ring-brand-secondary focus:outline-hidden transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        required
                        type="email" 
                        value={formData.userEmail}
                        onChange={(e) => setFormData({...formData, userEmail: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-14 pr-6 py-4 focus:ring-2 focus:ring-brand-secondary focus:outline-hidden transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Service Type</label>
                    <div className="relative">
                      <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <select 
                        value={formData.service}
                        onChange={(e) => setFormData({...formData, service: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-14 pr-6 py-4 focus:ring-2 focus:ring-brand-secondary focus:outline-hidden transition-all appearance-none"
                      >
                        <option>General Inquiry</option>
                        <option>Web Development</option>
                        <option>Mobile App Development</option>
                        <option>Cloud Consulting</option>
                        <option>AI Solutions</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Initial Status</label>
                    <div className="relative">
                      <Clock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <select 
                        value={formData.status}
                        onChange={(e) => setFormData({...formData, status: e.target.value as any})}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-14 pr-6 py-4 focus:ring-2 focus:ring-brand-secondary focus:outline-hidden transition-all appearance-none"
                      >
                        <option value="pending">Pending</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Client Message / Notes</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-5 top-5 text-slate-400" size={18} />
                    <textarea 
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      rows={4}
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-14 pr-6 py-4 focus:ring-2 focus:ring-brand-secondary focus:outline-hidden transition-all resize-none"
                      placeholder="Enter booking details or client requirements..."
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-brand-primary text-white py-5 rounded-2xl text-lg font-bold hover:bg-slate-800 transition-all shadow-xl shadow-brand-primary/20"
                >
                  {editingBooking ? 'Save Changes' : 'Create Booking'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AdminLayout>
  );
}
