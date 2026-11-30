import { describe, expect, it } from 'vitest';
import type { ResumoFech, TotaisFech } from '../api/fechamentoFin';
import { COLUNAS_PAGAMENTO, larguraPagamento, modeloPagamento } from './fechamentoImagem';

const base: ResumoFech = {
  usuario_id: 'u1', nome: 'Ana Souza', reg: 'CLT', vh: 50, vhi: 0, fixo: 0, metaH: 154, p_hn: 0, p_he: 0, p_tot: 0, o_hn: 9000, o_he: 480, o_tot: 9480,
  aj: 0, ajN: 0, t_hn: 9000, t_he: 480, t_tot: 9480, v_hn: 7500, v_he: 800, soma: 8300, minimo: false, total: 8300, meta: 1.02, pPlan: 0, semVig: 0,
  taxas: [{ vh: 50, int: false, min: 9000 }], atendimentos: 30, cat: { prod: 9480, com: 0, int: 0 },
};
const bia: ResumoFech = { ...base, usuario_id: 'u2', nome: 'Bia Lima', reg: 'PJ', o_hn: 6000, o_he: 0, o_tot: 6000, t_hn: 6000, t_he: 0, t_tot: 6000, v_hn: 4000, v_he: 0, soma: 4000,
  minimo: true, fixo: 5000, total: 5000, taxas: [{ vh: 40, int: false, min: 6000 }] };
const T: TotaisFech = { p_tot: 0, o_tot: 15480, aj: 0, ajN: 0, t_hn: 15000, t_he: 480, t_tot: 15480, v_hn: 11500, v_he: 800, total: 13300, meta: 0.9, pPlan: 0 };
const PER = { key: 202611, label: 'OUT-NOV26', ini: '2026-10-21', fim: '2026-11-20' };
const sem = (t: string) => t.replace(/ /g, ' ');

describe('imagem para pagamento (4.32.0)', () => {
  it('PG1 uma linha por consultor com horas, valor hora e total a pagar; o total fecha com a tela', () => {
    const m = modeloPagamento([base, bia], T, PER, { situacao: 'Fechado em 30/11/2026 18:00', geradoEm: '30/11/2026 18:05' });
    expect(m.titulo).toBe('Produtividade OUT-NOV26');
    expect(m.subtitulo).toBe('21/10/2026 a 20/11/2026 · Fechado em 30/11/2026 18:00');
    expect(m.colunas.map(c => c.titulo)).toEqual(['Consultor', 'Regime', 'H. normais', 'H. extras', 'Total h', 'Valor hora', 'Valor normais', 'Valor extras', 'Total a pagar']);
    expect(m.linhas.map(l => l.celulas.map(sem))).toEqual([
      ['Ana Souza', 'CLT', '150:00', '8:00', '158:00', 'R$ 50,00', 'R$ 7.500,00', 'R$ 800,00', 'R$ 8.300,00'],
      ['Bia Lima', 'PJ', '100:00', '', '100:00', 'R$ 40,00', 'R$ 4.000,00', '', 'R$ 5.000,00 *'],
    ]);
    expect(m.total.map(sem)).toEqual(['Total', '', '250:00', '8:00', '258:00', '', 'R$ 11.500,00', 'R$ 800,00', 'R$ 13.300,00']);
    expect(m.destaque.map(([r, v]) => [r, sem(v)])).toEqual([['Consultores', '2'], ['Horas', '258:00'], ['Horas extras', '8:00'], ['Total a pagar', 'R$ 13.300,00']]);
    expect(m.rodape).toEqual(['* pago pelo valor mínimo / fixo', 'Gerado em 30/11/2026 18:05']);
  });

  it('PG2 a OBS entra só quando pedida; sem mínimo o rodapé não tem a nota; intervalo não leva o nome do período', () => {
    const com = modeloPagamento([base], T, PER, { situacao: 'Prévia: período ainda não fechado', geradoEm: 'x', obs: { u1: '  bonificação\n por meta ' } });
    expect(com.linhas[0].obs).toBe('bonificação por meta');
    expect(com.rodape[0]).toBe('PMO BP-MS');
    expect(modeloPagamento([base], T, PER, { situacao: 's', geradoEm: 'x' }).linhas[0].obs).toBe('');
    const int = modeloPagamento([base], T, { key: 0, label: 'Intervalo', ini: '2026-11-01', fim: '2026-11-15' }, { situacao: 'Intervalo personalizado', geradoEm: 'x', intervalo: true });
    expect([int.titulo, int.subtitulo]).toEqual(['Produtividade', '01/11/2026 a 15/11/2026 · Intervalo personalizado']);
  });

  it('PG3 consultor sem período de remuneração sai sem regime; a imagem tem largura fixa (cabe no corpo do e-mail)', () => {
    const m = modeloPagamento([{ ...base, reg: '—', taxas: [] }], T, PER, { situacao: 's', geradoEm: 'x' });
    expect([m.linhas[0].celulas[1], m.linhas[0].celulas[5]]).toEqual(['', '']);
    expect(larguraPagamento(m)).toBe(960);
    expect(COLUNAS_PAGAMENTO.filter(c => c.dir).length).toBe(7);
  });
});
