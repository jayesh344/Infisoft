import { motion } from 'motion/react';
import { Target, Users, Award, Zap } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-24 min-h-screen">
      <section className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold text-brand-secondary uppercase tracking-[0.2em] mb-4">Our Story</h2>
            <h3 className="text-4xl md:text-5xl font-bold font-display text-slate-900 leading-tight mb-8">
              Innovating at the Intersection of <span className="text-brand-secondary">Design & Technology</span>
            </h3>
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              Founded in 2014, Infisoft Technologies began with a simple mission: to make high-end enterprise technology accessible to growing businesses. 
            </p>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              Today, we are a global team of developers, designers, and strategy consultants working together to solve complex business problems through code.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <div className="text-3xl font-bold text-brand-primary">150+</div>
                <div className="text-xs uppercase tracking-widest text-slate-400 font-bold">Talented Engineers</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-brand-primary">12+</div>
                <div className="text-xs uppercase tracking-widest text-slate-400 font-bold">Global Offices</div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="relative"
          >
             <div className="aspect-square bg-slate-200 rounded-3xl overflow-hidden shadow-2xl relative z-10">
                <img src="/src/assets/images/about_tech_innovation_1779034955637.png" alt="Innovation and Technology" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
             </div>
             <div className="absolute -bottom-10 -right-10 bg-brand-secondary p-8 rounded-3xl text-white shadow-2xl z-20 hidden md:block">
                <Award size={48} className="mb-4" />
                <h4 className="text-xl font-bold">ISO Certified</h4>
                <p className="text-sm opacity-80">Industry standards leader</p>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white">
         <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
               <h3 className="text-3xl md:text-4xl font-bold font-display text-slate-900">Our Core Values</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
               {[
                 { icon: Target, title: 'Precision', desc: 'We value accuracy in every line of code we write.' },
                 { icon: Users, title: 'Collaboration', desc: 'Proximity to our clients leads to better outcomes.' },
                 { icon: Zap, title: 'Agility', desc: 'Moving fast while maintaining high quality standards.' },
                 { icon: Award, title: 'Excellence', desc: 'Setting benchmarks for performance and reliability.' }
               ].map((v, i) => (
                 <motion.div 
                   key={v.title}
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ delay: i * 0.1 }}
                   className="p-8 bg-slate-50 rounded-2xl border border-slate-100 text-center"
                 >
                    <div className="bg-white w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                       <v.icon className="text-brand-secondary" />
                    </div>
                    <h4 className="text-lg font-bold mb-3">{v.title}</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{v.desc}</p>
                 </motion.div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
}
