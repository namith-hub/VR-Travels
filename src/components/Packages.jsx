import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';

const Packages = () => {
  const packages = [
    {
      title: "Essential Getaway",
      price: "₹9,999",
      duration: "3 Days / 2 Nights",
      rating: "4.5",
      features: ["Premium 3-Star Stay", "Daily Breakfast", "Airport Transfers", "Guided City Tour"],
      popular: false
    },
    {
      title: "Signature Escape",
      price: "₹35,999",
      duration: "5 Days / 4 Nights",
      rating: "5.0",
      features: ["Luxury 5-Star Resort", "All-Inclusive Dining", "Private SUV Transport", "Spa Access & VIP Tours"],
      popular: true
    },
    {
      title: "Global Expedition",
      price: "₹65,000",
      duration: "7 Days / 6 Nights",
      rating: "4.9",
      features: ["International Flights", "Boutique Accommodation", "Visa Processing", "Multi-Destination Pass"],
      popular: false
    }
  ];

  return (
    <section id="packages" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-[#0284c7] font-bold tracking-widest uppercase text-sm mb-3 block">Tailored For You</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Featured Packages</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-md md:max-w-2xl lg:max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`relative bg-white rounded-3xl p-8 transition-all duration-300 ${pkg.popular ? 'border-2 border-[#0284c7] shadow-xl md:-translate-y-4 z-10' : 'border border-slate-100 shadow-md hover:shadow-lg'}`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#0284c7] to-[#38bdf8] text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-md">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-1">{pkg.title}</h3>
                <p className="text-slate-500 text-sm font-medium mb-6">{pkg.duration}</p>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-extrabold text-slate-900">{pkg.price}</span>
                  <span className="text-slate-500 text-sm">/person</span>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(pkg.rating) ? 'text-[#f59e0b] fill-[#f59e0b]' : 'text-slate-200'}`} />
                  ))}
                  <span className="text-sm font-bold ml-2 text-slate-600">{pkg.rating}</span>
                </div>
              </div>

              <div className="space-y-4 mb-10">
                {pkg.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#10b981]/10 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-[#10b981] stroke-[3]" />
                    </div>
                    <span className="text-slate-600 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all ${pkg.popular ? 'bg-[#0284c7] text-white hover:bg-[#0369a1] hover:shadow-lg hover:-translate-y-0.5' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'}`}>
                Select Package
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;
