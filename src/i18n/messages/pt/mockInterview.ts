import type { MockInterview } from '../en/mockInterview';

export const mockInterview: MockInterview = {
  eyebrow: 'Entrevista simulada',
  title: 'Ensaie antes da entrevista de verdade',
  description:
    'Uma entrevista simulada falada dentro do mesmo app de desktop. Ela pergunta, você responde em voz alta e recebe um relatório com nota sobre o que de fato disse.',
  steps: [
    {
      title: 'Escolha o formato',
      body: 'Senioridade de júnior a staff, dificuldade e 3, 5, 8 ou 12 perguntas. Mais nada para preencher: a entrevista é montada a partir do currículo e da descrição da vaga que já estão na sua conta, os mesmos que o assistente ao vivo lê.',
    },
    {
      title: 'O entrevistador fala',
      body: 'Perguntas comportamentais, técnicas, situacionais e de encerramento, feitas em voz alta no seu idioma de entrevista. Uma resposta rasa gera até duas perguntas de acompanhamento sobre o mesmo tema, do jeito que um entrevistador de verdade insiste.',
    },
    {
      title: 'Você responde em voz alta',
      body: 'Sua fala é transcrita enquanto você responde, e você avança quando estiver pronto. Depois de cada pergunta aparece uma sugestão do assistente ao vivo para comparar com a sua resposta. Desative as sugestões quando quiser pensar tudo por conta própria.',
    },
    {
      title: 'Você recebe uma avaliação',
      body: 'Uma nota geral com pontos fortes e lacunas e, depois, cada pergunta avaliada separadamente, com o motivo da nota e uma versão mais forte da sua resposta.',
    },
  ],
  details: {
    scored: {
      title: 'Avaliada com base no seu próprio material',
      body: 'Perguntas e avaliação usam o perfil e o contexto da vaga salvos na sua conta, então a simulação ensaia a vaga para a qual você vai de fato fazer a entrevista.',
    },
    languages: {
      title: 'Todos os {count} {noun}',
      body: 'Uma configuração vale para o assistente ao vivo e para a simulação. Em {voices} deles o entrevistador fala em voz alta; onde não há voz disponível, ele escreve as perguntas, e as perguntas de acompanhamento e a avaliação não mudam.',
    },
    pricing: {
      title: 'Ilimitada com assinatura',
      body: 'Uma assinatura cobre entrevistas simuladas e ao vivo, sem limite em nenhuma. No teste grátis, a simulação consome seu tempo grátis minuto a minuto e, se ele acabar, a entrevista termina ali e você ainda recebe o relatório.',
    },
    report: {
      title: 'O relatório é seu',
      body: 'Exporte como DOCX ou Markdown, no idioma da sua entrevista, e guarde junto das anotações das suas chamadas reais.',
    },
  },
  cta: 'Treine antes da entrevista real',
  guide: 'Ler o guia da entrevista simulada',
  cost: 'Quanto custa uma sessão',
};
