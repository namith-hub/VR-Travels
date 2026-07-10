import { motion } from 'framer-motion';
import { Shield, Clock, Users, Award, ArrowRight } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: <Award className="w-6 h-6 text-[#0284c7]" />, count: "2+", label: "Years Experience" },
    { icon: <Users className="w-6 h-6 text-[#f43f5e]" />, count: "5k+", label: "Happy Clients" },
    { icon: <Shield className="w-6 h-6 text-[#0284c7]" />, count: "100%", label: "Safe Travel" },
    { icon: <Clock className="w-6 h-6 text-[#f43f5e]" />, count: "24/7", label: "Global Support" },
  ];

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background shape */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 rounded-l-[100px] -z-10 transform translate-x-1/2"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 space-y-8"
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-[#0284c7]/10 text-[#0284c7] font-bold text-xs tracking-widest uppercase mb-2">
              Discover Vara Travels
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight tracking-tight">
              Curating <span className="text-gradient">Extraordinary</span> Travel Experiences
            </h2>
            <div className="space-y-4 text-lg text-slate-600 leading-relaxed font-light">
              <p>
                Vara Travels is your premium travel partner, dedicated to turning your dream vacations into reality. We specialize in luxury escapes, cultural immersions, and seamless travel logistics.
              </p>
              <p>
                Whether it's a serene beach retreat, an adventurous mountain trek, or a well-planned corporate offsite, our expert team designs every itinerary with precision and passion.
              </p>
            </div>
            
            <button className="text-slate-900 font-bold flex items-center gap-2 hover:gap-4 hover:text-[#f43f5e] transition-all uppercase tracking-wider text-sm mt-4">
              Read Our Story <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 w-full grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative p-8 rounded-3xl bg-slate-50/50 hover:bg-white border border-slate-100/50 hover:border-slate-200 hover:shadow-[0_20px_40px_rgb(0,0,0,0.04)] transition-all duration-500 flex flex-col justify-center items-center text-center group"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${index % 2 === 0 ? 'from-[#0284c7]/[0.02] to-transparent' : 'from-[#f43f5e]/[0.02] to-transparent'} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-5 ${index % 2 === 0 ? 'bg-[#0284c7]/10 text-[#0284c7]' : 'bg-[#f43f5e]/10 text-[#f43f5e]'} group-hover:rotate-6 transition-transform duration-300 relative z-10`}>
                  {stat.icon}
                </div>
                <div className="relative z-10">
                  <h3 className="text-4xl font-black text-slate-900 mb-1.5 tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-slate-900 group-hover:to-slate-600 transition-all duration-300">{stat.count}</h3>
                  <p className="text-slate-500 text-[11px] font-extrabold uppercase tracking-[0.2em]">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
