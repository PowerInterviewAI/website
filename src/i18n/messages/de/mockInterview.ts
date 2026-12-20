import type { MockInterview } from '../en/mockInterview';

export const mockInterview: MockInterview = {
  eyebrow: 'Probeinterview',
  title: 'Üben, bevor es ernst wird',
  description:
    'Ein gesprochenes Probeinterview in derselben Desktop-App. Es fragt, du antwortest laut, und du bekommst einen bewerteten Bericht über das, was du tatsächlich gesagt hast.',
  steps: [
    {
      title: 'Den Rahmen wählen',
      body: 'Erfahrungsstufe von Junior bis Staff, Schwierigkeit und 3, 5, 8 oder 12 Fragen. Sonst nichts auszufüllen: Das Interview entsteht aus dem Lebenslauf und der Stellenbeschreibung in deinem Konto - denselben, die auch der Live-Assistent liest.',
    },
    {
      title: 'Der Interviewer spricht',
      body: 'Verhaltens-, Fach-, Situations- und Abschlussfragen, laut gestellt in deiner Interviewsprache. Auf eine vage Antwort folgen bis zu zwei Nachfragen zur selben Frage - so wie ein echter Interviewer nachhakt.',
    },
    {
      title: 'Du antwortest laut',
      body: 'Dein Mikrofon wird beim Sprechen transkribiert, und du machst weiter, sobald du bereit bist. Nach jeder Frage erscheint ein Vorschlag des Live-Assistenten, den du mit deiner eigenen Antwort vergleichen kannst. Schalte die Vorschläge aus, wenn du ganz ohne Hilfe antworten willst.',
    },
    {
      title: 'Du bekommst eine Auswertung',
      body: 'Eine Gesamtbewertung mit Stärken und Lücken, dann jede Frage einzeln bewertet, mit Begründung und einer stärkeren Version deiner Antwort.',
    },
  ],
  details: {
    scored: {
      title: 'Bewertet anhand deiner eigenen Unterlagen',
      body: 'Fragen und Bewertung nutzen beide das Profil und den Stellenkontext in deinem Konto, sodass du im Probeinterview genau die Rolle übst, für die du dich bewirbst.',
    },
    languages: {
      title: 'Alle {count} {noun}',
      body: 'Eine Einstellung gilt für den Live-Assistenten und das Probeinterview gleichermaßen. {voices} davon spricht der Interviewer laut aus; wo keine Stimme verfügbar ist, schreibt er seine Fragen, und Nachfragen und Bewertung bleiben gleich.',
    },
    pricing: {
      title: 'Unbegrenzt mit Abonnement',
      body: 'Ein Abonnement deckt Probe- und Live-Interviews gleichermaßen ab, ohne Limit. In der Gratiszeit verbraucht ein Probeinterview sie minutenweise. Ist sie aufgebraucht, endet das Interview an dieser Stelle, und deinen Bericht bekommst du trotzdem.',
    },
    report: {
      title: 'Der Bericht gehört dir',
      body: 'Exportiere ihn als DOCX oder Markdown, in der Sprache deines Interviews, und bewahre ihn zusammen mit den Notizen aus deinen echten Gesprächen auf.',
    },
  },
  cta: 'Vor dem echten Interview üben',
  guide: 'Anleitung zum Probeinterview lesen',
  cost: 'Was eine Sitzung kostet',
};
