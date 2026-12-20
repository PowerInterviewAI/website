# Cómo funciona {#how-it-works}

Cómo funciona Power Interview AI por dentro: qué se ejecuta en tu equipo, qué se ejecuta en la nube y cómo el audio se convierte en transcripciones, sugerencias e informes.

---

## Visión general {#overview}

Power Interview AI tiene tres capas:

1. **App de escritorio**: interfaz, controles de la sesión, ajustes y estado local
2. **Entorno local**: captura de audio e integraciones con el sistema operativo
3. **Servicios en la nube**: transcripción, inferencia del LLM y APIs de cuenta y pagos

Juntas, estas capas ofrecen transcripción de baja latencia, sugerencias en tiempo real y flujos de exportación. Los ajustes del dispositivo se quedan en tu equipo; la configuración de tu entrevista se guarda en tu cuenta, para que te acompañe en todos tus dispositivos.

---

## Diagrama de componentes {#component-diagram}

![Visión general de la arquitectura: componentes y conexiones](/media/docs/diagrams/architecture.svg)

---

## App de escritorio {#desktop-app}

La app de escritorio está construida con Electron + React e incluye:

- Autenticación y gestión de la cuenta
- Almacenamiento de la configuración (perfil, CV, contexto, preferencias)
- Estado de la sesión en directo (estado de ejecución, transcripción, sugerencias, capturas)
- Paneles de interfaz para las sugerencias en directo (con las preguntas del entrevistador) y las sugerencias a petición
- Modo sigiloso y controles mediante atajos de teclado

---

## Flujo de audio y transcripción {#audio-and-transcription-flow}

Durante una sesión, la app capta:

- La entrada de tu micrófono
- La captura del audio del sistema (el audio del entrevistador)

Las dos señales se envían para su transcripción en tiempo real. Las palabras del entrevistador aparecen en pantalla a medida que llegan; las tuyas se conservan para las sugerencias y el informe guardado.

El idioma de la entrevista es una propiedad de estas dos conexiones, no del dispositivo de audio, y por eso los dos ajustes se comportan de forma distinta mientras hay una sesión en marcha. Cambiar el **micrófono** sustituye la fuente de audio que alimenta una conexión existente, así que no se reconecta nada y la transcripción no se corta. Cambiar el **idioma** obliga a volver a abrir los dos canales con el modelo de voz de ese idioma, lo que cuesta uno o dos segundos.

Tu micrófono solo es la fuente de tu propio canal. El canal del entrevistador es audio del sistema captado de la llamada y no tiene ningún dispositivo que cambiar.

---

## Flujo de sugerencias {#suggestion-flow}

### Sugerencias de respuesta {#reply-suggestions}

Cuando hay nuevo contexto en la transcripción, la app envía el contexto relevante (transcripción + perfil + contexto del puesto + idioma de la entrevista) al servicio del LLM y devuelve las sugerencias a la interfaz en tiempo real.

No todos los turnos del entrevistador necesitan respuesta. Antes de hacer una solicitud, la app clasifica el turno localmente: una simple señal de asentimiento («ajá», «sí, claro») se descarta sin solicitud y sin que llegue a aparecer ninguna tarjeta, una pregunta completa se responde de inmediato, y cualquier cosa ambigua espera un momento por si el reconocimiento de voz partió una pregunta en dos líneas. Por eso las muletillas breves del entrevistador no generan una tarjeta de sugerencia que aparece y desaparece.

### Sugerencias de código {#code-suggestions}

Cuando haces capturas de pantalla, la app las envía al servicio de sugerencias de código y después muestra la respuesta, con formato, en el panel Sugerencias a petición a medida que llega.

---

## Flujo de la entrevista de práctica {#mock-interview-flow}

Una [entrevista de práctica](/docs/mock-interview) reutiliza las capas de transcripción y de LLM descritas arriba, conectadas en otro ciclo y con otra ruta de audio.

- **Un canal, no dos.** No hay llamada que captar, así que la app nunca abre el canal del audio del sistema. Solo se transcribe tu micrófono.
- **El turno del entrevistador se genera y luego se dice en voz alta.** La siguiente pregunta se escribe a partir de tu perfil, el contexto del puesto, la configuración que elegiste y las preguntas hechas hasta ese momento; después se sintetiza en voz y se transmite en fragmentos. Tu micrófono queda silenciado mientras suena, más un breve margen para la reverberación de la habitación, para que la pregunta no se transcriba como parte de tu respuesta.
- **Tu turno se transcribe y se puntúa.** Cuando envías una respuesta (o una pausa lo bastante larga la envía por ti), el turno se evalúa y el entrevistador repregunta sobre la misma pregunta o pasa a la siguiente.
- **El informe se genera en una pasada final sobre toda la sesión.** Todas las preguntas y respuestas se puntúan juntas al final, y por eso tarda un momento y, si terminas antes, solo se puntúa lo que respondiste.

Si el idioma de la entrevista no tiene voz disponible, la síntesis se omite por completo: la pregunta se escribe en lugar de decirse y la sesión pasa directamente a escuchar.

---

## Almacenamiento de datos {#data-storage}

Los datos locales persistentes incluyen:

- Tokens de inicio de sesión y de sesión
- Preferencias del usuario (tema, idioma de la aplicación, dispositivos seleccionados, comportamiento de la interfaz)
- Tu contraseña, solo si marcas **Recordarme**, cifrada con el almacén de claves de tu sistema operativo

La información de tu perfil (nombre, CV, contexto) no se guarda localmente: se guarda en tu cuenta y se recupera al iniciar sesión.

El contenido de la transcripción y de las sugerencias de la sesión se conserva en memoria durante la sesión activa de la app y solo se exporta cuando lo pides. Las capturas de pantalla se conservan en nuestros servidores solo temporalmente y se eliminan en un plazo de seis horas.

---

## Ciclo de vida de una sesión {#session-lifecycle}

1. El usuario hace clic en **Iniciar asistente en directo** en la pantalla de inicio
2. La app comprueba la configuración necesaria
3. Empiezan la captura de audio y la transcripción
4. Las preguntas del entrevistador y las sugerencias llegan en directo a la interfaz
5. El usuario hace clic en **Detener** o pulsa el atajo para detener
6. La sesión se detiene, y la app ofrece guardar la entrevista y vuelve a la pantalla de inicio

---

## Planes {#plans}

Todas las cuentas empiezan con 15 minutos gratis con el modelo Lite y todas las funciones. Una suscripción, de $25 por un mes, $60 por un trimestre ($20 al mes) o $180 por un año ($15 al mes), te da entrevistas en directo y de práctica ilimitadas con el modelo Max. Los pases se pagan por adelantado en criptomoneda y nunca se renuevan solos; si compras otro mientras uno está activo, su tiempo se añade después de la fecha de fin actual.

Con la prueba gratis, las sesiones en directo y de práctica consumen ese tiempo por minutos, desde la primera palabra hasta el final de la sesión. Cualquier sesión necesita al menos un minuto de tiempo gratis para empezar, la app avisa cuando quedan cinco minutos y cuando queda uno, y una sesión se detiene cuando se acaba el tiempo gratis; una entrevista de práctica entrega igualmente su informe. A los suscriptores nunca se les mide el tiempo.
