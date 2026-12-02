# Manual do Fechamento de produtividade

Para quem tem o papel Dono ou Fechamento no cofre financeiro · app PMO v3 (web)

*Nomes e valores citados neste manual são exemplos fictícios.*

## 1. Onde fica e quem vê

No menu (☰): **Financeiro › Fechamento de produtividade**.

O módulo só aparece para quem tem o papel **Dono** ou **Fechamento** no cofre financeiro. Admin e GP não entram por serem Admin ou GP, e o papel Rentabilidade sozinho também não.

O papel **Consulta do fechamento** abre a mesma tela só para olhar: mostra apenas os períodos **já fechados**, com os valores gravados no fechamento (horas, valor hora, total a pagar e OBS), e permite Mostrar valores, Excel, PDF e Imagem para pagamento. Quem tem só esse papel não vê período aberto ou reaberto, atendimentos, ajustes, Histórico, Indicadores nem intervalo personalizado, e não fecha, não reabre e não grava OBS. Também não vê **Acessos e Remuneração**. Quem concede é o Dono, em **Acessos e Remuneração › Acessos**.

Quem abre o endereço sem o papel vê **Sem acesso**, com o link para **Meu fechamento**, onde cada pessoa consulta só o próprio.

Cada consulta a esta tela fica registrada no cofre (quem e quando, sem valores).

## 2. Período e situação

O fechamento é sempre do dia **21 ao dia 20**. A tela abre no último período já encerrado.

1. Em **Período**, escolha um dos últimos 24 períodos. O campo mostra o nome do período e as datas.
2. Ao lado aparece a situação: **Aberto** (nunca fechado), **Fechado** ou **Reaberto**. Com o período fechado, parar o mouse sobre a situação mostra quando e por quem.
3. Marque **Mostrar sem horas** para incluir consultores sem horas no período. Sem a marca, a lista traz quem tem horas ou tem valor fixo.
4. Use o filtro **Consultores** para escolher quem aparece: em **Exibir**, marque só quem deve entrar; em **Ocultar**, marque quem deve sair (ex.: um usuário interno ou quem é pago à parte). Os indicadores, a linha de total, o Excel, o PDF e a **Imagem para pagamento** passam a considerar só os consultores da lista, e a tela avisa que o filtro está ligado. **Limpar filtro** volta a mostrar todos. O filtro fica lembrado neste aparelho para os próximos períodos. Ele não muda o fechamento: **Fechar período** grava sempre todos os consultores.

Os valores em reais começam ocultos ("R$ •••"). Toque em **Mostrar valores** quando estiver em um lugar reservado e em **Ocultar valores** ao terminar. As horas aparecem sempre.

## 3. Como o valor é calculado

O cálculo é feito no servidor: horas dos apontamentos do PMO × remuneração vigente **na data de cada atendimento**.

- **Horas**: vêm dos apontamentos (OS do Sankhya OM e apontamentos do app). Na tela, os do app aparecem como **Planilha**.
- **Vigência**: vale o período de remuneração do consultor que cobre a data do atendimento. Se houve reajuste no meio do período, cada atendimento usa o valor da sua data.
- **CLT**: o trecho do atendimento depois das 18:00 é hora extra, paga em dobro. Em **sábado, domingo e feriado** o atendimento inteiro é hora extra.
- **Feriado**: é o dia que tem agenda "Feriado …" na Agenda da equipe. Vale para todos os consultores; quando todas as agendas do dia são de feriado **municipal**, vale só para quem tem a agenda. Períodos importados do Produtividade SK não mudam.
- **PJ e COOP**: não têm hora extra; toda hora conta como normal.
- **Valor hora interno**: atendimentos de planilha usam o valor hora interno quando ele está cadastrado, conforme a regra do período de remuneração (todas as horas de planilha, ou só as de cliente "Interno").
- **Valor mínimo / fixo**: se a soma do período não passa do fixo, o consultor recebe o fixo, e a linha ganha a marca **mínimo**.
- **Meta**: total de horas dividido pela meta de horas da remuneração (154 quando não informada).

Exemplo fictício: um consultor PJ com valor hora de R$ 100,00 e 150:00 horas no período soma R$ 15.000,00. Se o fixo dele fosse R$ 16.000,00, valeria o fixo.

## 4. Totais e tabela por consultor

A tela tem três abas: **Fechamento** (esta seção), **Histórico** (seção 10) e **Indicadores** (seção 11).

No alto ficam os totais: **Horas no período**, **Horas extras**, **Planilha / app** (com o percentual do total), **OS (Sankhya)**, **Valor total**, **Meta da equipe** e **Ajustes** (quantidade e saldo de horas ajustadas; **ver ajustes** abre o Histórico só com os ajustados).

A tabela tem uma linha por consultor e o total no rodapé. Acima dela, dois botões escolhem as colunas:

**Pagamento** (a tela abre nela): o que é preciso para pagar, sem rolagem lateral.

| Coluna | Significado |
| --- | --- |
| **Consultor** | Nome e modalidade (CLT, PJ ou COOP). **sem período** = não há remuneração que alcance o período. **ajuste** mostra o saldo de horas ajustadas manualmente |
| **Horas** (Normais, Extras, Total) | Horas consideradas |
| **Valor hora** | Os valores hora aplicados nas horas normais ("int." marca o valor interno) |
| **Valores** (Normais, Extras) | Valores em reais |
| **Total a pagar** | Valor do período; **mínimo** marca quem recebe o valor mínimo / fixo |
| **Meta** | Percentual da meta de horas |
| **OBS** | Observação de bonificação / meta do consultor naquele período. **+ OBS** grava; **✎ OBS** mostra que já existe (o texto aparece ao passar o mouse e sai no Excel e na imagem). Fica guardada cifrada no cofre; texto vazio apaga |

**Origem das horas**: de onde vieram as horas.

| Coluna | Significado |
| --- | --- |
| **Planilha / app** | Horas normais, extras, total e o percentual que a planilha (ou o apontamento do app) representa no total do consultor |
| **OS (Sankhya)** | Horas normais, extras e total das OS |
| **Ajustes** | Saldo de horas ajustadas manualmente |
| **Totais** | Horas normais, extras e total |

Toque na linha de um consultor para abrir o detalhe.

## 5. Detalhe do consultor e ajuste manual

O detalhe mostra o resumo do consultor e todos os atendimentos do período: data, origem, cliente, atividade, horário, horas normais e extras, valor hora e valor. Atendimentos de apoio comercial e internos vêm marcados (**Apoio comercial**, **Interna**).

Para ajustar as horas consideradas de um atendimento:

1. Na linha do atendimento, toque em **Ajustar**.
2. Informe **Horas normais consideradas** (por exemplo 2:30 ou 2,5) e, se houver, **Horas extras consideradas** (vazio = nenhuma).
3. Preencha **Observação (obrigatória)**: o motivo do ajuste, com pelo menos 3 letras e até 500 (por exemplo: glosa do cliente).
4. Toque em **Gravar ajuste**. Aparece "Ajuste gravado".

O que saber sobre o ajuste:

- Ele muda só as horas consideradas no fechamento. O apontamento não é alterado.
- A linha passa a mostrar "era" com as horas originais e a observação. O link vira **Ajuste**; por ele você altera ou toca em **Remover ajuste**.
- O consultor vê o ajuste e a observação no **Meu fechamento** dele.
- Quem ajustou e quando ficam no registro de acessos do cofre.
- As horas ajustadas também valem para o custo na aba Rentabilidade.

## 6. Pendências e falta de remuneração

Abaixo dos totais, o quadro **Pendências** lista o que impede um cálculo completo:

- "Fulano: N atendimento(s) sem período de remuneração vigente na data."
- "Fulano está com valor hora zerado."
- "N registro(s) do cofre não puderam ser decifrados e ficaram fora do cálculo."

Quando o consultor não tem remuneração cadastrada com vigência na data, a tela mostra as horas normalmente, mas não calcula valor: a modalidade aparece como **sem período**, a coluna **Valor hora** fica vazia, os valores ficam zerados e, no detalhe, cada atendimento traz **sem valor** no lugar do valor hora.

Para resolver, o Dono cadastra o período de remuneração em **Financeiro › Acessos e Remuneração**. O cálculo é refeito ao abrir a tela de novo.

## 7. Fechar, atualizar e reabrir

Fechar grava os números do período para consulta futura.

1. Confira os totais, as pendências e os ajustes.
2. Toque em **Fechar período** e confirme. Aparece "Período … fechado".

Depois de fechado:

- A situação vira **Fechado** e o consultor passa a ver **Valor fechado** no Meu fechamento (antes ele vê uma prévia).
- Se alguém alterar horas, ajustes ou remuneração depois, a tela mostra **Houve alterações depois do fechamento**, com a diferença total e, por consultor, as horas e o valor de antes e de agora.
- **Atualizar fechamento** grava de novo com os números atuais e zera a diferença.
- **Reabrir** muda a situação para **Reaberto**. O último fechamento gravado continua guardado para comparação, e o consultor volta a ver os números como prévia.

O que é gravado é sempre o cálculo do servidor naquele momento, nunca o que está na tela.

No formulário do ajuste há dois atalhos: **Descontar 50% (apontamento retroativo)**, que preenche metade das horas apontadas e a observação padrão, e **Não considerar (zerar)**, que zera as horas e pede o motivo. **Voltar às horas apontadas** remove o ajuste.

## 8. Exportar e períodos importados

**Excel**, **PDF** e **Imagem para pagamento** só ficam liberados depois de **Mostrar valores**. Saem com os consultores que estão na lista (respeitam **Mostrar sem horas** e o filtro **Consultores**) e a linha de total, somada só com eles.

- **Imagem para pagamento**: o resumo do período em uma imagem, para mandar por e-mail a quem paga. Uma linha por consultor com regime, horas normais, extras, total de horas, valor hora, valores e **Total a pagar**, mais o total geral. Toque em **Copiar imagem** e cole no corpo do e-mail, em **Baixar PNG** para anexar ou em **Imprimir**. A imagem sai sempre em fundo claro. Com o período ainda aberto ela vem marcada como **prévia**: feche o período antes de enviar. Desmarque **Incluir a OBS de bonificação / meta** para deixar a OBS de fora.

- **Excel**: horas em número decimal (planilha e OS separadas em normais e extras), valor hora, valor hora interno, fixo, meta, valores, a coluna "Pago pelo mínimo" e a OBS.
- **PDF**: a mesma tabela da tela, com o período, a situação e a data em que foi gerado.
- **PDFs por consultor**: o relatório de produtividade para enviar a cada consultor. Abre a lista de consultores do período (com as horas de cada um); marque um ou vários — há os atalhos **Todos**, **Só com horas** e **Nenhum** — e toque em **Gerar**. Sai sempre **um PDF por consultor** (`Relatorio Produtividade - Nome (PERÍODO).pdf`), nunca um arquivo com todos. Se o navegador perguntar, permita baixar vários arquivos. Cada PDF traz o resumo de horas (Planilha / app, OS e total), os valores, os atendimentos de OS e os apontamentos de planilha / app do período; atendimento ajustado sai com a observação do ajuste. A modalidade (CLT, PJ, COOP) não aparece; a coluna Fixo só entra para quem tem; quem tem valor hora interno ganha o quadro de valores por tipo de trabalho. Vale também no intervalo personalizado.

Períodos antigos podem trazer a marca **histórico importado**: os atendimentos vieram do Produtividade SK. Nesses períodos o detalhe do consultor é só para consulta e não há **Ajustar**. A tela não tem botão de importação.

## 9. Se algo der errado

| Mensagem | O que fazer |
| --- | --- |
| **Sem acesso** | Falta o papel Dono, Fechamento ou Consulta do fechamento. Peça ao Dono do cofre |
| **Período ainda não fechado** | Aparece para o papel Consulta do fechamento quando o período escolhido está aberto ou foi reaberto. Os valores voltam quando ele for fechado |
| "Informe as horas como 2:30 ou 2,5." | Corrija o formato das horas do ajuste |
| "A observação é obrigatória para alterar as horas consideradas." | Escreva o motivo do ajuste |
| "este período não está fechado" | Só dá para reabrir um período fechado. Recarregue a tela |
| "O fechamento gravado deste período não pôde ser decifrado; feche de novo para regravar." | Toque em **Atualizar fechamento** |
| "há registro do cofre que não decifra; corrija antes de fechar o período" | Veja em **Acessos e Remuneração** o período marcado como ilegível e peça ao Dono para gravá-lo de novo |
| "o cofre ainda não foi aberto pelo dono" | O Dono precisa abrir **Acessos e Remuneração** uma vez |
| "Nenhum consultor com horas neste período." | Não há apontamentos no período; confira o período ou marque **Mostrar sem horas** |
| Excel e PDF apagados | Toque em **Mostrar valores** |
| "Sem conexão com o servidor. Confira a internet e tente de novo." | Problema de rede; tente novamente |

## 10. Histórico de atendimentos

A aba **Histórico** lista todos os atendimentos do período, de todos os consultores, com o que foi **apontado** e o que está sendo **considerado**.

- Filtros: consultor, origem (OS ou Planilha), busca por cliente, número da OS, atividade ou observação, e **Só ajustados**.
- Totais: horas consideradas (com o apontado e a diferença), OS, Planilha, valor antes do mínimo e quantidade de ajustes.
- **Ajustar** abre o mesmo formulário do detalhe do consultor, com os atalhos. Se o período já estiver fechado, a tela avisa que a alteração vai aparecer como diferença.
- **Excel** sai com as linhas filtradas (precisa de **Mostrar valores**).

## 11. Indicadores

A aba **Indicadores** mostra as horas consideradas por categoria, em vários períodos de fechamento (padrão: os 12 últimos encerrados; no máximo 24).

- **Horas produtivas**, **de apoio comercial** e **internas**: total, percentual e barras por consultor.
- **Ranking de produtividade**: ordenado pelas horas produtivas, com a composição de cada consultor.
- **Total de horas por período** e **Custo por período** (valor hora do consultor, sem o mínimo; só com **Mostrar valores**). As caixas da legenda ligam e desligam cada categoria.
- Filtros: de/até, consultor e os atalhos Último, Últimos 3, 6 e 12. **Excel** exporta período × consultor × categoria × origem.

## 12. Intervalo personalizado

No seletor de período, **Intervalo personalizado…** troca o período 21–20 por duas datas (até um ano). Serve para consulta nas abas Fechamento e Histórico: não tem situação, **Fechar período**, **Reabrir** nem OBS.
