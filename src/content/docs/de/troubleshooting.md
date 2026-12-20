# Fehlerbehebung {#troubleshooting}

Lösungen für häufige Probleme mit Power Interview AI: Fehler beim Start und bei der Anmeldung, fehlende oder verzögerte Transkription, leere Vorschläge, leere Screenshots und Tastenkürzel.

---

## Installation und Start {#installation-startup}

### Windows oder macOS blockiert das Installationsprogramm {#windows-or-macos-blocks-the-installer}

- **„Der Computer wurde durch Windows geschützt“**: Das Windows-Installationsprogramm ist noch nicht codesigniert. Klicke auf **Weitere Informationen** und dann auf **Trotzdem ausführen**.
- **„App ist beschädigt“ unter macOS**: Das betrifft Versionen vor v1.9.5. Lade stattdessen das [neueste Installationsprogramm](/docs/installation) herunter.

### Die App startet nach der Installation nicht {#the-app-does-not-launch-after-installation}

**Mögliche Ursachen und Lösungen:**

- **Fehlende Laufzeitumgebung**: Stell sicher, dass du eine unterstützte Betriebssystemversion nutzt (Windows 10/11 oder macOS 14.4+).
- **Antivirenprogramm blockiert**: Manche Antivirenprogramme stellen Programmdateien von Desktop-Apps unter Quarantäne. Füge den Installationsordner von Power Interview AI zur Ausnahmeliste deines Antivirenprogramms hinzu und starte die App erneut.
- **Beschädigte Installation**: Deinstalliere die App, lösche übrig gebliebene Dateien aus `%AppData%\power-interview-ai` und installiere sie neu.

### Die App öffnet sich, zeigt aber einen leeren weißen Bildschirm {#the-app-opens-but-shows-a-blank-white-screen}

Das bedeutet meist, dass der Renderer-Prozess nicht geladen werden konnte.

- Starte die App neu.
- Installiere sie mit dem [neuesten Installationsprogramm](/docs/installation) neu.
- Nur wenn du aus dem Quellcode startest: Prüfe, ob der Vite-Entwicklungsserver auf Port 15173 gestartet ist, bevor Electron sich mit ihm verbinden wollte, und ob du Node.js 22.15 oder neuer hast.

---

## macOS-Berechtigungen {#macos-permissions}

### Systemaudio meldet, dass der Ton nicht zu hören war {#system-audio-says-the-tone-was-not-heard}

Wenn du neben Systemaudio auf **Zugriff erlauben** klickst, spielt die App einen kurzen, leisen Ton ab und hört darauf. Hört sie nichts, lässt macOS die App den Ton dieses Computers nicht hören:

1. Öffne **Systemeinstellungen → Datenschutz & Sicherheit → Bildschirm- & Systemaudioaufnahme** und schalte **Power Interview AI** ein.
2. Geh zurück zur App und klicke auf **Erneut prüfen**.
3. Ist der Ton immer noch nicht zu hören, beende die App, öffne sie erneut und starte die Sitzung noch einmal.

Du kannst auch ohne diese Berechtigung starten, aber der Interviewer ist dann vielleicht nicht zu hören.

### Bildschirmaufnahme funktioniert nach einem Update der App unter macOS nicht mehr {#screen-recording-stops-working-after-updating-the-app-on-macos}

Das betrifft Updates von einer Version vor v1.9.5. Diese Builds wurden jeweils unabhängig signiert, deshalb behandelt macOS die aktualisierte App für Berechtigungen als andere App: Die Freigabe für **Bildschirmaufnahme** der alten Version gilt nicht mehr für die neue, und die App zeigt den Dialog **Berechtigungen erforderlich** mit Bildschirmaufnahme als verweigert.

![Dialog „Berechtigungen erforderlich“ mit verweigertem Zugriff auf die Bildschirmaufnahme](/media/docs/macos/permission-issue.png)

**Systemeinstellungen** erneut zu öffnen und den vorhandenen Eintrag wieder einzuschalten, reicht nicht: macOS verknüpft diesen Eintrag weiterhin mit dem alten Build. Du musst den alten Eintrag entfernen und die aktualisierte App neu hinzufügen:

1. Öffne **Systemeinstellungen → Datenschutz & Sicherheit → Bildschirm- & Systemaudioaufnahme**.
2. Wähle den vorhandenen Eintrag **Power Interview AI** aus und klicke auf die Schaltfläche **-**, um ihn zu entfernen.

   ![Den alten Eintrag von Power Interview AI aus Bildschirm- & Systemaudioaufnahme entfernen](/media/docs/macos/remove-old-app.png)

3. Klicke auf die Schaltfläche **+**, um die App wieder hinzuzufügen.

   ![Auf die Schaltfläche + klicken, um die App wieder hinzuzufügen](/media/docs/macos/add-new-app-1.png)

4. Geh in der Dateiauswahl zu **Programme**, wähle **Power Interview AI** aus und klicke auf **Öffnen**.

   ![Power Interview AI im Ordner Programme auswählen](/media/docs/macos/add-new-app-2.png)

5. Starte Power Interview AI neu. Die Berechtigung für Bildschirmaufnahme sollte jetzt als erlaubt angezeigt werden.

---

## Anmeldung {#authentication}

### Anmeldung nicht möglich - Fehler „E-Mail-Adresse oder Passwort ist falsch“ {#cannot-log-in---incorrect-email-or-password-error}

- Prüfe auf [powerinterviewai.com](https://www.powerinterviewai.com/), ob E-Mail und Passwort stimmen.
- Hast du dein Passwort kürzlich geändert oder zurückgesetzt, nutze das neue. Hast du es vergessen, nutze **Passwort vergessen?** auf dem Anmeldebildschirm.
- Prüfe, ob deine Internetverbindung steht.

### Die Sitzung läuft direkt nach der Anmeldung ab {#session-expires-immediately-after-login}

- Wenn du dein Passwort änderst oder zurücksetzt, in der App oder auf der Website, wirst du auf allen Geräten abgemeldet. Melde dich mit dem neuen Passwort erneut an.
- Passiert es immer wieder, wende dich über die Links am Ende dieser Seite an den Support.

---

## Verbindung zu Backend und Diensten {#backend-service-connectivity}

### Keine Verbindung zu den Backend-Diensten {#cannot-connect-to-the-backend-services}

Die App prüft die Verbindung zu den Backend-Diensten beim Start und regelmäßig während einer Sitzung. Ist ein Dienst nicht erreichbar, funktioniert die betroffene Funktion (Transkription, KI-Vorschläge) nicht.

**Schritte zur Diagnose:**

1. Prüfe deine Internetverbindung.
2. Öffne [powerinterviewai.com](https://www.powerinterviewai.com/) in einem Browser, um sicherzugehen, dass der Dienst nicht gerade gewartet wird.
3. Prüfe, ob eine Firewall oder ein VPN ausgehende WebSocket-Verbindungen blockiert (die App verbindet sich über HTTPS, Port 443).
4. Deaktiviere dein VPN vorübergehend und versuch es erneut.

---

## Transkription {#transcription}

### Es erscheint überhaupt keine Transkription {#no-transcription-appearing-at-all}

1. Prüfe, ob die Sitzung **läuft**: Die Steuerleiste zeigt **Stopp** und eine grüne Anzeige **Hört zu**.
2. Öffne in der Steuerleiste **Audio-Optionen** (Mikrofonsymbol) und prüfe, ob das Mikrofon ausgewählt ist, in das du sprichst.

   ![Audio-Optionen - prüfen, ob das richtige Mikrofon ausgewählt ist](/media/docs/app/audio-options.png)

3. Sprich und beobachte den Pegel neben **Hört zu**: Er sollte sich mit deiner Stimme bewegen. Deine eigenen Worte werden während einer Sitzung nicht angezeigt, nur im gespeicherten Bericht; was auf dem Bildschirm erscheint, ist das, was der Interviewer sagt.
4. Stell sicher, dass das Backend erreichbar ist - die Transkription wird im Backend verarbeitet. Öffne [powerinterviewai.com](https://www.powerinterviewai.com/), um einen Ausfall des Dienstes auszuschließen.
5. Starte die Sitzung neu.

### Nur deine Stimme wird transkribiert (nicht die des Interviewers) {#only-your-voice-is-being-transcribed-not-the-interviewers}

Der Warte-Bildschirm sagt dir, wenn das passiert: „Wir hören dich, aber den Interviewer noch nicht.“ Die Stimme des Interviewers wird über den Systemton-Loopback aufgenommen - alles, was dieser Computer abspielt, wird automatisch erfasst. Ist der Kanal des Interviewers still:

1. Stell sicher, dass das Gespräch auf diesem Computer läuft, über sein Standard-Wiedergabegerät, nicht auf einem Handy oder einem zweiten Gerät.
2. Prüfe den Lautstärkemixer deines Systems: Der Ton der Videocall-App sollte nicht stummgeschaltet oder auf null sein.
3. Prüfe unter macOS, ob **Power Interview AI** unter **Systemeinstellungen → Datenschutz & Sicherheit → Bildschirm- & Systemaudioaufnahme** eingeschaltet ist.
4. Starte die Sitzung neu, sobald du das Gespräch hörst.

### Die Transkription ist ungenau oder verstümmelt {#transcription-is-inaccurate-or-garbled}

- Geh in eine ruhigere Umgebung oder nutze ein besseres Mikrofon.
- Sprich nicht zu schnell; ein natürliches Tempo verbessert die Genauigkeit der Spracherkennung deutlich.
- Prüfe, ob dein Mikrofon Hintergrundgeräusche (Lüfter, Klimaanlage, Tastatur) aufnimmt. Nutze ein Richtmikrofon oder ein Mikrofon mit Geräuschunterdrückung.

### Die Transkription ist deutlich verzögert {#transcription-has-significant-delay}

- Eine kurze Verzögerung (1 bis 3 Sekunden) ist bei gestreamter Spracherkennung normal. Längere Verzögerungen deuten auf ein Netzwerkproblem hin.
- Prüfe deine Upload-Bandbreite. Der Transkriptionsstream sendet ununterbrochen Audiodaten an das Backend.
- Wenn du ein VPN nutzt, deaktiviere es probeweise oder wechsle zu einem VPN-Server mit geringerer Latenz.

### Die Sprach-Schaltfläche ist rot und zeigt „Nur Vorschläge“ {#the-language-button-is-red-and-says-suggestions-only}

Du hast die Interviewsprache mitten in der Sitzung geändert, und nur die Hälfte wurde übernommen: Vorschläge werden in der neuen Sprache erzeugt, aber die Transkription hat sich noch nicht in der neuen Sprache neu verbunden. Die App versucht es weiter.

Die Einstellung selbst ist gespeichert, also:

1. Warte einen Moment und prüfe deine Verbindung.
2. Kommt sie nicht zurück, drücke **Stopp**, speichere das Interview, wenn du es behalten willst, und starte den Live-Assistenten erneut. Die nächste Sitzung öffnet beide Audiokanäle in der gespeicherten Sprache, und die Warnung verschwindet.

Die Einstellung wird bei einem Fehler bewusst beibehalten statt zurückgesetzt. Ein Zurücksetzen würde dir keinen Weg zu der Sprache lassen, die du gewählt hast.

### Mein Transkript ist in einer Sprache und meine Antworten in einer anderen {#my-transcript-is-in-one-language-and-my-answers-are-in-another}

Gleiche Ursache wie oben - siehe den vorherigen Eintrag. Genau das sagt dir die rote Sprach-Schaltfläche, und Stoppen und erneutes Starten des Assistenten behebt es.

### Ich habe mitten im Interview das Mikrofon gewechselt, und nichts hat sich geändert {#i-switched-microphone-mid-interview-and-nothing-changed}

Ließ sich das gewählte Gerät nicht öffnen - abgezogen, von einer anderen Anwendung belegt oder durch Berechtigungen blockiert -, bleibt die Sitzung bewusst bei dem Mikrofon, das sie schon genutzt hat, statt ganz ohne Ton dazustehen. Die Steuerleiste markiert das Gerät, das nicht funktioniert hat, und der Dialog Audio-Optionen nennt es.

1. Prüfe, ob das Gerät angeschlossen ist und nicht von einer anderen Call-App genutzt wird.
2. Prüfe unter macOS, ob die App noch die Berechtigung für das Mikrofon hat (siehe **macOS-Berechtigungen** oben).
3. Wähle das Gerät erneut, sobald es frei ist.

---

## KI-Vorschläge {#ai-suggestions}

### Es werden keine Antwortvorschläge erzeugt {#no-reply-suggestions-are-generated}

- Prüfe unter Windows 10 oder auf einem Mac, ob du den Interviewer über Lautsprecher hörst. Dein Mikrofon kann ihn dann auch hören, und die App kann seine Frage für deine eigenen Worte halten und sie nicht beantworten. Dreh die Lautstärke herunter oder hör über Kopfhörer. Unter Windows 11 entfernt die App seine Stimme aus deinem Mikrofon.
- Eine Frage, die gestellt wird, während du sprichst, wird beantwortet, sobald du eine Pause machst. Beantwortest du sie dann selbst, wird der Vorschlag verworfen.
- Drücke `Ctrl+Shift+F11`, um jederzeit selbst einen Vorschlag abzurufen.
- Prüfe, ob das Backend erreichbar ist (siehe [Keine Verbindung zu den Backend-Diensten](#cannot-connect-to-the-backend-services)).
- Stell sicher, dass die Sitzung aktiv ist und die Transkription läuft. Vorschläge brauchen Gesprächsdaten.

### Die Vorschläge sind allgemein und passen nicht zum Interview {#suggestions-are-generic-and-not-relevant-to-the-interview}

- Dein Feld **Profil** ist vielleicht zu knapp. Ergänze mehr Details zu deiner Erfahrung, deinem beruflichen Werdegang und deinen Fähigkeiten.
- Dein Feld **Kontext** passt vielleicht nicht zum aktuellen Interview. Aktualisiere es vor Beginn des Interviews mit der tatsächlichen Stellenbeschreibung.
- Bewirbst du dich auf eine technische Rolle, nimm den konkreten Tech-Stack in das Feld Kontext auf.

### Vorschläge brechen mitten im Satz ab {#suggestions-are-cut-off-mid-sentence}

- Das kann passieren, wenn die Sitzung während des Streamings gestoppt wird. Starte die Sitzung neu; die nächste Frage des Interviewers bekommt einen neuen Vorschlag.
- Bei einer abgebrochenen Verbindung bleibt der bereits angekommene Text stehen, und der Fehler wird darunter angezeigt. Prüfe deine Verbindung und drücke dann `Ctrl+Shift+F11`, um erneut zu fragen.

---

## Codevorschläge {#code-suggestions}

### Die Bildschirmaufnahme liefert ein leeres oder schwarzes Bild {#screenshot-capture-produces-a-blank-or-black-image}

- Manche Anwendungen nutzen Hardwarebeschleunigung, die eine Bildschirmaufnahme per Software verhindert.
  - In Chrome/Edge: Schalte in den Browsereinstellungen unter „System“ die Grafikbeschleunigung (Hardwarebeschleunigung) aus und starte den Browser neu.
  - Bei anderen Apps: Mach zuerst einen Screenshot mit dem Screenshot-Werkzeug deines Betriebssystems, um zu prüfen, ob das Problem an der Anwendung liegt.
- Stell sicher, dass das Zielfenster nicht minimiert ist, wenn du `Ctrl+Shift+F9` drückst.

### Der Codevorschlag ist falsch oder geht an der Aufgabe vorbei {#code-suggestion-is-incorrect-or-does-not-address-the-problem}

- Erstelle zusätzliche Screenshots von Grenzfällen, Randbedingungen oder Beispiel-Ein- und -Ausgaben (`Ctrl+Shift+F9` für jeden).
- Lösche die vorherigen Screenshots (`Ctrl+Shift+F10`), bevor du Screenshots für eine neue Aufgabe erstellst.
- Zoome vor dem Screenshot auf den relevanten Teil der Aufgabe, damit das Modell Text in höherer Auflösung bekommt.

---

## Tastenkürzel {#hotkeys}

Die Tastenkürzel auf dieser Seite sind in ihrer Windows-Form geschrieben. Unter macOS ist der Grundmodifikator **Control+Option** (`⌃⌥`) statt `Ctrl+Shift`, aus `Ctrl+Shift+Q` wird also `⌃⌥Q` und so weiter. Beide Spalten nebeneinander findest du in der [vollständigen Übersicht der Tastenkürzel](/docs/live-interview).

### Tastenkürzel funktionieren nicht {#hotkeys-are-not-working}

- Power Interview AI registriert globale Tastenkürzel über Electron. Eine andere Anwendung nutzt vielleicht schon dieselbe Tastenkombination.
  - Prüfe, ob Anwendungen in Konflikt stehen: Bildschirmrekorder, Spiel-Overlays, andere Produktivitätstools.
  - Beende Programme, die infrage kommen, und teste, ob die Tastenkürzel dann registriert werden.
- Starte Power Interview AI neu, um die Tastenkürzel neu zu registrieren.

### `Ctrl+Shift+Q` schließt den Browser-Tab statt des Assistenten {#pressing-ctrlshiftq-closes-the-browser-tab-instead-of-the-assistant}

- Dieses Tastenkürzel funktioniert nur richtig, wenn Power Interview AI sein globales Tastenkürzel erfolgreich registriert hat. Ist es (wegen eines Konflikts) nicht registriert, kann das Betriebssystem oder die App im Vordergrund die Tastenkombination stattdessen verarbeiten.
- Nutze als Ausweichlösung die Schaltfläche Stopp in der Oberfläche.

---

## Fensterverwaltung {#window-management}

### Das App-Fenster ist aus dem Bildschirm verschwunden und nicht mehr zu finden {#the-app-window-went-off-screen-and-cannot-be-found}

Hol es mit den Tastenkürzeln zur Fensterpositionierung zurück:

- `Ctrl+Shift+5` - Bildschirmmitte
- `Ctrl+Shift+1` - Ecke unten links

Ist das Fenster immer noch nicht zu sehen oder wurde es im Tarnmodus minimiert (der keine Taskleisten-Schaltfläche hat), starte Power Interview AI erneut: Es öffnet keine zweite Kopie, sondern holt das vorhandene Fenster zurück.

---

## Daten und Datenschutz {#data-privacy}

### Ich möchte die Sitzungsdaten löschen (Transkripte und Vorschläge) {#i-want-to-clear-session-data-transcripts-and-suggestions}

Transkripte und Vorschläge liegen nur im Arbeitsspeicher und werden nie auf die Festplatte geschrieben, außer du speicherst sie. Drücke **Stopp** und wähle im Speicherdialog **Verwerfen und zur Startseite**, dann sind sie gelöscht. Dein Profil, deine Zugangsdaten und deine Konfiguration sind davon nicht betroffen.

### Ich möchte mich abmelden und meine Kontodaten entfernen {#i-want-to-sign-out-and-remove-my-account-data}

Öffne das Kontomenü (dein Anfangsbuchstabe unten in der Navigationsleiste oder ☰ in der Titelleiste) und wähle **Abmelden**. Lokale Daten wie Sitzungstoken und Geräteeinstellungen verwaltet Electron Store in deinem Benutzerprofilordner (`%AppData%\power-interview-ai` unter Windows, `~/Library/Application Support/power-interview-ai` unter macOS). Du kannst diesen Ordner nach dem Abmelden von Hand löschen, um alle lokal gespeicherten Daten zu entfernen. Deine Interviewkonfiguration (vollständiger Name, Profil/Lebenslauf, Kontext) ist in deinem Konto gespeichert und nicht in diesem Ordner, sie wird also bei der nächsten Anmeldung wiederhergestellt.

### Die App meldet mich automatisch ab {#the-app-is-logging-me-out-automatically}

Eine Sitzung läuft nach sieben Tagen ohne Nutzung ab, und wenn du dein Passwort änderst oder zurücksetzt, werden alle Geräte abgemeldet. Melde dich erneut an.

---

## Weitere Hilfe {#getting-further-help}

Wenn nichts davon dein Problem löst:

- **E-Mail**: [support@powerinterviewai.com](mailto:support@powerinterviewai.com)
- **Discord**: [discord.gg/TJJp5azK7Z](https://discord.gg/TJJp5azK7Z)
- **Telegram**: [t.me/power_interview_ai](https://t.me/power_interview_ai)
- **GitHub Issues**: Eröffne ein Issue unter [github.com/PowerInterviewAI/client-app](https://github.com/PowerInterviewAI/client-app)

Wenn du einen Fehler meldest, gib Folgendes an:

- Dein Betriebssystem und seine Version
- Die Version von Power Interview AI (oben auf der Seite **Dokumentation** in der App angezeigt)
- Eine Beschreibung dessen, was du erwartet hast und was passiert ist
- Schritte, um das Problem nachzustellen
