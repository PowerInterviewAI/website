# Como funciona {#how-it-works}

Como o Power Interview AI funciona por dentro: o que roda no seu computador, o que roda na nuvem e como o áudio vira transcrições, sugestões e relatórios.

---

## Visão geral {#overview}

O Power Interview AI tem três camadas:

1. **App para desktop**: interface, controles da sessão, configurações e estado local
2. **Runtime local**: captura de áudio e integrações com o sistema operacional
3. **Serviços na nuvem**: transcrição, inferência do LLM e APIs de conta e pagamento

Juntas, essas camadas oferecem transcrição com baixa latência, sugestões transmitidas em tempo real e fluxos de exportação. As configurações do dispositivo ficam no seu computador; a configuração da sua entrevista fica salva na sua conta, para acompanhar você em todos os dispositivos.

---

## Diagrama de componentes {#component-diagram}

![Visão geral da arquitetura: componentes e conexões](/media/docs/diagrams/architecture.svg)

---

## App para desktop {#desktop-app}

O app para desktop é construído com Electron + React e inclui:

- Autenticação e gerenciamento da conta
- Armazenamento da configuração (perfil, currículo, contexto, preferências)
- Estado da sessão ao vivo (status, transcrição, sugestões, capturas)
- Painéis da interface para as sugestões ao vivo (com as perguntas do entrevistador) e as sugestões sob demanda
- Modo furtivo e controles por atalhos

---

## Fluxo de áudio e transcrição {#audio-and-transcription-flow}

Durante uma sessão, o app capta:

- A entrada do seu microfone
- O loopback de áudio do sistema (o áudio do entrevistador)

Os dois fluxos são enviados para transcrição em tempo real. As falas do entrevistador aparecem na tela conforme chegam; as suas ficam guardadas para as sugestões e para o relatório salvo.

O idioma da entrevista é uma propriedade dessas duas conexões, não do dispositivo de áudio, e é por isso que as duas configurações se comportam de forma diferente com a sessão em andamento. Trocar o **microfone** substitui a fonte de áudio que alimenta uma conexão já aberta, então nada reconecta e a transcrição não é interrompida. Trocar o **idioma** exige reabrir os dois canais com o modelo de fala daquele idioma, o que leva um ou dois segundos.

Seu microfone só alimenta o seu próprio canal. O canal do entrevistador é o áudio de loopback captado da chamada e não tem dispositivo para trocar.

---

## Fluxo das sugestões {#suggestion-flow}

### Sugestões de resposta {#reply-suggestions}

Quando há um novo trecho de transcrição disponível, o app envia o contexto relevante (transcrição + perfil + contexto da vaga + idioma da entrevista) ao serviço de LLM e transmite as sugestões de volta para a interface.

Nem toda fala do entrevistador precisa de resposta. Antes de fazer um pedido, o app classifica a fala localmente: uma simples confirmação ("aham", "certo, tá") é descartada sem pedido e sem que nenhum cartão apareça, uma pergunta completa é respondida na hora, e qualquer coisa ambígua espera um pouco, caso o reconhecimento de fala tenha dividido uma pergunta em duas linhas. É por isso que interjeições curtas do entrevistador não geram um cartão de sugestão que aparece e some.

### Sugestões de código {#code-suggestions}

Quando você tira capturas de tela, o app as envia ao serviço de sugestões de código e depois transmite a resposta, formatada, para o painel Sugestões sob demanda.

---

## Fluxo da entrevista simulada {#mock-interview-flow}

Uma [entrevista simulada](/docs/mock-interview) reaproveita as camadas de transcrição e de LLM acima, ligadas num ciclo diferente e num caminho de áudio diferente.

- **Um canal, não dois.** Não há chamada para captar, então o app nunca abre o canal de loopback. Só o seu microfone é transcrito.
- **A fala do entrevistador é gerada e depois falada.** A próxima pergunta é escrita a partir do seu perfil, do contexto da vaga, da configuração escolhida e das perguntas já feitas, depois sintetizada em voz e transmitida de volta em partes. Seu microfone fica bloqueado enquanto ela toca, mais um pequeno intervalo por causa do eco do ambiente, para que a pergunta não seja transcrita como parte da sua resposta.
- **A sua fala é transcrita e avaliada.** Quando você envia uma resposta, ou uma pausa longa o bastante a envia por você, a fala é avaliada, e o entrevistador faz uma pergunta de acompanhamento sobre a mesma pergunta ou passa para a próxima.
- **O relatório é uma passada final pela sessão inteira.** Todas as perguntas e respostas são avaliadas juntas no final, e é por isso que ele leva um momento e que sair antes avalia só o que foi respondido.

Quando o idioma da entrevista não tem voz disponível, a síntese é totalmente pulada: a pergunta é escrita em vez de falada e a sessão vai direto para a escuta.

---

## Armazenamento de dados {#data-storage}

Os dados locais persistentes incluem:

- Tokens de login e de sessão
- Preferências do usuário (tema, idioma do app, dispositivos selecionados, comportamento da interface)
- Sua senha, só se você marcar **Lembrar de mim**, criptografada com o repositório de chaves do seu sistema operacional

As informações do seu perfil (nome, currículo, contexto) não ficam guardadas localmente: elas ficam salvas na sua conta e são carregadas quando você entra.

O conteúdo da transcrição e das sugestões da sessão fica na memória enquanto o app está aberto e só é exportado quando você pede. As capturas de tela ficam nos nossos servidores apenas temporariamente e são excluídas em até seis horas.

---

## Ciclo de vida da sessão {#session-lifecycle}

1. O usuário clica em **Iniciar assistente ao vivo** na tela inicial
2. O app valida a configuração obrigatória
3. A captura de áudio e a transcrição começam
4. As perguntas do entrevistador e as sugestões chegam ao vivo na interface
5. O usuário clica em **Parar** ou pressiona o atalho de parar
6. A sessão para, o app oferece salvar a entrevista e volta para a tela inicial

---

## Planos {#plans}

Toda conta começa com 15 minutos grátis no modelo Lite, com todos os recursos. Uma assinatura, de US$ 25 por um mês, US$ 60 por um trimestre (US$ 20 por mês) ou US$ 180 por um ano (US$ 15 por mês), dá entrevistas ao vivo e simuladas ilimitadas no modelo Max. Os passes são pré-pagos em criptomoedas e nunca renovam sozinhos; comprar outro enquanto um está ativo soma o tempo dele depois da data de término atual.

No teste grátis, as sessões ao vivo e simuladas consomem o tempo grátis minuto a minuto, da primeira palavra até o fim da sessão. Qualquer sessão precisa de pelo menos um minuto de tempo grátis para começar, o app avisa quando faltam cinco minutos e um minuto, e uma sessão para quando o tempo grátis acaba; uma entrevista simulada ainda entrega o relatório. O tempo dos assinantes nunca é contado.
