import { Link } from 'react-router-dom';
import { Rocket, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-primary text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-slate-800 pb-12">
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <img 
              src="/src/assets/images/infisoft_logo_1779090980023.png" 
              alt="Infisoft Logo" 
              className="h-10 w-auto object-contain"
            />
          </Link>
          <p className="text-sm leading-relaxed">
            Empowering businesses through innovative IT solutions. We craft digital experiences that drive growth and efficiency.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-brand-secondary transition-colors"><Facebook size={20} /></a>
            <a href="#" className="hover:text-brand-secondary transition-colors"><Twitter size={20} /></a>
            <a href="#" className="hover:text-brand-secondary transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="hover:text-brand-secondary transition-colors"><Instagram size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">Our Services</Link></li>
            <li><Link to="/portfolio" className="hover:text-white transition-colors">Portfolio</Link></li>
            <li><Link to="/team" className="hover:text-white transition-colors">Expert Team</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Our Services</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/services" className="hover:text-white transition-colors">Web Development</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">Mobile App Development</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">Cloud Computing</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">AI & Data Analytics</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">Cybersecurity</Link></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-white font-semibold mb-6">Contact Info</h4>
          <div className="flex items-start gap-3 text-sm">
            <MapPin className="text-brand-secondary flex-shrink-0" size={18} />
            <span>5, Ratnamala Complex, Near Shivaji Putala, Tanaji Chowk, Kothrud, Pune 411 038, India</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Phone className="text-brand-secondary flex-shrink-0" size={18} />
            <span>+91 9405651181 / +91 8779786313</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Mail className="text-brand-secondary flex-shrink-0" size={18} />
            <span>sales@infisoft.co.in</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium uppercase tracking-wider">
        <p>© {currentYear} Infisoft Technologies. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
          <a href="#" className="hover:text-white">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}
