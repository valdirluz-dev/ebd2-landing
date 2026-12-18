export type RoadmapStatus = 'concluido' | 'em_andamento' | 'futuro';

export interface RoadmapStage {
  id: number;
  number: string;
  title: string;
  status: RoadmapStatus;
  completionDate?: string;
  estimatedPeriod: string;
  items: string[];
  highlight?: boolean;
  highlightNote?: string;
}

export const roadmapStages: RoadmapStage[] = [
  {
    id: 1,
    number: '01',
    title: 'Seu espaço na EBD',
    status: 'concluido',
    completionDate: '',
    estimatedPeriod: 'Status editável • Sem data registrada',
    items: [
      'Acesso individual.',
      'Cadastro de alunos.',
      'Perfil do aluno.',
      'Foto e biografia.',
      'Informações pessoais.',
    ],
  },
  {
    id: 2,
    number: '02',
    title: 'Sua participação e frequência',
    status: 'em_andamento',
    completionDate: '',
    estimatedPeriod: 'Em andamento',
    items: [
      'Registro de presença.',
      'Consulta de frequência.',
      'Justificativas de faltas.',
      'Acompanhamento das decisões.',
      'Calendário de aulas e eventos.',
    ],
  },
  {
    id: 3,
    number: '03',
    title: 'Dracmas e conquistas',
    status: 'em_andamento',
    completionDate: '',
    estimatedPeriod: 'Em andamento',
    items: [
      'Concessão de dracmas.',
      'Consulta de saldo.',
      'Histórico de movimentações.',
      'Rankings.',
      'Desempenho individual.',
      'Badges e conquistas.',
    ],
  },
  {
    id: 4,
    number: '04',
    title: 'A loja de recompensas',
    status: 'futuro',
    estimatedPeriod: 'Planejado • 2027',
    items: [
      'Catálogo de produtos físicos.',
      'Catálogo de produtos digitais.',
      'Filtros por tipo de produto.',
      'Visualização de preços em dracmas.',
      'Consulta do saldo disponível.',
      'Produtos gratuitos.',
      'Produtos em breve.',
    ],
  },
  {
    id: 5,
    number: '05',
    title: 'Compras e pedidos',
    status: 'futuro',
    estimatedPeriod: 'Planejado • 2027',
    items: [
      'Escolha de produtos.',
      'Confirmação de compra.',
      'Desconto de dracmas.',
      'Pedidos com um ou mais itens.',
      'Acompanhamento do pedido.',
      'Atualização dos pedidos pelo professor.',
      'Cancelamento permitido enquanto o pedido estiver no estado "Feito".',
      'Devolução das dracmas em cancelamentos válidos.',
      'Entrega dos produtos físicos.',
      'Aplicação imediata dos produtos digitais ao perfil.',
    ],
  },
  {
    id: 6,
    number: '06',
    title: 'Experiência completa e melhorias',
    status: 'futuro',
    estimatedPeriod: 'Planejado • 2027',
    items: [
      'Revisão das funcionalidades.',
      'Melhorias na navegação.',
      'Ajustes na experiência do aluno.',
      'Ajustes na experiência do professor.',
      'Revisão das notificações.',
      'Testes de utilização em celulares e computadores.',
      'Preparação para utilização oficial.',
    ],
  },
  {
    id: 7,
    number: '07',
    title: 'Lançamento do EBD 2.0',
    status: 'futuro',
    estimatedPeriod: 'Prazo limite: 30 de junho de 2027',
    highlight: true,
    highlightNote: 'Até 30 de junho de 2027: nossa meta para viver essa nova experiência juntos!',
    items: [
      'Sistema finalizado.',
      'Funcionalidades previstas para o lançamento disponíveis.',
      'Ambiente preparado.',
      'Alunos e professores orientados.',
      'Disponibilização oficial.',
    ],
  },
];

export function calculateRoadmapStats(stages: RoadmapStage[]) {
  const completed = stages.filter((s) => s.status === 'concluido').length;
  const inProgress = stages.filter((s) => s.status === 'em_andamento').length;
  const planned = stages.filter((s) => s.status === 'futuro').length;
  const totalDeliverables = stages.reduce((acc, s) => acc + s.items.length, 0);

  return {
    completed,
    inProgress,
    planned,
    totalStages: stages.length,
    totalDeliverables,
  };
}
