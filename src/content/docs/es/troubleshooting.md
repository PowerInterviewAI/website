# Solución de problemas {#troubleshooting}

Soluciones a los problemas habituales de Power Interview AI: errores al abrir la app o al iniciar sesión, transcripción ausente o con retraso, sugerencias vacías, capturas en blanco y atajos de teclado.

---

## Instalación e inicio {#installation-startup}

### Windows o macOS bloquea el instalador {#windows-or-macos-blocks-the-installer}

- **«Windows protegió tu PC»**: el instalador de Windows todavía no está firmado digitalmente. Haz clic en **Más información** y luego en **Ejecutar de todas formas**.
- **«La app está dañada» en macOS**: esto afecta a las versiones anteriores a la v1.9.5. Descarga en su lugar el [instalador más reciente](/docs/installation).

### La app no se abre después de instalarla {#the-app-does-not-launch-after-installation}

**Posibles causas y soluciones:**

- **Falta un componente del sistema**: comprueba que usas una versión compatible del sistema operativo (Windows 10/11 o macOS 14.4+).
- **Bloqueo del antivirus**: algunos antivirus ponen en cuarentena los binarios de las apps de escritorio. Añade la carpeta de instalación de Power Interview AI a la lista de exclusiones de tu antivirus y vuelve a intentar abrirla.
- **Instalación dañada**: desinstala la app, elimina los archivos que queden en `%AppData%\power-interview-ai` y vuelve a instalarla.

### La app se abre pero muestra una pantalla en blanco {#the-app-opens-but-shows-a-blank-white-screen}

Normalmente significa que el proceso de renderizado no se cargó.

- Reinicia la app.
- Vuelve a instalarla con el [instalador más reciente](/docs/installation).
- Solo si la ejecutas desde el código: comprueba que el servidor de desarrollo de Vite se inició en el puerto 15173 antes de que Electron intentara conectarse a él, y que tienes Node.js 22.15 o posterior.

---

## Permisos de macOS {#macos-permissions}

### El audio del sistema indica que no se oyó el tono {#system-audio-says-the-tone-was-not-heard}

Cuando haces clic en **Conceder acceso** junto a Audio del sistema, la app reproduce un tono breve y suave y lo escucha. Si no oye nada, macOS no está dejando que la app oiga el sonido de este equipo:

1. Abre **Ajustes del Sistema → Privacidad y seguridad → Grabación de pantalla y audio del sistema** y activa **Power Interview AI**.
2. Vuelve a la app y haz clic en **Comprobar de nuevo**.
3. Si sigue sin oírse, cierra la app, ábrela de nuevo y vuelve a iniciar la sesión.

Puedes empezar sin él, pero quizá no se oiga al entrevistador.

### La grabación de pantalla deja de funcionar tras actualizar la app en macOS {#screen-recording-stops-working-after-updating-the-app-on-macos}

Esto afecta a las actualizaciones desde una versión anterior a la v1.9.5. Esas compilaciones se firmaban cada una por separado, así que macOS trata la app actualizada como una app distinta a efectos de permisos: el permiso de **Grabación de pantalla** de la versión anterior ya no se aplica a la nueva, y la app muestra un diálogo **Permisos necesarios** con la grabación de pantalla marcada como denegada.

![Diálogo Permisos necesarios con el acceso a la grabación de pantalla denegado](/media/docs/macos/permission-issue.png)

Volver a abrir **Ajustes del Sistema** y reactivar la entrada existente no basta: macOS sigue asociando esa entrada a la compilación anterior. Tienes que eliminar la entrada antigua y añadir de nuevo la app actualizada:

1. Abre **Ajustes del Sistema → Privacidad y seguridad → Grabación de pantalla y audio del sistema**.
2. Selecciona la entrada existente de **Power Interview AI** y haz clic en el botón **-** para eliminarla.

   ![Eliminar la entrada antigua de Power Interview AI de Grabación de pantalla y audio del sistema](/media/docs/macos/remove-old-app.png)

3. Haz clic en el botón **+** para volver a añadir la app.

   ![Hacer clic en el botón + para volver a añadir la app](/media/docs/macos/add-new-app-1.png)

4. En el selector de archivos, ve a **Aplicaciones**, selecciona **Power Interview AI** y haz clic en **Abrir**.

   ![Seleccionar Power Interview AI en la carpeta Aplicaciones](/media/docs/macos/add-new-app-2.png)

5. Reinicia Power Interview AI. El permiso de grabación de pantalla debería aparecer ahora como concedido.

---

## Autenticación {#authentication}

### No puedo iniciar sesión: error «Correo electrónico o contraseña incorrectos» {#cannot-log-in---incorrect-email-or-password-error}

- Comprueba que tu correo electrónico y tu contraseña son correctos en [powerinterviewai.com](https://www.powerinterviewai.com/).
- Si has cambiado o restablecido la contraseña hace poco, usa la nueva. Si la has olvidado, usa **¿Olvidaste tu contraseña?** en la pantalla de inicio de sesión.
- Comprueba que tu conexión a internet funciona.

### La sesión caduca justo después de iniciarla {#session-expires-immediately-after-login}

- Cambiar o restablecer la contraseña, en la app o en el sitio web, cierra tu sesión en todos los dispositivos. Vuelve a iniciar sesión con la nueva contraseña.
- Si sigue ocurriendo, contacta con soporte mediante los enlaces del final de esta página.

---

## Conexión con el backend y los servicios {#backend-service-connectivity}

### No se puede conectar con los servicios del backend {#cannot-connect-to-the-backend-services}

La app comprueba la conexión con los servicios del backend al arrancar y periódicamente durante una sesión. Si un servicio no está accesible, la función correspondiente (transcripción, sugerencias de IA) no funcionará.

**Pasos para diagnosticarlo:**

1. Comprueba tu conexión a internet.
2. Visita [powerinterviewai.com](https://www.powerinterviewai.com/) en un navegador para confirmar que el servicio no está en mantenimiento.
3. Comprueba si un cortafuegos o una VPN bloquea las conexiones WebSocket salientes (la app se conecta por HTTPS, puerto 443).
4. Desactiva tu VPN temporalmente y vuelve a intentarlo.

---

## Transcripción {#transcription}

### No aparece ninguna transcripción {#no-transcription-appearing-at-all}

1. Confirma que la sesión está **en marcha**: la barra de control muestra **Detener** y un indicador verde **Escuchando**.
2. Abre **Opciones de audio** desde la barra de control (icono del micrófono) y comprueba que está seleccionado el micrófono por el que hablas.

   ![Opciones de audio: comprueba que está seleccionado el micrófono correcto](/media/docs/app/audio-options.png)

3. Habla y mira el medidor junto a **Escuchando**: debería moverse con tu voz. Tus propias palabras no se muestran durante una sesión, solo en el informe guardado; lo que aparece en pantalla es lo que dice el entrevistador.
4. Comprueba que el backend está accesible: la transcripción se procesa en el backend. Prueba a visitar [powerinterviewai.com](https://www.powerinterviewai.com/) para descartar una caída del servicio.
5. Reinicia la sesión.

### Solo se transcribe tu voz (no la del entrevistador) {#only-your-voice-is-being-transcribed-not-the-interviewers}

La pantalla de espera te avisa cuando pasa esto: «Te oímos a ti, pero todavía no al entrevistador». La voz del entrevistador se capta mediante la captura del audio del sistema: todo lo que reproduce este equipo se capta automáticamente. Si el canal del entrevistador está en silencio:

1. Asegúrate de que la llamada suena en este equipo y por su dispositivo de reproducción predeterminado, no en un teléfono ni en otro dispositivo.
2. Revisa el mezclador de volumen del sistema: el nivel de audio de la app de videollamada no debería estar silenciado ni a cero.
3. En macOS, comprueba que **Power Interview AI** está activado en **Ajustes del Sistema → Privacidad y seguridad → Grabación de pantalla y audio del sistema**.
4. Reinicia la sesión cuando puedas oír la llamada.

### La transcripción es imprecisa o confusa {#transcription-is-inaccurate-or-garbled}

- Busca un entorno más silencioso o usa un micrófono mejor.
- No hables demasiado rápido; un ritmo natural mejora mucho la precisión del reconocimiento de voz.
- Comprueba si tu micrófono capta fuentes de ruido de fondo (ventiladores, aire acondicionado, teclado). Usa un micrófono direccional o con cancelación de ruido.

### La transcripción tiene mucho retraso {#transcription-has-significant-delay}

- Un breve retraso (de 1 a 3 segundos) es normal en el reconocimiento de voz en tiempo real. Los retrasos más largos indican un problema de red.
- Comprueba tu ancho de banda de subida. La transcripción envía datos de audio al backend de forma continua.
- Si usas una VPN, prueba a desactivarla o a cambiar a un servidor VPN con menos latencia.

### El botón de idioma está en rojo y dice «Solo sugerencias» {#the-language-button-is-red-and-says-suggestions-only}

Cambiaste el idioma de la entrevista durante la sesión y solo se aplicó la mitad del cambio: las sugerencias se generan en el nuevo idioma, pero la transcripción todavía no se ha reconectado en él. La app sigue reintentándolo.

El ajuste en sí está guardado, así que:

1. Espera un momento y comprueba tu conexión.
2. Si no vuelve, pulsa **Detener**, guarda la entrevista si quieres conservarla e inicia de nuevo el asistente en directo. La siguiente sesión abre los dos canales de audio en el idioma guardado, y el aviso desaparece.

El ajuste se mantiene a propósito en lugar de revertirse si algo falla. Revertirlo te dejaría sin forma de llegar al idioma que elegiste.

### Mi transcripción está en un idioma y mis respuestas en otro {#my-transcript-is-in-one-language-and-my-answers-are-in-another}

Misma causa que arriba: consulta la entrada anterior. Es lo que te indica el botón de idioma en rojo, y detener e iniciar de nuevo el asistente lo resuelve.

### Cambié de micrófono en plena entrevista y no cambió nada {#i-switched-microphone-mid-interview-and-nothing-changed}

Si el dispositivo que elegiste no se pudo abrir (desconectado, en uso por otra aplicación o bloqueado por los permisos), la sesión sigue a propósito con el micrófono que ya estaba usando en lugar de quedarse sin audio. La barra de control señala el dispositivo que falló, y el diálogo Opciones de audio lo nombra.

1. Comprueba que el dispositivo está conectado y que no lo está usando otra app de llamadas.
2. En macOS, confirma que la app sigue teniendo permiso de micrófono (consulta **Permisos de macOS** más arriba).
3. Vuelve a elegir el dispositivo cuando esté libre.

---

## Sugerencias de IA {#ai-suggestions}

### No se genera ninguna sugerencia de respuesta {#no-reply-suggestions-are-generated}

- En Windows 10 o en un Mac, comprueba si el entrevistador suena por los altavoces. Tu micrófono también puede oírlo, y la app puede tomar su pregunta por tus propias palabras y no responderla. Baja el volumen o escucha con auriculares. En Windows 11 la app elimina su voz de tu micrófono.
- Una pregunta formulada mientras hablas se responde cuando haces una pausa. Si pasas a responderla tú mismo, la sugerencia se descarta.
- Pulsa `Ctrl+Shift+F11` para pedir tú mismo una sugerencia en cualquier momento.
- Confirma que el backend está accesible (consulta [No se puede conectar con los servicios del backend](#cannot-connect-to-the-backend-services)).
- Comprueba que la sesión está activa y que la transcripción funciona. Las sugerencias necesitan datos de la conversación.

### Las sugerencias son genéricas y no encajan con la entrevista {#suggestions-are-generic-and-not-relevant-to-the-interview}

- Puede que tu campo **Perfil** tenga muy poca información. Añade más detalle sobre tu experiencia, tu trayectoria y tus habilidades.
- Puede que tu campo **Contexto** no corresponda a la entrevista actual. Actualízalo con la descripción real del puesto antes de que empiece la entrevista.
- Si te entrevistas para un puesto técnico, incluye las tecnologías concretas en el campo de contexto.

### Las sugerencias se cortan a mitad de frase {#suggestions-are-cut-off-mid-sentence}

- Puede pasar cuando la sesión se detiene mientras llega una sugerencia. Reinicia la sesión; la siguiente pregunta del entrevistador recibe una sugerencia nueva.
- Si se cae la conexión, se conserva el texto que llegó y se muestra el error debajo. Comprueba tu conexión y pulsa `Ctrl+Shift+F11` para volver a preguntar.

---

## Sugerencias de código {#code-suggestions}

### La captura de pantalla sale en blanco o en negro {#screenshot-capture-produces-a-blank-or-black-image}

- Algunas aplicaciones usan aceleración por hardware, lo que impide la captura de pantalla por software.
  - En Chrome/Edge: desactiva la aceleración gráfica (por hardware) en los ajustes de Sistema del navegador y reinícialo.
  - En otras apps: prueba primero a hacer una captura con la herramienta de capturas de tu sistema operativo para confirmar que el problema es de esa aplicación.
- Comprueba que la ventana que quieres capturar no está minimizada cuando pulsas `Ctrl+Shift+F9`.

### La sugerencia de código es incorrecta o no responde al problema {#code-suggestion-is-incorrect-or-does-not-address-the-problem}

- Haz más capturas que incluyan casos límite, restricciones o ejemplos de entrada y salida (`Ctrl+Shift+F9` para cada una).
- Borra el conjunto de capturas anterior (`Ctrl+Shift+F10`) antes de capturar imágenes de un problema nuevo.
- Amplía la parte relevante del problema antes de capturarla para que el modelo reciba el texto con más resolución.

---

## Atajos de teclado {#hotkeys}

Los atajos de esta página están escritos en su forma de Windows. En macOS el modificador base es **Control+Opción** (`⌃⌥`) en lugar de `Ctrl+Shift`, así que `Ctrl+Shift+Q` es `⌃⌥Q`, y así sucesivamente. Consulta la [referencia completa de atajos](/docs/live-interview) para ver las dos columnas lado a lado.

### Los atajos no funcionan {#hotkeys-are-not-working}

- Power Interview AI registra los atajos globales mediante Electron. Puede que otra aplicación ya esté usando la misma combinación de teclas.
  - Busca aplicaciones en conflicto: grabadoras de pantalla, superposiciones de juegos y otras herramientas de productividad.
  - Cierra las apps que puedan entrar en conflicto y comprueba si los atajos se registran.
- Reinicia Power Interview AI para volver a registrar los atajos.

### Al pulsar `Ctrl+Shift+Q` se cierra la pestaña del navegador en lugar del asistente {#pressing-ctrlshiftq-closes-the-browser-tab-instead-of-the-assistant}

- Este atajo solo funciona bien cuando Power Interview AI ha conseguido registrar su atajo global. Si no está registrado (por un conflicto), el sistema operativo o la app en primer plano pueden interpretar la combinación de teclas.
- Usa el botón Detener de la interfaz como alternativa.

---

## Gestión de la ventana {#window-management}

### La ventana de la app quedó fuera de la pantalla y no la encuentro {#the-app-window-went-off-screen-and-cannot-be-found}

Usa los atajos de colocación de la ventana para recuperarla:

- `Ctrl+Shift+5`: centro de la pantalla
- `Ctrl+Shift+1`: esquina inferior izquierda

Si la ventana sigue sin verse, o se minimizó en modo sigiloso (que no tiene botón en la barra de tareas), abre Power Interview AI de nuevo: no se inicia una segunda copia, se recupera la ventana existente.

---

## Datos y privacidad {#data-privacy}

### Quiero borrar los datos de la sesión (transcripciones y sugerencias) {#i-want-to-clear-session-data-transcripts-and-suggestions}

Las transcripciones y las sugerencias solo se conservan en memoria y nunca se escriben en el disco salvo que las guardes. Pulsa **Detener** y elige **Descartar e ir al inicio** en el aviso para guardar, y se borran. Tu perfil, tus credenciales y tu configuración no se ven afectados.

### Quiero cerrar sesión y eliminar los datos de mi cuenta {#i-want-to-sign-out-and-remove-my-account-data}

Abre el menú de la cuenta (tu inicial, en la parte inferior de la barra de navegación, o ☰ en la barra de título) y selecciona **Cerrar sesión**. Los datos locales, como los tokens de sesión y los ajustes del dispositivo, los gestiona Electron Store en la carpeta de tu perfil de usuario (`%AppData%\power-interview-ai` en Windows, `~/Library/Application Support/power-interview-ai` en macOS). Puedes eliminar esta carpeta manualmente después de cerrar sesión para borrar todos los datos guardados localmente. La configuración de tu entrevista (nombre completo, perfil/CV, contexto) se guarda en tu cuenta y no en esa carpeta, así que se recuperará la próxima vez que inicies sesión.

### La app me cierra la sesión automáticamente {#the-app-is-logging-me-out-automatically}

Una sesión caduca tras siete días sin uso, y cambiar o restablecer la contraseña cierra la sesión en todos los dispositivos. Vuelve a iniciar sesión.

---

## Más ayuda {#getting-further-help}

Si nada de lo anterior resuelve tu problema:

- **Correo electrónico**: [support@powerinterviewai.com](mailto:support@powerinterviewai.com)
- **Discord**: [discord.gg/TJJp5azK7Z](https://discord.gg/TJJp5azK7Z)
- **Telegram**: [t.me/power_interview_ai](https://t.me/power_interview_ai)
- **GitHub Issues**: abre una incidencia en [github.com/PowerInterviewAI/client-app](https://github.com/PowerInterviewAI/client-app)

Cuando informes de un error, incluye:

- Tu sistema operativo y su versión
- La versión de Power Interview AI (aparece en la parte superior de la página **Documentación** de la app)
- Una descripción de lo que esperabas y de lo que ocurrió
- Los pasos para reproducir el problema
