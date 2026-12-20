import type { Story } from '../en/story';

export const story: Story = {
  answer: {
    eyebrow: 'Entrevista simulada',
    title: 'Ouça como soa uma resposta melhor',
    description:
      'Responda em voz alta. O relatório mostra por que sua resposta recebeu aquela nota e escreve uma versão melhor a partir da sua própria experiência.',
    question: 'Conte sobre uma vez em que você lidou com um prazo difícil.',
    weakLabel: 'Sua primeira tentativa',
    strongLabel: 'Resposta melhorada',
    weak: 'Uma vez tivemos um prazo apertado, então o time trabalhou bastante e no fim deu certo.',
    strong:
      'Quando um cliente antecipou o lançamento em duas semanas, reduzi o escopo às três funcionalidades de que ele precisava, realoquei duas pessoas e entregamos na nova data.',
    scoreLabel: 'Nota da resposta',
    replay: 'Repetir',
    points: [
      'Nota pergunta por pergunta',
      'Perguntas complementares em respostas rasas',
      'Exportação em DOCX ou Markdown',
    ],
  },
  tour: {
    title: 'Veja tudo em 90 segundos',
    description:
      'Entrevistas simuladas, ajuda ao vivo, rodadas de código e o relatório inteligente depois da chamada, com narração em inglês. As pessoas que aparecem são fictícias.',
    play: 'Assistir ao tour de 90 segundos',
  },
  modes: {
    eyebrow: 'Um app, dois modos',
    title: 'Antes da entrevista e durante ela',
    description:
      'Pratique com um entrevistador de IA que avalia você e deixe a ajuda ao vivo aberta na chamada real. Use um ou os dois.',
    shared:
      'Os dois modos leem o mesmo currículo e a mesma vaga, e ambos são ilimitados em qualquer assinatura.',
    mock: {
      tag: 'Antes',
      title: 'Entrevista simulada',
      body: 'Um entrevistador de IA faz as perguntas em voz alta, insiste nas respostas rasas e dá nota a cada uma.',
      points: [
        'Perguntas escritas para o seu cargo e senioridade',
        'Até duas perguntas complementares por pergunta',
        'Um relatório com nota e uma resposta melhor para cada uma',
      ],
      link: 'Como funciona a entrevista simulada',
    },
    live: {
      tag: 'Durante',
      title: 'Entrevista ao vivo',
      body: 'Transcrição ao vivo e pontos-chave curtos ao lado do Zoom, Google Meet ou Teams enquanto a chamada acontece.',
      points: [
        'Transcrição dos dois lados da chamada',
        'Sugestões baseadas no seu currículo',
        'Ajuda com código a partir de uma captura de tela',
      ],
      link: 'Como funciona a ajuda ao vivo',
    },
  },
  live: {
    eyebrow: 'Entrevista ao vivo',
    title: 'Pontos-chave enquanto a chamada acontece',
    description:
      'O app ouve os dois lados da chamada e mostra ao lado dela pontos curtos e relevantes, tirados do seu currículo e da vaga a que você se candidatou. Nenhum bot entra na reunião.',
    points: [
      {
        title: 'As duas vozes, transcritas',
        body: 'Seu microfone e o áudio da chamada, com a identificação de quem fala, enquanto a conversa acontece.',
      },
      {
        title: 'Sugestões a partir da sua experiência',
        body: 'Cada uma se baseia no seu currículo e na vaga, não em conselhos genéricos.',
      },
      {
        title: 'Troque de idioma no meio da chamada',
        body: 'As sugestões acompanham na hora, em qualquer um dos {count} idiomas.',
      },
      {
        title: 'Exporte a sessão',
        body: 'Salve um resumo, a transcrição e suas sugestões ao vivo em Word ou Markdown.',
      },
    ],
    imageAlt:
      'Power Interview AI numa sessão ao vivo de exemplo: cada pergunta do entrevistador em um balão de conversa, com uma resposta sugerida abaixo',
    cta: 'Teste a ajuda ao vivo grátis',
    note: 'Use a ajuda ao vivo só em entrevistas que permitam ferramentas de IA. Siga sempre as regras de cada empresa.',
  },
  roles: {
    eyebrow: 'Qualquer trabalho',
    title: 'Seu cargo. Suas perguntas.',
    description:
      'Adicione seu currículo e a vaga. Cada pergunta é escrita para o cargo que você quer.',
    controls: {
      previous: 'Cargo anterior',
      next: 'Próximo cargo',
      pause: 'Pausar apresentação',
      play: 'Reproduzir apresentação',
      slide: '{n} de {total}',
    },
    items: {
      developer: {
        label: 'Desenvolvimento',
        question: 'Como você projetaria um limitador de requisições para uma API pública?',
      },
      sales: {
        label: 'Vendas',
        question: 'Como você recuperaria um negócio que esfriou antes do fim do trimestre?',
      },
      nurse: {
        label: 'Enfermagem',
        question:
          'Como você prioriza o cuidado quando dois pacientes precisam de você ao mesmo tempo?',
      },
      teacher: {
        label: 'Educação',
        question: 'Como você apoia um aluno que ficou para trás em relação à turma?',
      },
      finance: {
        label: 'Finanças',
        question: 'Conte sobre uma previsão que deu errado e o que você mudou.',
      },
    },
  },
  coding: {
    eyebrow: 'Para desenvolvedores',
    title: 'Prepare-se para a etapa de programação ao vivo',
    description:
      'Transforme qualquer problema de programação num passo a passo guiado e pratique explicá-lo do jeito que o entrevistador espera.',
    steps: [
      {
        title: 'Capture o problema',
        body: 'Adicione até seis capturas de tela do enunciado, das restrições e dos exemplos.',
      },
      {
        title: 'Veja a abordagem',
        body: 'Receba uma solução sugerida, em tempo real, com destaque de sintaxe.',
      },
      {
        title: 'Explique você mesmo',
        body: 'Repasse a lógica, os casos de borda e a complexidade até dominar a solução.',
      },
    ],
    panel: 'Sugestão de código',
    approachLabel: 'Abordagem',
    approach: 'Ordene pelo início e mescle cada intervalo que se sobrepõe ao anterior.',
    complexityLabel: 'Complexidade',
    note: 'Use para praticar e em entrevistas que permitam ferramentas de IA. Siga sempre as regras de cada empresa.',
    cta: 'Praticar entrevistas de código',
  },
  notes: {
    eyebrow: 'Notas da entrevista',
    title: 'Suas notas se escrevem sozinhas',
    description:
      'Nada para digitar enquanto você fala. Quando a chamada termina, o app transforma a transcrição em notas estruturadas, para você lembrar o que foi perguntado e saber o próximo passo.',
    points: [
      {
        title: 'Um resumo da chamada com IA',
        body: 'O que foi discutido, onde você foi bem, o que melhorar e os próximos passos.',
      },
      {
        title: 'A transcrição completa',
        body: 'Cada fala da conversa, com quem falou e o horário.',
      },
      {
        title: 'Suas sugestões ao vivo',
        body: 'Os pontos que você viu, ao lado da pergunta que cada um respondia.',
      },
      {
        title: 'Word ou Markdown',
        body: 'A exportação é oferecida ao encerrar a sessão e antes de qualquer ação que a descarte.',
      },
    ],
    panel: 'Notas da entrevista',
    sample: {
      title: 'Entrevista para Customer Success Manager - Alex Rivera',
      date: 'Data/Hora: 12/03/2026, 05:21',
      summaryHeading: 'Resumo',
      summary:
        'Abordou recuperação de contas, planejamento de renovações e gestão de escalonamentos. Respostas específicas, começando pelo resultado.',
      strengths: {
        heading: 'Pontos fortes',
        items: ['Exemplos claros, resultado primeiro', 'Retorno rápido e pessoal'],
      },
      nextSteps: {
        heading: 'Próximos passos',
        items: ['Enviar o exemplo de plano de recuperação', 'Preparar métricas de renovação'],
      },
      transcriptHeading: 'Transcrição',
      transcript: [
        {
          speaker: 'Entrevistador',
          text: 'Conte sobre uma vez em que você reconquistou um cliente insatisfeito.',
        },
        {
          speaker: 'Alex Rivera',
          text: 'Nosso maior cliente estava chateado com uma entrega atrasada. Liguei no mesmo dia e combinamos um plano de recuperação.',
        },
      ],
    },
    cta: 'Tenha notas da sua próxima chamada',
    note: 'As notas vêm de uma sessão ao vivo: use só em entrevistas que permitam ferramentas de IA e siga sempre as regras de cada empresa.',
  },
  checker: {
    label: 'Meu idioma é compatível?',
    placeholder: 'Digite um idioma, como tâmil ou தமிழ்',
    voice: 'Falado e escrito',
    written: 'Perguntas escritas',
    none: 'Nenhum resultado. Tente o nome em inglês ou no próprio idioma.',
  },
};
