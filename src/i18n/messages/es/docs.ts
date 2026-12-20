import type { Docs } from '../en/docs';

export const docs: Docs = {
  breadcrumb: {
    label: 'Ruta de navegación',
    home: 'Inicio',
    documentation: 'Documentación',
    notFound: 'No encontrado',
  },
  sidebar: {
    documentation: 'Documentación',
    all: 'Toda la documentación',
    menu: 'Menú de la documentación',
    menuDialog: 'Menú de la documentación',
    close: 'Cerrar el menú de la documentación',
    groups: { start: 'Primeros pasos', use: 'Usar la app', reference: 'Referencia y ayuda' },
  },
  /** Short names for the sidebar and the pager, by slug (src/lib/docs.ts GROUPS). */
  pages: {
    introduction: 'Introducción',
    'video-tutorials': 'Videotutoriales',
    installation: 'Instalación',
    'mock-interview': 'Entrevista simulada',
    'live-interview': 'Entrevista en directo',
    'best-practices': 'Buenas prácticas',
    'how-it-works': 'Cómo funciona',
    troubleshooting: 'Solución de problemas',
  },
  search: {
    open: 'Buscar en la documentación',
    placeholder: 'Busca una guía, un atajo o un error',
    close: 'Cerrar la búsqueda',
    all: 'Todas las guías',
    results: 'Resultados de la búsqueda',
    empty: 'Sin resultados para «{query}»',
    emptyHint: 'Prueba con una palabra más corta o pregúntanos directamente.',
    failed: 'No se pudo cargar la búsqueda. Comprueba tu conexión e inténtalo de nuevo.',
  },
  toc: 'En esta página',
  code: { copy: 'Copiar el código', copied: 'Copiado' },
  help: {
    updated: 'Última actualización: {date}',
    title: '¿Sigues con dudas?',
    body: 'Cuéntanos qué ha pasado y qué versión usas. Te ayudamos a resolverlo.',
    email: 'Escribir a soporte',
    discord: 'Preguntar en Discord',
  },
  pager: {
    label: 'Paginación de la documentación',
    previous: 'Anterior',
    next: 'Siguiente',
    backToAll: 'Volver a toda la documentación',
  },
  index: {
    title: 'Documentación',
    description:
      'Instala la app, haz una entrevista de práctica, usa la ayuda en directo y resuelve cualquier problema.',
    popular: 'Problemas frecuentes',
  },
  notFound: {
    heading: 'Esta página no está en la documentación',
    body: 'La guía que buscas no existe o ha cambiado de nombre. Empieza por el índice de la documentación o elige una de estas.',
    all: 'Toda la documentación',
    home: 'Volver al inicio',
  },
  linkToSection: 'Enlace a la sección',
  image: {
    enlarge: 'Ampliar imagen',
    enlargeNamed: 'Ampliar imagen: {alt}',
    preview: 'Vista previa de la imagen',
    previewNamed: 'Vista previa de la imagen: {alt}',
    close: 'Cerrar vista previa',
  },
};
