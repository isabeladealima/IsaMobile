
import React from 'react';
import { Play, Info } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-[85vh] md:h-screen w-full flex items-center overflow-hidden">
      {/* Background Video Placeholder - Using a cinematic aesthetic image/gradient since direct video URLs are unstable */}
      <div className="absolute inset-0 z-0">
        <img
          src="/isa.jpeg"
          alt="Cinematic Background"
          className="w-full h-full object-cover"
        />
        {/* Overlay Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-chocolate/80 via-chocolate/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 px-6 md:px-12 max-w-4xl text-white">
        <h2 className="font-bebas text-5xl md:text-8xl leading-none mb-6 drop-shadow-lg">
          Sua história com <br /> olhar de cinema.
        </h2>
        <p className="font-montserrat text-lg md:text-2xl font-light mb-8 max-w-2xl text-areia drop-shadow-md">
          Produções audiovisuais mobile que capturam a essência do seu amor e a força da sua marca. Transformamos momentos em memórias inesquecíveis.
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href="https://wa.me/5527996440541?text=Ol%C3%A1!%20Cheguei%20at%C3%A9%20aqui%20atrav%C3%A9s%20do%20seu%20site."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white text-chocolate px-8 py-3 rounded-md font-bold text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 hover:bg-white/90 transition-all transform active:scale-95"
          >
            <Play fill="currentColor" size={24} /> Solicitar Orçamento
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
