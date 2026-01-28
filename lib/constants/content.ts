export const howItWorksSteps = [
  {
    number: '01',
    title: 'Você explica sua ideia',
    description: 'Sem formulários longos. Apenas uma conversa simples sobre o que você quer construir.',
  },
  {
    number: '02',
    title: 'A IA organiza as informações',
    description: 'Suas respostas são estruturadas para que eu entenda exatamente o que você precisa.',
  },
  {
    number: '03',
    title: 'O desenvolvedor entra em contato',
    description: 'Com tudo organizado, te retorno com um caminho claro e próximos passos.',
  },
] as const

export const benefits = [
  {
    title: 'Clareza antes de investir',
    description: 'Entenda o que realmente precisa antes de gastar tempo e dinheiro.',
  },
  {
    title: 'Evita soluções erradas',
    description: 'Projetos bem alinhados desde o início têm mais chance de funcionar.',
  },
  {
    title: 'Conversa direta',
    description: 'Sem formulários longos, sem burocracia. Só uma boa conversa.',
  },
] as const

export const targetAudience = {
  ideal: [
    'Quem tem uma ideia e quer validar antes de investir',
    'Negócios que precisam de um site ou sistema que funcione',
    'Quem valoriza comunicação clara e direta',
  ],
  notIdeal: [
    'Quem só quer orçamento rápido sem contexto',
    'Quem procura o mais barato, sem considerar qualidade',
    'Quem não tem tempo para uma conversa de 2 minutos',
  ],
} as const

export const trustPoints = [
  'Processo claro',
  'Comunicação direta',
  'Soluções simples e eficientes',
  'Sem surpresas',
] as const

export const contactInfo = {
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5521995890014',
  email: 'gabrielalternativo09@gmail.com',
}

export const getWhatsappLink = (number: string) =>
  `https://wa.me/${number}?text=Oi!%20Prefiro%20conversar%20direto.`
