export interface ProductTypeInfo {
  id: 'fisicos' | 'digitais';
  title: string;
  subtitle: string;
  description: string;
  examples: string[];
  highlightNote: string;
  screen: 'loja' | 'perfil';
}

export const storeSectionInfo = {
  badge: 'Conheça a loja do EBD 2.0',
  title: 'Suas dracmas podem levar você ainda mais longe!',
  subtitle:
    'Participe das atividades, conquiste dracmas e utilize seu saldo para obter produtos na loja da EBD.',
  notes: [
    'Produtos digitais são aplicados ao perfil imediatamente após a obtenção.',
    'Produtos gratuitos, com preço de 0 dracmas, também podem ser obtidos.',
    'Produtos sem preço definido aparecem como novidades ou "Em breve", sem sugerir compra disponível.',
  ],
};

export const productTypes: ProductTypeInfo[] = [
  {
    id: 'fisicos',
    title: 'Produtos físicos',
    subtitle: 'Entrega presencial na EBD',
    description: 'Recompensas que você pode receber presencialmente na EBD.',
    examples: [
      'Revistas',
      'Materiais de papelaria',
      'Geladinho',
      'Chiclete',
      'Pipoca',
      'Salgadinhos',
    ],
    highlightNote: 'Acompanhe cada atualização do seu pedido até a entrega presencial na EBD.',
    screen: 'loja',
  },
  {
    id: 'digitais',
    title: 'Produtos digitais',
    subtitle: 'Aplicação imediata no perfil',
    description: 'Personalize sua experiência e deixe seu perfil com a sua identidade.',
    examples: [
      'Fundos personalizados para seu perfil',
      'Imagens de personalização disponíveis na loja',
    ],
    highlightNote: 'Sem espera: após a obtenção, o item digital é aplicado ao seu perfil imediatamente.',
    screen: 'perfil',
  },
];
