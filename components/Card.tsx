
import React from 'react';
import { ServicePackage } from '../types';
import { Play, CheckCircle } from 'lucide-react';

interface CardProps {
  item: ServicePackage;
}

const Card: React.FC<CardProps> = ({ item }) => {
  const isVertical = item.type === 'vertical';

  return (
    <div
      className={`group relative flex-shrink-0 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-2xl hover:-translate-y-2 ${isVertical ? 'w-48 md:w-64 h-72 md:h-96' : 'w-72 md:w-96 h-48 md:h-64'
        }`}
    >
      {/* Base Card Image */}
      <img
        src={item.imageUrl}
        alt={item.title}
        className="w-full h-full object-cover rounded-md shadow-md"
      />

      {/* Title Always Visible (Netflix Style Title on Card Bottom) */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-chocolate via-chocolate/50 to-transparent opacity-100 group-hover:opacity-0 transition-opacity">
        <p className="text-white font-bebas text-xl md:text-2xl">{item.title}</p>
      </div>

      {/* Hover Info Panel (Simplified Mock of Netflix Detail Expansion) */}
      <div className="absolute inset-0 bg-chocolate/95 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md p-4 flex flex-col justify-between overflow-y-auto no-scrollbar">
        <div>
          <h4 className="text-white font-bebas text-2xl mb-1">{item.title}</h4>
          <p className="text-areia font-montserrat text-xs uppercase tracking-widest mb-3">{item.subtitle}</p>
          <ul className="space-y-1.5">
            {item.description.map((line, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs md:text-sm text-white/90">
                <CheckCircle size={14} className="mt-0.5 text-vibrantBrown flex-shrink-0" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 pt-4 border-t border-white/10">
          <a
            href="https://wa.me/5527996440541?text=Ol%C3%A1!%20Vim%20atrav%C3%A9s%20do%20site.%20Gostaria%20de%20saber%20mais%20informa%C3%A7%C3%B5es%20sobre%20os%20pacotes%20e%20agenda"
            className="flex items-center justify-center gap-2 bg-white text-chocolate py-2 rounded font-bold text-sm w-full hover:bg-vibrantBrown hover:text-white transition-colors"
          >
            <Play size={16} fill="currentColor" /> Solicitar Orçamento
          </a>
        </div>
      </div>
    </div>
  );
};

export default Card;
