export interface ShoppingStepItem {
  number: string;
  title: string;
  description: string;
  details: string[];
  icon: 'calendar' | 'shopping' | 'check' | 'package';
}

export interface OrderTimelineState {
  number: string;
  status: string;
  title: string;
  description: string;
  active: boolean;
}

export const shoppingSteps: ShoppingStepItem[] = [
  {
    number: '01',
    title: 'Participe da EBD',
    description:
      'Sua participação nas aulas da semana é importante para liberar o acesso às compras.',
    details: [
      'O acesso semanal considera a participação tanto na EBD quanto no culto de doutrina.',
      'Uma falta não justificada em qualquer um dos dois encontros bloqueia as compras daquela semana.',
      'Uma falta justificada é considerada válida para essa regra.',
      'Produtos gratuitos, com preço de 0 dracmas, podem ser obtidos independentemente dessa regra.',
    ],
    icon: 'calendar',
  },
  {
    number: '02',
    title: 'Escolha seus produtos',
    description:
      'Explore os produtos disponíveis e confira seus preços em dracmas.',
    details: ['Você poderá escolher produtos físicos ou digitais.'],
    icon: 'shopping',
  },
  {
    number: '03',
    title: 'Confirme sua compra',
    description: 'Confira os produtos escolhidos e confirme o pedido.',
    details: [
      'O valor total será descontado do seu saldo de dracmas no momento da confirmação.',
      'A compra só será realizada se você tiver saldo suficiente.',
    ],
    icon: 'check',
  },
  {
    number: '04',
    title: 'Acompanhe sua conquista',
    description: 'Veja o andamento do que você adquiriu diretamente no sistema.',
    details: [
      'Se for um produto físico, acompanhe o andamento do pedido até a entrega.',
      'Se for um produto digital, ele será aplicado ao seu perfil imediatamente.',
    ],
    icon: 'package',
  },
];

export const orderTimelineStates: OrderTimelineState[] = [
  {
    number: '01',
    status: 'Feito',
    title: 'Pedido realizado',
    description: 'Seu pedido foi confirmado e suas dracmas foram descontadas.',
    active: true,
  },
  {
    number: '02',
    status: 'Comprado',
    title: 'Produto comprado',
    description: 'O professor adquiriu o produto solicitado.',
    active: true,
  },
  {
    number: '03',
    status: 'Entregue',
    title: 'Pedido entregue',
    description: 'Seu produto foi levado à EBD e entregue a você.',
    active: true,
  },
];

export const orderCancellationInfo = {
  title: 'Mudou de ideia?',
  description:
    'Enquanto o pedido ainda estiver no estado "Feito", ele poderá ser cancelado pelo aluno ou pelo professor, com devolução integral das dracmas.',
  note: 'Depois que o professor marcar o pedido como "Comprado", o cancelamento não estará mais disponível.',
};
