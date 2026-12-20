# So funktioniert es {#how-it-works}

So funktioniert Power Interview AI unter der Haube: was auf deinem Rechner läuft, was in der Cloud läuft und wie aus Ton Transkripte, Vorschläge und Berichte werden.

---

## Überblick {#overview}

Power Interview AI hat drei Schichten:

1. **Desktop-App** - Oberfläche, Sitzungssteuerung, Einstellungen und lokaler Zustand
2. **Lokale Laufzeit** - Audioaufnahme und Integrationen auf Betriebssystemebene
3. **Cloud-Dienste** - Transkription, LLM-Inferenz sowie Konto- und Zahlungs-APIs

Zusammen sorgen diese Schichten für Transkription mit geringer Latenz, gestreamte Vorschläge und Export. Geräteeinstellungen bleiben auf deinem Rechner; deine Interviewkonfiguration wird in deinem Konto gespeichert, damit sie dich auf alle Geräte begleitet.

---

## Komponentendiagramm {#component-diagram}

![Architekturüberblick - Komponenten und Verbindungen](/media/docs/diagrams/architecture.svg)

---

## Desktop-App {#desktop-app}

Die Desktop-App ist mit Electron + React gebaut und umfasst:

- Anmeldung und Kontoverwaltung
- Speicherung der Konfiguration (Profil, Lebenslauf, Kontext, Präferenzen)
- Zustand der Live-Sitzung (Laufstatus, Transkript, Vorschläge, Aufnahmen)
- Bereiche der Oberfläche für Live-Vorschläge (mit den Fragen des Interviewers) und Vorschläge auf Abruf
- Tarnmodus und Steuerung per Tastenkürzel

---

## Ablauf von Audio und Transkription {#audio-and-transcription-flow}

Während einer Sitzung nimmt die App auf:

- Den Eingang deines Mikrofons
- Den Systemton-Loopback (Ton des Interviewers)

Beide Streams werden zur Echtzeit-Transkription geschickt. Die Worte des Interviewers erscheinen auf dem Bildschirm, sobald sie ankommen; deine werden für die Vorschläge und den gespeicherten Bericht aufbewahrt.

Die Interviewsprache ist eine Eigenschaft dieser beiden Verbindungen, nicht des Audiogeräts. Deshalb verhalten sich die beiden Einstellungen während einer laufenden Sitzung unterschiedlich. Ein Wechsel des **Mikrofons** ersetzt die Tonquelle, die eine bestehende Verbindung speist, es verbindet sich also nichts neu, und das Transkript bleibt ununterbrochen. Ein Wechsel der **Sprache** erfordert, dass beide Kanäle mit dem Sprachmodell für diese Sprache neu geöffnet werden, und das kostet ein, zwei Sekunden.

Dein Mikrofon ist immer nur die Quelle für deinen eigenen Kanal. Der Kanal des Interviewers ist Loopback-Ton aus dem Gespräch und hat kein Gerät, das sich wechseln ließe.

---

## Ablauf der Vorschläge {#suggestion-flow}

### Antwortvorschläge {#reply-suggestions}

Sobald neuer Transkriptkontext vorliegt, schickt die App den relevanten Kontext (Transkript + Profil + Stellenkontext + Interviewsprache) an den LLM-Dienst und streamt die Vorschläge zurück in die Oberfläche.

Nicht jeder Redebeitrag des Interviewers braucht eine Antwort. Bevor eine Anfrage gestellt wird, ordnet die App den Beitrag lokal ein: Eine bloße Bestätigung („mhm“, „gut, okay“) wird ohne Anfrage verworfen, ohne dass je eine Karte erscheint, eine vollständige Frage wird sofort beantwortet, und alles Unklare wartet kurz, falls die Spracherkennung eine Frage auf zwei Zeilen verteilt hat. Deshalb erzeugen kurze Füllwörter des Interviewers keine Vorschlagskarte, die aufblitzt und wieder verschwindet.

### Codevorschläge {#code-suggestions}

Wenn du Screenshots erstellst, schickt die App sie an den Dienst für Codevorschläge und streamt die Antwort dann formatiert in den Bereich „Vorschläge auf Abruf“.

---

## Ablauf des Probeinterviews {#mock-interview-flow}

Ein [Probeinterview](/docs/mock-interview) nutzt die Transkriptions- und LLM-Schichten von oben, eingebunden in eine andere Schleife und einen anderen Audioweg.

- **Ein Kanal statt zwei.** Es gibt kein Gespräch aufzunehmen, deshalb öffnet die App den Loopback-Kanal nie. Nur dein Mikrofon wird transkribiert.
- **Der Beitrag des Interviewers wird erzeugt und dann gesprochen.** Die nächste Frage entsteht aus deinem Profil, dem Stellenkontext, der gewählten Einrichtung und den bisherigen Fragen, wird dann in Sprache umgewandelt und in Abschnitten zurückgestreamt. Dein Mikrofon ist gesperrt, solange sie läuft, plus einen kurzen Nachlauf für den Raumhall, damit die Frage nicht als Teil deiner Antwort transkribiert wird.
- **Dein Beitrag wird transkribiert und bewertet.** Wenn du eine Antwort abschickst - oder eine ausreichend lange Pause sie für dich abschickt -, wird der Beitrag ausgewertet, und der Interviewer hakt entweder zur selben Frage nach oder geht zur nächsten über.
- **Der Bericht ist ein letzter Durchgang über die ganze Sitzung.** Alle Fragen und Antworten werden am Ende zusammen bewertet. Deshalb dauert das einen Moment, und deshalb wird bei vorzeitigem Beenden nur bewertet, was beantwortet wurde.

Hat die Interviewsprache keine Stimme, entfällt die Sprachsynthese ganz: Die Frage wird geschrieben statt gesprochen, und die Sitzung geht direkt zum Zuhören über.

---

## Datenspeicherung {#data-storage}

Dauerhaft lokal gespeichert werden:

- Anmelde- und Sitzungstoken
- Benutzereinstellungen (Erscheinungsbild, App-Sprache, gewählte Geräte, Verhalten der Oberfläche)
- Dein Passwort, nur wenn du **Angemeldet bleiben** ankreuzt, verschlüsselt mit dem Schlüsselspeicher deines Betriebssystems

Deine Profildaten (Name, Lebenslauf, Kontext) werden nicht lokal aufbewahrt: Sie werden in deinem Konto gespeichert und bei der Anmeldung abgerufen.

Transkripte und Vorschläge einer Sitzung bleiben für die laufende App-Sitzung im Arbeitsspeicher und werden nur auf Wunsch exportiert. Screenshots werden auf unseren Servern nur vorübergehend aufbewahrt und innerhalb von sechs Stunden gelöscht.

---

## Lebenszyklus einer Sitzung {#session-lifecycle}

1. Du klickst auf der Startseite auf **Live-Assistent starten**
2. Die App prüft die erforderliche Konfiguration
3. Audioaufnahme und Transkription beginnen
4. Die Fragen des Interviewers und die Vorschläge strömen live in die Oberfläche
5. Du klickst auf **Stopp** oder drückst das Tastenkürzel zum Stoppen
6. Die Sitzung stoppt, die App bietet an, das Interview zu speichern, und kehrt zur Startseite zurück

---

## Tarife {#plans}

Jedes Konto startet mit 15 Gratisminuten mit dem Lite-Modell und allen Funktionen. Ein Abonnement - 25 $ für einen Monat, 60 $ für ein Quartal (20 $ im Monat) oder 180 $ für ein Jahr (15 $ im Monat) - gibt dir unbegrenzte Live- und Probeinterviews mit dem Max-Modell. Pässe werden im Voraus in Kryptowährung bezahlt und verlängern sich nie von selbst; kaufst du einen weiteren, während einer läuft, wird seine Laufzeit an das aktuelle Enddatum angehängt.

In der Gratiszeit verbrauchen Live- und Probesitzungen sie minutenweise, vom ersten Wort bis zum Ende der Sitzung. Jede Sitzung braucht zum Starten mindestens eine Minute Gratiszeit, die App warnt bei fünf und bei einer verbleibenden Minute, und eine Sitzung stoppt, wenn die Gratiszeit aufgebraucht ist - ein Probeinterview liefert trotzdem seinen Bericht. Mit einem Abonnement wird nichts gezählt.
