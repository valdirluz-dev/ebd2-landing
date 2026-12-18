export interface CalendarHighlightCard {
  id: string;
  title: string;
  description: string;
  icon: 'book' | 'sparkles' | 'calendar';
}

export const calendarSectionInfo = {
  badge: 'Calendário de aulas e eventos',
  title: 'Sua programação da EBD em um só lugar!',
  subtitle:
    'Consulte as aulas, acompanhe as datas e fique por dentro dos próximos eventos.',
  complementaryText: 'Não perca os próximos encontros. Sua jornada continua!',
  features: [
    'Visualização das aulas programadas.',
    'Consulta das datas das aulas.',
    'Identificação dos eventos da EBD.',
    'Organização da programação por calendário.',
    'Consulta das informações de cada aula ou evento.',
    'Acompanhamento da programação da EBD.',
  ],
};

export const calendarCards: CalendarHighlightCard[] = [
  {
    id: 'aulas',
    title: 'Aulas',
    description: 'Confira quando acontecem os encontros.',
    icon: 'book',
  },
  {
    id: 'eventos',
    title: 'Eventos',
    description: 'Fique por dentro das atividades especiais.',
    icon: 'sparkles',
  },
  {
    id: 'organizacao',
    title: 'Organização',
    description: 'Consulte a programação sem perder datas importantes.',
    icon: 'calendar',
  },
];
