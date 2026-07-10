import { motion } from 'framer-motion';

const Gallery = () => {
  const images = [
    { src: "./images/maldives.png", alt: "Maldives Water", class: "md:col-span-2 md:row-span-2" },
    { src: "./images/kashmir.png", alt: "Kashmir Mountains", class: "md:col-span-2 md:row-span-1" },
    { src: "./images/goa.png", alt: "Goa Beach", class: "md:col-span-1 md:row-span-1" },
    { src: "./images/dubai.png", alt: "Dubai City", class: "md:col-span-1 md:row-span-1" },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[#0284c7] font-bold tracking-widest uppercase text-sm mb-3 block">Visual Journey</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Our Gallery</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[600px] max-w-6xl mx-auto">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative overflow-hidden rounded-3xl group cursor-pointer shadow-sm min-h-[250px] md:min-h-0 ${img.class}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0284c7]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white font-bold tracking-wider uppercase text-sm drop-shadow-md">{img.alt}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
