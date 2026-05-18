import { motion } from 'motion/react';
import { Code2, Smartphone, Cloud, ShieldCheck, Database, BrainCircuit, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: Code2,
    title: 'Web Engineering',
    description: 'Custom full-stack web applications built with modern frameworks for scale and performance.',
    color: 'text-blue-500',
    bg: 'bg-blue-50',
  },
  {
    icon: Smartphone,
    title: 'Mobile Solutions',
    description: 'High-performance native and cross-platform mobile apps for iOS and Android.',
    color: 'text-sky-500',
    bg: 'bg-sky-50',
  },
  {
    icon: Cloud,
    title: 'Cloud Optimization',
    description: 'Specializing in AWS, Azure, and GCP migrations and infrastructure management.',
    color: 'text-teal-500',
    bg: 'bg-teal-50',
  },
  {
    icon: ShieldCheck,
    title: 'Cyber Security',
    description: 'Comprehensive security audits and implementation to protect your digital assets.',
    color: 'text-indigo-500',
    bg: 'bg-indigo-50',
  },
  {
    icon: BrainCircuit,
    title: 'AI & Machine Learning',
    description: 'Leveraging data to build intelligent models that automate and optimize business flows.',
    color: 'text-purple-500',
    bg: 'bg-purple-50',
  },
  {
    icon: Database,
    title: 'Data Analytics',
    description: 'Advanced data warehousing and visualization for data-driven decision making.',
    color: 'text-pink-500',
    bg: 'bg-pink-50',
  },
];

export default function ServicesOverview() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-brand-secondary uppercase tracking-[0.2em] mb-4">Core Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-bold font-display text-slate-900 leading-tight">
              Driving Digital <span className="text-brand-secondary">Transformation</span> Through Modern Tech
            </h3>
          </div>
          <Link to="/services" className="group flex items-center gap-2 text-brand-primary font-bold hover:text-brand-secondary transition-colors underline underline-offset-8">
            View All Services
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-3xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-2xl hover:shadow-slate-200/50 transition-all group"
            >
              <div className={`${service.bg} ${service.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon size={28} />
              </div>
              <h4 className="text-xl font-bold mb-4 text-slate-900">{service.title}</h4>
              <p className="text-slate-600 leading-relaxed mb-6">
                {service.description}
              </p>
              <Link to="/services" className="text-brand-primary font-semibold flex items-center gap-2 group/link">
                Learn More
                <ChevronRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ChevronRight({ size, className }: { size: number; className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
