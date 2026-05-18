import { motion } from 'motion/react';
import { Linkedin, Twitter, Github } from 'lucide-react';

const team = [
  {
    name: 'Anil Kumar',
    role: 'CEO & Founder',
    image: 'https://i.pravatar.cc/300?u=anil',
    bio: '15+ years in enterprise architecture and strategic tech leadership.',
  },
  {
    name: 'Sarah Johnson',
    role: 'CTO',
    image: 'https://i.pravatar.cc/300?u=sarah',
    bio: 'Former AWS architect passionate about serverless and AI scalability.',
  },
  {
    name: 'Michael Chen',
    role: 'Head of Engineering',
    image: 'https://i.pravatar.cc/300?u=michael',
    bio: 'Expert in high-performance web systems and blockchain technologies.',
  },
  {
    name: 'Emily Davis',
    role: 'Lead UX Designer',
    image: 'https://i.pravatar.cc/300?u=emily',
    bio: 'Designing human-centric interfaces for complex data systems.',
  },
  {
    name: 'David Wilson',
    role: 'Cloud Architect',
    image: 'https://i.pravatar.cc/300?u=david',
    bio: 'Specialist in multi-cloud strategies and infrastructure as code.',
  },
  {
    name: 'Jessica Lee',
    role: 'Client Success Manager',
    image: 'https://i.pravatar.cc/300?u=jessica',
    bio: 'Ensures seamless communication and project delivery benchmarks.',
  },
];

export default function Team() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
            <h2 className="text-sm font-bold text-brand-secondary uppercase tracking-[0.2em]">Our People</h2>
            <h3 className="text-4xl md:text-5xl font-bold font-display text-slate-900 leading-tight">
              Meet the Experts Behind <span className="text-brand-secondary">Infisoft Technologies</span>
            </h3>
            <p className="text-slate-500 text-lg">
              Our team consists of passionate engineers and creative designers dedicated to pushing the boundaries of what is possible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {team.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="aspect-[3/4] bg-slate-100 rounded-3xl overflow-hidden mb-6 relative">
                  <img src={m.image} alt={m.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-linear-to-t from-brand-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                     <div className="flex gap-4">
                        <a href="#" className="bg-white/20 p-2 rounded-lg backdrop-blur-sm hover:bg-brand-secondary transition-colors text-white"><Linkedin size={20} /></a>
                        <a href="#" className="bg-white/20 p-2 rounded-lg backdrop-blur-sm hover:bg-brand-secondary transition-colors text-white"><Twitter size={20} /></a>
                        <a href="#" className="bg-white/20 p-2 rounded-lg backdrop-blur-sm hover:bg-brand-secondary transition-colors text-white"><Github size={20} /></a>
                     </div>
                  </div>
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-1">{m.name}</h4>
                <p className="text-brand-secondary font-semibold text-sm uppercase tracking-widest mb-4">{m.role}</p>
                <p className="text-slate-500 text-sm leading-relaxed">{m.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recruitment CTA */}
      <section className="section-padding bg-slate-50">
         <div className="max-w-4xl mx-auto rounded-3xl bg-white p-12 border border-slate-100 text-center shadow-xl">
            <h3 className="text-3xl font-bold font-display mb-6">Join Our Growing Team</h3>
            <p className="text-slate-500 mb-8">We are always looking for passionate individuals who want to make a difference in the tech world.</p>
            <button className="bg-brand-primary text-white px-10 py-4 rounded-xl font-bold hover:bg-slate-800 transition-all">
               View Open Positions
            </button>
         </div>
      </section>
    </div>
  );
}
