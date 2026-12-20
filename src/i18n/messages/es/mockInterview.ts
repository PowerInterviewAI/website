import type { MockInterview } from '../en/mockInterview';

export const mockInterview: MockInterview = {
  eyebrow: 'Entrevista de práctica',
  title: 'Ensaya antes de la entrevista real',
  description:
    'Una entrevista de práctica hablada, dentro de la misma app de escritorio. El entrevistador pregunta, tú respondes en voz alta y recibes un informe puntuado sobre lo que dijiste realmente.',
  steps: [
    {
      title: 'Elige el formato',
      body: 'Nivel de junior a staff, dificultad y 3, 5, 8 o 12 preguntas. Nada más que rellenar: la entrevista se prepara a partir del CV y la descripción del puesto que ya tienes en tu cuenta, los mismos que lee el asistente en directo.',
    },
    {
      title: 'El entrevistador habla',
      body: 'Preguntas de comportamiento, técnicas, situacionales y de cierre, formuladas en voz alta en tu idioma de entrevista. Si una respuesta se queda corta, puede repreguntarte hasta dos veces sobre la misma pregunta, como haría un entrevistador real.',
    },
    {
      title: 'Respondes en voz alta',
      body: 'Tu micrófono se transcribe mientras hablas y pasas a la siguiente cuando estás listo. Después de cada pregunta aparece una sugerencia del asistente en directo para compararla con tu respuesta. Desactiva las sugerencias cuando quieras pensarlo todo tú.',
    },
    {
      title: 'Recibes una evaluación',
      body: 'Una puntuación global con tus fortalezas y áreas de mejora y, después, cada pregunta puntuada por separado, con el porqué y una versión más sólida de tu respuesta.',
    },
  ],
  details: {
    scored: {
      title: 'Puntuada con tu propio material',
      body: 'Las preguntas y la puntuación usan el perfil y el contexto del puesto guardados en tu cuenta, así que la práctica ensaya el puesto al que de verdad te presentas.',
    },
    languages: {
      title: 'Los {count} {noun}',
      body: 'Un solo ajuste sirve para el asistente en directo y para la práctica. En {voices} de ellos el entrevistador habla en voz alta; donde no hay voz disponible, escribe sus preguntas, y las repreguntas y la puntuación no cambian.',
    },
    pricing: {
      title: 'Ilimitada con una suscripción',
      body: 'Una suscripción cubre las entrevistas de práctica y en directo, sin límite en ninguna. Con la prueba gratis, una práctica consume el tiempo por minutos y, si se acaba, la entrevista termina ahí y aun así recibes tu informe.',
    },
    report: {
      title: 'El informe es tuyo',
      body: 'Expórtalo como DOCX o Markdown, en el idioma de tu entrevista, y guárdalo junto a las notas de tus llamadas reales.',
    },
  },
  cta: 'Practica antes de la entrevista real',
  guide: 'Leer la guía de la entrevista de práctica',
  cost: 'Lo que cuesta una sesión',
};
