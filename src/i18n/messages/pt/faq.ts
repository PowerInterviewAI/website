import type { Faq } from '../en/faq';

export const faq: Faq = {
  eyebrow: 'FAQ',
  seeAll: 'Ver todas as perguntas',
  title: 'Perguntas frequentes',
  description: 'Tudo o que vale saber antes de instalar.',
  categories: {
    gettingStarted: 'Primeiros passos',
    product: 'Produto',
    privacy: 'Privacidade e dados',
    billing: 'Planos e cobrança',
  },
  stillQuestions: 'Ainda tem dúvidas?',
  contact: 'Fale com a gente',
  items: [
    {
      question: 'É legal usar o Power Interview AI?',
      category: 'gettingStarted',
      answer:
        'O Power Interview AI foi feito para fins legítimos de estudo e preparação para entrevistas. Mesmo assim, é sua responsabilidade garantir que o seu uso respeite as leis aplicáveis e os termos das plataformas que você usa. Use sempre de forma ética e legal.',
    },
    {
      question: 'Posso treinar com uma entrevista simulada?',
      category: 'product',
      answer:
        'Sim, e ela acontece dentro do app, sem mandar você para outra ferramenta. Escolha uma senioridade, uma dificuldade e uma duração de 3, 5, 8 ou 12 perguntas, e um entrevistador de IA faz as perguntas em voz alta no seu idioma de entrevista, aprofunda com até duas perguntas de acompanhamento quando a resposta deixa algo em aberto e escuta enquanto você responde no microfone. As perguntas e a avaliação usam o currículo e a descrição da vaga já salvos na sua conta. No final você recebe uma nota geral com pontos fortes e lacunas, além de cada pergunta avaliada separadamente com justificativa e uma versão mais forte da sua resposta, exportável em DOCX ou Markdown.',
    },
    {
      question: 'Como funciona a proteção da privacidade?',
      category: 'privacy',
      answer:
        'A configuração da sua entrevista (nome completo, perfil/currículo e contexto) fica salva na sua conta para acompanhar você em todos os dispositivos. Durante uma sessão, o áudio é transmitido aos nossos serviços para transcrição, e a transcrição e o seu perfil são usados para escrever cada sugestão. As capturas de tela são enviadas no momento em que você as tira e excluídas em até seis horas. O áudio e as transcrições nunca são guardados nos nossos servidores. Seu token de sessão e as configurações do dispositivo ficam no seu computador. Nunca vendemos suas informações pessoais.',
    },
    {
      question: 'Qual modelo de IA gera as sugestões?',
      category: 'product',
      answer:
        'O modelo é fornecido para você: não há nada para conectar ou configurar. Contas novas usam nosso modelo Lite nos 15 minutos grátis, e uma assinatura leva você ao nosso modelo Max, sem limite de uso na prática.',
    },
    {
      question: 'Quais plataformas são compatíveis?',
      category: 'gettingStarted',
      answer:
        'O Power Interview AI funciona no Windows 10/11 e no macOS 14.4 ou posterior, em Macs com Apple Silicon e com Intel.',
    },
    {
      question: 'Em quais idiomas posso fazer entrevistas?',
      category: 'product',
      answer:
        'São 97, do inglês, espanhol, chinês e hindi ao cantonês, suaíli, persa e tâmil. A lista completa está na seção Idiomas da página inicial, e o seletor de idioma do app tem busca. Em 44 deles o entrevistador simulado fala em voz alta, e nos demais escreve as perguntas. Uma única configuração define qual modelo de fala transcreve a chamada, em que idioma chegam suas sugestões e em que idioma o relatório é exportado. Você pode mudar no meio da entrevista: a transcrição reconecta no novo idioma e as sugestões mudam na hora. Árabe, hebraico, persa, urdu e os demais idiomas escritos da direita para a esquerda aparecem nesse sentido em todo o app.',
    },
    {
      question: 'Preciso de um hardware especial para usar o Power Interview AI?',
      category: 'gettingStarted',
      answer:
        'Não. O Power Interview AI funciona na maioria dos computadores Windows e Mac modernos. Você precisa de um microfone funcionando e de uma conexão estável com a internet.',
    },
    {
      question: 'Qual é a precisão da transcrição com IA?',
      category: 'product',
      answer:
        'Depende principalmente da qualidade do áudio: um microfone limpo e uma conexão estável dão os melhores resultados. Seu microfone e o áudio da chamada são transcritos em dois canais separados, então cada fala é atribuída à pessoa certa.',
    },
    {
      question: 'Posso usar em entrevistas de programação?',
      category: 'product',
      answer:
        'Sim. Tire até seis capturas de tela de um problema de programação para receber uma abordagem sugerida e o código com destaque de sintaxe. Use para treinar como explicar soluções e em entrevistas que permitam ferramentas de IA.',
    },
    {
      question: 'Posso usar durante uma entrevista real?',
      category: 'privacy',
      answer:
        'A ajuda ao vivo pode funcionar ao lado do Zoom, Google Meet ou Teams, mas algumas empresas e plataformas de avaliação não permitem assistência de IA. Verifique as regras de cada entrevista e use apenas onde for permitido. Por padrão, a janela do app fica fora das capturas de tela para proteger os dados pessoais exibidos.',
    },
    {
      question: 'Quanto custa uma entrevista simulada?',
      category: 'billing',
      answer:
        'Nada além do seu plano. Com uma assinatura, as entrevistas simuladas são ilimitadas. No teste grátis, a simulação consome seu tempo grátis minuto a minuto, como o assistente ao vivo: uma sessão de 5 perguntas costuma levar uns 13 minutos e uma de 8 uns 20, então os 15 minutos grátis dão para uma sessão completa de 5 perguntas. Se o seu tempo grátis acabar no meio da entrevista, ela termina ali e você ainda recebe o relatório.',
    },
    {
      question: 'Como funciona a assinatura?',
      category: 'billing',
      answer:
        'Toda conta começa com 15 minutos grátis no modelo Lite. Depois disso, uma assinatura dá entrevistas ao vivo e simuladas ilimitadas no modelo Max: US$ 25 por um mês, US$ 60 por um trimestre (US$ 20 ao mês) ou US$ 180 por um ano (US$ 15 ao mês). É um passe pré-pago, não uma cobrança recorrente: nada renova sozinho, e comprar outro passe enquanto um está ativo soma o tempo dele depois da data de término atual.',
    },
    {
      question: 'Quais formas de pagamento vocês aceitam?',
      category: 'billing',
      answer:
        'Apenas criptomoedas. Não há pagamento por cartão, PayPal ou banco, então nunca pedimos dados de cartão nem bancários. Você paga uma única vez por um passe mensal, trimestral ou anual na sua conta no nosso site, que o app abre para você.',
    },
    {
      question: 'Tem teste grátis?',
      category: 'billing',
      answer:
        'Sim! Novos usuários ganham 15 minutos grátis com nosso modelo Lite, sem limite de uso na prática. Eles incluem todos os recursos: sugestões ao vivo, sugestões sob demanda e entrevistas simuladas. Uma assinatura leva você ao modelo Max com tempo de entrevista ilimitado.',
    },
    {
      question: 'Posso usar minha conta em mais de um computador?',
      category: 'billing',
      answer:
        'Sim. Seu perfil acompanha você em qualquer computador em que você entrar. Mas uma conta só faz uma entrevista por vez: começar uma entrevista num segundo computador encerra a que está rodando no primeiro.',
    },
    {
      question: 'Posso pedir reembolso?',
      category: 'billing',
      answer:
        'Os reembolsos são tratados pela nossa equipe de suporte. Escreva para {email} em até 14 dias após a compra, com o número do seu pedido. Se o reembolso for aprovado, encerramos o tempo de assinatura correspondente e devolvemos o dinheiro para você.',
    },
  ],
};
