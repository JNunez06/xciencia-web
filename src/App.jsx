import React, { useState } from 'react';
import './App.css';

// Components
import TopAnnouncement from './components/TopAnnouncement';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BookShowcase from './components/BookShowcase';
import FraudNotice from './components/FraudNotice';
import BlogSection from './components/BlogSection';
import Bookmail from './components/Bookmail';
import PromoCarousel1 from './components/PromoCarousel1';
import BrowseDirectory from './components/BrowseDirectory';
import PromoCarousel2 from './components/PromoCarousel2';
import RollCall from './components/RollCall';
import Footer from './components/Footer';

function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = (book) => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <div className="editorial-app">
      {/* 1. Top Announcement Bar */}
      <TopAnnouncement />

      {/* 2. Main Header Navigation */}
      <Navbar cartCount={cartCount} />

      <main>
        {/* 3. Hero Carousel (Narnia Feature) */}
        <Hero />

        {/* 4. Book Showcase (New Releases, Bestsellers, Coming Soon) */}
        <BookShowcase onAddToCart={handleAddToCart} />

        {/* 5. Fraud Alert Notice Strip */}
        <FraudNotice />

        {/* 6. "From the Next Chapter Blog" Section */}
        <BlogSection />

        {/* 7. "Build Your Bookmail" Newsletter */}
        <Bookmail />

        {/* 8. Promotional Carousel Row 1 (Dream Harbor, Cookbooks, Narnia, Memoir) */}
        <PromoCarousel1 />

        {/* 9. Browse and Shop Directory */}
        <BrowseDirectory />

        {/* 10. Promotional Carousel Row 2 (Pooh, Celebrity Book Club, Paddington, Usborne) */}
        <PromoCarousel2 />

        {/* 11. Roll Call Section */}
        <RollCall />
      </main>

      {/* 12. Footer */}
      <Footer />
    </div>
  );
}

export default App;
