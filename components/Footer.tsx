
import React from 'react';
import { Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-12 px-6 border-t border-areia">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <h2 className="font-bebas text-2xl text-vibrantBrown">ISA MOBILE</h2>
          <p className="text-coffee/60 text-xs mt-1">Produção de Vídeos • Criatividade • Performance Visual</p>
        </div>

        <div className="text-center md:text-right">
          <p className="text-coffee text-sm font-medium">
            Isa Mobile &copy; {new Date().getFullYear()} | Todos os direitos reservados.
          </p>
          <div className="flex justify-center md:justify-end gap-4 mt-2">
            <a
              href="https://www.instagram.com/isamobile_/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-coffee/60 hover:text-vibrantBrown flex items-center gap-1"
            >
              <Instagram size={16} /> Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
