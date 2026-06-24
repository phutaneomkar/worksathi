import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Categories from './components/Categories';
import HowItWorks from './components/HowItWorks';
import PriceEstimator from './components/PriceEstimator';
import HireOptions from './components/HireOptions';
import Testimonials from './components/Testimonials';
import BottomCTA from './components/BottomCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Header />
      <main className="flex-grow">
        <Hero />
        <TrustBar />
        <Categories />
        <HowItWorks />
        <PriceEstimator />
        <HireOptions />
        <Testimonials />
        <BottomCTA />
      </main>
      <Footer />
    </div>
  );
}
