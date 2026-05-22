
// Fix: Added React import to provide the 'React' namespace for React.ReactNode
import React from 'react';

export interface ServicePackage {
  id: string;
  title: string;
  subtitle: string;
  description: string[];
  type: 'vertical' | 'horizontal';
  imageUrl: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}