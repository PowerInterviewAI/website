# Boas práticas {#best-practices}

Tenha uma transcrição precisa, sugestões relevantes e uma entrevista mais tranquila: como escrever seu perfil, configurar o áudio, posicionar a janela e treinar os atalhos.

> **Inicie o assistente antes de entrar na chamada**, para que a transcrição e as sugestões estejam prontas desde a primeira pergunta.

> Os atalhos abaixo estão escritos na forma do Windows. No macOS, o modificador base é **Control+Option** (`⌃⌥`) em vez de `Ctrl+Shift`, então `Ctrl+Shift+M` é `⌃⌥M`. Veja a [referência completa de atalhos](/docs/live-interview) com as duas colunas lado a lado.

---

## Perfil e contexto {#profile-context-setup}

### Escreva um currículo / perfil detalhado {#write-a-detailed-cv-profile}

A qualidade das sugestões de resposta com IA depende diretamente do nível de detalhe do seu perfil. Um resumo de uma linha gera respostas genéricas. Um perfil completo gera respostas relevantes e personalizadas.

**Faça:**

- Inclua seus cargos, anos de experiência e principais responsabilidades
- Liste as tecnologias, frameworks e linguagens específicas que você conhece
- Mencione projetos relevantes com resultados mensuráveis
- Inclua soft skills e preferências de trabalho quando fizer sentido

**Evite:**

- Colar texto extraído de um PDF com a formatação embaralhada
- Deixar o campo de perfil vazio ou com texto provisório

### Adapte o contexto a cada entrevista {#tailor-the-context-to-each-interview}

O campo **Contexto** (descrição da vaga / requisitos do cargo) define diretamente o tom e o assunto das sugestões de resposta. Antes de cada entrevista:

1. Abra **Conta** na barra de navegação.
2. Substitua a descrição da vaga anterior pela da vaga atual.
3. Mantenha as principais habilidades e requisitos; corte o texto padrão sobre a empresa e seus benefícios.

![Página da conta: campos de nome, currículo e contexto da vaga](/media/docs/app/account.png)

Quanto mais o contexto estiver alinhado à entrevista real, mais direcionadas e úteis serão as sugestões.

---

## Configuração de áudio {#audio-setup}

### Use um microfone dedicado {#use-a-dedicated-microphone}

O microfone embutido do notebook costuma captar o som do teclado, o ruído do ventilador e o eco do ambiente, e tudo isso reduz a precisão da transcrição. Um headset USB ou um microfone de mesa com cancelamento de ruído dá resultados bem melhores.

### Como o áudio do entrevistador é captado {#how-interviewer-audio-is-captured}

O Power Interview AI capta a voz do entrevistador pelo loopback de áudio do sistema: ele lê qualquer áudio que este computador esteja tocando, nos fones ou nos alto-falantes. Não é preciso nenhum software extra de roteamento para a transcrição funcionar nos dois canais.

### Teste o áudio antes da entrevista {#test-audio-before-the-interview}

Faça uma sessão curta de teste alguns minutos antes de a entrevista começar:

- Diga algumas frases e confira se o medidor ao lado de **Ouvindo** na barra de controle se mexe. Suas próprias palavras não aparecem durante a sessão; elas ficam no relatório salvo.
- Toque neste computador um trecho curto de alguém falando e confira se as palavras aparecem num balão do entrevistador.
- Se o medidor ficar parado, verifique de novo se o microfone que você usa para falar está selecionado em **Opções de áudio**. O botão **Testar** ao lado do microfone em **Configurações** mostra um medidor de nível antes de qualquer sessão começar.

![Opções de áudio: confira se o microfone correto está selecionado](/media/docs/app/audio-options.png)

### Um headset que parou de funcionar tem solução {#a-dead-headset-is-recoverable}

Se o seu microfone falhar no meio da entrevista, você não precisa parar a sessão para resolver. Abra **Opções de áudio** e escolha outro dispositivo: a troca é instantânea, a transcrição não é interrompida e o histórico de sugestões continua onde estava. Se o novo dispositivo não puder ser aberto, a sessão continua no que já estava usando, em vez de ficar em silêncio.

### Defina o idioma da entrevista antes de começar {#set-the-interview-language-before-you-start}

Escolha o idioma da entrevista em **Configurações** como parte da preparação, e não com a entrevista já em andamento. Dá para trocá-lo no meio da sessão pelo **botão de idioma** na barra de controle, mas a transcrição precisa reconectar no novo idioma, o que leva um ou dois segundos e pode perder o que estava sendo dito naquele momento. Definir antes evita pagar esse preço no meio de uma pergunta.

---

## Fluxo das sugestões de código {#code-suggestion-workflow}

### Capture vários ângulos do problema {#capture-multiple-angles-of-the-problem}

Uma única captura de um enunciado longo costuma deixar de fora detalhes importantes. Use até seis capturas de tela para cobrir:

- A descrição completa do problema
- Exemplos de entrada e as saídas esperadas
- Quaisquer restrições ou exemplos relevantes mais abaixo na página

Pressione `Ctrl+Shift+F9` para cada captura e depois `Ctrl+Shift+F11` para enviar (use `Ctrl+Shift+F10` para limpar as capturas se errar).

Para uma pergunta de acompanhamento, como um teste que falha ou uma nova restrição, capture só a parte nova e envie: as capturas anteriores da sessão vão junto (até 12 imagens no total). Pressione `Ctrl+Shift+F10` antes de passar para outro problema, para o antigo não se misturar.

---

## Modo furtivo e posição da janela {#stealth-mode-window-placement}

Por padrão, a janela do app fica fora das capturas de tela para proteger os dados pessoais que ela mostra. No macOS, alguns gravadores e apps de reunião mais recentes ainda conseguem capturá-la. Antes de usar numa entrevista real, confirme que a empresa ou a plataforma de avaliação permite assistência de IA.

### Defina a posição da janela antes da entrevista {#set-up-your-window-position-before-the-interview}

Decida onde a janela do Power Interview AI vai ficar na tela antes de a entrevista começar. Use `Ctrl+Shift+1` a `Ctrl+Shift+9` para encaixá-la na zona da tela que preferir. Os cantos superior direito e inferior direito costumam ser os que menos atrapalham.

Posicione a janela de forma que ela fique:

- Visível para você com uma olhada
- Sem cobrir o conteúdo que você precisa ver (sua IDE, o vídeo do entrevistador)

### Ative o modo furtivo durante desafios de programação {#enable-stealth-mode-during-coding-challenges}

Ative o modo furtivo (`Ctrl+Shift+M`) durante uma sessão ao vivo sempre que precisar digitar ou usar a IDE sem que a janela do Power Interview AI capture o foco sem querer. Assim, o que você digita vai para o lugar certo.

### Use dois monitores {#use-a-dual-monitor-setup}

Se você tem dois monitores, deixe a videochamada no que tem a câmera e o Power Interview AI no outro, para ele nunca cobrir o entrevistador.

### Treine os atalhos antes {#practice-the-hotkeys-beforehand}

Durante uma entrevista, você controla o app principalmente pelo teclado. Treine até conseguir:

- Rolar as sugestões sem olhar para o teclado
- Capturar e enviar uma captura de tela de memória
- Ativar o modo furtivo e mudar a opacidade sem hesitar

Procurar um atalho no meio de uma pergunta custa a atenção que deveria estar no entrevistador.

---

## Ensaie com uma entrevista simulada {#rehearse-with-a-mock-interview}

O assistente rende mais quando confirma uma resposta que você já ia dar, e não quando fornece uma que você nunca disse em voz alta. Uma [entrevista simulada](/docs/mock-interview) é o caminho para chegar lá: ela usa o mesmo perfil e o mesmo contexto da vaga da sessão real, então as perguntas são as que a vaga vai fazer de verdade.

- **Faça uma com o mesmo contexto da entrevista.** Uma simulação para a descrição da vaga que você acabou de colar ensaia essa vaga, e não entrevistas em geral.
- **Faça na senioridade do anúncio, não na que você tem.** A diferença entre as duas é justamente o que treinar.
- **Leia o relatório antes da lista de verificação abaixo.** A seção de pontos a melhorar é uma lista do que preparar, escrita a partir do que você realmente disse.
- **Desative as sugestões ao vivo na primeira vez.** Elas vêm ativadas por padrão e mostram o que o assistente teria respondido pouco depois de cada pergunta, o que vale comparar com a sua própria resposta, mas só depois que você tiver dado a sua.

---

## Lista de verificação antes da entrevista {#pre-interview-checklist}

Antes de cada entrevista, passe por esta lista:

- [ ] O perfil (nome, currículo) está atualizado
- [ ] O campo Contexto tem a descrição correta desta vaga
- [ ] Uma entrevista simulada foi feita com esse contexto, e o relatório foi lido
- [ ] **O Power Interview AI foi iniciado antes de entrar na reunião**
- [ ] O microfone está selecionado e testado
- [ ] O idioma da entrevista é o idioma em que a entrevista vai de fato acontecer
- [ ] A janela do Power Interview AI está posicionada e os atalhos foram testados

---

## Uso ético {#ethical-use}

Use com responsabilidade:

- As sugestões da IA são um ponto de partida: adapte-as com suas próprias palavras. Repetir uma sugestão palavra por palavra pode soar artificial.
- Siga as regras de entrevista de cada empresa. Se a assistência de IA for proibida, ou se usá-la sem avisar apresentar o seu trabalho de forma enganosa, não use a ajuda ao vivo nem as sugestões de código.
- Garanta que o seu uso respeite os termos de serviço da plataforma que hospeda a entrevista e as leis aplicáveis no seu local.
