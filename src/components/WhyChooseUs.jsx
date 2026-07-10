import { motion } from 'framer-motion';
import { ThumbsUp, Headset, Banknote, Star, Shield, Smile } from 'lucide-react';

const WhyChooseUs = () => {
  const points = [
    { icon: <Banknote className="w-6 h-6" />, title: "Transparent Pricing", desc: "No hidden fees, ever. Get the best value for your budget." },
    { icon: <Shield className="w-6 h-6" />, title: "Verified Partners", desc: "We only work with top-rated hotels and trusted transport providers." },
    { icon: <ThumbsUp className="w-6 h-6" />, title: "Local Experts", desc: "Our guides know the hidden gems you won't find online." },
    { icon: <Star className="w-6 h-6" />, title: "Premium Standards", desc: "Uncompromising quality on every trip, big or small." },
    { icon: <Smile className="w-6 h-6" />, title: "Seamless Booking", desc: "A stress-free reservation experience from start to finish." },
    { icon: <Headset className="w-6 h-6" />, title: "Dedicated Support", desc: "A personal travel concierge available 24/7." },
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-[#f43f5e] font-bold tracking-widest uppercase text-sm mb-3 block">The Vara Difference</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Why Travel With Us</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {points.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-start gap-5 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#f43f5e]/10 flex items-center justify-center text-[#f43f5e] flex-shrink-0 group-hover:bg-[#f43f5e] group-hover:text-white transition-colors duration-300">
                {point.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{point.title}</h3>
                <p className="text-slate-600 font-light leading-relaxed text-sm">{point.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
