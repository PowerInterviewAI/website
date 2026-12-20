import type { Pricing } from '../en/pricing';

export const pricing: Pricing = {
  eyebrow: 'Preise',
  title: '15 Minuten gratis, danach unbegrenzt',
  description:
    'Starte mit 15 Gratisminuten im Lite-Modell, inklusive aller Funktionen. Brauchst du mehr, schließ ein Abo ab: unbegrenzte Live- und Probeinterviews mit dem Max-Modell für {monthly} im Monat oder {yearly} im Monat bei jährlicher Zahlung.',
  monthNoun: { one: 'Monat', other: 'Monate' },
  coinsBadge: 'Nur Krypto - keine Karte, kein PayPal, keine Bankdaten',

  billing: {
    title: 'So funktioniert die Abrechnung',
    free: 'Die 15 Gratisminuten',
    freeText:
      'Live- und Probeinterviews verbrauchen sie minutenweise. Wenn sie aufgebraucht sind, endet die Sitzung, und ein Probeinterview liefert trotzdem seinen Bericht.',
    paid: 'Ein Abonnement',
    paidText:
      'Zahle einmalig per Krypto für einen Monat, ein Quartal oder ein Jahr. Nichts verlängert sich automatisch: Kauf einen weiteren Pass, wann immer du willst - seine Laufzeit wird an dein aktuelles Enddatum angehängt.',
  },

  plans: {
    free: 'Alle Funktionen testen',
    monthly: 'Für ein anstehendes Interview',
    quarterly: 'Für eine aktive Jobsuche',
    yearly: 'Für eine längere Jobsuche',
  },
  included: { every: 'In jedem Tarif enthalten', paid: 'In jedem bezahlten Tarif' },
  popular: 'Empfohlen',
  save: '{percent} % sparen',
  planNames: {
    free: 'Gratis',
    monthly: 'Monatlich',
    quarterly: 'Vierteljährlich',
    yearly: 'Jährlich',
  },
  perMonth: '/ Monat',
  freeLine: '15 Minuten Interviewzeit, einmalig',
  billedAs: '{price} einmalig für {months} {monthNoun}',
  features: {
    suggestions: 'Live-Vorschläge und Vorschläge auf Abruf',
    mock: 'Probeinterviews mit bewertetem Bericht',
    freeModel: 'Lite-Modell',
    sotaModel: 'Max-Modell, praktisch ohne Ratenlimit',
    oneHour: '15 Minuten Interviewzeit',
    unlimited: 'Unbegrenzte Interviewzeit',
    noRenewal: 'Keine automatische Verlängerung',
  },
  startFree: 'Gratis starten',
};
