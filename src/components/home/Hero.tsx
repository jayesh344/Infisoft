import { motion } from 'motion/react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-brand-primary">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/infisoft_hero_banner_1779033189208.png"
          alt="Infisoft Technologies Hero"
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-linear-to-b from-brand-primary/80 via-brand-primary/40 to-brand-primary"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white space-y-8"
        >
          <div className="inline-flex items-center gap-2 bg-brand-secondary/10 border border-brand-secondary/30 px-4 py-1.5 rounded-full text-brand-secondary text-sm font-semibold uppercase tracking-wider backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-secondary"></span>
            </span>
            Next-Gen IT Solutions
          </div>

          <h1 className="text-5xl md:text-7xl font-bold font-display leading-[1.1] tracking-tight">
            Elevating Your <span className="text-gradient">Digital Vision</span> to Reality
          </h1>

          <p className="text-lg text-slate-300 max-w-xl leading-relaxed">
            Innovative software engineering, cloud transformation, and AI-driven analytics tailored to scale your legacy into the future.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              to="/contact"
              className="group bg-brand-secondary text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-sky-400 transition-all flex items-center gap-2 shadow-lg shadow-brand-secondary/20"
            >
              Start Free Consultation
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/portfolio"
              className="bg-white/10 text-white border border-white/20 px-8 py-4 rounded-xl text-lg font-bold hover:bg-white/20 transition-all backdrop-blur-sm"
            >
              Our Work
            </Link>
          </div>

          <div className="flex items-center gap-8 pt-8 border-t border-white/10">
            <div>
              <div className="text-3xl font-bold font-display">250+</div>
              <div className="text-sm text-slate-400 uppercase tracking-widest">Projects Done</div>
            </div>
            <div className="w-px h-10 bg-white/10"></div>
            <div>
              <div className="text-3xl font-bold font-display">98%</div>
              <div className="text-sm text-slate-400 uppercase tracking-widest">Satisfaction</div>
            </div>
            <div className="w-px h-10 bg-white/10"></div>
            <div>
              <div className="text-3xl font-bold font-display">15+</div>
              <div className="text-sm text-slate-400 uppercase tracking-widest">Global Awards</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="hidden lg:block relative"
        >
          {/* Decorative Elements */}
          <div className="relative z-10 bg-linear-to-br from-white/10 to-transparent p-1 rounded-3xl border border-white/20 backdrop-blur-3xl overflow-hidden shadow-2xl">
              <img 
                src="/src/assets/images/hero_tech_display_1779034717143.png" 
                alt="Digital Education and Tech Insights" 
                className="rounded-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-brand-secondary rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-3xl">
                <ChevronRight size={40} className="text-white" />
              </div>
          </div>
          
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-accent/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-secondary/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </motion.div>
      </div>
    </section>
  );
}
