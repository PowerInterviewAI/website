# Solução de problemas {#troubleshooting}

Soluções para problemas comuns do Power Interview AI: erros ao abrir o app e ao entrar, transcrição ausente ou atrasada, sugestões vazias, capturas de tela em branco e atalhos.

---

## Instalação e inicialização {#installation-startup}

### O Windows ou o macOS bloqueia o instalador {#windows-or-macos-blocks-the-installer}

- **"O Windows protegeu o computador"**: o instalador para Windows ainda não tem assinatura de código. Clique em **Mais informações** e depois em **Executar assim mesmo**.
- **"O app está danificado" no macOS**: isso afeta versões anteriores à v1.9.5. Baixe o [instalador mais recente](/docs/installation).

### O app não abre depois da instalação {#the-app-does-not-launch-after-installation}

**Possíveis causas e soluções:**

- **Runtime ausente**: confira se você está numa versão compatível do sistema operacional (Windows 10/11 ou macOS 14.4+).
- **Antivírus bloqueando**: alguns antivírus colocam em quarentena os executáveis de apps para desktop. Adicione a pasta de instalação do Power Interview AI à lista de exceções do antivírus e tente abrir de novo.
- **Instalação corrompida**: desinstale o app, apague os arquivos que sobrarem em `%AppData%\power-interview-ai` e instale de novo.

### O app abre, mas mostra uma tela branca {#the-app-opens-but-shows-a-blank-white-screen}

Isso costuma significar que o processo de renderização não conseguiu carregar.

- Reinicie o app.
- Reinstale com o [instalador mais recente](/docs/installation).
- Só se você executa a partir do código: confira se o servidor de desenvolvimento do Vite subiu na porta 15173 antes de o Electron tentar se conectar a ele, e se você tem o Node.js 22.15 ou posterior.

---

## Permissões no macOS {#macos-permissions}

### O Áudio do sistema diz que o som não foi ouvido {#system-audio-says-the-tone-was-not-heard}

Quando você clica em **Conceder acesso** ao lado de Áudio do sistema, o app toca um som curto e baixo e tenta ouvi-lo. Se não ouvir nada, o macOS não está deixando o app ouvir o som deste computador:

1. Abra **Ajustes do Sistema → Privacidade e Segurança → Gravação de Tela e Áudio do Sistema** e ative o **Power Interview AI**.
2. Volte para o app e clique em **Verificar de novo**.
3. Se o som ainda não for ouvido, feche o app, abra de novo e inicie a sessão mais uma vez.

Você pode começar sem essa permissão, mas o entrevistador talvez não seja ouvido.

### A Gravação de tela para de funcionar depois de atualizar o app no macOS {#screen-recording-stops-working-after-updating-the-app-on-macos}

Isso afeta atualizações a partir de uma versão anterior à v1.9.5. Essas versões eram assinadas cada uma de forma independente, então o macOS trata o app atualizado como outro app para fins de permissão: a permissão de **Gravação de tela** da versão antiga não vale para a nova, e o app mostra a janela **Permissões necessárias** com a Gravação de tela marcada como negada.

![Janela Permissões necessárias mostrando o acesso à Gravação de tela negado](/media/docs/macos/permission-issue.png)

Abrir de novo os **Ajustes do Sistema** e reativar a entrada existente não basta: o macOS continua associando essa entrada à versão antiga. Você precisa remover a entrada antiga e adicionar o app atualizado do zero:

1. Abra **Ajustes do Sistema → Privacidade e Segurança → Gravação de Tela e Áudio do Sistema**.
2. Selecione a entrada existente do **Power Interview AI** e clique no botão **-** para removê-la.

   ![Removendo a entrada antiga do Power Interview AI em Gravação de Tela e Áudio do Sistema](/media/docs/macos/remove-old-app.png)

3. Clique no botão **+** para adicionar o app de novo.

   ![Clicando no botão + para adicionar o app de novo](/media/docs/macos/add-new-app-1.png)

4. No seletor de arquivos, vá até **Aplicativos**, selecione **Power Interview AI** e clique em **Abrir**.

   ![Selecionando o Power Interview AI na pasta Aplicativos](/media/docs/macos/add-new-app-2.png)

5. Reinicie o Power Interview AI. A permissão de Gravação de tela agora deve aparecer como concedida.

---

## Autenticação {#authentication}

### Não consigo entrar: erro "E-mail ou senha incorretos" {#cannot-log-in---incorrect-email-or-password-error}

- Confira se seu e-mail e sua senha estão corretos em [powerinterviewai.com](https://www.powerinterviewai.com/).
- Se você trocou ou redefiniu a senha recentemente, use a nova. Se esqueceu, use **Esqueceu sua senha?** na tela de entrada.
- Confira se sua conexão com a internet está ativa.

### A sessão expira logo depois de entrar {#session-expires-immediately-after-login}

- Trocar ou redefinir a senha, no app ou no site, desconecta você em todos os dispositivos. Entre de novo com a nova senha.
- Se continuar acontecendo, fale com o suporte pelos links no fim desta página.

---

## Conexão com o backend e os serviços {#backend-service-connectivity}

### Não consigo conectar aos serviços de backend {#cannot-connect-to-the-backend-services}

O app verifica a conexão com os serviços de backend ao abrir e periodicamente durante uma sessão. Se um serviço não estiver acessível, o recurso correspondente (transcrição, sugestões com IA) não vai funcionar.

**Passos para diagnosticar:**

1. Verifique sua conexão com a internet.
2. Acesse [powerinterviewai.com](https://www.powerinterviewai.com/) num navegador para confirmar que o serviço não está em manutenção.
3. Verifique se um firewall ou VPN está bloqueando conexões WebSocket de saída (o app se conecta por HTTPS, porta 443).
4. Desative a VPN temporariamente e tente de novo.

---

## Transcrição {#transcription}

### Nenhuma transcrição aparece {#no-transcription-appearing-at-all}

1. Confirme que a sessão está **em andamento**: a barra de controle mostra **Parar** e um indicador verde **Ouvindo**.
2. Abra **Opções de áudio** na barra de controle (ícone do microfone) e verifique se o microfone que você usa para falar está selecionado.

   ![Opções de áudio: confira se o microfone correto está selecionado](/media/docs/app/audio-options.png)

3. Fale e observe o medidor ao lado de **Ouvindo**: ele deve se mexer com a sua voz. Suas próprias palavras não aparecem durante a sessão, só no relatório salvo; o que aparece na tela é o que o entrevistador diz.
4. Confira se o backend está acessível: a transcrição é processada no backend. Tente acessar [powerinterviewai.com](https://www.powerinterviewai.com/) para descartar uma queda do serviço.
5. Reinicie a sessão.

### Só a sua voz está sendo transcrita (a do entrevistador não) {#only-your-voice-is-being-transcribed-not-the-interviewers}

A tela de espera avisa quando isso acontece: "Estamos ouvindo você, mas ainda não o entrevistador." A voz do entrevistador é captada pelo loopback de áudio do sistema: tudo o que este computador está tocando é captado automaticamente. Se o canal do entrevistador estiver em silêncio:

1. Confira se a chamada está tocando neste computador e pelo dispositivo de reprodução padrão dele, e não num celular ou num dispositivo secundário.
2. Verifique o mixer de volume do sistema: o nível de áudio do app de videochamada não deve estar silenciado nem em zero.
3. No macOS, confira se o **Power Interview AI** está ativado em **Ajustes do Sistema → Privacidade e Segurança → Gravação de Tela e Áudio do Sistema**.
4. Reinicie a sessão quando conseguir ouvir a chamada.

### A transcrição está imprecisa ou confusa {#transcription-is-inaccurate-or-garbled}

- Vá para um ambiente mais silencioso ou use um microfone melhor.
- Evite falar rápido demais; um ritmo natural melhora bastante a precisão do reconhecimento de fala.
- Verifique se fontes de ruído de fundo (ventiladores, ar-condicionado, teclado) estão sendo captadas pelo microfone. Use um microfone direcional ou com cancelamento de ruído.

### A transcrição tem um atraso grande {#transcription-has-significant-delay}

- Um atraso curto (de 1 a 3 segundos) é normal no reconhecimento de fala em streaming. Atrasos maiores indicam um problema de rede.
- Verifique sua velocidade de upload. A transcrição envia dados de áudio continuamente ao backend.
- Se estiver usando uma VPN, tente desativá-la ou trocar para um servidor de VPN com menor latência.

### O botão de idioma está vermelho e diz "Só as sugestões" {#the-language-button-is-red-and-says-suggestions-only}

Você trocou o idioma da entrevista no meio da sessão, e só metade da troca foi aplicada: as sugestões já estão sendo geradas no novo idioma, mas a transcrição ainda não reconectou nele. O app continua tentando.

A configuração em si fica salva, então:

1. Espere um momento e verifique sua conexão.
2. Se não voltar, pressione **Parar**, salve a entrevista se quiser guardá-la e inicie o assistente ao vivo de novo. A próxima sessão abre os dois canais de áudio no idioma salvo, e o aviso desaparece.

A configuração é mantida de propósito, e não revertida em caso de falha. Revertê-la deixaria você sem caminho para o idioma que escolheu.

### Minha transcrição está num idioma e minhas respostas em outro {#my-transcript-is-in-one-language-and-my-answers-are-in-another}

Mesma causa da entrada anterior: veja acima. É isso que o botão de idioma vermelho está dizendo, e parar e reiniciar o assistente resolve.

### Troquei de microfone no meio da entrevista e nada mudou {#i-switched-microphone-mid-interview-and-nothing-changed}

Se o dispositivo que você escolheu não pôde ser aberto (desconectado, em uso por outro aplicativo ou bloqueado pelas permissões), a sessão continua de propósito no microfone que já estava usando, em vez de ficar sem áudio nenhum. A barra de controle indica o dispositivo que falhou, e a janela Opções de áudio mostra o nome dele.

1. Confira se o dispositivo está conectado e não está em uso por outro app de chamada.
2. No macOS, confirme que o app ainda tem a permissão de Microfone (veja **Permissões no macOS** acima).
3. Escolha o dispositivo de novo quando ele estiver livre.

---

## Sugestões com IA {#ai-suggestions}

### Nenhuma sugestão de resposta é gerada {#no-reply-suggestions-are-generated}

- No Windows 10 ou num Mac, verifique se o entrevistador está tocando nos alto-falantes. Seu microfone também consegue ouvi-lo, e o app pode tomar a pergunta dele como se fossem palavras suas e não responder. Abaixe o volume ou use fones de ouvido. No Windows 11, o app remove a voz do entrevistador do seu microfone.
- Uma pergunta feita enquanto você está falando é respondida quando você faz uma pausa. Se você mesmo seguir respondendo, a sugestão é descartada.
- Pressione `Ctrl+Shift+F11` para pedir uma sugestão você mesmo a qualquer momento.
- Confirme que o backend está acessível (veja [Não consigo conectar aos serviços de backend](#cannot-connect-to-the-backend-services)).
- Confira se a sessão está ativa e a transcrição está funcionando. As sugestões precisam de dados da conversa.

### As sugestões são genéricas e não têm a ver com a entrevista {#suggestions-are-generic-and-not-relevant-to-the-interview}

- Seu campo **Perfil** pode estar vago demais. Acrescente mais detalhes sobre sua experiência, seu histórico de cargos e suas habilidades.
- Seu campo **Contexto** pode não corresponder à entrevista atual. Atualize-o com a descrição real da vaga antes de a entrevista começar.
- Se a entrevista for para uma vaga técnica, inclua a stack específica no campo de contexto.

### As sugestões são cortadas no meio da frase {#suggestions-are-cut-off-mid-sentence}

- Isso pode acontecer quando a sessão é parada durante a transmissão. Reinicie a sessão; a próxima pergunta do entrevistador recebe uma nova sugestão.
- Uma conexão que caiu mantém o texto que chegou e mostra o erro logo abaixo. Verifique sua conexão e pressione `Ctrl+Shift+F11` para pedir de novo.

---

## Sugestões de código {#code-suggestions}

### A captura de tela sai em branco ou preta {#screenshot-capture-produces-a-blank-or-black-image}

- Alguns aplicativos usam aceleração de hardware, o que impede a captura de tela por software.
  - No Chrome/Edge: desative a aceleração gráfica (de hardware) nas configurações de Sistema do navegador e reinicie o navegador.
  - Em outros apps: tente primeiro tirar uma captura com a ferramenta de captura do sistema operacional para confirmar que o problema é daquele aplicativo.
- Confira se a janela de destino não está minimizada quando você pressiona `Ctrl+Shift+F9`.

### A sugestão de código está errada ou não resolve o problema {#code-suggestion-is-incorrect-or-does-not-address-the-problem}

- Tire capturas adicionais que incluam casos de borda, restrições ou exemplos de entrada e saída (`Ctrl+Shift+F9` para cada uma).
- Limpe o conjunto anterior de capturas (`Ctrl+Shift+F10`) antes de capturar imagens de um problema novo.
- Dê zoom na parte relevante do problema antes de capturar, para o modelo receber o texto em resolução maior.

---

## Atalhos {#hotkeys}

Os atalhos desta página estão escritos na forma do Windows. No macOS, o modificador base é **Control+Option** (`⌃⌥`) em vez de `Ctrl+Shift`, então `Ctrl+Shift+Q` é `⌃⌥Q`, e assim por diante. Veja a [referência completa de atalhos](/docs/live-interview) com as duas colunas lado a lado.

### Os atalhos não funcionam {#hotkeys-are-not-working}

- O Power Interview AI registra atalhos globais pelo Electron. Outro aplicativo pode já estar usando a mesma combinação de teclas.
  - Procure aplicativos em conflito: gravadores de tela, sobreposições de jogos, outras ferramentas de produtividade.
  - Feche os apps que podem estar em conflito e teste se os atalhos são registrados.
- Reinicie o Power Interview AI para registrar os atalhos de novo.

### Pressionar `Ctrl+Shift+Q` fecha a aba do navegador em vez do assistente {#pressing-ctrlshiftq-closes-the-browser-tab-instead-of-the-assistant}

- Esse atalho só funciona corretamente quando o Power Interview AI consegue registrar o atalho global. Se ele não estiver registrado (por causa de um conflito), o sistema operacional ou o app em primeiro plano pode interpretar a combinação de teclas.
- Use o botão Parar na interface como alternativa.

---

## Gerenciar a janela {#window-management}

### A janela do app saiu da tela e não consigo encontrá-la {#the-app-window-went-off-screen-and-cannot-be-found}

Use os atalhos de posicionamento da janela para trazê-la de volta:

- `Ctrl+Shift+5`: centro da tela
- `Ctrl+Shift+1`: canto inferior esquerdo

Se a janela ainda não aparecer, ou se foi minimizada no modo furtivo (que não tem botão na barra de tarefas), abra o Power Interview AI de novo: ele não inicia uma segunda cópia, ele traz de volta a janela existente.

---

## Dados e privacidade {#data-privacy}

### Quero apagar os dados da sessão (transcrições e sugestões) {#i-want-to-clear-session-data-transcripts-and-suggestions}

As transcrições e as sugestões ficam só na memória e nunca são gravadas no disco, a menos que você as salve. Pressione **Parar** e escolha **Descartar e voltar ao início** na pergunta sobre salvar, e elas são apagadas. Seu perfil, suas credenciais e sua configuração não são afetados.

### Quero sair e remover os dados da minha conta {#i-want-to-sign-out-and-remove-my-account-data}

Abra o menu da conta (sua inicial na parte de baixo da barra de navegação, ou ☰ na barra de título) e selecione **Sair**. Os dados locais, como tokens de sessão e configurações do dispositivo, são gerenciados pelo Electron Store na pasta do seu perfil de usuário (`%AppData%\power-interview-ai` no Windows, `~/Library/Application Support/power-interview-ai` no macOS). Você pode apagar essa pasta manualmente depois de sair para remover todos os dados guardados localmente. A configuração da sua entrevista (nome completo, perfil/currículo, contexto) fica na sua conta, e não nessa pasta, então ela será recuperada na próxima vez que você entrar.

### O app está me desconectando sozinho {#the-app-is-logging-me-out-automatically}

Uma sessão expira depois de sete dias sem uso, e trocar ou redefinir a senha desconecta todos os dispositivos. Entre de novo.

---

## Mais ajuda {#getting-further-help}

Se nada acima resolver o seu problema:

- **E-mail**: [support@powerinterviewai.com](mailto:support@powerinterviewai.com)
- **Discord**: [discord.gg/TJJp5azK7Z](https://discord.gg/TJJp5azK7Z)
- **Telegram**: [t.me/power_interview_ai](https://t.me/power_interview_ai)
- **GitHub Issues**: abra uma issue em [github.com/PowerInterviewAI/client-app](https://github.com/PowerInterviewAI/client-app)

Ao relatar um bug, inclua:

- Seu sistema operacional e a versão dele
- A versão do Power Interview AI (aparece no topo da página **Documentação** dentro do app)
- Uma descrição do que você esperava e do que aconteceu
- Os passos para reproduzir o problema
