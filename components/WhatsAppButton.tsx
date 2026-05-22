
import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton: React.FC = () => {
  return (
    <a
      href="https://wa.me/5527996440541?text=Ol%C3%A1!%20Cheguei%20at%C3%A9%20aqui%20atrav%C3%A9s%20do%20seu%20site."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-vibrantBrown text-white p-4 rounded-full shadow-2xl hover:shadow-2xl hover:-translate-y-1 hover:bg-chocolate transition-all transform hover:scale-110 active:scale-90 flex items-center justify-center group"
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle size={28} />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 font-bold text-sm whitespace-nowrap">
        Falar agora
      </span>
    </a>
  );
};

export default WhatsAppButton;
