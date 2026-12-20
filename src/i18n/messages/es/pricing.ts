import type { Pricing } from '../en/pricing';

export const pricing: Pricing = {
  eyebrow: 'Precios',
  title: '15 minutos gratis y después, sin límites',
  description:
    'Empieza con 15 minutos gratis con el modelo Lite y todas las funciones. Cuando quieras más, suscríbete para tener entrevistas en directo y de práctica ilimitadas con el modelo Max: {monthly} al mes, o {yearly} al mes con pago anual.',
  monthNoun: { one: 'mes', other: 'meses' },
  coinsBadge: 'Solo cripto: sin tarjeta, PayPal ni datos bancarios',

  billing: {
    title: 'Cómo funciona la facturación',
    free: 'Los 15 minutos gratis',
    freeText:
      'Las sesiones en directo y de práctica los consumen por minutos. Cuando se acaban, la sesión se detiene, pero una entrevista de práctica te entrega igualmente su informe.',
    paid: 'Una suscripción',
    paidText:
      'Paga una sola vez en cripto por un mes, un trimestre o un año. Nada se renueva automáticamente: compra otro pase cuando quieras y su tiempo se añade después de tu fecha de fin actual.',
  },

  plans: {
    free: 'Prueba todas las funciones',
    monthly: 'Para una entrevista que se acerca',
    quarterly: 'Para una búsqueda activa',
    yearly: 'Para una búsqueda más larga',
  },
  included: { every: 'Incluido en todos los planes', paid: 'Con cualquier plan de pago' },
  popular: 'Recomendado',
  save: 'Ahorra un {percent} %',
  planNames: { free: 'Gratis', monthly: 'Mensual', quarterly: 'Trimestral', yearly: 'Anual' },
  perMonth: '/ mes',
  freeLine: '15 minutos de entrevistas, una vez',
  billedAs: '{price} en un solo pago por {months} {monthNoun}',
  features: {
    suggestions: 'Sugerencias en directo y a petición',
    mock: 'Entrevistas de práctica con informe puntuado',
    freeModel: 'Modelo Lite',
    sotaModel: 'Modelo Max, prácticamente sin límite de uso',
    oneHour: '15 minutos de tiempo de entrevista',
    unlimited: 'Tiempo de entrevista ilimitado',
    noRenewal: 'Sin renovación automática',
  },
  startFree: 'Empezar gratis',
};
