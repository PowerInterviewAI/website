import type { Story } from '../en/story';

export const story: Story = {
  answer: {
    eyebrow: 'Entrevista de práctica',
    title: 'Escucha cómo suena una respuesta mejor',
    description:
      'Responde en voz alta. El informe explica por qué tu respuesta obtuvo esa puntuación y escribe una versión más sólida a partir de tu propia experiencia.',
    question: 'Háblame de una vez en que tuviste que cumplir un plazo difícil.',
    weakLabel: 'Tu primer intento',
    strongLabel: 'Respuesta mejorada',
    weak: 'Una vez tuvimos un plazo ajustado, así que el equipo trabajó mucho y al final lo conseguimos.',
    strong:
      'Cuando un cliente adelantó el lanzamiento dos semanas, reduje el alcance a las tres funciones clave, reasigné a dos personas y entregamos en la nueva fecha.',
    scoreLabel: 'Puntuación',
    replay: 'Repetir',
    points: [
      'Puntuación por pregunta',
      'Repreguntas si falta detalle',
      'Exportación a DOCX o Markdown',
    ],
  },
  tour: {
    title: 'Todo en 90 segundos',
    description:
      'Entrevistas de práctica, ayuda en directo, rondas de código y el informe inteligente tras la llamada, con narración en inglés. Las personas que aparecen son ficticias.',
    play: 'Reproducir el recorrido de 90 segundos',
  },
  modes: {
    eyebrow: 'Una app, dos modos',
    title: 'Antes de la entrevista y durante ella',
    description:
      'Practica con un entrevistador de IA que te puntúa y luego ten la ayuda en directo abierta en la llamada real. Usa uno de los dos modos o ambos.',
    shared:
      'Los dos modos usan el mismo CV y la misma descripción del puesto, y ambos son ilimitados con cualquier suscripción.',
    mock: {
      tag: 'Antes',
      title: 'Entrevista de práctica',
      body: 'Un entrevistador de IA hace sus preguntas en voz alta, insiste en las respuestas flojas y puntúa cada una.',
      points: [
        'Preguntas escritas para tu puesto y nivel',
        'Hasta dos repreguntas por pregunta',
        'Un informe puntuado con una respuesta más sólida para cada pregunta',
      ],
      link: 'Cómo funciona la entrevista de práctica',
    },
    live: {
      tag: 'Durante',
      title: 'Entrevista en directo',
      body: 'Transcripción en directo y puntos clave breves junto a Zoom, Google Meet o Teams, mientras dura la llamada.',
      points: [
        'Las dos partes de la llamada, transcritas',
        'Sugerencias basadas en tu propio CV',
        'Ayuda con código a partir de una captura',
      ],
      link: 'Cómo funciona la ayuda en directo',
    },
  },
  live: {
    eyebrow: 'Entrevista en directo',
    title: 'Puntos clave en plena llamada',
    description:
      'La app escucha a las dos partes de la llamada y muestra al lado puntos breves y relevantes, sacados de tu CV y del puesto al que aspiras. Ningún bot se une a la reunión.',
    points: [
      {
        title: 'Las dos voces, transcritas',
        body: 'Tu micrófono y el audio de la llamada, con cada hablante identificado mientras transcurre la conversación.',
      },
      {
        title: 'Sugerencias basadas en tu experiencia',
        body: 'Cada una parte de tu CV y de la descripción del puesto, no de consejos genéricos.',
      },
      {
        title: 'Cambia de idioma en plena llamada',
        body: 'Las sugerencias cambian al instante, en cualquiera de los {count} idiomas.',
      },
      {
        title: 'Exporta la sesión',
        body: 'Guarda un resumen, la transcripción y tus sugerencias en directo en formato Word o Markdown.',
      },
    ],
    imageAlt:
      'Power Interview AI en una sesión de ejemplo: cada pregunta del entrevistador en una burbuja de chat, con una respuesta sugerida debajo',
    cta: 'Prueba gratis la ayuda en directo',
    note: 'Usa la ayuda en directo solo en entrevistas que permitan herramientas de IA. Sigue siempre las normas de cada empresa.',
  },
  roles: {
    eyebrow: 'Cualquier trabajo',
    title: 'Tu puesto. Tus preguntas.',
    description:
      'Añade tu CV y la descripción del puesto. Cada pregunta se escribe para el puesto que buscas.',
    controls: {
      previous: 'Puesto anterior',
      next: 'Puesto siguiente',
      pause: 'Pausar presentación',
      play: 'Reproducir presentación',
      slide: '{n} de {total}',
    },
    items: {
      developer: {
        label: 'Desarrollo',
        question: '¿Cómo diseñarías un limitador de peticiones para una API pública?',
      },
      sales: {
        label: 'Ventas',
        question: '¿Cómo reactivarías una venta que se enfrió antes del cierre del trimestre?',
      },
      nurse: {
        label: 'Enfermería',
        question: '¿Cómo priorizas la atención cuando dos pacientes te necesitan a la vez?',
      },
      teacher: {
        label: 'Docencia',
        question: '¿Cómo apoyas a un alumno que se quedó atrás respecto al resto de la clase?',
      },
      finance: {
        label: 'Finanzas',
        question: 'Cuéntame una previsión que falló y qué cambiaste.',
      },
    },
  },
  coding: {
    eyebrow: 'Para desarrolladores',
    title: 'Prepárate para la prueba de código en directo',
    description:
      'Convierte cualquier problema de código en una solución guiada y practica cómo explicarla tal como espera un entrevistador.',
    steps: [
      {
        title: 'Captura el problema',
        body: 'Añade hasta seis capturas del enunciado, las restricciones y los ejemplos.',
      },
      {
        title: 'Mira el enfoque',
        body: 'Recibe al momento una solución sugerida, con el código resaltado.',
      },
      {
        title: 'Explícalo tú',
        body: 'Repasa la lógica, los casos límite y la complejidad hasta dominarlos.',
      },
    ],
    panel: 'Sugerencia de código',
    approachLabel: 'Enfoque',
    approach: 'Ordena por inicio y fusiona cada intervalo que se solape con el último.',
    complexityLabel: 'Complejidad',
    note: 'Úsalo para practicar y en entrevistas que permitan herramientas de IA. Sigue siempre las normas de cada empresa.',
    cta: 'Practica entrevistas de programación',
  },
  notes: {
    eyebrow: 'Notas de la entrevista',
    title: 'Tus notas se escriben solas',
    description:
      'Nada que teclear mientras hablas. Al terminar la llamada, la app convierte la transcripción en notas estructuradas para que recuerdes qué te preguntaron y sepas qué hacer después.',
    points: [
      {
        title: 'Un resumen de la llamada con IA',
        body: 'De qué se habló, dónde destacaste, qué mejorar y los próximos pasos.',
      },
      {
        title: 'La transcripción completa',
        body: 'Cada línea de la conversación, con el hablante y la hora.',
      },
      {
        title: 'Tus sugerencias en directo',
        body: 'Los puntos clave que viste, junto a la pregunta que respondía cada uno.',
      },
      {
        title: 'Word o Markdown',
        body: 'Se te ofrece al detener la sesión y antes de cualquier acción que la descarte.',
      },
    ],
    panel: 'Notas de la entrevista',
    sample: {
      title: 'Entrevista para Customer Success Manager - Alex Rivera',
      date: 'Fecha y hora: 12/3/2026, 5:21 a. m.',
      summaryHeading: 'Resumen',
      summary:
        'Se habló de recuperar cuentas, planificar renovaciones y gestionar escalamientos. Respuestas concretas que empezaban por el resultado.',
      strengths: {
        heading: 'Puntos fuertes',
        items: ['Ejemplos claros, resultado primero', 'Seguimiento rápido y personal'],
      },
      nextSteps: {
        heading: 'Próximos pasos',
        items: ['Enviar el ejemplo de plan de recuperación', 'Preparar métricas de renovación'],
      },
      transcriptHeading: 'Transcripción',
      transcript: [
        {
          speaker: 'Entrevistador',
          text: 'Cuénteme una ocasión en la que recuperó a un cliente insatisfecho.',
        },
        {
          speaker: 'Alex Rivera',
          text: 'Nuestro mayor cliente estaba molesto por una entrega tardía. Lo llamé ese mismo día y acordamos un plan de recuperación.',
        },
      ],
    },
    cta: 'Consigue las notas de tu próxima llamada',
    note: 'Las notas salen de una sesión en directo: úsala solo en entrevistas que permitan herramientas de IA y sigue siempre las normas de cada empresa.',
  },
  checker: {
    label: '¿Está disponible mi idioma?',
    placeholder: 'Escribe un idioma, como tamil o தமிழ்',
    voice: 'Hablado y escrito',
    written: 'Preguntas escritas',
    none: 'Sin resultados. Prueba con el nombre en inglés o en el propio idioma.',
  },
};
