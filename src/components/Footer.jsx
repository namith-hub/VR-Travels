import { Plane, MapPin, Phone, Mail, Share2, Link } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-[#0f172a] text-white pt-20 pb-10 border-t border-slate-800">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <a href="#home" className="inline-block group">
              <img 
                src="./images/logo.png" 
                alt="Vara Travels Logo" 
                className="h-32 md:h-40 lg:h-56 w-auto object-contain -my-4 md:-my-8 lg:-my-12 group-hover:scale-105 transition-transform drop-shadow-xl"
              />
            </a>
            <p className="text-slate-400 text-sm font-light leading-relaxed">
              Your ultimate travel partner for creating unforgettable memories. Luxury stays, seamless transport, and curated itineraries worldwide.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#0284c7] hover:text-white transition-colors text-slate-400">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#f43f5e] hover:text-white transition-colors text-slate-400">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#0284c7] hover:text-white transition-colors text-slate-400">
                <Link className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold mb-6 text-white uppercase tracking-widest text-slate-300">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Services', 'Packages', 'Contact Us'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-bold mb-6 text-white uppercase tracking-widest text-slate-300">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-400 text-sm">
                <MapPin className="w-4 h-4 text-[#0284c7] flex-shrink-0 mt-0.5" />
                <span>123 Travel Avenue, Sector 45, <br/>City Center, 400001</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-sm">
                <Phone className="w-4 h-4 text-[#0284c7] flex-shrink-0" />
                <a href="tel:+919876543210" className="hover:text-white transition-colors">+91 98765 43210</a>
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-sm">
                <Mail className="w-4 h-4 text-[#0284c7] flex-shrink-0" />
                <a href="mailto:info@varatravels.com" className="hover:text-white transition-colors">info@varatravels.com</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-bold mb-6 text-white uppercase tracking-widest text-slate-300">Newsletter</h4>
            <p className="text-slate-400 text-sm mb-4">Subscribe for the latest travel deals and inspiration.</p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
               <input type="email" placeholder="Your email address" className="w-full px-4 py-2.5 rounded-l-lg bg-slate-800 border-none focus:outline-none focus:ring-1 focus:ring-[#0284c7] text-sm text-white" />
               <button className="px-4 py-2.5 bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-r-lg transition-colors">
                  <Plane className="w-4 h-4" />
               </button>
            </form>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Vara Travels. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
