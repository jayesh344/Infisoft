import React from 'react';
import AdminLayout from './AdminLayout';
import { Settings, Construction } from 'lucide-react';

export default function AdminContentPlaceholder({ title }: { title: string }) {
  return (
    <AdminLayout>
      <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-6">
        <div className="bg-amber-100 p-8 rounded-full text-amber-600 animate-pulse">
           <Construction size={64} />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-slate-900">{title} Management</h2>
          <p className="text-slate-500 max-w-md mx-auto">
            This module is currently under development. Soon you will be able to manage all {title.toLowerCase()} content directly from here.
          </p>
        </div>
        <div className="flex gap-4">
           <button className="bg-brand-secondary text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-brand-secondary/20">
              Check Status
           </button>
           <button className="bg-white border border-slate-200 text-slate-600 px-8 py-3 rounded-xl font-bold">
              View Documentation
           </button>
        </div>
      </div>
    </AdminLayout>
  );
}
