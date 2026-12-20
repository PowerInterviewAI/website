# Best Practices {#best-practices}

Genaue Transkription, passende Vorschläge und ein entspannteres Interview: wie du dein Profil schreibst, den Ton einrichtest, das Fenster platzierst und die Tastenkürzel übst.

> **Starte den Assistenten, bevor du dem Gespräch beitrittst**, damit Transkription und Vorschläge ab der ersten Frage bereit sind.

> Die Tastenkürzel unten sind in ihrer Windows-Form geschrieben. Unter macOS ist der Grundmodifikator **Control+Option** (`⌃⌥`) statt `Ctrl+Shift`, aus `Ctrl+Shift+M` wird also `⌃⌥M`. Beide Spalten nebeneinander findest du in der [vollständigen Übersicht der Tastenkürzel](/docs/live-interview).

---

## Profil und Kontext einrichten {#profile-context-setup}

### Schreib einen ausführlichen Lebenslauf / ein ausführliches Profil {#write-a-detailed-cv-profile}

Die Qualität der KI-Antwortvorschläge hängt direkt davon ab, wie detailliert dein Profil ist. Eine einzeilige Zusammenfassung erzeugt allgemeine Antworten. Ein gründliches Profil erzeugt passende, persönliche.

**Das solltest du tun:**

- Gib deine Berufsbezeichnungen, Jahre an Erfahrung und wichtigsten Aufgaben an
- Nenne konkrete Technologien, Frameworks und Sprachen, die du beherrschst
- Erwähne wichtige Projekte mit messbaren Ergebnissen
- Nimm Soft Skills und Arbeitsweisen auf, wenn sie relevant sind

**Das solltest du vermeiden:**

- Text einzufügen, der aus einem PDF kopiert wurde und dessen Formatierung zerschossen ist
- Das Profilfeld leer zu lassen oder nur mit Platzhaltertext zu füllen

### Pass den Kontext an jedes Interview an {#tailor-the-context-to-each-interview}

Das Feld **Kontext** (Stellenbeschreibung / Anforderungen der Rolle) prägt direkt Ton und Inhalt der Antwortvorschläge. Vor jedem Interview:

1. Öffne **Konto** in der Navigationsleiste.
2. Ersetze die vorherige Stellenbeschreibung durch die der aktuellen Rolle.
3. Behalte die wichtigsten Fähigkeiten und Anforderungen; streich die Standardtexte über das Unternehmen und seine Benefits.

![Kontoseite - Felder für Name, Lebenslauf und Stellenkontext](/media/docs/app/account.png)

Je besser dein Kontext zum tatsächlichen Interview passt, desto gezielter und nützlicher werden die Vorschläge.

---

## Audio einrichten {#audio-setup}

### Nutze ein eigenes Mikrofon {#use-a-dedicated-microphone}

Das eingebaute Laptop-Mikrofon nimmt oft Tastaturgeräusche, Lüfterrauschen und Raumhall auf, und all das senkt die Genauigkeit der Transkription. Ein USB-Headset oder ein Tischmikrofon mit Geräuschunterdrückung liefert deutlich bessere Ergebnisse.

### Wie der Ton des Interviewers aufgenommen wird {#how-interviewer-audio-is-captured}

Power Interview AI nimmt die Stimme des Interviewers über den Systemton-Loopback auf - es liest den Ton, den dieser Computer abspielt, über Kopfhörer oder Lautsprecher. Damit die Transkription für beide Kanäle funktioniert, ist keine zusätzliche Routing-Software nötig.

### Teste den Ton vor dem Interview {#test-audio-before-the-interview}

Mach ein paar Minuten vor Beginn des Interviews eine kurze Testsitzung:

- Sprich ein paar Sätze und prüfe, ob sich der Pegel neben **Hört zu** in der Steuerleiste bewegt. Deine eigenen Worte werden während einer Sitzung nicht angezeigt; sie stehen im gespeicherten Bericht.
- Spiel auf diesem Computer einen kurzen Clip mit einer sprechenden Person ab und prüfe, ob die Worte als Interviewer-Blase erscheinen.
- Bleibt der Pegel still, prüfe noch einmal, ob unter **Audio-Optionen** das Mikrofon ausgewählt ist, in das du sprichst. Die Schaltfläche **Testen** neben dem Mikrofon unter **Einstellungen** zeigt einen Pegel an, bevor überhaupt eine Sitzung startet.

![Audio-Optionen - prüfen, ob das richtige Mikrofon ausgewählt ist](/media/docs/app/audio-options.png)

### Ein ausgefallenes Headset lässt sich ersetzen {#a-dead-headset-is-recoverable}

Fällt dein Mikrofon mitten im Interview aus, musst du die Sitzung nicht stoppen, um es zu beheben. Öffne **Audio-Optionen** und wähle ein anderes Gerät - der Wechsel wirkt sofort, das Transkript bleibt ununterbrochen, und dein Vorschlagsverlauf bleibt, wo er ist. Lässt sich das Ersatzgerät nicht öffnen, bleibt die Sitzung bei dem Gerät, das sie schon hatte, statt plötzlich stumm zu werden.

### Stell die Interviewsprache vor dem Start ein {#set-the-interview-language-before-you-start}

Wähl deine Interviewsprache unter **Einstellungen** als Teil deiner Vorbereitung, nicht erst, wenn das Interview läuft. Sie lässt sich während der Sitzung über die **Sprach-Schaltfläche** in der Steuerleiste ändern, aber die Transkription muss sich dann in der neuen Sprache neu verbinden. Das kostet ein, zwei Sekunden und kann das, was in diesem Moment gesagt wird, verloren gehen lassen. Stellst du sie vorher ein, zahlst du diesen Preis nicht mitten in einer Frage.

---

## Ablauf für Codevorschläge {#code-suggestion-workflow}

### Nimm die Aufgabe aus mehreren Blickwinkeln auf {#capture-multiple-angles-of-the-problem}

Ein einzelner Screenshot einer langen Aufgabenstellung übersieht oft wichtige Details. Nutze bis zu sechs Screenshots, um Folgendes abzudecken:

- Die vollständige Aufgabenbeschreibung
- Beispieleingaben und erwartete Ausgaben
- Relevante Randbedingungen oder Beispiele weiter unten

Drücke für jeden Screenshot `Ctrl+Shift+F9` und dann `Ctrl+Shift+F11` zum Abschicken (mit `Ctrl+Shift+F10` löschst du die Screenshots, wenn dir ein Fehler passiert).

Bei einer Nachfrage, etwa einem fehlschlagenden Test oder einer neuen Randbedingung, erstelle nur vom neuen Teil einen Screenshot und schick ihn ab: Deine früheren Screenshots aus der Sitzung gehen mit (insgesamt bis zu 12 Bilder). Drücke `Ctrl+Shift+F10`, bevor du zu einer anderen Aufgabe wechselst, damit die alte nicht mit hineingemischt wird.

---

## Tarnmodus und Fensterplatzierung {#stealth-mode-window-placement}

Standardmäßig ist das App-Fenster von Bildschirmaufnahmen ausgeschlossen, um die angezeigten persönlichen Daten zu schützen. Unter macOS können manche neueren Aufnahmeprogramme und Meeting-Apps es trotzdem aufnehmen. Bevor du die App in einem echten Interview nutzt, vergewissere dich, dass der Arbeitgeber oder die Testplattform KI-Unterstützung erlaubt.

### Leg die Fensterposition vor dem Interview fest {#set-up-your-window-position-before-the-interview}

Entscheide vor Beginn des Interviews, wo das Fenster von Power Interview AI auf deinem Bildschirm sitzen soll. Mit `Ctrl+Shift+1` bis `Ctrl+Shift+9` rastest du es im gewünschten Bildschirmbereich ein. Die Ecken oben rechts und unten rechts stören meist am wenigsten.

Platziere es so, dass es:

- Für dich auf einen Blick sichtbar ist
- Nicht die Inhalte überdeckt, die du sehen musst (deine IDE, das Video des Interviewers)

### Aktiviere den Tarnmodus bei Coding-Aufgaben {#enable-stealth-mode-during-coding-challenges}

Schalte den Tarnmodus (`Ctrl+Shift+M`) während einer Live-Sitzung ein, wann immer du tippen oder mit deiner IDE arbeiten musst, ohne dass das Fenster von Power Interview AI versehentlich den Fokus übernimmt. So landen deine Tastenanschläge an der richtigen Stelle.

### Nutze zwei Monitore {#use-a-dual-monitor-setup}

Wenn du zwei Monitore hast, lass deinen Videocall auf dem mit der Kamera und Power Interview AI auf dem anderen, damit es nie den Interviewer verdeckt.

### Übe die Tastenkürzel vorher {#practice-the-hotkeys-beforehand}

Im Interview steuerst du die App größtenteils über die Tastatur. Übe, bis du:

- Durch Vorschläge scrollen kannst, ohne auf die Tastatur zu schauen
- Einen Screenshot aus dem Gedächtnis erstellen und abschicken kannst
- Tarnmodus und Deckkraft ohne Zögern umschalten kannst

Nach einem Tastenkürzel zu suchen, während eine Frage läuft, kostet dich die Aufmerksamkeit, die dem Interviewer gehören sollte.

---

## Probe mit einem Probeinterview {#rehearse-with-a-mock-interview}

Der Assistent ist am stärksten, wenn er eine Antwort bestätigt, die du ohnehin geben wolltest, statt eine zu liefern, die du noch nie laut gesagt hast. Ein [Probeinterview](/docs/mock-interview) bringt dich dorthin: Es läuft mit demselben Profil und demselben Stellenkontext wie die echte Sitzung, die Fragen sind also die, die in dieser Rolle tatsächlich gestellt werden.

- **Mach eins mit genau dem Kontext, mit dem du ins Interview gehst.** Eine Probesitzung für die Stellenbeschreibung, die du gerade eingefügt hast, übt diese Rolle, nicht Interviews im Allgemeinen.
- **Mach es auf der Erfahrungsstufe aus der Stellenanzeige, nicht auf deiner aktuellen.** Genau diesen Unterschied solltest du üben.
- **Lies den Bericht vor der Checkliste unten.** Sein Abschnitt zu den Lücken ist eine Liste dessen, was du vorbereiten solltest, geschrieben aus dem, was du tatsächlich gesagt hast.
- **Schalte die Live-Vorschläge beim ersten Mal aus.** Sie sind standardmäßig an und zeigen kurz nach jeder Frage, was der Assistent geantwortet hätte. Der Vergleich mit deiner eigenen Antwort lohnt sich - aber erst, nachdem du eine gegeben hast.

---

## Checkliste vor dem Interview {#pre-interview-checklist}

Geh vor jedem Interview diese Checkliste durch:

- [ ] Profil (Name, Lebenslauf) ist aktuell
- [ ] Das Feld Kontext enthält die richtige Stellenbeschreibung für diese Rolle
- [ ] Ein Probeinterview mit diesem Kontext ist gelaufen und sein Bericht gelesen
- [ ] **Power Interview AI ist gestartet, bevor du dem Meeting beitrittst**
- [ ] Das Mikrofon ist ausgewählt und getestet
- [ ] Die Interviewsprache ist auf die Sprache eingestellt, in der das Interview tatsächlich geführt wird
- [ ] Das Fenster von Power Interview AI ist platziert und die Tastenkürzel sind getestet

---

## Verantwortungsvolle Nutzung {#ethical-use}

Nutze die App verantwortungsvoll:

- KI-Vorschläge sind ein Ausgangspunkt - formuliere sie in deinen eigenen Worten. Einen Vorschlag wörtlich nachzusprechen, kann unnatürlich wirken.
- Halte dich an die Interviewregeln jedes Arbeitgebers. Ist KI-Unterstützung verboten oder würde eine nicht offengelegte Nutzung deine Arbeit falsch darstellen, nutze weder die Live-Hilfe noch Codevorschläge.
- Stell sicher, dass deine Nutzung den Nutzungsbedingungen der Plattform, auf der das Interview stattfindet, und dem Recht, das an deinem Standort gilt, entspricht.
