import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="./images/hero_bg.png"
          alt="Luxury Travel"
          className="w-full h-full object-cover"
        />
        {/* Lighter, softer overlay compared to previous dark theme */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/30 to-slate-900/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center mt-20">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight drop-shadow-xl tracking-tight"
        >
          Explore the World with <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38bdf8] to-[#f43f5e]">
            Vara Travels
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-xl md:text-2xl text-slate-100 mb-10 max-w-2xl font-light drop-shadow-md"
        >
          Crafting breathtaking journeys, personalized experiences, and unforgettable memories.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-6"
        >
          <a 
            href="#booking" 
            className="px-8 py-4 bg-[#f43f5e] hover:bg-[#e11d48] text-white text-lg font-bold rounded-full transition-all shadow-[0_8px_20px_rgba(244,63,94,0.4)] hover:shadow-[0_12px_25px_rgba(244,63,94,0.6)] hover:-translate-y-1"
          >
            Start Planning
          </a>
          <a 
            href="#packages" 
            className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-900 text-lg font-bold rounded-full transition-all hover:-translate-y-1 shadow-lg"
          >
            View Packages
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/80 text-xs font-medium tracking-widest uppercase">Explore</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-1 h-12 bg-gradient-to-b from-white/60 to-transparent rounded-full"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
