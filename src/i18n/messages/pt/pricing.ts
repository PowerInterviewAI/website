import type { Pricing } from '../en/pricing';

export const pricing: Pricing = {
  eyebrow: 'Preços',
  title: '15 minutos grátis, depois ilimitado',
  description:
    'Comece com 15 minutos grátis no modelo Lite, com todos os recursos. Quando quiser mais, assine para ter entrevistas ao vivo e simuladas ilimitadas no modelo Max: {monthly} ao mês, ou {yearly} ao mês no plano anual.',
  monthNoun: { one: 'mês', other: 'meses' },
  coinsBadge: 'Só cripto: sem cartão, PayPal ou dados bancários',

  billing: {
    title: 'Como funciona a cobrança',
    free: 'Os 15 minutos grátis',
    freeText:
      'As sessões ao vivo e simuladas consomem esse tempo minuto a minuto. Quando ele acaba, a sessão para, e a entrevista simulada ainda entrega o relatório.',
    paid: 'Uma assinatura',
    paidText:
      'Pague uma vez em cripto por um mês, um trimestre ou um ano. Nada renova automaticamente: compre outro passe quando quiser, e o tempo dele é somado depois da sua data de término atual.',
  },

  plans: {
    free: 'Teste todos os recursos',
    monthly: 'Para uma entrevista que está chegando',
    quarterly: 'Para uma busca de emprego ativa',
    yearly: 'Para uma busca de emprego mais longa',
  },
  included: { every: 'Incluído em todos os planos', paid: 'Com qualquer plano pago' },
  popular: 'Recomendado',
  save: 'Economize {percent}%',
  planNames: { free: 'Grátis', monthly: 'Mensal', quarterly: 'Trimestral', yearly: 'Anual' },
  perMonth: '/ mês',
  freeLine: '15 minutos de entrevistas, uma vez',
  billedAs: '{price} pagos uma vez por {months} {monthNoun}',
  features: {
    suggestions: 'Sugestões ao vivo e sob demanda',
    mock: 'Entrevistas simuladas com relatório de avaliação',
    freeModel: 'Modelo Lite',
    sotaModel: 'Modelo Max, sem limite de uso na prática',
    oneHour: '15 minutos de tempo de entrevista',
    unlimited: 'Tempo de entrevista ilimitado',
    noRenewal: 'Sem renovação automática',
  },
  startFree: 'Começar grátis',
};
