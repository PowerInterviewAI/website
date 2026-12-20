# Entrevista simulada {#mock-interview}

Uma entrevista simulada é uma sessão de treino completa dentro do app: um entrevistador de IA faz as perguntas em voz alta, escuta suas respostas faladas e dá nota a elas.

Ela usa o mesmo perfil e o mesmo contexto da vaga das suas sessões ao vivo, então as perguntas são sobre a vaga para a qual você está realmente concorrendo e a avaliação é sobre a experiência que você realmente tem.

Comece por aqui se a sua entrevista ainda não aconteceu: você pode fazer uma sessão hoje à noite, e o [assistente ao vivo](/docs/live-interview) assume quando chegar a chamada real.

![Tutorial em vídeo: uma entrevista simulada da configuração ao relatório com nota](/media/tutorials/07-mock-interview.mp4)

---

## Antes de começar {#before-you-start}

| Requisito          | Onde fica                        | Por quê                                                           |
| ------------------ | -------------------------------- | ----------------------------------------------------------------- |
| Nome completo      | **Conta**                        | O entrevistador chama você pelo nome.                             |
| Perfil / currículo | **Conta**                        | Tanto as perguntas quanto a avaliação se baseiam nele.            |
| Contexto da vaga   | **Conta**                        | Faz as vezes da vaga, que a janela de configuração não pede mais. |
| Microfone          | **Configurações**                | Suas respostas são transcritas a partir dele.                     |
| Plano              | O teste grátis ou uma assinatura | Veja [Quanto custa uma sessão](#what-a-session-costs).            |

Se faltar seu nome ou seu perfil, o app avisa e manda você para **Conta**, em vez de iniciar uma sessão que você teria de abandonar.

Antes de cada sessão, o app pergunta se o contexto da vaga está atualizado.

---

## Iniciar uma sessão {#starting-a-session}

Escolha **Iniciar entrevista simulada** na tela inicial. A janela de configuração pede três coisas:

![Janela de configuração da entrevista simulada](/media/docs/mock/setup.png)

| Configuração    | Opções                        | Observações                                                                                     |
| --------------- | ----------------------------- | ----------------------------------------------------------------------------------------------- |
| **Senioridade** | Júnior, Pleno, Sênior, Staff+ | Define a profundidade das perguntas e quanto se espera que as respostas cubram.                 |
| **Dificuldade** | Aquecimento, Padrão, Difícil  | Independe da senioridade: uma entrevista júnior difícil existe de verdade.                      |
| **Perguntas**   | 3, 5, 8 ou 12                 | Cada duração mostra quanto tempo leva, aproximadamente, e quanto dela o seu tempo grátis cobre. |

O idioma da entrevista é a mesma configuração que o assistente ao vivo usa, editada no mesmo lugar: mude aqui e o assistente ao vivo acompanha, e vice-versa.

A vaga não é pedida, de propósito. O contexto da vaga na sua conta já diz qual é, e uma segunda cópia coletada aqui seria mais uma coisa para manter em sincronia.

---

## Como uma sessão acontece {#how-a-session-runs}

![Uma entrevista simulada de exemplo esperando o candidato terminar de responder](/media/docs/mock/session.png)

Cada pergunta segue o mesmo ciclo:

1. **O entrevistador pensa.** A próxima pergunta é escrita a partir do seu perfil, do contexto da vaga, da dificuldade escolhida e de tudo o que já foi perguntado, então duas sessões nunca são iguais.
2. **Ele fala.** A pergunta é lida em voz alta e aparece na tela no mesmo momento. Seu microfone fica mudo enquanto ela toca, mais um pequeno intervalo por causa do eco do ambiente.
3. **Você responde em voz alta.** O anel de nível acompanha sua voz e suas palavras aparecem enquanto você fala. Pressione **Terminei** quando acabar ou simplesmente pare de falar: uma pausa de cerca de oito segundos envia a resposta por você, e a linha de status faz uma contagem regressiva antes.
4. **Ele avalia a resposta e decide.** Ou vem a próxima pergunta, ou uma pergunta de acompanhamento sobre esta.

As perguntas são de quatro tipos, **comportamentais**, **técnicas**, **situacionais** e uma pergunta de **encerramento** que fecha a entrevista, e uma pergunta cuja resposta deixou algo em aberto pode gerar até **duas perguntas de acompanhamento**. É essa a parte que vale treinar: uma pergunta de acompanhamento é o entrevistador dizendo que a primeira resposta não estava completa.

### Controles durante a sessão {#controls-during-a-session}

| Controle                        | O que faz                                                                                                                                                                                                                                                                                                                                             |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Terminei**                    | Envia a resposta e faz a entrevista seguir. Disponível enquanto o app está ouvindo.                                                                                                                                                                                                                                                                   |
| **Sugestões ao vivo** (lâmpada) | Mostra o que o assistente ao vivo teria respondido, num painel ao lado da pergunta. Aparece pouco depois de a pergunta ser feita por inteiro, e só para a pergunta que está na tela. **Ativado por padrão**, e também ajustável em Configurações e na configuração inicial. Desative numa sessão em que o objetivo é montar a sua resposta sem ajuda. |
| **Só dicas / Frases completas** | Muda a forma como essas sugestões são escritas. O assistente ao vivo usa a mesma configuração.                                                                                                                                                                                                                                                        |
| **Encerrar entrevista**         | Pede confirmação e depois encerra a sessão. O que foi respondido ainda recebe nota; o resto é descartado.                                                                                                                                                                                                                                             |
| **Estou pronto**                | Aparece só para uma pergunta que o entrevistador escreveu em vez de falar (veja [Idiomas](#languages)). Sua resposta é gravada a partir do momento em que você pressiona, então dá para ler a pergunta antes.                                                                                                                                         |

Uma pergunta seguida de um minuto inteiro de silêncio é registrada como pulada e avaliada como tal, como seria numa entrevista real. Pelo mesmo motivo, não há botão para pular nem para repetir.

Estes atalhos funcionam durante uma entrevista simulada, junto com os de posicionar, mover e redimensionar a janela do [guia de entrevista ao vivo](/docs/live-interview):

| Ação                                   | Windows                | macOS         |
| -------------------------------------- | ---------------------- | ------------- |
| Encerrar a entrevista (pergunta antes) | `Ctrl+Shift+Q`         | `⌃⌥Q`         |
| Alternar só dicas / frases completas   | `Ctrl+Shift+F7`        | `⌃⌥F7`        |
| Rolar a sugestão (baixo/cima/fim)      | `Ctrl+Shift+[J, K, L]` | `⌃⌥[J, K, L]` |
| Aumentar/diminuir ou redefinir o zoom  | `Ctrl+Shift+[=, -, 0]` | `⌃⌥[=, -, 0]` |

O modo furtivo e as capturas de tela não estão disponíveis durante uma entrevista simulada: eles existem para uma chamada ao vivo, e aqui não há chamada. A navegação fica bloqueada enquanto a sessão está em andamento: use **Encerrar entrevista** para sair.

---

## O relatório {#the-report}

![Relatório de exemplo com nota geral, pontos fortes, pontos a melhorar e feedback por pergunta](/media/docs/mock/report.png)

Quando a pergunta de encerramento é respondida, a sessão é avaliada como um todo e o relatório substitui a tela da entrevista.

- **Nota geral**, com um veredito simples ao lado: Excelente, Forte, Em desenvolvimento ou Precisa melhorar.
- **Pontos fortes** e **pontos a melhorar**, tirados da sessão e não do seu currículo.
- **Cada pergunta avaliada separadamente**: sua resposta como foi transcrita, a nota, por que ela ficou onde ficou e uma versão mais forte da resposta que você deu.

Escolha **Salvar como Word** (.docx) ou **Salvar como Markdown** (.md) para guardá-lo: o relatório fica só na memória até você salvar, e o app pergunta antes de descartar um relatório não salvo. O relatório é escrito no idioma em que você fez a entrevista, títulos incluídos, então ele fica junto com as exportações das suas chamadas reais.

No relatório, **Treinar de novo** inicia outra rodada com a mesma configuração, e **Concluído** volta para a tela inicial.

---

## Quanto custa uma sessão {#what-a-session-costs}

Com uma assinatura (US$ 25 por mês, US$ 60 por trimestre ou US$ 180 por ano), as entrevistas simuladas são **ilimitadas**: faça quantas quiser.

No teste grátis, uma entrevista simulada consome o tempo grátis minuto a minuto, como uma sessão ao vivo, da primeira pergunta até o relatório:

| Duração      | Costuma levar |
| ------------ | ------------- |
| 3 perguntas  | 8 minutos     |
| 5 perguntas  | 13 minutos    |
| 8 perguntas  | 20 minutos    |
| 12 perguntas | 30 minutos    |

São estimativas: respostas longas e perguntas de acompanhamento deixam a sessão mais longa. A janela de configuração mostra a estimativa e quantos minutos o seu tempo grátis cobre. Os 15 minutos grátis cobrem uma sessão completa de 5 perguntas.

No teste grátis, você precisa de pelo menos um minuto restante para começar. O app avisa quando faltam cerca de cinco minutos e um minuto e, se o tempo acabar no meio da entrevista, a sessão termina ali, guarda a resposta que você estava dando e ainda gera o seu relatório.

---

## Idiomas {#languages}

Uma entrevista simulada funciona em qualquer um dos 97 idiomas de entrevista, escolhido com a mesma configuração de uma sessão ao vivo. O entrevistador fala as perguntas em 44 deles.

Um idioma marcado como **só texto** na janela de configuração não tem voz disponível. O entrevistador escreve as perguntas em vez de falá-las, o controle **Estou pronto** faz as vezes do fim do áudio, e todo o resto (transcrição, perguntas de acompanhamento, avaliação, relatório) continua igual.

---

## Como aproveitar ao máximo {#getting-the-most-out-of-it}

- **Responda em voz alta e por completo.** Uma sessão simulada é avaliada pelo que você disse, não pelo que quis dizer. Ensaiar na cabeça não treina nada do que a entrevista vai pedir.
- **Trate a pergunta de acompanhamento como o sinal que ela é.** Ela significa que a resposta deixou algo em aberto. Repare no que o entrevistador pergunta duas vezes.
- **Repita a mesma configuração.** As perguntas são geradas do zero a cada vez, então uma segunda sessão com a mesma senioridade e dificuldade traz material novo, não uma releitura.
- **Leia a resposta mais forte e depois diga em voz alta.** A diferença entre a sua e ela é o treino.
- **Desative as sugestões ao vivo numa sessão.** Elas vêm ativadas por padrão; desative pela barra da sessão quando o exercício for produzir a sua própria resposta, e não compará-la com a do assistente.

---

## Treinar sem uma sessão {#practicing-without-a-session}

Se você preferir ensaiar sem gastar seu tempo grátis, um assistente de voz de uso geral consegue conduzir uma entrevista razoável. Ele não tem acesso ao seu currículo, não dá nota nem gera relatório, mas é grátis e faz você falar.

1. Abra um assistente de voz, por exemplo o ChatGPT no modo de voz.

2. Envie o prompt a seguir:

```
You are a senior technical interviewer hiring for a Senior FastAPI Backend Developer role.

Evaluate the candidate thoroughly on:
- Advanced FastAPI development
- Asynchronous programming (async/await, concurrency patterns)
- Agentic AI and AI agent architectures
- LLM integration and best practices

Be professional, conversational, and ask insightful follow-up questions.

Begin the interview by asking your first question.
```

3. Responda em voz alta quando ele fizer a primeira pergunta.

Adapte o prompt para a vaga ou as habilidades que você quer treinar.
