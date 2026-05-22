
import React from 'react';
import Card from './Card';
import { ServicePackage } from '../types';

interface CardRowProps {
  title: string;
  items: ServicePackage[];
  type: 'vertical' | 'horizontal';
}

const CardRow: React.FC<CardRowProps> = ({ title, items, type }) => {
  return (
    <div className="mb-12">
      <h3 className="text-2xl font-bebas text-chocolate mb-4 tracking-wide uppercase opacity-90">
        {title}
      </h3>
      <div className="flex gap-4 overflow-x-auto pb-8 scrollbar-hide no-scrollbar">
        {items.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default CardRow;
