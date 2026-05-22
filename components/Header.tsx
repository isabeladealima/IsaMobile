
import React from 'react';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 py-4 px-6 md:px-12 flex items-center justify-between ${isScrolled ? 'bg-sand shadow-md text-chocolate' : 'bg-transparent text-white'
        }`}
    >
      <div className="flex items-center gap-8">
        <h1 className={`font-bebas text-3xl tracking-wider ${isScrolled ? 'text-vibrantBrown' : 'text-white'}`}>
          ISA MOBILE
        </h1>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <a href="#casamentos" className="hover:text-vibrantBrown transition-colors">Casamentos</a>

          <a href="#sobre" className="hover:text-vibrantBrown transition-colors">Sobre</a>
          <a href="#duvidas" className="hover:text-vibrantBrown transition-colors">Dúvidas</a>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <a
          href="https://wa.me/5527996440541?text=Ol%C3%A1!%20Cheguei%20at%C3%A9%20aqui%20atrav%C3%A9s%20do%20seu%20site."
          target="_blank"
          rel="noopener noreferrer"
          className={`px-4 py-1.5 border text-sm font-medium transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 hover:bg-vibrantBrown hover:text-white ${isScrolled ? 'border-vibrantBrown text-vibrantBrown' : 'border-white text-white'
            }`}
        >
          Entrar em contato
        </a>
      </div>
    </header>
  );
};

export default Header;
