import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const reviews = [
    {
      name: "Rahul Sharma",
      location: "Mumbai, India",
      text: "Vara Travels made our Goa trip absolutely seamless. The hotel they recommended was right on the beach and the cab service was very professional.",
      rating: 5,
      image: "https://i.pravatar.cc/150?u=a042581f4e29026704d"
    },
    {
      name: "Priya Patel",
      location: "Ahmedabad, India",
      text: "Our family tour to Kashmir was magical. The itinerary was perfectly balanced and our guide was extremely knowledgeable. Highly recommend!",
      rating: 5,
      image: "https://i.pravatar.cc/150?u=a042581f4e29026704b"
    },
    {
      name: "Arjun Singh",
      location: "Delhi, India",
      text: "Booked my honeymoon to Maldives through Vara Travels. Got an amazing deal on the water villa. 24/7 support gave us great peace of mind.",
      rating: 4.5,
      image: "https://i.pravatar.cc/150?u=a042581f4e29026704c"
    }
  ];

  return (
    <section className="py-24 bg-slate-50 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-1/2 bg-[#0284c7]/5"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <span className="text-[#f43f5e] font-bold tracking-widest uppercase text-sm mb-3 block">Traveler Stories</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">What Our Clients Say</h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-center lg:items-stretch justify-center">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="soft-card p-10 relative max-w-md w-full"
            >
              <Quote className="absolute top-6 right-8 w-16 h-16 text-[#0284c7]/10 rotate-180" />
              
              <div className="flex items-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 ${i < Math.floor(review.rating) ? 'text-[#f59e0b] fill-[#f59e0b]' : 'text-slate-200'} ${i === Math.floor(review.rating) && review.rating % 1 !== 0 ? 'text-[#f59e0b] fill-half' : ''}`} 
                  />
                ))}
              </div>
              
              <p className="text-slate-600 mb-8 italic relative z-10 leading-relaxed text-sm">
                "{review.text}"
              </p>
              
              <div className="flex items-center gap-4">
                <img src={review.image} alt={review.name} className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{review.name}</h4>
                  <span className="text-xs text-slate-500 font-medium">{review.location}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
