// Resumo do fechamento para pagamento (4.32.0): uma imagem PNG com uma linha por consultor — horas normais, extras, valor
// hora e total a pagar — no formato de colar em e-mail. Sempre em tema claro. `modeloPagamento` é puro (testado);
// `gerarImagemPagamento` desenha no canvas, só no navegador (mesmo caminho da imagem do chamado, 4.12.0).
import { hm, textoTaxas, type Periodo, type ResumoFech, type TotaisFech } from '../api/fechamentoFin';
import { reais } from '../api/financeiro';
import { quebrarLinhas } from './chamadoImagem';

export interface ColunaPagamento { titulo: string; larg: number; dir?: boolean; forte?: boolean }
export interface ModeloPagamento {
  titulo: string; subtitulo: string; destaque: [string, string][];
  colunas: ColunaPagamento[]; linhas: { celulas: string[]; obs: string }[]; total: string[]; rodape: [string, string];
}

const br = (iso: string) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)}`;
export const COLUNAS_PAGAMENTO: ColunaPagamento[] = [
  { titulo: 'Consultor', larg: 218 }, { titulo: 'Regime', larg: 66 },
  { titulo: 'H. normais', larg: 78, dir: true }, { titulo: 'H. extras', larg: 70, dir: true }, { titulo: 'Total h', larg: 74, dir: true, forte: true },
  { titulo: 'Valor hora', larg: 104, dir: true }, { titulo: 'Valor normais', larg: 106, dir: true }, { titulo: 'Valor extras', larg: 98, dir: true },
  { titulo: 'Total a pagar', larg: 114, dir: true, forte: true },
];

/** O que entra na imagem. `situacao` já vem pronta da tela ("Fechado em …", "Prévia: período aberto", "Intervalo personalizado"). */
export function modeloPagamento(lista: ResumoFech[], T: TotaisFech, periodo: Periodo,
  x: { situacao: string; geradoEm: string; obs?: Record<string, string>; intervalo?: boolean }): ModeloPagamento {
  const datas = `${br(periodo.ini)} a ${br(periodo.fim)}`;
  const minimos = lista.filter(o => o.minimo).length;
  return {
    titulo: x.intervalo || !periodo.label ? 'Produtividade' : `Produtividade ${periodo.label}`,
    subtitulo: `${datas} · ${x.situacao}`,
    destaque: [['Consultores', String(lista.length)], ['Horas', hm(T.t_tot)], ['Horas extras', hm(T.t_he)], ['Total a pagar', reais(T.total)]],
    colunas: COLUNAS_PAGAMENTO,
    linhas: lista.map(o => ({
      celulas: [o.nome, o.reg === '—' ? '' : o.reg, hm(o.t_hn), o.t_he ? hm(o.t_he) : '', hm(o.t_tot), textoTaxas(o), reais(o.v_hn), o.v_he ? reais(o.v_he) : '',
        reais(o.total) + (o.minimo ? ' *' : '')],
      obs: (x.obs?.[o.usuario_id] ?? '').replace(/\s+/g, ' ').trim(),
    })),
    total: ['Total', '', hm(T.t_hn), hm(T.t_he), hm(T.t_tot), '', reais(T.v_hn), reais(T.v_he), reais(T.total)],
    rodape: [minimos ? '* pago pelo valor mínimo / fixo' : 'PMO BP-MS', `Gerado em ${x.geradoEm}`],
  };
}

// ---------------------------------------------------------------- desenho
const M = 16, ESCALA = 2, ALT_LINHA = 30, ALT_CAB = 30;
const COR = { fundo: '#ffffff', texto: '#1c1c1e', texto2: '#6b6b73', linha: '#e1e1e6', marca: '#1f7a45', faixa: '#f6f6f8', total: '#e6f4ea', totalTexto: '#0b3d20' };
const fonte = (px: number, forte = false) => `${forte ? 600 : 400} ${px}px system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`;

/** Desenha (ou só mede, com `pintar` falso) e devolve a altura usada, em pontos. */
function desenhar(ctx: CanvasRenderingContext2D, m: ModeloPagamento, pintar: boolean): number {
  const L = M * 2 + m.colunas.reduce((a, c) => a + c.larg, 0);
  const medir = (s: string) => ctx.measureText(s).width;
  ctx.textBaseline = 'middle';
  const escrever = (s: string, x: number, y: number, larg: number, px: number, cor: string, forte = false, dir = false) => {
    if (!pintar || !s) return;
    ctx.font = fonte(px, forte);
    let t = s;
    while (t.length > 1 && medir(t) > larg) t = t.slice(0, -2).trimEnd() + '…';
    ctx.fillStyle = cor;
    ctx.fillText(t, dir ? x + larg - medir(t) : x, y);
  };
  const celulas = (cs: string[], y: number, alt: number, cor: string, forteTudo = false) => {
    let x = M;
    m.colunas.forEach((c, i) => {
      escrever(cs[i] ?? '', x + 8, y + alt / 2, c.larg - 16, 13, cor, forteTudo || !!c.forte || i === 0, c.dir);
      x += c.larg;
    });
  };
  if (pintar) { ctx.fillStyle = COR.marca; ctx.fillRect(0, 0, L, 5); }
  let y = 5 + 18;
  escrever(m.titulo, M, y + 11, L - 2 * M, 20, COR.texto, true);
  y += 28;
  escrever(m.subtitulo, M, y + 8, L - 2 * M, 13, COR.texto2);
  y += 26;
  // caixas de destaque
  const vao = 8, largCx = (L - 2 * M - vao * (m.destaque.length - 1)) / m.destaque.length;
  m.destaque.forEach(([rot, val], i) => {
    const x = M + i * (largCx + vao), ult = i === m.destaque.length - 1;
    if (pintar) { ctx.fillStyle = ult ? COR.total : COR.faixa; ctx.beginPath(); ctx.roundRect(x, y, largCx, 50, 8); ctx.fill(); }
    escrever(rot, x + 12, y + 15, largCx - 24, 11, ult ? COR.totalTexto : COR.texto2);
    escrever(val, x + 12, y + 34, largCx - 24, 17, ult ? COR.totalTexto : COR.texto, true);
  });
  y += 50 + 14;
  // cabeçalho da tabela
  if (pintar) { ctx.fillStyle = COR.marca; ctx.beginPath(); ctx.roundRect(M, y, L - 2 * M, ALT_CAB, [8, 8, 0, 0]); ctx.fill(); }
  let x = M;
  m.colunas.forEach(c => { escrever(c.titulo, x + 8, y + ALT_CAB / 2, c.larg - 16, 11.5, '#ffffff', true, c.dir); x += c.larg; });
  y += ALT_CAB;
  m.linhas.forEach((l, i) => {
    ctx.font = fonte(11.5);
    const obs = l.obs ? quebrarLinhas(`OBS: ${l.obs}`, medir, L - 2 * M - 16, 2) : [];
    const alt = ALT_LINHA + obs.length * 15 + (obs.length ? 4 : 0);
    if (pintar && i % 2 === 1) { ctx.fillStyle = COR.faixa; ctx.fillRect(M, y, L - 2 * M, alt); }
    celulas(l.celulas, y, ALT_LINHA, COR.texto);
    obs.forEach((o, k) => escrever(o, M + 8, y + ALT_LINHA + k * 15 + 5, L - 2 * M - 16, 11.5, COR.texto2));
    y += alt;
    if (pintar) { ctx.fillStyle = COR.linha; ctx.fillRect(M, y - 1, L - 2 * M, 1); }
  });
  if (pintar) { ctx.fillStyle = COR.total; ctx.beginPath(); ctx.roundRect(M, y, L - 2 * M, ALT_LINHA + 4, [0, 0, 8, 8]); ctx.fill(); }
  celulas(m.total, y, ALT_LINHA + 4, COR.totalTexto, true);
  y += ALT_LINHA + 4 + 14;
  escrever(m.rodape[0], M, y + 6, (L - 2 * M) / 2, 11, COR.texto2);
  escrever(m.rodape[1], L / 2, y + 6, L / 2 - M, 11, COR.texto2, false, true);
  return Math.ceil(y + 12 + 12);
}

/** Largura da imagem em pontos (a altura acompanha o número de consultores). */
export const larguraPagamento = (m: ModeloPagamento) => M * 2 + m.colunas.reduce((a, c) => a + c.larg, 0);

/** PNG do resumo para pagamento. `url` é data: para a prévia — a CSP do app não aceita blob: em imagem. */
export async function gerarImagemPagamento(m: ModeloPagamento): Promise<{ blob: Blob; url: string }> {
  const cv = document.createElement('canvas');
  const larg = larguraPagamento(m), alt = desenhar(cv.getContext('2d')!, m, false);
  cv.width = larg * ESCALA; cv.height = alt * ESCALA;
  const ctx = cv.getContext('2d')!;
  ctx.scale(ESCALA, ESCALA);
  ctx.fillStyle = COR.fundo; ctx.fillRect(0, 0, larg, alt);
  desenhar(ctx, m, true);
  const blob = await new Promise<Blob | null>(r => cv.toBlob(r, 'image/png'));
  if (!blob) throw new Error('Não deu para gerar a imagem.');
  return { blob, url: cv.toDataURL('image/png') };
}
