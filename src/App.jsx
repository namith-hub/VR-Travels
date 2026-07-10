import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Destinations from './components/Destinations';
import Packages from './components/Packages';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  const [bookingDestination, setBookingDestination] = useState("");

  const handleSelectDestination = (destinationName) => {
    setBookingDestination(destinationName);
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative w-full min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Destinations onSelectDestination={handleSelectDestination} />
      <Packages />
      <WhyChooseUs />
      <Testimonials />
      <Gallery />
      <BookingForm destinationValue={bookingDestination} setDestinationValue={setBookingDestination} />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
