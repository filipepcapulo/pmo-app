// Rotas por hash (link profundo): #/inicio, #/demandas, #/projeto/<id>. Cada rota aberta vira uma aba.

export type Area = 'geral' | 'cadastros' | 'execucao' | 'relatorios' | 'financeiro' | 'sistema';

export interface Modulo {
  id: string;
  titulo: string;
  area: Area;
  icone: string;           // nome do ícone SVG (componentes/Icone.tsx)
  etapa?: string;          // etapa do plano v3 que entrega a tela (enquanto não chega: "em construção")
  permissao?: string;      // funcionalidade exigida (app.funcionalidades); sem ela o item some do menu
  parametro?: boolean;     // aceita um item no caminho (#/manuais/<id>): cada um abre a própria aba
  cofre?: boolean;         // só para quem está nos autorizados do cofre financeiro (fin.autorizados; Admin não herda)
  papeisCofre?: string[];  // além de estar no cofre, precisa de um destes papéis (F4: dono, fechamento)
}

export const AREAS: { id: Area; titulo: string }[] = [
  { id: 'geral', titulo: 'Geral' },
  { id: 'cadastros', titulo: 'Cadastros' },
  { id: 'execucao', titulo: 'Execução' },
  { id: 'relatorios', titulo: 'Relatórios' },
  { id: 'financeiro', titulo: 'Financeiro' },
  { id: 'sistema', titulo: 'Sistema' },
];

export const MODULOS: Modulo[] = [
  { id: 'inicio', titulo: 'Início', area: 'geral', icone: 'casa' },
  { id: 'manuais', titulo: 'Manuais', area: 'geral', icone: 'livro', parametro: true },
  // V11d-3: avisos push no aparelho (Ociosidade, Reembolso KM); link dos avisos de teste (./#/notificacoes)
  { id: 'notificacoes', titulo: 'Notificações', area: 'geral', icone: 'sino' },
  // F1 (0069): todos veem e sugerem; sugestao.gerenciar responde
  { id: 'sugestoes', titulo: 'Sugestões de melhoria', area: 'geral', icone: 'chamado' },
  { id: 'clientes', titulo: 'Clientes', area: 'cadastros', icone: 'predio' },
  { id: 'projetos', titulo: 'Projetos', area: 'cadastros', icone: 'pasta' },
  { id: 'modelos', titulo: 'Modelos de projeto', area: 'cadastros', icone: 'copia', permissao: 'projeto.criar' },
  // V4 (0083): etapas do app e de/para das etapas do ClickUp; todos veem, etapa.editar edita
  { id: 'etapas', titulo: 'Etapas', area: 'cadastros', icone: 'lista' },
  { id: 'equipe', titulo: 'Equipe', area: 'cadastros', icone: 'pessoas' },
  // V13a-3: POs e áreas da Sankhya (módulo 14 da Central); todos veem, organograma.editar edita
  { id: 'organograma', titulo: 'Organograma Sankhya', area: 'cadastros', icone: 'organograma' },
  { id: 'demandas', titulo: 'Demandas', area: 'execucao', icone: 'lista' },
  { id: 'agenda', titulo: 'Agenda da equipe', area: 'execucao', icone: 'calendario' },
  // V13e-2: #/chamados/portal abre a aba Portal Sankhya (link dos avisos do sino)
  { id: 'chamados', titulo: 'Chamados', area: 'execucao', icone: 'chamado', parametro: true },
  { id: 'consultor', titulo: 'Minha agenda', area: 'execucao', icone: 'relogio' },
  // V4 (0090): a pessoa solicita a própria ausência; quem tem ausencia.aprovar decide
  { id: 'ausencias', titulo: 'Ausências', area: 'execucao', icone: 'calendario' },
  { id: 'desvios', titulo: 'Desvios de agenda', area: 'execucao', icone: 'seta', permissao: 'desvio.aprovar' },
  { id: 'envio-agendas', titulo: 'Envio de agendas', area: 'execucao', icone: 'calendario', permissao: 'agenda.enviar' },
  // V13d-3: Aceite de OS (módulo 05 da Central); #/aceite-os/<FAP> é o atalho do Projeto
  { id: 'aceite-os', titulo: 'Aceite de OS', area: 'execucao', icone: 'seta', permissao: 'aceite_os.gerenciar', parametro: true },
  // 4.14.0 (0105): agendas que ainda pedem abertura, ajuste ou exclusão do lançamento no Experience
  { id: 'experience-pendentes', titulo: 'Tarefas Pendentes no Experience', area: 'execucao', icone: 'seta', permissao: 'sync_experience.gerenciar' },
  // 4.29.0 (0117): o assistente de projetos confere quais agendas (OS) já foram lançadas no Experience (campo Experience do ClickUp)
  { id: 'experience-os', titulo: 'Conferência de OS no Experience', area: 'execucao', icone: 'lista', permissao: 'experience.conferir' },
  { id: 'ociosidade', titulo: 'Ociosidade', area: 'execucao', icone: 'pessoas', permissao: 'ociosidade.ver' },
  { id: 'ferias', titulo: 'Controle de Férias', area: 'execucao', icone: 'calendario', permissao: 'ferias.ver' },
  // V11d-1: módulo pessoal (só o Admin por padrão); #/reembolso/relatorio abre direto na aba (link do aviso do dia 1º)
  { id: 'reembolso', titulo: 'Reembolso KM', area: 'execucao', icone: 'carro', permissao: 'reembolso.usar', parametro: true },
  { id: 'portfolio', titulo: 'Portfólio', area: 'relatorios', icone: 'grade', permissao: 'portfolio.ver' },
  // 4.13.0 (0103): relatórios montados pelo usuário (tabela, linha do tempo, gráficos); os dados seguem o que a pessoa já vê
  { id: 'paineis', titulo: 'Painéis', area: 'relatorios', icone: 'grafico', permissao: 'relatorio_dinamico.ver' },
  // todos entram; sem produtividade.ver_todos o banco devolve só o próprio (0045)
  { id: 'produtividade', titulo: 'Ordens de Serviço', area: 'relatorios', icone: 'grafico' },
  // F3 (0071): cofre financeiro; só os autorizados nominais veem (os demais: "Sem acesso")
  // F4 (0075): cada pessoa vê só o próprio fechamento de produtividade (não precisa de papel no cofre)
  { id: 'meu-fechamento', titulo: 'Meu fechamento', area: 'relatorios', icone: 'relogio' },
  // V4 (0091): faturado × custo do escritório por período, cliente, projeto e consultor; só os papéis dono e rentabilidade
  { id: 'rentabilidade-geral', titulo: 'Rentabilidade geral', area: 'relatorios', icone: 'grafico', cofre: true, papeisCofre: ['dono', 'rentabilidade'] },
  // 0122: o papel fechamento_consulta não tem nada para ver em Acessos e Remuneração
  { id: 'financeiro', titulo: 'Acessos e Remuneração', area: 'financeiro', icone: 'cadeado', cofre: true, papeisCofre: ['dono', 'fechamento', 'rentabilidade'] },
  // F4 (0075): fechamento do período 21–20 de todos; papéis dono e fechamento do cofre. 0122: fechamento_consulta entra só para ver o que já foi fechado
  { id: 'fechamento', titulo: 'Fechamento de produtividade', area: 'financeiro', icone: 'grafico', cofre: true, papeisCofre: ['dono', 'fechamento', 'fechamento_consulta'] },
  // V13d-2: lançamentos do Experience pelas tarefas (módulo 02 da Central); começa em simulação
  { id: 'sync-experience', titulo: 'Sync com o Experience', area: 'sistema', icone: 'seta', permissao: 'sync_experience.gerenciar' },
  // 0076: status do espelho com o ClickUp (modos do sync, filas e itens parados); só leitura
  { id: 'sync-clickup', titulo: 'Sincronização com o ClickUp', area: 'sistema', icone: 'seta', permissao: 'sync_clickup.ver' },
  // F6 (0081): token pessoal para ligar uma IA ao PMO pelo MCP (só dados operacionais)
  { id: 'mcp', titulo: 'IA (MCP)', area: 'sistema', icone: 'cadeado', permissao: 'mcp.usar' },
  { id: 'componentes', titulo: 'Componentes', area: 'sistema', icone: 'grade' },
];

export const ENTIDADES = {
  cliente: { titulo: 'Cliente', etapa: 'V5' },
  projeto: { titulo: 'Projeto', etapa: 'V7' },  // cadastro na V5; indicadores, Gantt, 5W2H e histórico na V7
  demanda: { titulo: 'Demanda', etapa: 'V6' },
  tarefa: { titulo: 'Tarefa', etapa: 'V6' },
  chamado: { titulo: 'Chamado', etapa: 'V9' },
} as const;
export type Entidade = keyof typeof ENTIDADES;

export type Rota =
  | { tipo: 'modulo'; modulo: Modulo; parametro?: string }
  | { tipo: 'entidade'; entidade: Entidade; id: string }
  | { tipo: 'desconhecida'; caminho: string };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Telas que saíram: o link antigo cai na que ficou no lugar (Equipe dev → Agenda da equipe, 3.13.0). */
export const RETIRADOS: Record<string, string> = { 'equipe-dev': 'agenda' };

/** Caminho normalizado ("inicio", "projeto/<id>") a partir do hash. Hash que não é rota (#access_token=…) → null. */
export function caminhoDoHash(hash: string): string | null {
  const h = hash.replace(/^#/, '');
  if (h === '' || h === '/') return 'inicio';
  if (!h.startsWith('/')) return null;
  const c = h.slice(1).split('?')[0].replace(/\/+$/, '').toLowerCase() || 'inicio';
  return RETIRADOS[c] ?? c;
}

export function lerRota(caminho: string): Rota {
  const [a, b, ...resto] = caminho.split('/');
  if (b === undefined) {
    const m = MODULOS.find(x => x.id === a);
    if (m) return { tipo: 'modulo', modulo: m };
  } else if (resto.length === 0 && b && MODULOS.some(x => x.id === a && x.parametro)) {
    return { tipo: 'modulo', modulo: MODULOS.find(x => x.id === a)!, parametro: b };
  } else if (resto.length === 0 && a in ENTIDADES && UUID.test(b)) {
    return { tipo: 'entidade', entidade: a as Entidade, id: b };
  }
  return { tipo: 'desconhecida', caminho };
}

export const hashDe = (caminho: string) => '#/' + caminho;
export const caminhoEntidade = (e: Entidade, id: string) => `${e}/${id}`;

/** Módulos que o usuário vê (sem permissão exigida, ou com ela liberada). */
export function modulosVisiveis(permissoes: string[], fin: string[] = []): Modulo[] {
  return MODULOS.filter(m => (!m.permissao || permissoes.includes(m.permissao)) && (!m.cofre || fin.length > 0)
    && (!m.papeisCofre || m.papeisCofre.some(p => fin.includes(p))));
}
