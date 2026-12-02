import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import MarqueeStats from '../components/MarqueeStats';
import Categories from '../components/Categories';
import FeaturedProducts from '../components/FeaturedProducts';
import B2BSection from '../components/B2BSection';
import FaqSection from '../components/FaqSection';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white antialiased">
      <Header />
      <main>
        <Hero />
        <MarqueeStats />
        <Categories />
        <FeaturedProducts />
        <B2BSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
