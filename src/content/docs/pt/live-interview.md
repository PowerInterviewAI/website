# Entrevista ao vivo {#live-interview}

Como usar o Power Interview AI durante uma entrevista ao vivo: transcrição, sugestões com IA, ajuda com código, modo furtivo, controles da janela e como salvar suas notas.

Se a entrevista ainda não aconteceu, comece pelo guia de [Entrevista simulada](/docs/mock-interview): ensaiar em voz alta é o passo antes deste.

---

## Iniciar uma sessão {#starting-a-session}

1. Abra o Power Interview AI.
2. Revise a configuração para garantir que seu perfil está completo e que os dispositivos estão configurados corretamente.
3. Clique em **Iniciar assistente ao vivo** na tela inicial para ativar a transcrição e a assistência de IA. Primeiro, o app pergunta se o contexto da vaga está atualizado. Se outros apps puderem capturar a janela, ele também avisa.

Depois de iniciado, o app começa a captar o áudio do microfone configurado (a sua voz) e o loopback de áudio do sistema (a voz do entrevistador). Os dois canais são transcritos em tempo real. As falas do entrevistador aparecem como balões de chat, com a resposta sugerida ao lado de cada pergunta.

Para parar a sessão a qualquer momento, clique em **Parar** na barra de controle ou pressione `Ctrl+Shift+Q` a partir de qualquer janela (isso também sai do modo furtivo, se estiver ativo). As duas formas encerram a sessão, oferecem salvar a entrevista e voltam para a tela inicial.

![Power Interview AI durante uma sessão ao vivo de exemplo](/media/docs/app/overview.jpg)

No macOS funciona do mesmo jeito. Aqui ele roda ao lado de uma página de notas da entrevista:

![Uma sessão ao vivo de exemplo no macOS, ao lado de notas da entrevista](/media/docs/macos/interview.jpg)

---

## Transcrição {#transcription}

### Como funciona {#how-it-works}

- Sua voz é captada pelo microfone que você seleciona.
- A voz do entrevistador é captada automaticamente pelo loopback de áudio do sistema (tudo o que este computador está tocando, nos fones ou nos alto-falantes). Não é preciso configurar nenhum dispositivo adicional.
- Os dois fluxos são enviados ao serviço de transcrição e voltam como transcrição ao vivo.
- O que o entrevistador diz aparece na tela palavra por palavra, agrupado em falas como um chat agrupa mensagens. Uma pergunta e a resposta sugerida ficam juntas.
- Suas próprias palavras não aparecem durante a chamada. Elas ficam no relatório salvo, onde cada linha traz o nome de quem falou e um horário.

---

## Idioma da entrevista {#interview-language}

Clique no **botão de idioma** na barra de controle para escolher o idioma da entrevista. O botão mostra o código atual (`EN`, `ES`, `JA`), então você vê a configuração sem abrir o menu.

![Menu de idioma da entrevista aberto na barra de controle](/media/docs/app/language-menu.png)

Uma única configuração define três coisas:

- Qual modelo de fala transcreve a chamada
- O idioma em que chegam suas sugestões de resposta
- O idioma do relatório exportado, incluindo os títulos que o resumo escreve

### Idiomas disponíveis {#available-languages}

Noventa e sete idiomas: todos os que o modelo de fala transcreve, incluindo cantonês e chinês tradicional como opções separadas. Veja a [lista completa de idiomas](/languages).

O menu de idioma abre com uma caixa de busca. Digite parte do nome em inglês, o nome do idioma na própria língua ou o código: "kurd", "粵語" e "ja" funcionam. Cada opção mostra o nome na própria língua ao lado do nome em inglês.

### Trocar de idioma no meio da entrevista {#changing-language-mid-interview}

O seletor continua disponível durante a sessão, porque uma entrevista que muda de idioma é justamente o caso para o qual você não consegue se preparar reiniciando.

As duas metades mudam em velocidades diferentes:

- As **sugestões** mudam na hora: a próxima já é gerada no novo idioma.
- A **transcrição** carrega o idioma como configuração da conexão, então os dois canais de áudio reconectam. Conte com um ou dois segundos de lacuna, e o que estava sendo dito naquele momento pode se perder.

O botão mostra um indicador de carregamento enquanto a reconexão acontece. Se a transcrição não conseguir reconectar, o botão fica vermelho e a dica diz **"Só as sugestões: a transcrição ainda está reconectando"**: suas respostas já estão no novo idioma, mas a transcrição ainda não acompanhou. O app continua tentando; se não voltar, parar e iniciar o assistente de novo resolve, porque a próxima sessão abre os dois canais no idioma salvo.

### Idiomas da direita para a esquerda {#right-to-left-languages}

Árabe, hebraico, persa, urdu e os demais idiomas escritos da direita para a esquerda aparecem nesse sentido nas perguntas, nas sugestões e no relatório exportado. A pontuação fica no lado certo da frase, e respostas que misturam sistemas de escrita (uma explicação em hebraico em torno do nome de um produto em alfabeto latino, por exemplo) mantêm a ordem. Os blocos de código continuam da esquerda para a direita, porque código é escrito da esquerda para a direita em qualquer idioma.

### A interface do próprio app {#the-apps-own-interface}

Botões, menus e janelas seguem uma configuração separada, **Idioma do app**: inglês, alemão, espanhol, francês, português, russo, japonês, coreano ou chinês simplificado. É a primeira etapa da configuração inicial e a primeira linha em **Configurações**, e nunca é deduzida do idioma da entrevista: quem fala russo e faz a entrevista em inglês quer a transcrição em inglês e o app em russo.

---

## Sugestões de resposta com IA {#ai-reply-suggestions}

As sugestões de resposta são geradas com base na transcrição atual, no seu perfil (nome, currículo) e no contexto da vaga que você configurou.

### Receber uma sugestão {#getting-a-suggestion}

As sugestões são acionadas automaticamente quando o entrevistador diz algo que pede uma resposta; interjeições como "aham" não geram cartão. A sugestão chega palavra por palavra no painel **Sugestões ao vivo**, ao lado da pergunta que ela responde. Uma pergunta feita enquanto você ainda está falando espera até você fazer uma pausa.

![Tutorial em vídeo: uma sessão de entrevista ao vivo e todos os controles da barra](/media/tutorials/03-live-interview.mp4)

### Rolar as sugestões {#scrolling-suggestions}

Você pode usar o teclado para rolar o conteúdo das sugestões de resposta sem sair da janela da videochamada (J e K rolam para baixo e para cima, L vai até o fim):

| Ação             | Windows        | macOS |
| ---------------- | -------------- | ----- |
| Rolar para cima  | `Ctrl+Shift+K` | `⌃⌥K` |
| Rolar para baixo | `Ctrl+Shift+J` | `⌃⌥J` |
| Rolar até o fim  | `Ctrl+Shift+L` | `⌃⌥L` |

---

## Sugestões de código com IA {#ai-code-suggestions}

Para praticar programação e em entrevistas técnicas que permitam ferramentas de IA, o Power Interview AI pode analisar sua tela e sugerir soluções. Muitas avaliações de programação proíbem ajuda externa, então verifique as regras antes de usar numa entrevista real.

### Fluxo de trabalho {#workflow}

1. Quando um problema de programação aparecer na tela (no navegador, na IDE ou numa tela compartilhada), pressione `Ctrl+Shift+F9` para tirar uma captura de tela. Para um problema que cabe numa só, `Ctrl+Shift+F12` captura e pede numa única etapa.
2. Você pode tirar até **6 capturas de tela** para dar mais contexto (por exemplo, partes do problema mais abaixo na página ou em outras abas). As capturas dos seus envios anteriores na mesma sessão também vão junto, até 12 imagens no total, então uma pergunta de acompanhamento é respondida com o problema original ainda à vista.
3. Pressione `Ctrl+Shift+F11` para enviar as capturas para análise (não é preciso se você usou F12). Sem nenhuma captura esperando, a mesma tecla pergunta sobre a conversa.
4. A IA processa as imagens e transmite uma solução sugerida, com código com destaque de sintaxe, para o painel **Sugestões sob demanda**, com a sua pergunta mais recente no topo.
5. Para limpar as capturas (por exemplo, por engano ou ao passar para um problema novo), pressione `Ctrl+Shift+F10`. Isso também limpa as capturas anteriores que, de outra forma, seriam enviadas junto.

![Tutorial em vídeo: uma rodada de prática de código no modo furtivo com sugestões sob demanda](/media/tutorials/05-coding-round-stealth.mp4)

![Tutorial em vídeo: uma sugestão sob demanda que descreve um diagrama de arquitetura](/media/tutorials/06-diagram-triggered-suggestion.mp4)

### Rolar as sugestões de código {#scrolling-code-suggestions}

O painel Sugestões sob demanda tem as próprias teclas: U e I rolam para baixo e para cima, O vai até o fim.

| Ação             | Windows        | macOS |
| ---------------- | -------------- | ----- |
| Rolar para cima  | `Ctrl+Shift+I` | `⌃⌥I` |
| Rolar para baixo | `Ctrl+Shift+U` | `⌃⌥U` |
| Rolar até o fim  | `Ctrl+Shift+O` | `⌃⌥O` |

---

## Modo furtivo {#stealth-mode}

Por padrão, a janela do app fica fora das capturas de tela para proteger os dados pessoais que ela mostra. Você pode permitir a captura desativando **Ocultar a janela nas capturas de tela** em Configurações, e a escolha vale também no modo furtivo. No macOS a proteção é limitada: gravadores mais recentes e alguns apps de reunião ainda conseguem capturar a janela. Essa configuração não muda as regras de uma empresa: use a ajuda ao vivo apenas onde a assistência de IA for permitida.

O modo furtivo é sobre **controle do foco**. Ele fica disponível quando uma entrevista ao vivo está em andamento. Quando ativo, a janela vira uma sobreposição que deixa passar cliques e não rouba o foco do seu desafio de programação, da IDE ou da videochamada, e o botão dela na barra de tarefas (o ícone no Dock, no macOS) fica oculto. Você continua com controle total do teclado e do mouse o tempo todo.

### Ativar o modo furtivo {#activating-stealth-mode}

Clique no botão do modo furtivo na barra de controle ou pressione `Ctrl+Shift+M` para entrar no modo furtivo. O mesmo atalho traz a janela de volta, já que a barra de controle fica oculta enquanto o modo furtivo está ativo. O modo furtivo também termina junto com a sessão.

Enquanto ele está ativo, as sugestões continuam na tela e a barra de controle dá lugar a uma linha de status fina: o estado da sessão, seu plano ou o tempo grátis restante, o estilo das sugestões, a conexão, se a janela pode ser capturada e **Ver atalhos**.

![Modo furtivo no macOS: as sugestões flutuam sobre uma janela do navegador que continua com o foco](/media/docs/macos/stealth.jpg)

### Opacidade {#opacity}

Pressione `Ctrl+Shift+N` para alternar a opacidade da janela no modo furtivo entre 80, 60, 40 e 20%, para dar uma olhada nas sugestões através de uma janela semitransparente sem tirar o foco da janela ativa. Fora do modo furtivo, a opacidade durante uma entrevista ao vivo é ajustada na barra de controle ou em **Configurações**, de 20% até totalmente opaca, em passos de 20% (80% por padrão).

### Sugestões só com dicas e com frases completas {#hint-only-and-full-sentence-suggestions}

As sugestões chegam como **só dicas** por padrão: um título com tópicos de palavras-chave que você lê de relance. Pressione `Ctrl+Shift+F7` (ou clique no seletor da barra de controle) para trocar para **frases completas**, a resposta escrita do jeito que você falaria. Isso também funciona no modo furtivo. As sugestões que já estão na tela mantêm o estilo em que foram geradas.

---

## Gerenciar a janela {#window-management}

No modo furtivo a janela ignora o mouse, por isso mover, redimensionar e dar zoom têm atalhos de teclado. Eles também funcionam fora do modo furtivo.

### Posicionar a janela {#positioning-the-window}

Use um layout no estilo do teclado numérico para encaixar a janela em qualquer posição da tela:

![Grade de posicionamento da janela: layout do teclado numérico para as zonas da tela](/media/docs/diagrams/window-positioning.svg)

### Ajuste fino de posição e tamanho {#fine-tuning-position-and-size}

| Ação                   | Windows                | macOS      |
| ---------------------- | ---------------------- | ---------- |
| Mover a janela         | `Ctrl+Alt+Shift+Arrow` | `⌃⌥⇧Arrow` |
| Redimensionar a janela | `Ctrl+Win+Shift+Arrow` | `⌃⌥⌘Arrow` |

---

## Perfil e configurações {#profile-settings}

Abra **Conta** na barra de navegação para o seu perfil, e **Configurações** para as configurações do app.

### Seu perfil {#your-profile}

| Campo              | Descrição                                                                      |
| ------------------ | ------------------------------------------------------------------------------ |
| Nome completo      | Seu nome (obrigatório): usado para identificar quem fala e nas respostas da IA |
| Perfil / currículo | Seu currículo, biografia ou portfólio (obrigatório)                            |
| Contexto           | Descrição da vaga ou requisitos do cargo para a entrevista (recomendado)       |

![Página da conta: campos de nome, currículo e contexto da vaga](/media/docs/app/account.png)

Esta é a configuração da sua entrevista, não informação geral da conta (como seu e-mail ou sua assinatura): ela fica salva na sua conta, então entrar em outro dispositivo recupera automaticamente o mesmo nome completo, perfil e contexto.

### Configurações do dispositivo {#device-settings}

| Configuração         | Onde configurar                      | Descrição                                                     |
| -------------------- | ------------------------------------ | ------------------------------------------------------------- |
| Microfone            | Opções de áudio (ícone do microfone) | O microfone em que você fala                                  |
| Idioma da entrevista | Botão de idioma (`EN`, `ES`)         | Idioma da transcrição, das sugestões e do relatório exportado |

As duas podem ser trocadas **com a sessão em andamento**. A troca de microfone é instantânea e não interrompe a transcrição; a troca de idioma reconecta a transcrição e leva um ou dois segundos. Veja [Idioma da entrevista](#interview-language) para o que acontece em cada metade.

Se um microfone que você escolher não puder ser aberto (desconectado, em uso por outro app ou bloqueado pelas permissões), a sessão continua no que já estava usando, e a barra de controle indica o dispositivo que falhou, em vez de deixar você descobrir pelo silêncio.

### Navegação {#navigation}

A **barra de navegação** à esquerda da janela tem:

- **Início**: iniciar uma entrevista simulada ou o assistente ao vivo
- **Conta**: seu perfil, mais um link para trocar a senha e ver seus pagamentos no site
- **Configurações**: idioma do app, microfone, idioma da entrevista, estilo das sugestões e configurações da janela
- **Assinatura**: seu plano e os passes que você pode comprar
- **Documentação**: ajuda dentro do app
- **Tema**: claro, escuro ou seguir o sistema
- **Sua inicial**: o menu da conta, com o idioma do app e **Sair**

Pressione `Cmd/Ctrl+K` em qualquer lugar do app para buscar uma ação, página ou configuração. Nada disso fica disponível enquanto uma entrevista está em andamento.

---

## Salvar a entrevista {#saving-the-interview}

A transcrição e as sugestões ficam só na memória até você salvar. Quando você pressiona **Parar**, o app oferece salvar a entrevista; ele pergunta o mesmo antes de qualquer ação que a descartaria: iniciar uma nova sessão, sair da conta, fechar o app, instalar uma atualização ou abrir sua conta no site. Escolha **Salvar como Word** (.docx) ou **Salvar como Markdown** (.md), cada um com:

- Um resumo da entrevista gerado por IA, com pontos fortes, pontos fracos, áreas para melhorar e próximas ações recomendadas
- A transcrição completa, com horários e identificação de quem falou
- As sugestões ao vivo concluídas, com as perguntas que elas respondem (as sugestões sob demanda não entram)

Depois você escolhe onde salvar o arquivo. **Descartar e voltar ao início** descarta a entrevista.

![Ao pressionar Parar, o app pergunta se você quer salvar a entrevista em Word ou Markdown](/media/docs/app/save-dialog.png)

![Exemplo de relatório gerado em Word](/media/docs/export/example.png)

[Exemplo de exportação: relatório de entrevista gerado em Word](/media/docs/export/example.docx)

---

## Planos e pagamentos {#plans-payments}

Toda conta começa com 15 minutos grátis no modelo Lite. Com uma assinatura, o assistente é ilimitado, no modelo Max. Seu plano e a data de término, ou o tempo grátis restante, aparecem ao vivo na barra de título e, no modo furtivo, na barra de status.

No teste grátis, uma sessão precisa de pelo menos um minuto de tempo grátis para começar. O app avisa quando faltam cerca de cinco minutos e um minuto e, quando o tempo acaba, a sessão para e oferece salvar a entrevista (no modo furtivo ela só para, e o app pergunta quando você iniciar a próxima sessão). Uma [entrevista simulada](/docs/mock-interview) consome o tempo grátis do mesmo jeito.

Para assinar:

1. Abra **Assinatura** na barra de navegação do app.
2. Escolha **Mensal** (US$ 25), **Trimestral** (US$ 60, US$ 20 por mês) ou **Anual** (US$ 180, US$ 15 por mês). O checkout abre na sua conta no site, onde você confirma a conta para continuar.
3. Conclua o pagamento em criptomoedas, e a assinatura é aplicada automaticamente. Os passes nunca renovam sozinhos; comprar outro enquanto um está ativo soma o tempo dele depois da data de término atual.

Seu histórico de pagamentos, qualquer pagamento ainda em andamento e sua senha ficam na sua [conta](/account) no site, que você também pode abrir em qualquer navegador entrando com seus dados.

---

## Referência completa de atalhos {#complete-hotkey-reference}

No macOS, o modificador base é **Control+Option** (`⌃⌥`) em vez de `Ctrl+Shift`, porque as combinações com `Ctrl+Shift` entram em conflito com atalhos do sistema. `⇧` é Shift e `⌘` é Command. Todos os atalhos `Ctrl+Shift+…` citados nesta página seguem o mesmo mapeamento.

| Ação                                                 | Windows                         | macOS         |
| ---------------------------------------------------- | ------------------------------- | ------------- |
| Parar a sessão e sair do modo furtivo                | `Ctrl+Shift+Q`                  | `⌃⌥Q`         |
| Ativar ou desativar o modo furtivo                   | `Ctrl+Shift+M`                  | `⌃⌥M`         |
| Alternar a opacidade no modo furtivo                 | `Ctrl+Shift+N`                  | `⌃⌥N`         |
| Alternar só dicas / frases completas                 | `Ctrl+Shift+F7`                 | `⌃⌥F7`        |
| Posicionar a janela (teclado numérico)               | `Ctrl+Shift+1` – `Ctrl+Shift+9` | `⌃⌥1` – `⌃⌥9` |
| Mover a janela                                       | `Ctrl+Alt+Shift+Arrow`          | `⌃⌥⇧Arrow`    |
| Redimensionar a janela                               | `Ctrl+Win+Shift+Arrow`          | `⌃⌥⌘Arrow`    |
| Aumentar/diminuir ou redefinir o zoom                | `Ctrl+Shift+[=, -, 0]`          | `⌃⌥[=, -, 0]` |
| Rolar o painel de sugestões ao vivo (baixo/cima/fim) | `Ctrl+Shift+[J, K, L]`          | `⌃⌥[J, K, L]` |
| Rolar o painel de sugestões sob demanda              | `Ctrl+Shift+[U, I, O]`          | `⌃⌥[U, I, O]` |
| Capturar a tela                                      | `Ctrl+Shift+F9`                 | `⌃⌥F9`        |
| Limpar as capturas                                   | `Ctrl+Shift+F10`                | `⌃⌥F10`       |
| Pedir uma sugestão                                   | `Ctrl+Shift+F11`                | `⌃⌥F11`       |
| Capturar se não houver captura esperando e pedir     | `Ctrl+Shift+F12`                | `⌃⌥F12`       |
