import type { Docs } from '../en/docs';

export const docs: Docs = {
  breadcrumb: {
    label: 'Trilha de navegação',
    home: 'Início',
    documentation: 'Documentação',
    notFound: 'Não encontrado',
  },
  sidebar: {
    documentation: 'Documentação',
    all: 'Toda a documentação',
    menu: 'Menu da documentação',
    menuDialog: 'Menu da documentação',
    close: 'Fechar o menu da documentação',
    groups: { start: 'Primeiros passos', use: 'Usar o app', reference: 'Referência e ajuda' },
  },
  /** Short names for the sidebar and the pager, by slug (src/lib/docs.ts GROUPS). */
  pages: {
    introduction: 'Introdução',
    'video-tutorials': 'Tutoriais em vídeo',
    installation: 'Instalação',
    'mock-interview': 'Entrevista simulada',
    'live-interview': 'Entrevista ao vivo',
    'best-practices': 'Boas práticas',
    'how-it-works': 'Como funciona',
    troubleshooting: 'Solução de problemas',
  },
  search: {
    open: 'Buscar na documentação',
    placeholder: 'Busque um guia, atalho ou erro',
    close: 'Fechar a busca',
    all: 'Todos os guias',
    results: 'Resultados da busca',
    empty: 'Nenhum resultado para "{query}"',
    emptyHint: 'Tente uma palavra mais curta ou fale direto com a gente.',
    failed: 'Não foi possível carregar a busca. Verifique sua conexão e tente de novo.',
  },
  toc: 'Nesta página',
  code: { copy: 'Copiar o código', copied: 'Copiado' },
  help: {
    updated: 'Última atualização: {date}',
    title: 'Ainda precisa de ajuda?',
    body: 'Conte o que aconteceu e qual versão você usa. A gente ajuda a resolver.',
    email: 'Enviar e-mail ao suporte',
    discord: 'Perguntar no Discord',
  },
  pager: {
    label: 'Paginação da documentação',
    previous: 'Anterior',
    next: 'Próximo',
    backToAll: 'Voltar para toda a documentação',
  },
  index: {
    title: 'Documentação',
    description:
      'Instale o app, faça uma entrevista simulada, use a ajuda ao vivo e resolva qualquer problema.',
    popular: 'Problemas comuns',
  },
  notFound: {
    heading: 'Esta página não está na documentação',
    body: 'O guia que você procura não existe ou mudou de nome. Comece pelo índice da documentação ou escolha um destes.',
    all: 'Toda a documentação',
    home: 'Voltar ao início',
  },
  linkToSection: 'Link para a seção',
  image: {
    enlarge: 'Ampliar imagem',
    enlargeNamed: 'Ampliar imagem: {alt}',
    preview: 'Prévia da imagem',
    previewNamed: 'Prévia da imagem: {alt}',
    close: 'Fechar prévia',
  },
};
