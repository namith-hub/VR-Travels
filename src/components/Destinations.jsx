import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Star, Sun, Snowflake, CloudRain, Wind } from 'lucide-react';
import DestinationModal from './DestinationModal';

const Destinations = ({ onSelectDestination }) => {
  const [selectedDest, setSelectedDest] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openDetails = (dest) => {
    setSelectedDest(dest);
    setIsModalOpen(true);
  };

  const destinations = [
    {
      name: "Goa",
      image: "./images/goa.png",
      price: "₹12,999",
      duration: "4D/3N",
      rating: "4.8",
      season: "Winter",
      icon: <Sun className="w-3 h-3" />,
      description: "Experience the vibrant beaches, rich Portuguese heritage, and bustling nightlife of India's favorite coastal paradise.",
      highlights: ["Calangute & Baga Beach sightseeing", "Scuba diving & water sports", "Heritage churches of Old Goa", "Cruise on Mandovi River"],
      inclusions: [
        { label: "Stay", desc: "3-Star Deluxe Beach Resort" },
        { label: "Meals", desc: "Daily Breakfast & Dinner included" },
        { label: "Transfers", desc: "Airport pick & drop in private AC car" },
        { label: "Sightseeing", desc: "North & South Goa custom tours" }
      ],
      itinerary: [
        { day: "Day 1", title: "Arrival & Beach Leisure", desc: "Arrive in Goa, check in to your resort, and spend a relaxing evening watching the sunset at Calangute Beach." },
        { day: "Day 2", title: "North Goa Sightseeing & Water Sports", desc: "Explore Fort Aguada, Anjuna Beach, and Vagator. Enjoy exciting water sports at Baga Beach." },
        { day: "Day 3", title: "South Goa Cultural Tour & River Cruise", desc: "Visit Basilica of Bom Jesus, Mangueshi Temple, and enjoy a traditional scenic evening boat cruise." },
        { day: "Day 4", title: "Departure", desc: "Transfer to Goa Airport/Railway Station for your journey home." }
      ]
    },
    {
      name: "Manali",
      image: "./images/manali.png",
      price: "₹15,499",
      duration: "5D/4N",
      rating: "4.9",
      season: "Summer",
      icon: <Snowflake className="w-3 h-3" />,
      description: "Nestled in the Himalayas, Manali offers breathtaking snow-capped peaks, lush valleys, and exciting adventure activities.",
      highlights: ["Solang Valley snow adventures", "Rohtang Pass excursion", "Hadimba Temple visit", "Riverside camping & paragliding"],
      inclusions: [
        { label: "Stay", desc: "Deluxe Mountain View Stay" },
        { label: "Meals", desc: "All Breakfasts & Dinners included" },
        { label: "Transfers", desc: "Private Cab for Local Tours" },
        { label: "Sightseeing", desc: "Solang, Rohtang & local sight tours" }
      ],
      itinerary: [
        { day: "Day 1", title: "Arrival & Local Exploration", desc: "Reach Manali, check in. Afternoon visit to Mall Road, Hadimba Temple, and Vashisht Hot Springs." },
        { day: "Day 2", title: "Solang Valley Adventure", desc: "Day trip to Solang Valley. Indulge in paragliding, zorbing, quad biking, and beautiful valley views." },
        { day: "Day 3", title: "Rohtang Pass Snow Excursion", desc: "Drive to the spectacular Rohtang Pass, experience snow activities, and capture stunning mountain photography." },
        { day: "Day 4", title: "Kasol & Manikaran Day Trip", desc: "Explore the scenic Parvati Valley, Kasol's hipster cafes, and the hot springs at Manikaran." },
        { day: "Day 5", title: "Departure", desc: "Say goodbye to the hills and board your return transfer to Delhi/Chandigarh." }
      ]
    },
    {
      name: "Kashmir",
      image: "./images/kashmir.png",
      price: "₹22,999",
      duration: "6D/5N",
      rating: "5.0",
      season: "Spring",
      icon: <Wind className="w-3 h-3" />,
      description: "Rightfully called 'Paradise on Earth', Kashmir boasts beautiful shikara rides, glorious tulip gardens, and majestic snowfields.",
      highlights: ["Shikara ride on Dal Lake", "Gulmarg Gondola ride (Asia's highest)", "Pahalgam Betaab Valley tour", "Mughal Gardens of Srinagar"],
      inclusions: [
        { label: "Stay", desc: "Luxury Houseboat & 4-Star Stays" },
        { label: "Meals", desc: "Premium Breakfast & Dinner Included" },
        { label: "Transfers", desc: "Private Chauffeur Sedan Car" },
        { label: "Sightseeing", desc: "Dal Lake, Gulmarg & Pahalgam entry passes" }
      ],
      itinerary: [
        { day: "Day 1", title: "Arrival in Srinagar & Dal Lake Houseboat", desc: "Check into a luxury houseboat. Enjoy a romantic evening Shikara ride at sunset." },
        { day: "Day 2", title: "Srinagar Local Sightseeing", desc: "Visit Shalimar Bagh, Nishat Bagh, and Chashme Shahi, and shop for local spices and pashminas." },
        { day: "Day 3", title: "Gulmarg Day Trip (Meadow of Flowers)", desc: "Take the Gulmarg Gondola ride up to Apharwat peak for panoramic views and snow activities." },
        { day: "Day 4", title: "Pahalgam (Valley of Shepherds)", desc: "Drive through saffron fields to Pahalgam. Visit Betaab Valley and Chandanwari." },
        { day: "Day 5", title: "Srinagar departure", desc: "Transfer to Srinagar Airport for your return flight." }
      ]
    },
    {
      name: "Dubai",
      image: "./images/dubai.png",
      price: "₹45,999",
      duration: "5D/4N",
      rating: "4.9",
      season: "Winter",
      icon: <Sun className="w-3 h-3" />,
      description: "Where modern luxury meets historic culture—enjoy breathtaking architecture, premium shopping, and vast desert dunes.",
      highlights: ["Burj Khalifa 124th Floor Entry", "Desert Safari with BBQ Dinner", "Dhow Cruise at Marina", "Dubai Mall & Fountain Show"],
      inclusions: [
        { label: "Stay", desc: "4-Star City Hotel Stay" },
        { label: "Meals", desc: "Daily Breakfast & Select Dinners" },
        { label: "Transfers", desc: "Shared Group Tours & airport transfers" },
        { label: "Sightseeing", desc: "Burj Khalifa, Desert Safari tickets" }
      ],
      itinerary: [
        { day: "Day 1", title: "Arrival & Marina Dhow Cruise", desc: "Check in. Evening traditional Dhow cruise down Dubai Marina with buffet dinner." },
        { day: "Day 2", title: "Half-Day Dubai City Tour & Burj Khalifa", desc: "See Dubai Museum, Jumeirah Mosque, Burj Al Arab. Evening visit to Burj Khalifa Observation Deck." },
        { day: "Day 3", title: "Desert Safari & BBQ Evening", desc: "Enjoy dune bashing in 4x4, camel riding, sandboarding, henna painting, tanoura dance, and BBQ dinner." },
        { day: "Day 4", title: "Dubai Frame & Shopping Spree", desc: "Visit Dubai Frame for historic views. Spend afternoon shopping at the mega Dubai Mall." },
        { day: "Day 5", title: "Departure", desc: "Morning at leisure, then transfer to Dubai International Airport." }
      ]
    },
    {
      name: "Bali",
      image: "./images/bali.png",
      price: "₹55,000",
      duration: "7D/6N",
      rating: "4.8",
      season: "Dry Season",
      icon: <Sun className="w-3 h-3" />,
      description: "Discover lush rice terraces, stunning beaches, spiritual temples, and the vibrant arts of Indonesia's iconic tropical escape.",
      highlights: ["Ubud Sacred Monkey Forest", "Ulun Danu Beratan Temple", "Kuta & Seminyak sunset beaches", "Tanah Lot temple scenery"],
      inclusions: [
        { label: "Stay", desc: "Boutique Ubud & Beachfront Pool Villa" },
        { label: "Meals", desc: "Daily floating breakfasts" },
        { label: "Transfers", desc: "Private English-Speaking Guide & Cab" },
        { label: "Sightseeing", desc: "Tegalalang Swing, Nusa Penida speed boat" }
      ],
      itinerary: [
        { day: "Day 1", title: "Arrival in Bali & Seminyak Transfer", desc: "Arrive in Bali, meet your driver, check into your stylish beachfront villa." },
        { day: "Day 2", title: "Ubud Culture & Swing Experience", desc: "Visit Tegalalang Rice Terraces, take the famous Bali Swing, and explore Ubud Palace." },
        { day: "Day 3", title: "Nusa Penida Island Tour", desc: "Take a speed boat to Nusa Penida to visit Kelingking Beach, Broken Beach, and Angel's Billabong." },
        { day: "Day 4", title: "Water Sports & Tanah Lot Temple", desc: "Enjoy parasailing in Tanjung Benoa, relax, and watch the sun set over the sea at Tanah Lot Temple." },
        { day: "Day 5", title: "Departure", desc: "Check out after breakfast, pick up souvenirs, and transfer to Denpasar Airport." }
      ]
    },
    {
      name: "Maldives",
      image: "./images/maldives.png",
      price: "₹85,000",
      duration: "5D/4N",
      rating: "5.0",
      season: "All Year",
      icon: <Sun className="w-3 h-3" />,
      description: "Unmatched luxury, white-sand beaches, and an amazing underwater world await in this postcard-perfect overwater villa retreat.",
      highlights: ["Overwater villa stay with ocean entry", "Snorkeling safari with manta rays", "Sunset dolphin cruise", "Private candlelit beach dinner"],
      inclusions: [
        { label: "Stay", desc: "5-Star Premium Overwater Villa Resort" },
        { label: "Meals", desc: "Unlimited Drinks & All Meals included" },
        { label: "Transfers", desc: "Roundtrip Speedboat Transfers from Male" },
        { label: "Sightseeing", desc: "Complimentary Snorkeling & Water Sports gears" }
      ],
      itinerary: [
        { day: "Day 1", title: "Arrival via Speedboat & Villa Check-in", desc: "Welcome drinks, speed boat transfer to your premium overwater villa resort. Settle in." },
        { day: "Day 2", title: "Snorkeling & Water Sports Day", desc: "Explore house reefs, spot sea turtles, paddle board, or just sunbathe on white sand beaches." },
        { day: "Day 3", title: "Sunset Cruise & Spa Pampering", desc: "Morning luxury massage at the spa. Evening cruise to see dolphins jumping beside the boat." },
        { day: "Day 4", title: "Private Beach Dinner", desc: "Spend the day at leisure. Evening high-end private candlelit dining setup right on the beach." },
        { day: "Day 5", title: "Departure", desc: "Breakfast, speedboat ride back to Male International Airport." }
      ]
    },
    {
      name: "Ooty",
      image: "./images/ooty.png",
      price: "₹10,999",
      duration: "3D/2N",
      rating: "4.7",
      season: "Monsoon",
      icon: <CloudRain className="w-3 h-3" />,
      description: "Known as the 'Queen of Hill Stations', Ooty offers serene lakes, verdant tea gardens, and cozy colonial vibes.",
      highlights: ["Nilgiri Toy Train heritage ride", "Pykara Waterfalls & Lake boating", "Doddabetta Peak panoramic view", "Tea Museum & Chocolate Factory"],
      inclusions: [
        { label: "Stay", desc: "Scenic Hill View Resort Stay" },
        { label: "Meals", desc: "Daily Breakfast & Dinner" },
        { label: "Transfers", desc: "Sightseeing Cab Tour & airport pick-up" },
        { label: "Sightseeing", desc: "Cozy campfire evening & entry tickets" }
      ],
      itinerary: [
        { day: "Day 1", title: "Arrival & Ooty Lake Boating", desc: "Arrive in Ooty. Visit the famous Ooty Lake for rowing/pedal boating. Check into your cozy resort." },
        { day: "Day 2", title: "Tea Gardens & Doddabetta Peak", desc: "Drive through tea estates, visit Ooty Botanical Gardens, and hike up to Doddabetta Peak." },
        { day: "Day 3", title: "Coonoor Day Excursion via Toy Train", desc: "Board the UNESCO Heritage Toy Train to Coonoor. Visit Sim's Park, Dolphin's Nose, and Lamb's Rock." },
        { day: "Day 4", title: "Departure", desc: "Check out, buy Ooty homemade chocolates, and transfer to Coimbatore Station/Airport." }
      ]
    },
    {
      name: "Mysore",
      image: "./images/mysore.png",
      price: "₹8,999",
      duration: "2D/1N",
      rating: "4.6",
      season: "Autumn",
      icon: <Wind className="w-3 h-3" />,
      description: "The cultural capital of Karnataka, Mysore is rich in heritage, royal palaces, silk sarees, and aromatic sandalwood.",
      highlights: ["Mysore Palace grand architecture", "Brindavan Gardens musical fountain", "Chamundi Hills temple view", "Devaraja market shopping"],
      inclusions: [
        { label: "Stay", desc: "Heritage Hotel Stay" },
        { label: "Meals", desc: "Traditional South Indian breakfast" },
        { label: "Transfers", desc: "City Guided Day Tour and taxi" },
        { label: "Sightseeing", desc: "Palace and garden entry tickets" }
      ],
      itinerary: [
        { day: "Day 1", title: "Arrival & Chamundi Hills", desc: "Arrive in Mysore. Visit Sri Chamundeshwari Temple atop Chamundi Hills. Check in and relax." },
        { day: "Day 2", title: "Palace Tour & Brindavan Gardens", desc: "Explore the legendary Mysore Palace. Evening visit to Brindavan Gardens to see the musical light fountain." },
        { day: "Day 3", title: "Srirangapatna Heritage & Shopping", desc: "Visit Tipu Sultan's Summer Palace in Srirangapatna. Shop for pure Mysore Silk and sandalwood soaps." },
        { day: "Day 4", title: "Departure", desc: "Check out and proceed to your return journey to Bangalore." }
      ]
    }
  ];

  return (
    <section id="destinations" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <span className="text-[#0284c7] font-bold tracking-widest uppercase text-sm mb-3 block">Wanderlust</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Popular Destinations</h2>
          </div>
          <button className="text-slate-900 font-bold border-b-2 border-[#0284c7] pb-1 hover:text-[#0284c7] transition-colors">
            Explore All
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {destinations.map((dest, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group soft-card overflow-hidden flex flex-col"
            >
              <div className="relative h-64 overflow-hidden p-2">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-sm">
                  {dest.icon}
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">{dest.season}</span>
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                  <Star className="w-3.5 h-3.5 text-[#f59e0b] fill-[#f59e0b]" />
                  <span className="text-xs font-bold text-slate-900">{dest.rating}</span>
                </div>
              </div>
              
              <div className="p-6 pt-4 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-slate-900 flex items-center gap-1.5">
                      {dest.name}
                    </h3>
                    <div className="text-lg font-extrabold text-[#0284c7]">{dest.price}</div>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-500 text-sm font-medium mb-5">
                    <Clock className="w-4 h-4 text-slate-400" /> {dest.duration}
                  </div>
                </div>
                <button 
                  onClick={() => openDetails(dest)}
                  className="w-full py-2.5 rounded-lg bg-slate-50 text-slate-700 font-semibold group-hover:bg-[#0284c7] group-hover:text-white transition-colors border border-slate-200 group-hover:border-[#0284c7]"
                >
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <DestinationModal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          destination={selectedDest}
          onBookNow={onSelectDestination}
        />
      </div>
    </section>
  );
};

export default Destinations;
