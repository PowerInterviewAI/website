# Einführung {#introduction}

Power Interview AI ist ein KI-Interviewcoach für den Desktop: gesprochene Probeinterviews mit bewertetem Bericht, danach Live-Transkription und Vorschläge im echten Gespräch.

Die App läuft unter Windows und macOS neben Google Meet, Zoom, Microsoft Teams und anderen Meeting-Apps, braucht weder Browsererweiterung noch Meeting-Bot und speichert nach dem Gespräch strukturierte Notizen.

![Power Interview AI während einer Beispiel-Live-Sitzung](/media/demos/live-call.webp)

---

## Was die App macht {#what-it-does}

**Vor dem Interview** führt sie ein Probeinterview mit dir. Ein KI-Interviewer stellt seine Fragen laut, hört zu, während du in dein Mikrofon antwortest, hakt nach, wenn eine Antwort etwas offenlässt, und gibt dir einen Bericht mit einer Bewertung jeder Antwort, jeweils mit einer stärkeren Version.

**Während des Interviews** hört sie dem Gespräch zu, transkribiert es in Echtzeit und schlägt kurze Stichpunkte vor, die aus deinem Profil stammen - deinem Namen, deinem Lebenslauf und der Stellenbeschreibung. In technischen Runden, die KI-Tools erlauben, kann sie außerdem eine Coding-Aufgabe von einem Screenshot lesen und eine Lösung vorschlagen.

Beide Phasen nutzen dasselbe Profil. So drehen sich die Fragen, mit denen du übst, und die Vorschläge, die du im Gespräch siehst, um genau die Rolle, für die du dich bewirbst.

Das Modell wird für dich bereitgestellt - nichts zu verbinden oder einzurichten. Neue Konten nutzen in ihren 15 Gratisminuten das Lite-Modell, und ein Abonnement bringt dich zum Max-Modell mit unbegrenzter Interviewzeit und praktisch ohne Ratenlimit.

---

## Kernfunktionen {#core-features}

### Probeinterview {#mock-interview}

- Ein vollständiges Übungsinterview direkt in der App: Der KI-Interviewer **spricht seine Fragen laut**, hört deine gesprochenen Antworten und bewertet sie
- Wähle eine Erfahrungsstufe (Junior bis Staff), eine Schwierigkeit und eine Länge von 3, 5, 8 oder 12 Fragen; die Rolle kommt aus dem Stellenkontext, der schon in deinem Konto steht
- Verhaltensfragen, technische Fragen, situative Fragen und Abschlussfragen, mit bis zu zwei Nachfragen, wenn eine Antwort etwas offenlässt
- Am Ende steht ein bewerteter Bericht: eine Gesamtbewertung mit Stärken und Lücken, dann jede Frage einzeln bewertet, mit Begründung und einer stärkeren Version deiner Antwort, exportierbar als `.docx` oder Markdown
- Läuft in allen 97 Interviewsprachen und spricht seine Fragen in 44 davon; wo eine Sprache keine Stimme hat, schreibt der Interviewer seine Fragen stattdessen
- Die vollständige Anleitung findest du unter [Probeinterview](/docs/mock-interview)

### Transkription in Echtzeit {#real-time-transcription}

- **Zwei Kanäle**: Dein Mikrofon nimmt deine Stimme auf, der Systemton-Loopback nimmt den Interviewer automatisch auf
- Das Transkript wird live gestreamt, während gesprochen wird
- Die Worte des Interviewers erscheinen als Chatblasen auf dem Bildschirm, mit dem Antwortvorschlag neben jeder Frage
- Beide Seiten bleiben für den gespeicherten Bericht erhalten, in dem jede Zeile die sprechende Person (deinen Namen oder „Interviewer“) und einen Zeitstempel trägt
- Die Ansicht folgt neuen Antworten, bis du nach oben scrollst, und eine Schaltfläche bringt dich zurück zur neuesten
- Wechsle dein Mikrofon **mitten im Interview**, ohne die Sitzung zu stoppen - der Wechsel wirkt sofort, ohne Lücke im Transkript und ohne Neuverbindung

### Interviewsprache {#interview-language}

- **97 Sprachen**, durchsuchbar über die Steuerleiste
- Eine Einstellung steuert alle drei: das Sprachmodell, das das Gespräch transkribiert, die Sprache deiner Vorschläge und die Sprache deines exportierten Berichts
- Änderbar **mitten im Interview** - die Vorschläge folgen sofort, die Transkription verbindet sich in der neuen Sprache neu
- Arabisch, Hebräisch, Persisch, Urdu und die anderen Rechts-nach-links-Schriften werden durchgehend von rechts nach links dargestellt, auch in technischen Antworten mit gemischten Schriften

### KI-Antwortvorschläge {#ai-reply-suggestions}

- Erzeugt Antworten für das Interview, zugeschnitten auf deinen Lebenslauf und die Stellenbeschreibung
- Streamt Vorschläge in Echtzeit, während das Gespräch läuft
- Berücksichtigt den gesamten Gesprächsverlauf, nicht nur die letzte Frage
- Nimmt seine Beispiele aus deinem eigenen Profil, nicht aus allgemeinen Ratschlägen
- Standardmäßig **Stichpunkte**: eine Überschrift mit Stichworten für einen schnellen Blick mitten im Interview, jederzeit auf ganze Sätze umschaltbar

### KI-Codevorschläge {#ai-code-suggestions}

- Erstellt einen oder mehrere Screenshots deines Bildschirms (bis zu 6 pro Anfrage), um die Aufgabe zu lesen; frühere Screenshots aus der Sitzung gehen mit, insgesamt bis zu 12 Bilder
- Schickt die Screenshots an ein KI-Modell, das einen Lösungsvorschlag erzeugt
- Zeigt das Ergebnis mit Syntaxhervorhebung in der App an
- Funktioniert über die Tastatur, ohne dass der Fokus dein Interviewfenster verlässt

### Tarnmodus {#stealth-mode}

- Standardmäßig ist das App-Fenster von Bildschirmaufnahmen ausgeschlossen, um die angezeigten persönlichen Daten zu schützen. Du kannst Aufnahmen in den Einstellungen zulassen, und die Einstellung gilt auch im Tarnmodus. Unter macOS können manche neueren Aufnahmeprogramme und Meeting-Apps das Fenster trotzdem aufnehmen
- Manche Arbeitgeber und Testplattformen erlauben keine KI-Unterstützung. Prüfe die Regeln jedes Interviews und nutze die Live-Hilfe nur, wo sie zulässig ist
- Der Tarnmodus ist verfügbar, während ein Live-Interview läuft. Er macht das Fenster zu einem durchklickbaren Overlay ohne Taskleistensymbol, sodass Tastatur und Maus bei deiner Coding-Aufgabe oder deinem Videocall bleiben
- Die Steuerleiste weicht einer schmalen Statuszeile mit dem Laufstatus, deinem Tarif oder deiner verbleibenden Gratiszeit, dem Stil der Vorschläge und den Tastenkürzeln
- Ein Tastenkürzel schaltet das Fenster durch vier Deckkraftstufen (80, 60, 40 und 20 %), sodass du Vorschläge auf einen Blick lesen kannst, ohne den Fokus zu wechseln
- Der gesamte Ablauf lässt sich über Tastenkürzel steuern - keine Maus nötig, kein verlorener Fokus

### Intelligente Meeting-Notizen und Export {#smart-meeting-notes-export}

- Wenn du eine Sitzung stoppst, speicherst du einen vollständigen KI-generierten Bericht als Word-Dokument (`.docx`) oder Markdown
- Der Bericht enthält eine Zusammenfassung, wichtige Stärken und Schwächen, Verbesserungsfelder, empfohlene Schritte nach dem Interview, das Transkript mit Zeitstempeln und Sprecherangaben sowie deine Live-Vorschläge (Vorschläge auf Abruf sind nicht enthalten)
- Funktioniert mit Google Meet, Zoom, Microsoft Teams und anderen Meeting-Plattformen, für Vorstellungsgespräche ebenso wie für berufliche Calls

### Tarife und Zahlungen {#plans-payments}

- 15 Gratisminuten für jedes neue Konto, mit dem Lite-Modell und allen Funktionen, minutenweise verbraucht über Live- und Probeinterviews hinweg
- Ein Abonnement - 25 $ im Monat, 60 $ im Quartal oder 180 $ im Jahr - macht jede Sitzung unbegrenzt mit dem Max-Modell
- Pässe werden im Voraus in Kryptowährung bezahlt und verlängern sich nie von selbst
- Dein Tarif und sein Enddatum oder deine verbleibende Gratiszeit werden live in der App angezeigt
- Abonniere über die Seite **Abonnement** in der App. Sie öffnet den Kauf in deinem [Konto](/account/billing) auf der Website, wo auch dein Zahlungsverlauf und der Zahlungsstatus liegen

### Globale Tastenkürzel {#global-hotkeys}

Die Steuerelemente, die du im Interview brauchst, funktionieren aus jedem Fenster per Tastenkürzel:

| Aktion                                             | Windows                         | macOS         |
| -------------------------------------------------- | ------------------------------- | ------------- |
| Sitzung stoppen und Tarnmodus beenden              | `Ctrl+Shift+Q`                  | `⌃⌥Q`         |
| Tarnmodus umschalten                               | `Ctrl+Shift+M`                  | `⌃⌥M`         |
| Deckkraft im Tarnmodus wechseln                    | `Ctrl+Shift+N`                  | `⌃⌥N`         |
| Stichpunkte / Ganze Sätze umschalten               | `Ctrl+Shift+F7`                 | `⌃⌥F7`        |
| Fenster platzieren (Ziffernblock-Raster)           | `Ctrl+Shift+1` – `Ctrl+Shift+9` | `⌃⌥1` – `⌃⌥9` |
| Fenster verschieben                                | `Ctrl+Alt+Shift+Arrow`          | `⌃⌥⇧Arrow`    |
| Fenstergröße ändern                                | `Ctrl+Win+Shift+Arrow`          | `⌃⌥⌘Arrow`    |
| Vergrößern/Verkleinern/Zurücksetzen                | `Ctrl+Shift+[=, -, 0]`          | `⌃⌥[=, -, 0]` |
| Bereich der Live-Vorschläge scrollen (ab/auf/Ende) | `Ctrl+Shift+[J, K, L]`          | `⌃⌥[J, K, L]` |
| Bereich der Vorschläge auf Abruf scrollen          | `Ctrl+Shift+[U, I, O]`          | `⌃⌥[U, I, O]` |
| Screenshot erstellen                               | `Ctrl+Shift+F9`                 | `⌃⌥F9`        |
| Screenshots löschen                                | `Ctrl+Shift+F10`                | `⌃⌥F10`       |
| Vorschlag abrufen                                  | `Ctrl+Shift+F11`                | `⌃⌥F11`       |
| Mit Screenshots abrufen (ggf. vorher erstellen)    | `Ctrl+Shift+F12`                | `⌃⌥F12`       |

Unter macOS ist der Grundmodifikator **Control+Option** (`⌃⌥`) statt `Ctrl+Shift`, weil `Ctrl+Shift`-Kombinationen dort mit Systemkürzeln kollidieren. `⇧` ist Shift (Umschalt) und `⌘` ist Command (Befehl).

---

## Wie die App aufgebaut ist {#how-it-is-built}

Power Interview AI besteht aus drei Schichten, zwei auf deinem Rechner und eine in der Cloud:

| Schicht            | Technologie                   | Zweck                                                  |
| ------------------ | ----------------------------- | ------------------------------------------------------ |
| Desktop-Oberfläche | Electron + React + TypeScript | Benutzeroberfläche und Konfiguration                   |
| Desktop-Laufzeit   | Electron                      | Oberfläche, lokale Audioaufnahme und Systemintegration |
| Backend-Dienste    | Cloud (separat)               | Transkription und KI-Vorschläge                        |

Der Desktop-Client kommuniziert über sichere Kanäle mit den Cloud-Diensten. Während eine Sitzung läuft, wird der Ton zur Transkription an das Backend gestreamt, das Transkript geht mit jeder Vorschlagsanfrage mit, und Screenshots werden hochgeladen, wenn du sie erstellst. Ton und Transkripte werden nicht auf unseren Servern gespeichert; Screenshots werden vorübergehend aufbewahrt und innerhalb von sechs Stunden automatisch gelöscht. Deine Interviewkonfiguration (vollständiger Name, Profil/Lebenslauf, Kontext) wird in deinem Konto gespeichert, damit sie auf jedem Gerät verfügbar ist, an dem du dich anmeldest.

---

## Datenschutz auf einen Blick {#privacy-at-a-glance}

- Deine Interviewkonfiguration (vollständiger Name, Profil/Lebenslauf und Kontext) wird in deinem Konto gespeichert, sodass eine Anmeldung auf einem anderen Gerät sie wiederherstellt
- Sitzungstoken und Geräteeinstellungen (Audiogerät, Fensterlayout, Scroll-Einstellungen) speichert Electron Store auf deinem Rechner, in deinem Benutzerprofilordner
- Ton und Transkripte werden nicht auf unseren Servern gespeichert, und Screenshots werden dort innerhalb von sechs Stunden gelöscht

---

## Was du brauchst {#what-you-need}

Bevor du loslegst, stell sicher, dass du Folgendes hast:

- Ein Konto bei Power Interview AI (Registrierung in der App oder auf der Website)
- Einen PC mit Windows 10/11 oder einen Mac mit macOS 14.4 oder neuer (Apple Silicon oder Intel)
- Ein funktionierendes Mikrofon
