export interface FeatureCategory {
  id: string;
  title: string;
  badge: string;
  description?: string;
  icon: 'user' | 'calendar' | 'trophy' | 'store' | 'bell';
  items: string[];
  featured?: boolean;
  ctaLabel?: string;
  ctaHref?: string;
}

export const aboutPillars = [
  {
    id: 'participacao',
    title: 'Sua participação',
    description: 'Acompanhe suas aulas, sua frequência e suas justificativas.',
    icon: 'calendar' as const,
  },
  {
    id: 'conquistas',
    title: 'Suas conquistas',
    description: 'Veja suas dracmas, badges e sua posição nos rankings.',
    icon: 'trophy' as const,
  },
  {
    id: 'loja',
    title: 'Suas recompensas',
    description: 'Conheça a loja da EBD para trocar dracmas por produtos.',
    icon: 'store' as const,
  },
];

export const featureCategories: FeatureCategory[] = [
  {
    id: 'conta-perfil',
    title: 'Minha conta e meu perfil',
    badge: 'Em construção',
    icon: 'user',
    items: [
      'Acesso individual ao sistema.',
      'Perfil com foto e biografia.',
      'Personalização do perfil com fundos adquiridos na loja.',
      'Consulta das próprias informações.',
    ],
  },
  {
    id: 'participacao',
    title: 'Minha participação',
    badge: 'Em andamento',
    icon: 'calendar',
    items: [
      'Acompanhamento da frequência nas aulas.',
      'Consulta de faltas.',
      'Envio de justificativas de faltas.',
      'Acompanhamento das decisões sobre justificativas.',
      'Consulta do calendário de aulas e eventos.',
    ],
  },
  {
    id: 'conquistas',
    title: 'Minhas conquistas',
    badge: 'Em andamento',
    icon: 'trophy',
    items: [
      'Consulta do saldo de dracmas.',
      'Histórico de dracmas recebidas e movimentações.',
      'Acompanhamento do ranking de dracmas.',
      'Acompanhamento do ranking de desempenho.',
      'Consulta do desempenho individual.',
      'Visualização de badges e conquistas.',
    ],
  },
  {
    id: 'minha-loja',
    title: 'Minha loja',
    badge: 'Planejado',
    featured: true,
    icon: 'store',
    description:
      'Suas conquistas também podem virar recompensas! Utilize suas dracmas para conhecer e obter produtos disponíveis na loja da EBD.',
    items: [
      'Produtos físicos.',
      'Produtos digitais.',
      'Preços em dracmas.',
      'Saldo disponível.',
      'Histórico e acompanhamento dos pedidos.',
    ],
    ctaLabel: 'Conhecer a loja',
    ctaHref: '#loja',
  },
  {
    id: 'recursos',
    title: 'Recursos da EBD',
    badge: 'Planejado',
    icon: 'bell',
    items: [
      'Consulta de informações sobre aulas e eventos.',
      'Caixa de entrada de notificações.',
      'Avisos sobre dracmas recebidas.',
      'Atualizações dos pedidos.',
      'Informações sobre decisões de justificativas.',
    ],
  },
];

export const dracmasSteps = [
  {
    step: '1',
    title: 'Participe',
    description: 'Esteja presente nas aulas e atividades.',
    icon: 'check' as const,
  },
  {
    step: '2',
    title: 'Conquiste',
    description: 'Receba dracmas por critérios e desafios.',
    icon: 'coins' as const,
  },
  {
    step: '3',
    title: 'Acompanhe',
    description: 'Consulte seu saldo e histórico.',
    icon: 'trophy' as const,
  },
  {
    step: '4',
    title: 'Utilize',
    description: 'Conheça os produtos disponíveis na loja.',
    icon: 'store' as const,
  },
];
