import { motion } from 'motion/react';
import { ExternalLink, Tag } from 'lucide-react';

const projects = [
  {
    title: 'FinStream Dashboard',
    category: 'FinTech',
    image: 'https://picsum.photos/seed/fin/600/400',
    desc: 'A real-time financial tracking dashboard for high-frequency traders.',
  },
  {
    title: 'EcoLogistics App',
    category: 'Logistics',
    image: 'https://picsum.photos/seed/eco/600/400',
    desc: 'Supply chain optimization tool using AI to reduce carbon footprint.',
  },
  {
    title: 'HealthSync Portal',
    category: 'Healthcare',
    image: 'https://picsum.photos/seed/health/600/400',
    desc: 'Secure patient data management system for multi-specialty hospitals.',
  },
  {
    title: 'EduPro LMS',
    category: 'Education',
    image: 'https://picsum.photos/seed/edu/600/400',
    desc: 'Interactive learning management system for enterprise training.',
  },
];

export default function Portfolio() {
  return (
    <div className="pt-24 min-h-screen">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
           <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
              <div className="max-w-2xl">
                <h2 className="text-sm font-bold text-brand-secondary uppercase tracking-[0.2em] mb-4">Our Portfolio</h2>
                <h3 className="text-4xl md:text-5xl font-bold font-display text-slate-900 leading-tight">Featured <span className="text-brand-secondary">Case Studies</span></h3>
              </div>
              <div className="flex gap-4">
                 <button className="bg-brand-primary text-white px-6 py-2 rounded-full font-medium">All</button>
                 <button className="hover:bg-slate-100 px-6 py-2 rounded-full font-medium transition-colors">Web</button>
                 <button className="hover:bg-slate-100 px-6 py-2 rounded-full font-medium transition-colors">Mobile</button>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {projects.map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="group cursor-pointer"
                >
                   <div className="aspect-video bg-slate-200 rounded-3xl overflow-hidden mb-6 relative shadow-lg">
                      <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                      <div className="absolute inset-0 bg-brand-primary/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                         <div className="bg-white p-4 rounded-full text-brand-primary">
                            <ExternalLink size={24} />
                         </div>
                      </div>
                   </div>
                   <div className="flex items-center gap-2 text-brand-secondary mb-2">
                      <Tag size={14} />
                      <span className="text-xs font-bold uppercase tracking-widest">{p.category}</span>
                   </div>
                   <h4 className="text-2xl font-bold text-slate-900 mb-2">{p.title}</h4>
                   <p className="text-slate-500 line-clamp-2">{p.desc}</p>
                </motion.div>
              ))}
           </div>

           <div className="mt-20 text-center">
              <button className="border-2 border-slate-200 px-12 py-4 rounded-xl font-bold hover:bg-slate-50 transition-colors">
                 Load More Projects
              </button>
           </div>
        </div>
      </section>
    </div>
  );
}
