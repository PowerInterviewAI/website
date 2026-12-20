# Entrevista en directo {#live-interview}

Cómo usar Power Interview AI durante una entrevista en directo: transcripción, sugerencias de IA, ayuda con el código, modo sigiloso, controles de la ventana y cómo guardar tus notas.

Si la entrevista aún no ha llegado, empieza mejor por la guía de la [entrevista de práctica](/docs/mock-interview): ensayar en voz alta es el paso anterior a este.

---

## Iniciar una sesión {#starting-a-session}

1. Abre Power Interview AI.
2. Revisa la configuración y los ajustes para comprobar que tu perfil está completo y que los dispositivos están bien configurados.
3. Haz clic en **Iniciar asistente en directo** en la pantalla de inicio para activar la transcripción y la ayuda de la IA. La app te pregunta primero si el contexto del puesto está actualizado. Si otras apps pudieran capturar la ventana, también te lo indica.

Una vez iniciada, la app empieza a captar el audio del micrófono que configuraste (tu voz) y la captura del audio del sistema (la voz del entrevistador). Los dos canales se transcriben en tiempo real. Las palabras del entrevistador aparecen como burbujas de chat, con la respuesta sugerida junto a cada pregunta.

Para detener la sesión en cualquier momento, haz clic en **Detener** en la barra de control o pulsa `Ctrl+Shift+Q` desde cualquier ventana (también sale del modo sigiloso si está activo). Los dos terminan la sesión, ofrecen guardar la entrevista y vuelven a la pantalla de inicio.

![Power Interview AI durante una sesión en directo de ejemplo](/media/docs/app/overview.jpg)

En macOS funciona igual. Aquí se ejecuta junto a una página de notas para la entrevista:

![Una sesión en directo de ejemplo en macOS, junto a notas para la entrevista](/media/docs/macos/interview.jpg)

---

## Transcripción {#transcription}

### Cómo funciona {#how-it-works}

- Tu voz se capta con el micrófono que elijas.
- La voz del entrevistador se capta automáticamente mediante la captura del audio del sistema (todo lo que reproduce este equipo, por auriculares o altavoces). No hace falta configurar ningún dispositivo más.
- Las dos señales se envían al servicio de transcripción y vuelven como transcripción en directo.
- Lo que dice el entrevistador aparece en pantalla palabra a palabra, agrupado en turnos como un chat agrupa los mensajes. Una pregunta y su respuesta sugerida se mantienen juntas.
- Tus propias palabras no se muestran durante la llamada. Están en el informe guardado, donde cada línea lleva el nombre del hablante y una marca de tiempo.

---

## Idioma de la entrevista {#interview-language}

Haz clic en el **botón de idioma** de la barra de control para elegir el idioma de tu entrevista. El botón muestra el código actual (`EN`, `ES`, `JA`), para que puedas ver el ajuste sin abrir el menú.

![Menú del idioma de la entrevista abierto en la barra de control](/media/docs/app/language-menu.png)

Un solo ajuste decide tres cosas:

- Qué modelo de voz transcribe la llamada
- El idioma en que llegan tus sugerencias de respuesta
- El idioma de tu informe exportado, incluidos los encabezados que el resumen escribe por sí mismo

### Idiomas disponibles {#available-languages}

Noventa y siete idiomas: todos los que transcribe el modelo de voz, incluidos el cantonés y el chino tradicional como entradas separadas. Consulta la [lista completa de idiomas](/languages).

El menú de idiomas se abre con un buscador. Escribe parte del nombre en inglés, el nombre del idioma en su propia lengua o su código: «kurd», «粵語» y «ja» funcionan. Cada entrada muestra su propio nombre junto al nombre en inglés.

### Cambiar de idioma en plena entrevista {#changing-language-mid-interview}

El selector sigue activo mientras hay una sesión en marcha, porque una entrevista que cambia de idioma es justo el caso para el que no puedes prepararte reiniciando.

Las dos mitades avanzan a distinta velocidad:

- **Las sugerencias** cambian al instante: la siguiente se genera en el nuevo idioma.
- **La transcripción** lleva el idioma como ajuste de la conexión, así que los dos canales de audio se reconectan. Cuenta con un hueco de uno o dos segundos, y lo que se esté diciendo en ese momento puede perderse.

El botón muestra un indicador de carga mientras se reconecta. Si la transcripción no consigue reconectarse, el botón se pone rojo y su descripción emergente dice **«Solo sugerencias: la transcripción sigue reconectándose»**: tus respuestas están en el nuevo idioma, pero la transcripción todavía no ha cambiado. La app sigue reintentándolo; si no vuelve, detener e iniciar el asistente lo resuelve, porque la siguiente sesión abre los dos canales en el idioma guardado.

### Idiomas de derecha a izquierda {#right-to-left-languages}

El árabe, el hebreo, el persa, el urdu y las demás escrituras de derecha a izquierda se muestran de derecha a izquierda en las preguntas, las sugerencias y el informe exportado. La puntuación queda en el extremo correcto de la frase, y las respuestas que mezclan escrituras (por ejemplo, una explicación en hebreo alrededor del nombre de un producto en alfabeto latino) mantienen su orden. Los bloques de código siguen de izquierda a derecha, porque el código va de izquierda a derecha en todos los idiomas.

### La interfaz de la propia app {#the-apps-own-interface}

Los botones, los menús y los diálogos siguen un ajuste aparte, **Idioma de la aplicación**: inglés, alemán, español, francés, portugués, ruso, japonés, coreano o chino simplificado. Es el primer paso de la configuración inicial y la primera fila de **Configuración**, y nunca se deduce del idioma de la entrevista: alguien que habla ruso y hace la entrevista en inglés quiere la transcripción en inglés y la aplicación en ruso.

---

## Sugerencias de respuesta con IA {#ai-reply-suggestions}

Las sugerencias de respuesta se generan a partir de la transcripción actual, tu perfil (nombre, CV) y el contexto del puesto que configuraste.

### Recibir una sugerencia {#getting-a-suggestion}

Las sugerencias se activan automáticamente cuando el entrevistador dice algo que necesita respuesta; las muletillas como «ajá» no generan ninguna tarjeta. La sugerencia llega palabra a palabra al panel **Sugerencias en directo**, junto a la pregunta que responde. Una pregunta formulada mientras aún estás hablando espera hasta que haces una pausa.

![Tutorial en video: una sesión de entrevista en directo y todos los controles de la barra](/media/tutorials/03-live-interview.mp4)

### Desplazarse por las sugerencias {#scrolling-suggestions}

Puedes usar el teclado para desplazarte por el contenido de las sugerencias de respuesta sin salir de la ventana de tu videollamada (J y K bajan y suben, L salta al final):

| Acción             | Windows        | macOS |
| ------------------ | -------------- | ----- |
| Subir              | `Ctrl+Shift+K` | `⌃⌥K` |
| Bajar              | `Ctrl+Shift+J` | `⌃⌥J` |
| Ir al final        | `Ctrl+Shift+L` | `⌃⌥L` |

---

## Sugerencias de código con IA {#ai-code-suggestions}

Para practicar programación y en entrevistas técnicas que permitan herramientas de IA, Power Interview AI puede analizar tu pantalla y sugerir soluciones. Muchas pruebas de programación prohíben la ayuda externa, así que revisa las normas antes de usarlo en una entrevista real.

### Flujo de trabajo {#workflow}

1. Cuando aparezca un problema de código en pantalla (en tu navegador, tu IDE o una pantalla compartida), pulsa `Ctrl+Shift+F9` para hacer una captura. Si el problema cabe en una sola, `Ctrl+Shift+F12` la hace y pregunta en un solo paso.
2. Puedes hacer hasta **6 capturas** para dar más contexto (por ejemplo, partes del problema que quedan más abajo o en otras pestañas). Las capturas de tus envíos anteriores en la misma sesión también se envían, hasta 12 imágenes en total, así que una repregunta se responde con el problema original aún a la vista.
3. Pulsa `Ctrl+Shift+F11` para enviar las capturas a analizar (no hace falta si usaste F12). Si no hay ninguna captura pendiente, la misma tecla pregunta sobre la conversación.
4. La IA procesa las imágenes y envía una solución sugerida con código resaltado al panel **Sugerencias a petición**, con tu pregunta más reciente arriba.
5. Para borrar las capturas hechas (por ejemplo, por un error o porque pasas a un problema nuevo), pulsa `Ctrl+Shift+F10`. Esto también borra las capturas anteriores que, si no, se enviarían con la siguiente.

![Tutorial en video: una ronda de práctica de código en modo sigiloso con sugerencias a petición](/media/tutorials/05-coding-round-stealth.mp4)

![Tutorial en video: una sugerencia a petición que describe un diagrama de arquitectura](/media/tutorials/06-diagram-triggered-suggestion.mp4)

### Desplazarse por las sugerencias de código {#scrolling-code-suggestions}

El panel Sugerencias a petición tiene sus propias teclas: U e I bajan y suben, O salta al final.

| Acción             | Windows        | macOS |
| ------------------ | -------------- | ----- |
| Subir              | `Ctrl+Shift+I` | `⌃⌥I` |
| Bajar              | `Ctrl+Shift+U` | `⌃⌥U` |
| Ir al final        | `Ctrl+Shift+O` | `⌃⌥O` |

---

## Modo sigiloso {#stealth-mode}

Por defecto, la ventana de la app se excluye de las capturas de pantalla para proteger los datos personales que muestra. Puedes permitir la captura desactivando **Ocultar la ventana en capturas de pantalla** en Configuración, y el ajuste se aplica también en modo sigiloso. En macOS la protección es limitada: las grabadoras más recientes y algunas apps de reuniones aún pueden capturar la ventana. Este ajuste no cambia las normas de una empresa: usa la ayuda en directo solo donde la asistencia de IA esté permitida.

El modo sigiloso sirve para **controlar el foco**. Está disponible en cuanto hay una entrevista en directo en marcha. Cuando está activo, la ventana se convierte en una capa que deja pasar los clics y no le quita el foco a tu prueba de código, tu IDE o tu videollamada, y su botón de la barra de tareas (el icono del Dock en macOS) se oculta. Mantienes el control total de tu teclado y tu ratón en todo momento.

### Activar el modo sigiloso {#activating-stealth-mode}

Haz clic en el botón del modo sigiloso de la barra de control o pulsa `Ctrl+Shift+M` para entrar en modo sigiloso. El mismo atajo vuelve a mostrar la ventana, ya que la barra de control está oculta mientras el modo sigiloso está activo. El modo sigiloso también termina con la sesión.

Mientras está activo, las sugerencias siguen en pantalla y la barra de control da paso a una fina línea de estado: el estado de la sesión, tu plan o el tiempo gratis que te queda, el estilo de las sugerencias, la conexión, si la ventana se puede capturar y **Ver atajos**.

![Modo sigiloso en macOS: las sugerencias flotan sobre una ventana del navegador que conserva el foco](/media/docs/macos/stealth.jpg)

### Opacidad {#opacity}

Pulsa `Ctrl+Shift+N` para alternar la opacidad de la ventana en modo sigiloso entre 80, 60, 40 y 20 %, de modo que puedas echar un vistazo a las sugerencias a través de una ventana semitransparente sin quitar el foco de tu ventana activa. Fuera del modo sigiloso, la opacidad durante una entrevista en directo se ajusta desde la barra de control o en **Configuración**, del 20 % a totalmente opaca, en pasos del 20 % (80 % por defecto).

### Sugerencias con solo pistas y con frases completas {#hint-only-and-full-sentence-suggestions}

Las sugerencias llegan en modo **Solo pistas** por defecto: un titular y palabras clave que puedes leer de un vistazo. Pulsa `Ctrl+Shift+F7` (o haz clic en el interruptor de la barra de control) para cambiar a **Frases completas**, con la respuesta escrita tal como la dirías. Esto también funciona en modo sigiloso. Las sugerencias que ya están en pantalla conservan el estilo con el que se generaron.

---

## Gestión de la ventana {#window-management}

En modo sigiloso la ventana ignora el ratón, así que moverla, redimensionarla y hacer zoom tienen atajos de teclado. También funcionan fuera del modo sigiloso.

### Colocar la ventana {#positioning-the-window}

Usa una distribución como la del teclado numérico para llevar la ventana a cualquier posición de la pantalla:

![Cuadrícula de colocación de la ventana: distribución del teclado numérico para las zonas de la pantalla](/media/docs/diagrams/window-positioning.svg)

### Ajustar la posición y el tamaño {#fine-tuning-position-and-size}

| Acción                   | Windows                | macOS      |
| ------------------------ | ---------------------- | ---------- |
| Mover la ventana         | `Ctrl+Alt+Shift+Arrow` | `⌃⌥⇧Arrow` |
| Redimensionar la ventana | `Ctrl+Win+Shift+Arrow` | `⌃⌥⌘Arrow` |

---

## Perfil y ajustes {#profile-settings}

Abre **Cuenta** desde la barra de navegación para tu perfil, y **Configuración** para los ajustes de la app.

### Tu perfil {#your-profile}

| Campo            | Descripción                                                                         |
| ---------------- | ----------------------------------------------------------------------------------- |
| Nombre completo  | Tu nombre (obligatorio): se usa como etiqueta del hablante y en las respuestas de la IA |
| Perfil / CV      | Tu currículum, tu biografía o el contenido de tu portafolio (obligatorio)           |
| Contexto         | Descripción del puesto o requisitos del rol para la entrevista (recomendado)        |

![Página de la cuenta: campos de nombre, CV y contexto del puesto](/media/docs/app/account.png)

Esta es la configuración de tu entrevista, no la información general de la cuenta (como tu correo electrónico o tu suscripción): se guarda en tu cuenta, así que al iniciar sesión en otro dispositivo se recuperan automáticamente el mismo nombre completo, el mismo perfil y el mismo contexto.

### Ajustes del dispositivo {#device-settings}

| Ajuste                  | Dónde se configura                   | Descripción                                                      |
| ----------------------- | ------------------------------------ | ---------------------------------------------------------------- |
| Micrófono               | Opciones de audio (icono del micrófono) | El micrófono por el que hablas                                |
| Idioma de la entrevista | Botón de idioma (`EN`, `ES`)         | Idioma de la transcripción, de las sugerencias y del informe exportado |

Los dos se pueden cambiar **mientras hay una sesión en marcha**. El cambio de micrófono es instantáneo y no corta la transcripción; el cambio de idioma reconecta la transcripción y cuesta uno o dos segundos. Consulta [Idioma de la entrevista](#interview-language) para ver qué ocurre en cada mitad.

Si un micrófono que eliges no se puede abrir (desconectado, en uso por otra app o rechazado por los permisos), la sesión sigue con el que ya estaba usando, y la barra de control señala el dispositivo que falló en lugar de dejar que lo deduzcas por el silencio.

### Navegación {#navigation}

La **barra de navegación** a la izquierda de la ventana contiene:

- **Inicio**: inicia una entrevista de práctica o el asistente en directo
- **Cuenta**: tu perfil, más un enlace para cambiar tu contraseña y ver tus pagos en el sitio web
- **Configuración**: idioma de la aplicación, micrófono, idioma de la entrevista, estilo de las sugerencias y ajustes de la ventana
- **Suscripción**: tu plan y los pases que puedes comprar
- **Documentación**: ayuda dentro de la app
- **Tema**: claro, oscuro o según el sistema
- **Tu inicial**: el menú de la cuenta, con el idioma de la aplicación y **Cerrar sesión**

Pulsa `Cmd/Ctrl+K` en cualquier parte de la app para buscar una acción, una página o un ajuste. Nada de esto está disponible mientras hay una entrevista en marcha.

---

## Guardar la entrevista {#saving-the-interview}

La transcripción y las sugerencias solo se conservan en memoria hasta que las guardas. Cuando pulsas **Detener**, la app ofrece guardar la entrevista; también te lo pregunta antes de cualquier cosa que la descartaría: iniciar una sesión nueva, cerrar sesión, cerrar la app, instalar una actualización o abrir tu cuenta en el sitio web. Elige **Guardar como Word** (.docx) o **Guardar como Markdown** (.md); los dos contienen:

- Un resumen de la entrevista generado por IA, con puntos fuertes, puntos débiles, áreas de mejora y próximos pasos recomendados
- La transcripción completa con marcas de tiempo y etiquetas de hablante
- Las sugerencias en directo terminadas, con las preguntas que responden (las sugerencias a petición no se incluyen)

Después eliges dónde guardar el archivo. **Descartar e ir al inicio** descarta la entrevista.

![Al pulsar Detener, la app pregunta si quieres guardar la entrevista en Word o en Markdown](/media/docs/app/save-dialog.png)

![Ejemplo de informe generado en Word](/media/docs/export/example.png)

[Ejemplo de exportación: informe de entrevista generado en Word](/media/docs/export/example.docx)

---

## Planes y pagos {#plans-payments}

Todas las cuentas empiezan con 15 minutos gratis con el modelo Lite. Con una suscripción, el asistente es ilimitado y usa el modelo Max. Tu plan y su fecha de fin, o el tiempo gratis que te queda, se muestran en directo en la barra de título, y en la barra de estado mientras estás en modo sigiloso.

Con la prueba gratis, una sesión necesita al menos un minuto de tiempo gratis para empezar. La app te avisa cuando quedan unos cinco minutos y cuando queda uno, y cuando el tiempo se acaba la sesión se detiene y ofrece guardar la entrevista (en modo sigiloso solo se detiene, y la app te lo pregunta la próxima vez que inicies una sesión). Una [entrevista de práctica](/docs/mock-interview) consume el tiempo gratis de la misma forma.

Para suscribirte:

1. Abre **Suscripción** desde la barra de navegación de la app.
2. Elige **Mensual** ($25), **Trimestral** ($60, $20 al mes) o **Anual** ($180, $15 al mes). El pago se abre en tu cuenta del sitio web, donde confirmas tu cuenta para continuar.
3. Completa el pago en criptomoneda y la suscripción se aplica automáticamente. Los pases nunca se renuevan solos; si compras otro mientras uno está activo, su tiempo se añade después de la fecha de fin actual.

Tu historial de pagos, cualquier pago aún en curso y tu contraseña están en tu [cuenta](/account) del sitio web, que también puedes abrir en cualquier navegador iniciando sesión.

---

## Referencia completa de atajos {#complete-hotkey-reference}

En macOS el modificador base es **Control+Opción** (`⌃⌥`) en lugar de `Ctrl+Shift`, porque allí las combinaciones con `Ctrl+Shift` chocan con atajos del sistema. `⇧` es Mayúsculas y `⌘` es Comando. Todos los atajos `Ctrl+Shift+…` mencionados en el resto de esta página siguen la misma correspondencia.

| Acción                                               | Windows                         | macOS         |
| ---------------------------------------------------- | ------------------------------- | ------------- |
| Detener la sesión y salir del modo sigiloso          | `Ctrl+Shift+Q`                  | `⌃⌥Q`         |
| Activar o desactivar el modo sigiloso                | `Ctrl+Shift+M`                  | `⌃⌥M`         |
| Cambiar la opacidad en modo sigiloso                 | `Ctrl+Shift+N`                  | `⌃⌥N`         |
| Cambiar entre solo pistas y frases completas         | `Ctrl+Shift+F7`                 | `⌃⌥F7`        |
| Colocar la ventana (teclado numérico)                | `Ctrl+Shift+1` – `Ctrl+Shift+9` | `⌃⌥1` – `⌃⌥9` |
| Mover la ventana                                     | `Ctrl+Alt+Shift+Arrow`          | `⌃⌥⇧Arrow`    |
| Redimensionar la ventana                             | `Ctrl+Win+Shift+Arrow`          | `⌃⌥⌘Arrow`    |
| Ampliar, reducir o restablecer el zoom               | `Ctrl+Shift+[=, -, 0]`          | `⌃⌥[=, -, 0]` |
| Desplazar el panel de sugerencias en directo (bajar/subir/final) | `Ctrl+Shift+[J, K, L]`          | `⌃⌥[J, K, L]` |
| Desplazar el panel de sugerencias a petición         | `Ctrl+Shift+[U, I, O]`          | `⌃⌥[U, I, O]` |
| Capturar la pantalla                                 | `Ctrl+Shift+F9`                 | `⌃⌥F9`        |
| Borrar las capturas                                  | `Ctrl+Shift+F10`                | `⌃⌥F10`       |
| Pedir una sugerencia                                 | `Ctrl+Shift+F11`                | `⌃⌥F11`       |
| Capturar si no hay ninguna pendiente y luego pedir   | `Ctrl+Shift+F12`                | `⌃⌥F12`       |
