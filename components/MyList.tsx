
import React from 'react';
import { Zap, Heart, Smartphone } from 'lucide-react';
import { Benefit } from '../types';

const benefits: Benefit[] = [
  {
    id: 'agility',
    title: 'Agilidade',
    description: 'Entrega rápida para você postar enquanto a emoção ainda está viva. Entendemos a urgência do digital.',
    icon: <Zap size={40} className="text-vibrantBrown" />
  },
  {
    id: 'sensitivity',
    title: 'Sensibilidade',
    description: 'Um olhar focado nos detalhes que ninguém vê. A arte de capturar o invisível aos olhos comuns.',
    icon: <Heart size={40} className="text-vibrantBrown" />
  },
  {
    id: 'versatility',
    title: 'Versatilidade',
    description: 'O celular como ferramenta criativa principal para resultados modernos, dinâmicos e profissionais.',
    icon: <Smartphone size={40} className="text-vibrantBrown" />
  }
];

const MyList: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bebas text-chocolate mb-4">Minha Lista</h2>
        <p className="text-coffee font-montserrat max-w-2xl mx-auto">
          Por que escolher a Isa Mobile para eternizar seus momentos ou elevar sua marca.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {benefits.map((benefit) => (
          <div key={benefit.id} className="bg-white/50 p-8 rounded-2xl shadow-sm border border-areia/50 hover:shadow-md transition-shadow group text-center">
            <div className="mb-6 flex justify-center transform group-hover:scale-110 transition-transform">
              {benefit.icon}
            </div>
            <h3 className="text-2xl font-bebas text-chocolate mb-3">{benefit.title}</h3>
            <p className="text-coffee font-montserrat text-sm leading-relaxed">
              {benefit.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyList;
