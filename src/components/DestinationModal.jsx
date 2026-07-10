import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Star, Hotel, Plane, ShieldCheck, Compass, Info, Calendar } from 'lucide-react';
import { useState } from 'react';

const DestinationModal = ({ isOpen, onClose, destination, onBookNow }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!isOpen || !destination) return null;

  // Map of icons for inclusions
  const inclusionIcons = {
    Stay: <Hotel className="w-5 h-5 text-sky-600" />,
    Meals: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
    Transfers: <Plane className="w-5 h-5 text-indigo-600" />,
    Sightseeing: <Compass className="w-5 h-5 text-amber-600" />,
  };

  const tabs = [
    { id: 'overview', label: 'Overview & Highlights', icon: <Info className="w-4 h-4" /> },
    { id: 'inclusions', label: "What's Included", icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'itinerary', label: 'Day-by-Day Itinerary', icon: <Calendar className="w-4 h-4" /> },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-md"
        />

        {/* Modal Content Wrapper */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="relative bg-white w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border border-slate-100 flex flex-col md:flex-row h-auto md:h-[650px] z-10"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-30 p-2 rounded-full bg-white/80 backdrop-blur-md text-slate-800 hover:bg-[#f43f5e] hover:text-white transition-all shadow-md"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Column: Visual Splash & Sticky Info */}
          <div className="md:w-5/12 relative h-64 md:h-full bg-slate-900 flex flex-col justify-end p-8 text-white overflow-hidden">
            <img
              src={destination.image}
              alt={destination.name}
              className="absolute inset-0 w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-700"
            />
            {/* Dark subtle gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent z-10" />

            <div className="relative z-20">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider mb-4 border border-white/10">
                {destination.icon}
                <span>{destination.season} Season</span>
              </div>

              <h2 className="text-4xl font-extrabold tracking-tight mb-2">{destination.name}</h2>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-[#f59e0b] fill-[#f59e0b]" />
                  <span className="text-sm font-bold">{destination.rating} Rating</span>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
                <span className="text-sm font-medium">{destination.duration}</span>
              </div>

              <div className="pt-4 border-t border-white/15 flex justify-between items-center">
                <div>
                  <p className="text-xs text-white/60 font-semibold uppercase tracking-wider">Starting Package</p>
                  <p className="text-2xl font-black text-sky-400">{destination.price}</p>
                </div>
                <button
                  onClick={() => {
                    onBookNow(destination.name);
                    onClose();
                  }}
                  className="px-5 py-2.5 bg-[#f43f5e] hover:bg-[#e11d48] text-white font-bold rounded-xl text-sm transition-all shadow-lg hover:-translate-y-0.5"
                >
                  Book Trip
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Scrollable Tabs & Details */}
          <div className="md:w-7/12 flex flex-col h-full bg-white">
            {/* Tabs Header */}
            <div className="flex border-b border-slate-100 p-2 gap-1 bg-slate-50/50">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-3 px-2 rounded-xl flex items-center justify-center gap-1.5 text-xs font-bold transition-all ${
                    activeTab === tab.id
                      ? 'bg-white text-[#0284c7] shadow-sm border border-slate-100'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {tab.icon}
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.label.split(' ')[0]}</span>
                </button>
              ))}
            </div>

            {/* Scrollable Content Body */}
            <div className="flex-1 p-6 md:p-8 overflow-y-auto min-h-[300px] md:min-h-0">
              {activeTab === 'overview' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">About the Destination</h4>
                    <p className="text-slate-600 leading-relaxed font-light text-[15px]">
                      {destination.description || `Experience the spectacular beauty and cultural richness of ${destination.name}. Curated by Vara Travels for a magical lifetime memory.`}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Key Highlights</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {(destination.highlights || ['Premium sightseeing', 'Professional tour guide', 'Vibrant local food trials', 'Handcrafted customized travel schedule']).map((hl, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-slate-600 text-sm">
                          <div className="w-5 h-5 rounded-full bg-sky-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5 text-[#0284c7] stroke-[3]" />
                          </div>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}

              {activeTab === 'inclusions' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Included Services</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {(destination.inclusions || [
                      { label: "Stay", desc: "3-Star Deluxe Accommodations" },
                      { label: "Meals", desc: "Breakfast and Dinner included" },
                      { label: "Transfers", desc: "All Private transfers in luxury AC cab" },
                      { label: "Sightseeing", desc: "Full entry-tickets & local guide" }
                    ]).map((inc, i) => {
                      const title = typeof inc === 'string' ? inc : inc.label;
                      const detailDesc = typeof inc === 'object' ? inc.desc : "Premium service features";
                      const iconKey = title.includes('Resort') || title.includes('Stay') || title.includes('Hotel') ? 'Stay' :
                                      title.includes('Breakfast') || title.includes('Meals') || title.includes('Dining') ? 'Meals' :
                                      title.includes('Transfer') || title.includes('Cab') || title.includes('Flight') ? 'Transfers' : 'Sightseeing';

                      return (
                        <div key={i} className="flex gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-sm transition-all">
                          <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm flex-shrink-0">
                            {inclusionIcons[iconKey] || <Compass className="w-5 h-5 text-slate-600" />}
                          </div>
                          <div>
                            <h5 className="text-sm font-bold text-slate-800 mb-0.5">{title}</h5>
                            <p className="text-xs text-slate-500 font-medium leading-relaxed">{detailDesc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {activeTab === 'itinerary' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Day-by-Day Schedule</h4>
                  <div className="relative pl-6 border-l border-slate-100 space-y-8">
                    {(destination.itinerary || [
                      { day: "Day 1", title: "Arrival & Welcome", desc: "Check in to resort and enjoy beautiful local views." },
                      { day: "Day 2", title: "Sightseeing Tours", desc: "Explore local cultural monuments and scenic hot spots." },
                      { day: "Day 3", title: "Adventure & Leisure", desc: "Experience adrenaline activities or beachside relaxation." },
                      { day: "Day 4", title: "Departure", desc: "Transfer back to airport/railway with beautiful souvenirs." }
                    ]).map((day, i) => (
                      <div key={i} className="relative">
                        {/* Timeline point */}
                        <div className="absolute -left-[35px] top-0.5 w-4 h-4 rounded-full bg-white border-4 border-[#0284c7] flex items-center justify-center z-10 shadow-sm" />
                        <div>
                          <div className="inline-block px-2.5 py-0.5 rounded-md bg-[#0284c7]/10 text-[#0284c7] text-[10px] font-bold uppercase tracking-wider mb-1">
                            {day.day}
                          </div>
                          <h5 className="text-sm font-bold text-slate-800 mb-1">{day.title}</h5>
                          <p className="text-xs text-slate-500 font-light leading-relaxed">{day.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Bottom Actions for Mobile */}
            <div className="p-4 border-t border-slate-100 flex items-center justify-between md:hidden bg-slate-50">
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Starting Package</p>
                <p className="text-lg font-black text-[#0284c7]">{destination.price}</p>
              </div>
              <button
                onClick={() => {
                  onBookNow(destination.name);
                  onClose();
                }}
                className="px-6 py-3 bg-[#f43f5e] hover:bg-[#e11d48] text-white font-bold rounded-xl text-sm transition-all shadow-md"
              >
                Book Now
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default DestinationModal;
