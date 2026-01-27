
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import About from './components/About';
import CateringBanner from './components/CateringBanner';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <CateringBanner />
        <Menu />
        <Gallery />
        <Reviews />
      </main>
      <Footer />
    </div>
  );
};

export default App;
