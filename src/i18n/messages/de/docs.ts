import type { Docs } from '../en/docs';

export const docs: Docs = {
  breadcrumb: {
    label: 'Brotkrümelnavigation',
    home: 'Start',
    documentation: 'Dokumentation',
    notFound: 'Nicht gefunden',
  },
  sidebar: {
    documentation: 'Dokumentation',
    all: 'Gesamte Dokumentation',
    menu: 'Doku-Menü',
    menuDialog: 'Dokumentationsmenü',
    close: 'Dokumentationsmenü schließen',
    groups: { start: 'Erste Schritte', use: 'Die App nutzen', reference: 'Referenz und Hilfe' },
  },
  /** Short names for the sidebar and the pager, by slug (src/lib/docs.ts GROUPS). */
  pages: {
    introduction: 'Einführung',
    'video-tutorials': 'Video-Tutorials',
    installation: 'Installation',
    'mock-interview': 'Probeinterview',
    'live-interview': 'Live-Interview',
    'best-practices': 'Best Practices',
    'how-it-works': 'Funktionsweise',
    troubleshooting: 'Fehlerbehebung',
  },
  search: {
    open: 'Doku durchsuchen',
    placeholder: 'Anleitung, Tastenkürzel oder Fehler suchen',
    close: 'Suche schließen',
    all: 'Alle Anleitungen',
    results: 'Suchergebnisse',
    empty: 'Keine Treffer für „{query}“',
    emptyHint: 'Versuch es mit einem kürzeren Wort oder frag uns direkt.',
    failed:
      'Die Suche konnte nicht geladen werden. Prüfe deine Verbindung und versuch es noch einmal.',
  },
  toc: 'Auf dieser Seite',
  code: { copy: 'Code kopieren', copied: 'Kopiert' },
  help: {
    updated: 'Zuletzt aktualisiert: {date}',
    title: 'Kommst du nicht weiter?',
    body: 'Schreib uns, was passiert ist und welche Version du nutzt. Wir helfen dir weiter.',
    email: 'Support per E-Mail',
    discord: 'Auf Discord fragen',
  },
  pager: {
    label: 'Seitennavigation der Dokumentation',
    previous: 'Zurück',
    next: 'Weiter',
    backToAll: 'Zurück zur gesamten Dokumentation',
  },
  index: {
    title: 'Dokumentation',
    description: 'App installieren, Probeinterview führen, Live-Hilfe nutzen und Probleme lösen.',
    popular: 'Häufige Probleme',
  },
  notFound: {
    heading: 'Diese Seite gibt es in der Doku nicht',
    body: 'Die gesuchte Anleitung gibt es nicht oder sie wurde umbenannt. Starte bei der Übersicht der Dokumentation oder wähle eine dieser Seiten.',
    all: 'Gesamte Dokumentation',
    home: 'Zur Startseite',
  },
  linkToSection: 'Link zu diesem Abschnitt',
  image: {
    enlarge: 'Bild vergrößern',
    enlargeNamed: 'Bild vergrößern: {alt}',
    preview: 'Bildvorschau',
    previewNamed: 'Bildvorschau: {alt}',
    close: 'Vorschau schließen',
  },
};
