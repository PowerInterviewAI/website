# Live-Interview {#live-interview}

So nutzt du Power Interview AI während eines Live-Interviews: Transkription, KI-Vorschläge, Coding-Hilfe, Tarnmodus, Fenstersteuerung und das Speichern deiner Notizen.

Hat das Interview noch nicht stattgefunden, fang stattdessen mit der Anleitung zum [Probeinterview](/docs/mock-interview) an: Laut zu proben ist der Schritt davor.

---

## Eine Sitzung starten {#starting-a-session}

1. Starte Power Interview AI.
2. Prüfe Konfiguration und Einstellungen, damit dein Profil vollständig ist und deine Geräte richtig eingerichtet sind.
3. Klicke auf der Startseite auf **Live-Assistent starten**, um Transkription und KI-Unterstützung zu aktivieren. Die App fragt zuerst, ob dein Stellenkontext aktuell ist. Wenn andere Apps das Fenster aufnehmen könnten, sagt sie dir das ebenfalls.

Nach dem Start nimmt die App den Ton von deinem eingestellten Mikrofon (deine Stimme) und vom Systemton-Loopback (die Stimme des Interviewers) auf. Beide Kanäle werden in Echtzeit transkribiert. Die Worte des Interviewers erscheinen als Chatblasen, mit dem Antwortvorschlag neben jeder Frage.

Um die Sitzung jederzeit zu stoppen, klicke in der Steuerleiste auf **Stopp** oder drücke in einem beliebigen Fenster `Ctrl+Shift+Q` (das beendet auch einen aktiven Tarnmodus). Beides beendet die Sitzung, bietet an, das Interview zu speichern, und kehrt zur Startseite zurück.

![Power Interview AI während einer Beispiel-Live-Sitzung](/media/docs/app/overview.jpg)

Unter macOS funktioniert es genauso. Hier läuft die App neben einer Seite mit Interviewnotizen:

![Eine Beispiel-Live-Sitzung unter macOS, neben Interviewnotizen](/media/docs/macos/interview.jpg)

---

## Transkription {#transcription}

### So funktioniert es {#how-it-works}

- Deine Stimme wird über das Mikrofon aufgenommen, das du auswählst.
- Die Stimme des Interviewers wird automatisch über den Systemton-Loopback aufgenommen (alles, was dieser Computer abspielt, über Kopfhörer oder Lautsprecher). Eine zusätzliche Gerätekonfiguration ist nicht nötig.
- Beide Streams gehen an den Transkriptionsdienst und kommen als Live-Transkription zurück.
- Was der Interviewer sagt, erscheint Wort für Wort auf dem Bildschirm, zu Redebeiträgen gruppiert, so wie ein Chat Nachrichten gruppiert. Eine Frage und ihr Antwortvorschlag bleiben zusammen.
- Deine eigenen Worte werden während des Gesprächs nicht angezeigt. Sie stehen im gespeicherten Bericht, in dem jede Zeile den Namen der sprechenden Person und einen Zeitstempel trägt.

---

## Interviewsprache {#interview-language}

Klicke in der Steuerleiste auf die **Sprach-Schaltfläche**, um die Sprache deines Interviews zu wählen. Die Schaltfläche zeigt den aktuellen Code (`EN`, `ES`, `JA`), sodass du die Einstellung ablesen kannst, ohne das Menü zu öffnen.

![Menü der Interviewsprache geöffnet in der Steuerleiste](/media/docs/app/language-menu.png)

Eine Einstellung entscheidet über drei Dinge:

- Welches Sprachmodell das Gespräch transkribiert
- In welcher Sprache deine Antwortvorschläge kommen
- Die Sprache deines exportierten Berichts, einschließlich der Überschriften, die die Zusammenfassung selbst schreibt

### Verfügbare Sprachen {#available-languages}

Siebenundneunzig Sprachen: jede Sprache, die das Sprachmodell transkribiert, mit Kantonesisch und traditionellem Chinesisch als eigenen Einträgen. Siehe die [vollständige Liste der Sprachen](/languages).

Das Sprachmenü öffnet sich mit einem Suchfeld. Tippe einen Teil des englischen Namens, den Eigennamen der Sprache oder ihren Code - „kurd“, „粵語“ und „ja“ funktionieren alle. Jeder Eintrag zeigt den Eigennamen neben dem englischen.

### Sprache mitten im Interview ändern {#changing-language-mid-interview}

Die Auswahl bleibt aktiv, während eine Sitzung läuft, denn ein Interview, das die Sprache wechselt, ist genau der Fall, auf den du dich nicht durch einen Neustart vorbereiten kannst.

Die beiden Hälften bewegen sich unterschiedlich schnell:

- **Vorschläge** folgen sofort - der nächste wird in der neuen Sprache erzeugt.
- **Transkription** führt ihre Sprache als Verbindungseinstellung, deshalb verbinden sich beide Audiokanäle neu. Rechne mit ein, zwei Sekunden Lücke; was in diesem Moment gesagt wird, kann verloren gehen.

Während der Neuverbindung zeigt die Schaltfläche einen Ladekreis. Kann sich die Transkription nicht neu verbinden, wird die Schaltfläche rot, und ihr Tooltip sagt **„Nur Vorschläge - die Transkription verbindet sich noch neu“**: Deine Antworten kommen in der neuen Sprache, aber die Transkription ist noch nicht gefolgt. Die App versucht es weiter; kommt sie nicht zurück, behebt das Stoppen und erneute Starten des Assistenten das Problem, denn die nächste Sitzung öffnet beide Kanäle in der gespeicherten Sprache.

### Rechts-nach-links-Sprachen {#right-to-left-languages}

Arabisch, Hebräisch, Persisch, Urdu und die anderen Rechts-nach-links-Schriften werden in Fragen, Vorschlägen und exportiertem Bericht durchgehend von rechts nach links dargestellt. Satzzeichen landen am richtigen Ende des Satzes, und Antworten, die Schriften mischen - etwa eine hebräische Erklärung um einen lateinischen Produktnamen -, behalten ihre Reihenfolge. Codeblöcke bleiben links-nach-rechts, denn Code läuft in jeder Sprache von links nach rechts.

### Die Oberfläche der App selbst {#the-apps-own-interface}

Schaltflächen, Menüs und Dialoge folgen einer eigenen Einstellung, der **App-Sprache**: Englisch, Deutsch, Spanisch, Französisch, Portugiesisch, Russisch, Japanisch, Koreanisch oder vereinfachtes Chinesisch. Sie ist der erste Schritt der Ersteinrichtung und die erste Zeile unter **Einstellungen**, und sie wird nie aus der Interviewsprache abgeleitet: Wer Russisch spricht und auf Englisch interviewt wird, will ein englisches Transkript und eine russische App.

---

## KI-Antwortvorschläge {#ai-reply-suggestions}

Antwortvorschläge entstehen aus dem aktuellen Transkript, deinem Profil (Name, Lebenslauf) und dem Stellenkontext, den du hinterlegt hast.

### Einen Vorschlag bekommen {#getting-a-suggestion}

Vorschläge werden automatisch ausgelöst, wenn der Interviewer etwas sagt, das eine Antwort braucht; Füllwörter wie „mhm“ erzeugen keine Karte. Der Vorschlag strömt Wort für Wort in den Bereich **Live-Vorschläge**, neben die Frage, die er beantwortet. Eine Frage, die gestellt wird, während du noch sprichst, wartet, bis du eine Pause machst.

![Video-Tutorial: eine Live-Interview-Sitzung und jedes Steuerelement der Leiste](/media/tutorials/03-live-interview.mp4)

### Vorschläge scrollen {#scrolling-suggestions}

Mit der Tastatur kannst du durch die Antwortvorschläge scrollen, ohne dein Videocall-Fenster zu verlassen (J und K scrollen nach unten und oben, L springt ans Ende):

| Aktion              | Windows        | macOS |
| ------------------- | -------------- | ----- |
| Nach oben scrollen  | `Ctrl+Shift+K` | `⌃⌥K` |
| Nach unten scrollen | `Ctrl+Shift+J` | `⌃⌥J` |
| Ans Ende scrollen   | `Ctrl+Shift+L` | `⌃⌥L` |

---

## KI-Codevorschläge {#ai-code-suggestions}

Für Coding-Übungen und technische Interviews, die KI-Tools erlauben, kann Power Interview AI deinen Bildschirm analysieren und Lösungen vorschlagen. Viele Coding-Tests verbieten Hilfe von außen, prüfe also die Regeln, bevor du es in einem echten Interview nutzt.

### Ablauf {#workflow}

1. Wenn eine Coding-Aufgabe auf dem Bildschirm erscheint (in deinem Browser, deiner IDE oder einem geteilten Bildschirm), drücke `Ctrl+Shift+F9`, um einen Screenshot zu erstellen. Passt die Aufgabe auf einen einzigen Screenshot, erledigt `Ctrl+Shift+F12` Screenshot und Abruf in einem Schritt.
2. Du kannst bis zu **6 Screenshots** erstellen, um mehr Kontext zu liefern (z. B. Teile der Aufgabe weiter unten oder in anderen Tabs). Screenshots aus deinen früheren Anfragen in derselben Sitzung werden mitgeschickt, insgesamt bis zu 12 Bilder, sodass eine Nachfrage mit der ursprünglichen Aufgabe im Blick beantwortet wird.
3. Drücke `Ctrl+Shift+F11`, um die Screenshots zur Analyse zu schicken (nicht nötig, wenn du F12 verwendet hast). Wartet kein Screenshot, ruft dieselbe Taste stattdessen einen Vorschlag zum Gespräch ab.
4. Die KI verarbeitet die Bilder und streamt einen Lösungsvorschlag mit hervorgehobenem Code in den Bereich **Vorschläge auf Abruf**, deine neueste Frage oben.
5. Um die erstellten Screenshots zu löschen (z. B. bei Fehlern oder wenn du zu einer neuen Aufgabe wechselst), drücke `Ctrl+Shift+F10`. Das löscht auch die früheren Screenshots, die sonst mitgeschickt würden.

![Video-Tutorial: eine Coding-Übungsrunde im Tarnmodus mit Vorschlägen auf Abruf](/media/tutorials/05-coding-round-stealth.mp4)

![Video-Tutorial: ein Vorschlag auf Abruf, der ein Architekturdiagramm beschreibt](/media/tutorials/06-diagram-triggered-suggestion.mp4)

### Codevorschläge scrollen {#scrolling-code-suggestions}

Der Bereich „Vorschläge auf Abruf“ hat eigene Tasten: U und I scrollen nach unten und oben, O springt ans Ende.

| Aktion              | Windows        | macOS |
| ------------------- | -------------- | ----- |
| Nach oben scrollen  | `Ctrl+Shift+I` | `⌃⌥I` |
| Nach unten scrollen | `Ctrl+Shift+U` | `⌃⌥U` |
| Ans Ende scrollen   | `Ctrl+Shift+O` | `⌃⌥O` |

---

## Tarnmodus {#stealth-mode}

Standardmäßig ist das App-Fenster von Bildschirmaufnahmen ausgeschlossen, um die angezeigten persönlichen Daten zu schützen. Du kannst Aufnahmen zulassen, indem du unter Einstellungen **Fenster vor Bildschirmaufnahmen verbergen** ausschaltest, und die Einstellung gilt auch im Tarnmodus. Unter macOS ist das Verbergen nur eingeschränkt möglich: Neuere Aufnahmeprogramme und manche Meeting-Apps können das Fenster trotzdem aufnehmen. Diese Einstellung ändert nichts an den Regeln eines Arbeitgebers: Nutze die Live-Hilfe nur, wo KI-Unterstützung erlaubt ist.

Beim Tarnmodus geht es um **Fokuskontrolle**. Er ist verfügbar, sobald ein Live-Interview läuft. Ist er aktiv, wird das Fenster zu einem durchklickbaren Overlay, das deiner Coding-Aufgabe, deiner IDE oder deinem Videocall nicht den Fokus stiehlt, und seine Taskleisten-Schaltfläche (unter macOS das Dock-Symbol) ist ausgeblendet. Du behältst jederzeit die volle Kontrolle über Tastatur und Maus.

### Tarnmodus aktivieren {#activating-stealth-mode}

Klicke in der Steuerleiste auf die Tarnmodus-Schaltfläche oder drücke `Ctrl+Shift+M`, um den Tarnmodus zu aktivieren. Dasselbe Tastenkürzel holt das Fenster zurück, denn die Steuerleiste ist ausgeblendet, solange der Tarnmodus an ist. Der Tarnmodus endet auch mit der Sitzung.

Solange er aktiv ist, bleiben die Vorschläge auf dem Bildschirm, und die Steuerleiste weicht einer schmalen Statuszeile: Laufstatus, dein Tarif oder deine verbleibende Gratiszeit, der Stil der Vorschläge, die Verbindung, ob das Fenster aufgenommen werden kann, und **Kürzel anzeigen**.

![Tarnmodus unter macOS: Die Vorschläge schweben über einem Browserfenster, das den Fokus behält](/media/docs/macos/stealth.jpg)

### Deckkraft {#opacity}

Drücke `Ctrl+Shift+N`, um die Deckkraft des Fensters im Tarnmodus reihum auf 80, 60, 40 und 20 % zu schalten. So kannst du Vorschläge durch ein halbtransparentes Fenster lesen, ohne den Fokus von deinem aktiven Fenster abzuziehen. Außerhalb des Tarnmodus stellst du die Deckkraft während eines Live-Interviews in der Steuerleiste oder unter **Einstellungen** ein, von 20 % bis voll deckend in Schritten von 20 % (standardmäßig 80 %).

### Stichpunkte und ganze Sätze {#hint-only-and-full-sentence-suggestions}

Vorschläge kommen standardmäßig als **Stichpunkte**: eine Überschrift mit Stichworten, die du auf einen Blick erfasst. Drücke `Ctrl+Shift+F7` (oder klicke auf den Schalter in der Steuerleiste), um zu **ganzen Sätzen** zu wechseln, also zur Antwort, so ausformuliert, wie du sie sagen würdest. Das funktioniert auch im Tarnmodus. Vorschläge, die schon auf dem Bildschirm sind, behalten den Stil, in dem sie erzeugt wurden.

---

## Fensterverwaltung {#window-management}

Im Tarnmodus ignoriert das Fenster die Maus, deshalb lassen sich Position, Größe und Zoom komplett per Tastenkürzel steuern. Sie funktionieren auch außerhalb des Tarnmodus.

### Das Fenster positionieren {#positioning-the-window}

Mit einem Raster wie auf dem Ziffernblock rastest du das Fenster an jeder Bildschirmposition ein:

![Raster zur Fensterpositionierung - Ziffernblock-Anordnung der Bildschirmbereiche](/media/docs/diagrams/window-positioning.svg)

### Position und Größe feinjustieren {#fine-tuning-position-and-size}

| Aktion              | Windows                | macOS      |
| ------------------- | ---------------------- | ---------- |
| Fenster verschieben | `Ctrl+Alt+Shift+Arrow` | `⌃⌥⇧Arrow` |
| Fenstergröße ändern | `Ctrl+Win+Shift+Arrow` | `⌃⌥⌘Arrow` |

---

## Profil und Einstellungen {#profile-settings}

Öffne in der Navigationsleiste **Konto** für dein Profil und **Einstellungen** für die App-Einstellungen.

### Dein Profil {#your-profile}

| Feld                | Beschreibung                                                                           |
| ------------------- | -------------------------------------------------------------------------------------- |
| Vollständiger Name  | Dein Name (erforderlich) - dient als Sprecherangabe und wird in KI-Antworten verwendet |
| Profil / Lebenslauf | Dein Lebenslauf, deine Kurzbiografie oder dein Portfolio (erforderlich)                |
| Kontext             | Stellenbeschreibung oder Anforderungen der Rolle für das Interview (empfohlen)         |

![Kontoseite - Felder für Name, Lebenslauf und Stellenkontext](/media/docs/app/account.png)

Das ist deine Interviewkonfiguration, keine allgemeinen Kontodaten (wie deine E-Mail oder dein Abonnement) - sie wird in deinem Konto gespeichert, sodass eine Anmeldung auf einem anderen Gerät automatisch denselben vollständigen Namen, dasselbe Profil und denselben Kontext wiederherstellt.

### Geräteeinstellungen {#device-settings}

| Einstellung      | Wo einstellen                    | Beschreibung                                                    |
| ---------------- | -------------------------------- | --------------------------------------------------------------- |
| Mikrofon         | Audio-Optionen (Mikrofonsymbol)  | Das Mikrofon, in das du sprichst                                |
| Interviewsprache | Sprach-Schaltfläche (`EN`, `ES`) | Sprache von Transkription, Vorschlägen und exportiertem Bericht |

Beides lässt sich **während einer laufenden Sitzung** ändern. Der Mikrofonwechsel wirkt sofort und lässt das Transkript ununterbrochen; der Sprachwechsel verbindet die Transkription neu und kostet ein, zwei Sekunden. Was dabei auf jeder Seite passiert, steht unter [Interviewsprache](#interview-language).

Lässt sich ein gewähltes Mikrofon nicht öffnen - abgezogen, von einer anderen App belegt oder durch Berechtigungen blockiert -, bleibt die Sitzung bei dem bisherigen, und die Steuerleiste markiert das Gerät, das nicht funktioniert hat, statt dich aus der Stille darauf schließen zu lassen.

### Navigation {#navigation}

Die **Navigationsleiste** links im Fenster enthält:

- **Startseite** - ein Probeinterview oder den Live-Assistenten starten
- **Konto** - dein Profil, dazu ein Link, um auf der Website dein Passwort zu ändern und deine Zahlungen anzusehen
- **Einstellungen** - App-Sprache, Mikrofon, Interviewsprache, Stil der Vorschläge und Fenstereinstellungen
- **Abonnement** - dein Tarif und die Pässe, die du kaufen kannst
- **Dokumentation** - Hilfe in der App
- **Erscheinungsbild** - hell, dunkel oder wie das System
- **Dein Anfangsbuchstabe** - das Kontomenü, mit der App-Sprache und **Abmelden**

Drücke überall in der App `Cmd/Ctrl+K`, um nach einer Aktion, Seite oder Einstellung zu suchen. Nichts davon ist verfügbar, solange ein Interview läuft.

---

## Das Interview speichern {#saving-the-interview}

Transkript und Vorschläge liegen nur im Arbeitsspeicher, bis du sie speicherst. Wenn du **Stopp** drückst, bietet die App an, das Interview zu speichern; dasselbe fragt sie, bevor irgendetwas es verwerfen würde: eine neue Sitzung starten, dich abmelden, die App schließen, ein Update installieren oder dein Konto auf der Website öffnen. Wähle **Als Word speichern** (.docx) oder **Als Markdown speichern** (.md), jeweils mit:

- Einer KI-generierten Zusammenfassung des Interviews mit Stärken, Schwächen, Verbesserungsfeldern und empfohlenen nächsten Schritten
- Dem vollständigen Transkript mit Zeitstempeln und Sprecherangaben
- Den fertigen Live-Vorschlägen mit den Fragen, die sie beantworten (Vorschläge auf Abruf sind nicht enthalten)

Danach wählst du, wo die Datei gespeichert wird. **Verwerfen und zur Startseite** verwirft das Interview stattdessen.

![Nach Stopp fragt die App, ob das Interview als Word oder Markdown gespeichert werden soll](/media/docs/app/save-dialog.png)

![Beispielbericht, erstellt in Word](/media/docs/export/example.png)

[Exportbeispiel - erstellter Interviewbericht in Word](/media/docs/export/example.docx)

---

## Tarife und Zahlungen {#plans-payments}

Jedes Konto startet mit 15 Gratisminuten mit dem Lite-Modell. Mit einem Abonnement ist der Assistent unbegrenzt, mit dem Max-Modell. Dein Tarif und sein Enddatum oder deine verbleibende Gratiszeit werden live in der Titelleiste angezeigt, im Tarnmodus in der Statusleiste.

In der Gratiszeit braucht eine Sitzung zum Starten mindestens eine Minute Gratiszeit. Die App warnt dich, wenn noch etwa fünf Minuten und wenn noch eine Minute übrig sind. Ist sie aufgebraucht, stoppt die Sitzung und bietet an, das Interview zu speichern (im Tarnmodus stoppt sie nur, und die App fragt, wenn du das nächste Mal eine Sitzung startest). Ein [Probeinterview](/docs/mock-interview) verbraucht die Gratiszeit genauso.

So schließt du ein Abonnement ab:

1. Öffne **Abonnement** in der Navigationsleiste der App.
2. Wähle **Monatlich** (25 $), **Vierteljährlich** (60 $, 20 $ im Monat) oder **Jährlich** (180 $, 15 $ im Monat). Der Kauf öffnet sich in deinem Konto auf der Website, wo du dein Konto bestätigst, um fortzufahren.
3. Bezahle in Kryptowährung, und das Abonnement wird automatisch aktiviert. Pässe verlängern sich nie von selbst; kaufst du einen weiteren, während einer läuft, wird seine Laufzeit an das aktuelle Enddatum angehängt.

Dein Zahlungsverlauf, eine noch laufende Zahlung und dein Passwort liegen in deinem [Konto](/account) auf der Website, das du auch in jedem Browser öffnen kannst, indem du dich anmeldest.

---

## Vollständige Übersicht der Tastenkürzel {#complete-hotkey-reference}

Unter macOS ist der Grundmodifikator **Control+Option** (`⌃⌥`) statt `Ctrl+Shift`, weil `Ctrl+Shift`-Kombinationen dort mit Systemkürzeln kollidieren. `⇧` ist Shift (Umschalt) und `⌘` ist Command (Befehl). Jedes `Ctrl+Shift+…`-Kürzel, das an anderer Stelle auf dieser Seite genannt wird, folgt derselben Zuordnung.

| Aktion                                             | Windows                         | macOS         |
| -------------------------------------------------- | ------------------------------- | ------------- |
| Sitzung stoppen und Tarnmodus beenden              | `Ctrl+Shift+Q`                  | `⌃⌥Q`         |
| Tarnmodus umschalten                               | `Ctrl+Shift+M`                  | `⌃⌥M`         |
| Deckkraft im Tarnmodus wechseln                    | `Ctrl+Shift+N`                  | `⌃⌥N`         |
| Stichpunkte / Ganze Sätze umschalten               | `Ctrl+Shift+F7`                 | `⌃⌥F7`        |
| Fenster positionieren (Ziffernblock)               | `Ctrl+Shift+1` – `Ctrl+Shift+9` | `⌃⌥1` – `⌃⌥9` |
| Fenster verschieben                                | `Ctrl+Alt+Shift+Arrow`          | `⌃⌥⇧Arrow`    |
| Fenstergröße ändern                                | `Ctrl+Win+Shift+Arrow`          | `⌃⌥⌘Arrow`    |
| Vergrößern/Verkleinern/Zurücksetzen                | `Ctrl+Shift+[=, -, 0]`          | `⌃⌥[=, -, 0]` |
| Bereich der Live-Vorschläge scrollen (ab/auf/Ende) | `Ctrl+Shift+[J, K, L]`          | `⌃⌥[J, K, L]` |
| Bereich der Vorschläge auf Abruf scrollen          | `Ctrl+Shift+[U, I, O]`          | `⌃⌥[U, I, O]` |
| Screenshot erstellen                               | `Ctrl+Shift+F9`                 | `⌃⌥F9`        |
| Screenshots löschen                                | `Ctrl+Shift+F10`                | `⌃⌥F10`       |
| Vorschlag abrufen                                  | `Ctrl+Shift+F11`                | `⌃⌥F11`       |
| Mit Screenshots abrufen (ggf. vorher erstellen)    | `Ctrl+Shift+F12`                | `⌃⌥F12`       |
