import { motion } from 'framer-motion';
import { Send, MapPin, Phone } from 'lucide-react';

const BookingForm = ({ destinationValue, setDestinationValue }) => {
  return (
    <section id="booking" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="lg:w-5/12">
            <span className="text-[#f43f5e] font-bold tracking-widest uppercase text-sm mb-3 block">Start Your Journey</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight tracking-tight">
              Ready to Explore? <br /> Let's Plan It.
            </h2>
            <p className="text-slate-600 text-lg font-light mb-10 leading-relaxed">
              Fill out the form with your travel details, and our travel experts will curate a personalized itinerary tailored to your preferences.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                 <div className="w-12 h-12 rounded-full bg-[#0284c7]/10 flex items-center justify-center text-[#0284c7]">
                    <Phone className="w-5 h-5" />
                 </div>
                 <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Call Us Directly</p>
                    <a href="tel:+919876543210" className="text-lg font-bold text-slate-900 hover:text-[#0284c7] transition-colors">+91 98765 43210</a>
                 </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                 <div className="w-12 h-12 rounded-full bg-[#f43f5e]/10 flex items-center justify-center text-[#f43f5e]">
                    <MapPin className="w-5 h-5" />
                 </div>
                 <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Our Office</p>
                    <p className="text-sm font-medium text-slate-900">123 Travel Ave, Sector 45, City Center</p>
                 </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-7/12 w-full soft-card p-10"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Name</label>
                  <input type="text" placeholder="John Doe" className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-[#0284c7] focus:ring-2 focus:ring-[#0284c7]/20 transition-all text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Phone Number</label>
                  <input type="tel" placeholder="+91 XXXXX XXXXX" className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-[#0284c7] focus:ring-2 focus:ring-[#0284c7]/20 transition-all text-sm" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Destination</label>
                  <input 
                    type="text" 
                    value={destinationValue}
                    onChange={(e) => setDestinationValue(e.target.value)}
                    placeholder="e.g. Bali, Maldives" 
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-[#0284c7] focus:ring-2 focus:ring-[#0284c7]/20 transition-all text-sm" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Travel Date</label>
                  <input type="date" className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-[#0284c7] focus:ring-2 focus:ring-[#0284c7]/20 transition-all text-slate-500 text-sm" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Travelers</label>
                  <input type="number" min="1" placeholder="2" className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-[#0284c7] focus:ring-2 focus:ring-[#0284c7]/20 transition-all text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Approx Budget (INR)</label>
                  <select className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-[#0284c7] focus:ring-2 focus:ring-[#0284c7]/20 transition-all text-slate-600 text-sm">
                    <option>Below 20,000</option>
                    <option>20,000 - 50,000</option>
                    <option>50,000 - 1,00,000</option>
                    <option>Above 1,00,000</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Special Request</label>
                <textarea rows="3" placeholder="Tell us about your preferences..." className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-[#0284c7] focus:ring-2 focus:ring-[#0284c7]/20 transition-all resize-none text-sm"></textarea>
              </div>

              <button type="submit" className="w-full py-4 bg-[#f43f5e] hover:bg-[#e11d48] text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5">
                <Send className="w-4 h-4" />
                Request Itinerary
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default BookingForm;
