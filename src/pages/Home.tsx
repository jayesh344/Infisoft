import Hero from '../components/home/Hero';
import ServicesOverview from '../components/home/ServicesOverview';
import { motion } from 'motion/react';
import { Star, CheckCircle2, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';

const testimonials = [
  {
    name: 'Robert Fox',
    role: 'CTO, GlobalTech',
    content: 'Infisoft Technologies transformed our legacy system into a scalable cloud architecture. Their expertise in AWS and React is unparalleled.',
    avatar: 'https://i.pravatar.cc/150?u=robert',
  },
  {
    name: 'Jane Cooper',
    role: 'Marketing Director, Visionary',
    content: 'The mobile app they developed exceeded our expectations. User engagement increased by 40% in just three months.',
    avatar: 'https://i.pravatar.cc/150?u=jane',
  },
  {
    name: 'Guy Hawkins',
    role: 'Founder, StartupX',
    content: 'A truly professional team. They helped us from MVP to a full-scale product launch with ease.',
    avatar: 'https://i.pravatar.cc/150?u=guy',
  },
];

export default function Home() {
  return (
    <div>
      <Hero />
      
      {/* Client Logos */}
      <div className="bg-slate-50 py-10 border-b border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">Trusted by industry leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all">
             <span className="text-2xl font-black italic">Microsoft</span>
             <span className="text-2xl font-black italic">Google</span>
             <span className="text-2xl font-black italic">HUAWEI</span>
             <span className="text-2xl font-black italic">NETFLIX</span>
             <span className="text-2xl font-black italic">Spotify</span>
          </div>
        </div>
      </div>

      <ServicesOverview />

      {/* Why Choose Us */}
      <section className="section-padding bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-secondary/5 skew-x-12 transform origin-top-right"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-sm font-bold text-brand-accent uppercase tracking-widest">The Infisoft Technologies Advantage</h2>
              <h3 className="text-4xl md:text-5xl font-bold font-display leading-tight">
                Empowering Innovation with <br /><span className="text-brand-secondary">Superior Solutions</span>
              </h3>
              <p className="text-slate-400 text-lg">
                We don't just build software; we build partnerships that foster growth through engineering excellence and strategic thinking.
              </p>
              
              <div className="space-y-6 pt-4">
                {[
                  'Bespoke development tailored to your business needs',
                  'Agile methodology for faster time-to-market',
                  'Dedicated 24/7 technical support and maintenance',
                  'Rigorous security and quality assurance protocols'
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <CheckCircle2 className="text-brand-secondary mt-1 flex-shrink-0" size={20} />
                    <span className="text-slate-300 font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-6">
                <Link to="/about" className="bg-white text-brand-primary px-8 py-4 rounded-xl font-bold hover:bg-slate-200 transition-colors inline-block">
                  Learn More About Us
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-6 pt-12">
                   <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-xl">
                      <div className="text-4xl font-bold text-brand-secondary mb-2">10+</div>
                      <div className="text-sm uppercase tracking-widest text-slate-400 font-bold">Years Experience</div>
                   </div>
                   <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-xl">
                      <div className="text-4xl font-bold text-brand-accent mb-2">24/7</div>
                      <div className="text-sm uppercase tracking-widest text-slate-400 font-bold">Support Ready</div>
                   </div>
                </div>
                <div className="space-y-6">
                   <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-xl">
                      <div className="text-4xl font-bold text-white mb-2">100%</div>
                      <div className="text-sm uppercase tracking-widest text-slate-400 font-bold">Secure Delivery</div>
                   </div>
                   <div className="bg-brand-secondary p-8 rounded-3xl shadow-xl shadow-brand-secondary/20">
                      <div className="text-4xl font-bold text-white mb-2">50+</div>
                      <div className="text-sm uppercase tracking-widest text-white/70 font-bold">Expert Minds</div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-sm font-bold text-brand-secondary uppercase tracking-widest">Wall of Trust</h2>
            <h3 className="text-4xl font-bold font-display text-slate-900">What Our Clients Say</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, index) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-slate-50 p-8 rounded-3xl relative border border-slate-100 hover:border-brand-secondary/30 transition-colors"
              >
                <div className="absolute top-8 right-8 text-slate-200">
                  <Quote size={40} />
                </div>
                <div className="flex gap-1 mb-6 text-orange-400">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-slate-600 italic leading-relaxed mb-8 relative z-10">
                  "{t.content}"
                </p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover shadow-md" referrerPolicy="no-referrer" />
                  <div>
                    <h4 className="font-bold text-slate-900">{t.name}</h4>
                    <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment CTA */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto rounded-[3rem] bg-brand-primary p-12 lg:p-20 relative overflow-hidden text-center text-white">
          <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/abstract/1920/1080')] opacity-10 bg-cover bg-center"></div>
          <div className="relative z-10 space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold font-display leading-tight">
              Ready to Accelerate Your <br className="hidden md:block" /> Digital Transformation?
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Book a free discovery call with our solutions architects today and discover how we can help your business grow.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <Link
                to="/contact"
                className="bg-brand-secondary text-white px-10 py-4 rounded-xl text-lg font-bold hover:bg-sky-400 transition-all shadow-lg"
              >
                Book a Consultation
              </Link>
              <Link
                to="/services"
                className="bg-white/10 text-white border border-white/20 px-10 py-4 rounded-xl text-lg font-bold hover:bg-white/20 transition-all backdrop-blur-sm"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
