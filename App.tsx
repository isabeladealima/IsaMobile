
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CardRow from './components/CardRow';
import MyList from './components/MyList';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import { weddingPackages, businessPackages, faqData } from './constants';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen selection:bg-vibrantBrown selection:text-white overflow-x-hidden">
      <Header isScrolled={scrolled} />
      
      <main>
        <section id="hero">
          <Hero />
        </section>

        <div className="relative -mt-16 md:-mt-32 z-10 pb-20">
          <section id="casamentos" className="pl-6 md:pl-12 overflow-hidden">
            <CardRow 
              title="Produções de Casamento" 
              items={weddingPackages} 
              type="vertical" 
            />
          </section>



          <section id="sobre" className="bg-sand mt-24 py-20 px-6 md:px-12">
            <MyList />
          </section>

          <section id="duvidas" className="bg-white py-24 px-6 md:px-12 max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bebas text-chocolate mb-12 text-center">
              Perguntas Frequentes
            </h2>
            <FAQ items={faqData} />
          </section>

          <section className="bg-sand/30 py-24">
            <CTA />
          </section>
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default App;
