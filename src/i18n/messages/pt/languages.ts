import type { Languages } from '../en/languages';

export const languages: Languages = {
  eyebrow: 'Idiomas',
  title: 'Entrevistas em {count} {noun}',
  titleNoun: { one: 'idioma', other: 'idiomas' },
  description:
    'Pratique, receba sua nota e exporte o relatório no idioma em que você faz a entrevista. O entrevistador de IA fala em voz alta {voices} dos {count} idiomas.',
  spokenBadge: '{voices} falados pelo entrevistador',
  writtenBadge: '{written} com perguntas escritas',
  spokenAria: 'As perguntas simuladas são faladas em voz alta',
  writtenAria: 'As perguntas simuladas são escritas',
  showWritten: 'Mostrar os outros {written} idiomas',
  note: 'Num idioma sem voz disponível, a entrevista simulada é completa, não reduzida: o entrevistador escreve as perguntas em vez de falar, e as perguntas de acompanhamento, a avaliação e o relatório exportado não mudam. Árabe, hebraico, persa, urdu e os demais idiomas escritos da direita para a esquerda aparecem nesse sentido em todo o app.',
  link: 'Mais sobre a entrevista simulada',
};
