import { motion } from 'framer-motion';
import { Map, Building2, PlaneTakeoff, Bus, Heart, Users, Compass, Briefcase } from 'lucide-react';

const Services = () => {
  const services = [
    { icon: <Map className="w-8 h-8" />, title: "Curated Tours", desc: "Expertly crafted itineraries for seamless exploration." },
    { icon: <Building2 className="w-8 h-8" />, title: "Luxury Stays", desc: "Handpicked premium hotels and boutique resorts." },
    { icon: <PlaneTakeoff className="w-8 h-8" />, title: "Global Flights", desc: "Competitive rates for worldwide air travel." },
    { icon: <Bus className="w-8 h-8" />, title: "Transfers", desc: "Private, comfortable, and reliable ground transport." },
    { icon: <Heart className="w-8 h-8" />, title: "Romantic Escapes", desc: "Bespoke honeymoons and anniversary trips." },
    { icon: <Users className="w-8 h-8" />, title: "Group Travel", desc: "Coordinated journeys for families and friends." },
    { icon: <Compass className="w-8 h-8" />, title: "Adventure", desc: "Thrilling excursions for the bold explorer." },
    { icon: <Briefcase className="w-8 h-8" />, title: "Corporate", desc: "Efficient travel management for your business." },
  ];

  return (
    <section id="services" className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-[#0284c7] font-bold tracking-widest uppercase text-sm mb-3 block">What We Do</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Our Premium Services</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="soft-card p-8 group hover:-translate-y-2"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#0284c7]/10 flex items-center justify-center text-[#0284c7] mb-6 group-hover:bg-[#f43f5e] group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 font-light leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
