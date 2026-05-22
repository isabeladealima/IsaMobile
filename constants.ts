
import { ServicePackage, FAQItem } from './types';

export const weddingPackages: ServicePackage[] = [
  {
    id: '7',
    title: 'Pré-Wedding',
    subtitle: '"Ensaio do Amor"',
    description: [
      'Ensaio com duração de 1h30',
      'Captação mobile profissional',
      'Direção leve e acolhedora',
      'Gravação em ambiente externo (praia, urbano, natureza ou local escolhido pelo casal)',
      'Vídeo cinematográfico do casal',
      'Estilo espontâneo, romântico e moderno'
    ],
    type: 'vertical',
    imageUrl: '/wd1.jpeg'
  },
  {
    id: '8',
    title: 'Casamento Civil',
    subtitle: '"Celebração do Amor"',
    description: [
      'Até 2 horas de cobertura',
      'Captação do momento da cerimônia',
      'Registros dos noivos, assinaturas e detalhes',
      'Vídeo principal',
      'Fotos espontâneas do casal e do ambiente',
      'Edição com trilha, cortes emocionais e identidade Isa Mobile'
    ],
    type: 'vertical',
    imageUrl: '/transferir.jpg'
  },
  {
    id: '1',
    title: 'Pacote Essencial',
    subtitle: '"O Começo de Tudo"',
    description: [
      'Até 4h de cobertura',
      'Ideal para civil e mini-weddings',
      'Direção leve e descontraída',
      'Vídeo resumo (1-2 min)',
      'Fotos espontâneas selecionadas'
    ],
    type: 'vertical',
    imageUrl: '/lk1.jpeg'
  },
  {
    id: '2',
    title: 'Pacote Completo',
    subtitle: '"Nossa História"',
    description: [
      'Até 6h de cobertura',
      'Making of da noiva e noivo',
      'Vídeo principal cinematográfico',
      'Teaser horizontal para redes',
      'Captação de momentos com convidados'
    ],
    type: 'vertical',
    imageUrl: '/sabrina4.jpeg'
  },
  {
    id: '3',
    title: 'Pacote Premium',
    subtitle: '"Para Sempre"',
    description: [
      'Até 8h de cobertura',
      'Direção artística completa',
      'Making of cinematográfico',
      'Vídeo estilo documentário (10-15 min)',
      'Entrevistas com convidados (opcional)'
    ],
    type: 'vertical',
    imageUrl: '/sabrina3.jpeg'
  },

];

export const businessPackages: ServicePackage[] = [
  {
    id: '4',
    title: 'Conteúdo Mobile Pro',
    subtitle: 'Branding & Social Media',
    description: [
      'Vídeos verticais otimizados (Reels/TikTok)',
      'Briefing estratégico de marca',
      'Criação de roteiros dinâmicos',
      'Edição ágil para redes sociais'
    ],
    type: 'horizontal',
    imageUrl: 'https://images.unsplash.com/photo-1551818255-e6e10975bc17?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: '5',
    title: 'Pré-Wedding',
    subtitle: '"Ensaio do Amor"',
    description: [
      '1h30 de sessão dirigida',
      'Gravação em locação externa',
      'Vídeo cinematográfico do casal',
      'Bônus: Fotos com direção de poses'
    ],
    type: 'horizontal',
    imageUrl: 'https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?auto=format&fit=crop&q=80&w=1200'
  }
];

export const faqData: FAQItem[] = [
  {
    question: 'Como funciona a entrega?',
    answer: 'A entrega é feita de forma digital através de um link personalizado de alta qualidade. Você recebe um link do Google Drive ou WeTransfer com todos os arquivos prontos para postar e guardar.'
  },
  {
    question: 'Vocês atendem em outras cidades?',
    answer: 'Sim! Amamos viajar para contar histórias. Atendemos em todo o Brasil e no exterior. Para fora da nossa base, solicitamos apenas o custeio de deslocamento e hospedagem.'
  },
  {
    question: 'Qual o prazo de edição?',
    answer: 'Nossa agilidade é um diferencial. Para teasers e conteúdos de redes sociais, a entrega costuma ser em até 72 horas. Vídeos completos de casamento têm prazo médio de 20 a 30 dias úteis.'
  },
  {
    question: 'Vocês fazem apenas vídeo ou fotos também?',
    answer: 'Nosso foco principal é o audiovisual (vídeo), mas oferecemos capturas de fotos espontâneas e frames cinematográficos de alta qualidade dentro dos nossos pacotes, ideais para compor o feed.'
  }
];
