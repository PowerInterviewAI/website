import { liveIn } from './live-in.mjs';

export default liveIn({
  id: '11-live-interview-es',
  lang: 'es',
  title: 'La entrevista en directo, en español',
  profile: {
    full_name: 'Emma Sato',
    profile_data:
      'Responsable de producto, 7 años. En Brightpath subió la activación del 31 % al 52 %.',
    context: 'Responsable de producto en Viajes Norte. Segunda entrevista.',
  },
  card: {
    label: 'Tutorial 11 · Español',
    title: 'No te quedes en blanco',
    note: 'El asistente en directo, de la primera pregunta a la última.',
    clip: 'h_laptop',
    size: 74,
  },
  intro:
    'Seguro que te ha pasado. Llega la pregunta, y te quedas en blanco. ¿Y si las palabras justas ya estuvieran ahí, al lado de la llamada?',
  music: { file: 'lofi_3.flac' },
  clock: '10:04',
  scene: {
    clip: 'iv_spain',
    self: 'h_call',
    person: 'Javier, director de producto',
    selfName: 'Emma',
    title: 'Entrevista',
  },
  ui: {
    start: 'Iniciar asistente en directo',
    waiting: 'Esperando la primera pregunta',
    audio: '/Opciones de audio/i',
    stop: '/^Detener/',
    mode: 'Pistas o frases completas',
  },
  call: {
    q1: {
      who: 'interviewer',
      say: 'Gracias por venir, Emma. Para empezar, háblame de una decisión de producto que cambió los resultados.',
    },
    a1: {
      who: 'candidate',
      say: 'Claro. En Brightpath, solo un tercio de los equipos terminaba la configuración, así que rediseñé los primeros pasos. La activación subió del treinta y uno al cincuenta y dos por ciento.',
    },
    ok: { who: 'interviewer', say: 'Ajá, vale.' },
    q2: { who: 'interviewer', say: 'Muy bien. ¿Y cómo decides cuando faltan datos?' },
  },
  answers: [
    {
      when: /decisión de producto/i,
      hint: '**Activación: del 31 % al 52 % en dos trimestres**\n\n- **Problema:** la mayoría no terminaba la configuración\n- **Tu decisión:** rediseñar los *primeros pasos*\n- **Equipo:** dos ingenieros y una diseñadora\n- **Cierre:** cómo lo probaste, paso a paso\n',
      full: 'En Brightpath rediseñé los primeros pasos y la activación subió del **31 %** al **52 %**.',
    },
    {
      when: /faltan datos/i,
      hint: '**Prueba pequeña, fecha clara**\n\n- Qué te haría cambiar de idea\n- La prueba *más pequeña*\n- Una fecha para decidir\n',
      full: 'Primero escribo **qué me haría cambiar de idea**. Después hago la **prueba más pequeña** que pueda darme una respuesta, y pongo una **fecha para decidir**, aunque los datos no sean perfectos.',
    },
  ],
  focus1: '/^Activación: del 31/',
  focus2: '/^Primero escribo/',
  say: {
    start: {
      section: 'Empezar',
      say: 'Emma está en su segunda entrevista para un puesto de producto. Con un clic, empieza el asistente en directo.',
      at: 'Con un clic',
    },
    beside: {
      say: 'Funciona junto a Zoom, Google Meet o Microsoft Teams. No hay nada que conectar, y nadie más entra en la llamada.',
    },
    listen: {
      section: 'Llega una pregunta',
      say: 'Ahora escucha al entrevistador, y mira la ventana.',
    },
    card: {
      say: 'Fíjate. La pregunta, a la izquierda. Y un momento después, la respuesta, a la derecha. Y no son consejos genéricos: son los datos del currículum de Emma.',
    },
    answer: { say: 'Así que ella responde con calma, con sus propias palabras.' },
    small: { say: 'Y ese «vale» no cuenta. Solo las preguntas de verdad reciben una respuesta.' },
    mode: {
      section: 'A tu manera',
      say: '¿Prefieres la respuesta entera, palabra por palabra? Control Shift F7 cambia a frases completas.',
      at: 'Control',
    },
    full: { say: 'La misma experiencia, ya escrita, lista para decirla en voz alta.' },
    mic: {
      say: '¿Se te apagan los auriculares? Cambia el micrófono aquí mismo, sin parar la entrevista.',
      at: 'Cambia',
    },
    stop: {
      section: 'Terminar',
      say: 'Al acabar, pulsa Detener. La aplicación te ofrece guardarlo todo, y te lleva al inicio.',
      at: 'pulsa',
    },
  },
  recapTitle: 'Tu apoyo en la entrevista',
  recap: [
    'La pregunta a la izquierda, tu respuesta a la derecha',
    'Pistas o frases completas: Ctrl Shift F7',
    'Cambia de micrófono sin parar',
    'Úsalo donde se permitan herramientas de IA',
  ],
  outro:
    'Ese es tu asistente en directo: tranquilo, discreto, y siempre un paso por delante. Tu próxima entrevista te espera. Entra con confianza.',
  next: '15 minutos gratis en powerinterviewai.com',
});
