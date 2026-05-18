import { motion } from 'motion/react';
import ServicesOverview from '../components/home/ServicesOverview';
import { Layers, Monitor, Phone, CloudCog, ShieldCheck, Globe } from 'lucide-react';

export default function Services() {
  const allServices = [
    { icon: Layers, title: 'SaaS Development', desc: 'Scalable cloud-native software-as-a-service platforms.' },
    { icon: Monitor, title: 'Enterprise UX', desc: 'Complex interface designs for internal corporate tools.' },
    { icon: Phone, title: 'Mobile Apps', desc: 'Cross-platform native experiences with React Native & Flutter.' },
    { icon: CloudCog, title: 'Infrastructure', desc: 'Modern DevOps, CI/CD, and serverless architectures.' },
    { icon: ShieldCheck, title: 'Cyber Security', desc: 'End-to-end security audits and penetration testing.' },
    { icon: Globe, title: 'Digital Strategy', desc: 'Consultancy for long-term technology roadmaps.' },
  ];

  return (
    <div className="pt-24">
      <header className="section-padding bg-brand-primary text-white text-center rounded-b-[4rem] mb-12">
        <div className="max-w-4xl mx-auto space-y-6">
           <h1 className="text-5xl font-bold font-display">Specialized Solutions for <span className="text-gradient">Modern Enterprise</span></h1>
           <p className="text-slate-400 text-lg">From architectural design to deployment and optimization, we cover the entire software lifecycle.</p>
        </div>
      </header>

      <ServicesOverview />

      <section className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {allServices.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-8 rounded-3xl border border-slate-100 flex items-start gap-6"
                >
                   <div className="bg-slate-50 p-4 rounded-2xl flex-shrink-0">
                      <s.icon size={24} className="text-brand-secondary" />
                   </div>
                   <div className="space-y-2">
                      <h4 className="font-bold text-slate-900">{s.title}</h4>
                      <p className="text-slate-500 text-sm">{s.desc}</p>
                   </div>
                </motion.div>
              ))}
           </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="max-w-3xl mx-auto">
           <h2 className="text-3xl font-bold font-display text-center mb-12">Common Questions</h2>
           <div className="space-y-6">
              {[
                { q: 'How long does a typical project take?', a: 'Development timelines vary, but an MVP usually takes 8-12 weeks.' },
                { q: 'Do you offer post-launch support?', a: 'Yes, we provide 24/7 maintenance and monitoring packages.' },
                { q: 'Can you work with our existing internal team?', a: 'Absolutely, we ofen integrate with internal teams for staff augmentation.' }
              ].map((faq, i) => (
                <div key={i} className="border-b border-slate-100 pb-6">
                   <h4 className="font-bold text-lg mb-2">{faq.q}</h4>
                   <p className="text-slate-600">{faq.a}</p>
                </div>
              ))}
           </div>
        </div>
      </section>
    </div>
  );
}
