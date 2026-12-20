# Buenas prácticas {#best-practices}

Consigue una transcripción precisa, sugerencias relevantes y una entrevista más tranquila: cómo escribir tu perfil, preparar el audio, colocar la ventana y practicar los atajos.

> **Inicia el asistente antes de unirte a la llamada**, para que la transcripción y las sugerencias estén listas desde la primera pregunta.

> Los atajos de abajo están escritos en su forma de Windows. En macOS el modificador base es **Control+Opción** (`⌃⌥`) en lugar de `Ctrl+Shift`, así que `Ctrl+Shift+M` es `⌃⌥M`. Consulta la [referencia completa de atajos](/docs/live-interview) para ver las dos columnas lado a lado.

---

## Perfil y contexto {#profile-context-setup}

### Escribe un CV o perfil detallado {#write-a-detailed-cv-profile}

La calidad de las sugerencias de respuesta de la IA depende directamente del detalle de tu perfil. Un resumen de una línea produce respuestas genéricas. Un perfil completo produce respuestas relevantes y personalizadas.

**Haz esto:**

- Incluye tus cargos, tus años de experiencia y tus principales responsabilidades
- Enumera las tecnologías, los frameworks y los lenguajes concretos que conoces
- Menciona proyectos destacados con resultados medibles
- Incluye habilidades interpersonales y preferencias de trabajo cuando sean relevantes

**Evita:**

- Pegar texto extraído de un PDF con el formato estropeado
- Dejar el campo del perfil vacío o con texto de relleno

### Adapta el contexto a cada entrevista {#tailor-the-context-to-each-interview}

El campo **Contexto** (descripción del puesto o requisitos del rol) determina directamente el tono y el contenido de las sugerencias de respuesta. Antes de cada entrevista:

1. Abre **Cuenta** desde la barra de navegación.
2. Sustituye la descripción del puesto anterior por la del puesto actual.
3. Conserva las habilidades y los requisitos clave; recorta el texto genérico sobre la empresa y sus beneficios.

![Página de la cuenta: campos de nombre, CV y contexto del puesto](/media/docs/app/account.png)

Cuanto más se ajuste tu contexto a la entrevista real, más precisas y útiles serán las sugerencias.

---

## Configuración del audio {#audio-setup}

### Usa un micrófono dedicado {#use-a-dedicated-microphone}

El micrófono integrado del portátil suele captar el sonido del teclado, el ruido del ventilador y el eco de la habitación, y todo eso reduce la precisión de la transcripción. Unos auriculares USB o un micrófono de escritorio con cancelación de ruido dan resultados mucho mejores.

### Cómo se capta el audio del entrevistador {#how-interviewer-audio-is-captured}

Power Interview AI capta la voz del entrevistador mediante la captura del audio del sistema: lee todo el audio que reproduce este equipo, por auriculares o por altavoces. No hace falta ningún software adicional de enrutamiento de audio para que la transcripción funcione en los dos canales.

### Prueba el audio antes de la entrevista {#test-audio-before-the-interview}

Haz una breve sesión de prueba unos minutos antes de que empiece la entrevista:

- Di unas frases y comprueba que se mueve el medidor junto a **Escuchando** en la barra de control. Tus propias palabras no se muestran durante una sesión; están en el informe guardado.
- Reproduce en este equipo un clip corto de alguien hablando y comprueba que las palabras aparecen como una burbuja del entrevistador.
- Si el medidor no se mueve, comprueba de nuevo que el micrófono por el que hablas está seleccionado en **Opciones de audio**. El botón **Probar** junto al micrófono en **Configuración** muestra un medidor de nivel antes de iniciar cualquier sesión.

![Opciones de audio: comprueba que está seleccionado el micrófono correcto](/media/docs/app/audio-options.png)

### Unos auriculares sin batería tienen arreglo {#a-dead-headset-is-recoverable}

Si tu micrófono falla en plena entrevista, no tienes que detener la sesión para arreglarlo. Abre **Opciones de audio** y elige otro dispositivo: el cambio es instantáneo, la transcripción no se corta y tu historial de sugerencias se queda donde estaba. Si el nuevo dispositivo no se puede abrir, la sesión sigue con el que ya tenía en lugar de quedarse en silencio.

### Elige el idioma de la entrevista antes de empezar {#set-the-interview-language-before-you-start}

Elige el idioma de tu entrevista en **Configuración** como parte de tu preparación, no cuando la entrevista ya ha empezado. Se puede cambiar durante la sesión desde el **botón de idioma** de la barra de control, pero la transcripción tiene que reconectarse en el nuevo idioma, lo que cuesta uno o dos segundos y puede dejar sin transcribir lo que se estuviera diciendo en ese momento. Configurarlo de antemano evita pagar ese precio en mitad de una pregunta.

---

## Flujo de trabajo con las sugerencias de código {#code-suggestion-workflow}

### Captura el problema desde varios ángulos {#capture-multiple-angles-of-the-problem}

Una sola captura de un enunciado largo suele dejarse detalles importantes. Usa hasta seis capturas para cubrir:

- La descripción completa del problema
- Las entradas de ejemplo y las salidas esperadas
- Cualquier restricción o ejemplo relevante que quede más abajo

Pulsa `Ctrl+Shift+F9` para cada captura y luego `Ctrl+Shift+F11` para enviarlas (usa `Ctrl+Shift+F10` para borrar las capturas si te equivocas).

Para una repregunta, como un test que falla o una restricción nueva, captura solo la parte nueva y envíala: tus capturas anteriores de la sesión se envían con ella (hasta 12 imágenes en total). Pulsa `Ctrl+Shift+F10` antes de pasar a otro problema, para que no se mezcle el anterior.

---

## Modo sigiloso y colocación de la ventana {#stealth-mode-window-placement}

Por defecto, la ventana de la app se excluye de las capturas de pantalla para proteger los datos personales que muestra. En macOS, algunas grabadoras y apps de reuniones más recientes aún pueden capturarla. Antes de usarla en una entrevista real, confirma que la empresa o la plataforma de evaluación permite la asistencia de IA.

### Coloca la ventana antes de la entrevista {#set-up-your-window-position-before-the-interview}

Decide dónde va a estar la ventana de Power Interview AI en tu pantalla antes de que empiece la entrevista. Usa de `Ctrl+Shift+1` a `Ctrl+Shift+9` para llevarla a la zona de la pantalla que prefieras. Las esquinas superior derecha e inferior derecha suelen ser las menos molestas.

Colócala de forma que:

- La veas de un vistazo
- No tape el contenido que necesitas mirar (tu IDE, el video del entrevistador)

### Activa el modo sigiloso en las pruebas de código {#enable-stealth-mode-during-coding-challenges}

Activa el modo sigiloso (`Ctrl+Shift+M`) durante una sesión en directo siempre que necesites escribir o trabajar en tu IDE sin que la ventana de Power Interview AI te quite el foco por accidente. Así tus pulsaciones de teclado llegan al sitio correcto.

### Usa dos monitores {#use-a-dual-monitor-setup}

Si tienes dos monitores, deja la videollamada en el que tiene la cámara y Power Interview AI en el otro, para que nunca tape al entrevistador.

### Practica los atajos de antemano {#practice-the-hotkeys-beforehand}

Durante una entrevista controlas la app sobre todo con el teclado. Practica hasta que puedas:

- Desplazarte por las sugerencias sin mirar el teclado
- Hacer y enviar una captura de memoria
- Activar el modo sigiloso y cambiar la opacidad sin dudar

Buscar un atajo en mitad de una pregunta te quita la atención que debería tener el entrevistador.

---

## Ensaya con una entrevista de práctica {#rehearse-with-a-mock-interview}

El asistente da lo mejor de sí cuando confirma una respuesta que ya ibas a dar, no cuando te da una que nunca has dicho en voz alta. Una [entrevista de práctica](/docs/mock-interview) es la forma de llegar ahí: usa el mismo perfil y el mismo contexto del puesto que la sesión real, así que las preguntas son las que el puesto va a plantear de verdad.

- **Hazla con el mismo contexto con el que te vas a entrevistar.** Una sesión de práctica para la descripción del puesto que acabas de pegar ensaya ese puesto, no las entrevistas en general.
- **Hazla con el nivel de la oferta, no con el que tienes.** La distancia entre los dos es justo lo que hay que practicar.
- **Lee el informe antes de la lista de comprobación de abajo.** Su apartado de áreas de mejora es una lista de lo que debes preparar, escrita a partir de lo que dijiste de verdad.
- **Desactiva las sugerencias en directo la primera vez.** Están activadas por defecto y muestran lo que habría respondido el asistente poco después de cada pregunta, algo que vale la pena comparar con tu propia respuesta, pero solo después de haberla dado.

---

## Lista de comprobación antes de la entrevista {#pre-interview-checklist}

Antes de cada entrevista, repasa esta lista:

- [ ] El perfil (nombre, CV) está actualizado
- [ ] El campo Contexto tiene la descripción del puesto correcta para este puesto
- [ ] Has hecho una entrevista de práctica con ese contexto y has leído su informe
- [ ] **Power Interview AI se ha iniciado antes de unirte a la reunión**
- [ ] El micrófono está seleccionado y probado
- [ ] El idioma de la entrevista es el idioma en que se va a hacer de verdad la entrevista
- [ ] La ventana de Power Interview AI está colocada y los atajos, probados

---

## Uso ético {#ethical-use}

Úsalo con responsabilidad:

- Las sugerencias de la IA son un punto de partida: adáptalas con tus propias palabras. Repetir una sugerencia al pie de la letra puede sonar poco natural.
- Sigue las normas de entrevista de cada empresa. Si la asistencia de IA está prohibida o si usarla sin decirlo daría una imagen falsa de tu trabajo, no uses la ayuda en directo ni las sugerencias de código.
- Asegúrate de que tu uso cumple las condiciones de servicio de la plataforma donde se hace la entrevista y las leyes aplicables en tu jurisdicción.
