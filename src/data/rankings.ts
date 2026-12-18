export interface RankingInfo {
  id: 'dracmas' | 'desempenho';
  title: string;
  badge: string;
  description: string;
  highlights: string[];
  screen: 'ranking' | 'desempenho';
}

export const rankingsSectionInfo = {
  badge: 'Rankings dos alunos',
  title: 'Sua dedicação também aparece no ranking!',
  subtitle: 'Acompanhe suas conquistas e veja como está sua evolução na EBD.',
  complementaryText: 'Cada participação é uma oportunidade de evoluir!',
  note: 'Os rankings são classificações separadas: dracmas não são o mesmo que pontos de desempenho. O objetivo é acompanhar a evolução e celebrar as conquistas.',
};

export const rankingTypes: RankingInfo[] = [
  {
    id: 'dracmas',
    title: 'Ranking de dracmas',
    badge: 'Dracmas conquistadas',
    description:
      'Veja quem conquistou mais dracmas por meio da participação nas atividades da EBD.',
    highlights: [
      'Posições dos alunos.',
      'Identificação dos primeiros colocados.',
      'Quantidade de dracmas.',
      'Destaque visual para as primeiras posições.',
      'Medalhas ou indicadores de colocação.',
    ],
    screen: 'ranking',
  },
  {
    id: 'desempenho',
    title: 'Ranking de desempenho',
    badge: 'Desempenho nas atividades',
    description:
      'Acompanhe os resultados dos alunos considerando seu desempenho nas atividades da EBD.',
    highlights: [
      'Posição dos alunos.',
      'Indicadores de desempenho.',
      'Destaque para as primeiras posições.',
    ],
    screen: 'desempenho',
  },
];
