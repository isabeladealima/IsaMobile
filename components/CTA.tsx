
import React from 'react';

const CTA: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 text-center">
      <h2 className="text-4xl md:text-6xl font-bebas text-chocolate mb-8">
        Pronta para dar o play na sua história?
      </h2>
      <p className="text-coffee font-montserrat text-lg mb-10 max-w-2xl mx-auto opacity-80">
        Clique no botão abaixo e fale diretamente comigo para um orçamento personalizado que cabe no seu sonho.
      </p>
      <a
        href="https://wa.me/5527996440541?text=Ol%C3%A1!%20Cheguei%20at%C3%A9%20aqui%20atrav%C3%A9s%20do%20seu%20site."
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-vibrantBrown text-white font-bebas text-2xl px-12 py-5 rounded-full shadow-xl hover:shadow-2xl hover:-translate-y-1 hover:bg-chocolate transition-all transform active:scale-95 tracking-wide"
      >
        SOLICITAR ORÇAMENTO VIA WHATSAPP
      </a>
    </div>
  );
};

export default CTA;
