
import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { FAQItem } from '../types';

interface FAQProps {
  items: FAQItem[];
}

const FAQ: React.FC<FAQProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <div key={idx} className="border-b border-areia">
          <button 
            onClick={() => toggle(idx)}
            className="w-full py-6 flex items-center justify-between text-left group hover:bg-sand/30 px-4 transition-colors"
          >
            <span className="text-xl md:text-2xl font-medium text-chocolate">{item.question}</span>
            <div className="bg-sand p-2 rounded-full">
               {openIndex === idx ? <X size={24} className="text-vibrantBrown" /> : <Plus size={24} className="text-vibrantBrown" />}
            </div>
          </button>
          <div 
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              openIndex === idx ? 'max-h-96 py-6' : 'max-h-0'
            }`}
          >
            <div className="px-4 text-lg text-coffee font-light leading-relaxed">
              {item.answer}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FAQ;
