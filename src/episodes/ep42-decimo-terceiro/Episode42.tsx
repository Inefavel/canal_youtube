import {COLORS} from '../../config/tokens';
import {kf} from '../../components/keyframes';
import {makeT3Episode} from '../../components/T3Episode';
import type {Dialogue, VoicesFile} from '../../components/timeline';
import dialogueJson from './dialogue.json';
import voicesJson from './voices.json';
import {Kitchen, KITCHEN} from '../../scenes/Kitchen';

/**
 * EP42 — "O Décimo Terceiro" (especial de fim de ano)
 * Gancho (frame 0): extrato "13º depositado · R$ 3.200,00" + ding.
 * Desenvolvimento: planos de viagem e celular; aí chegam fatura, IPVA, presentes e o Pix do Palito.
 * Virada: sobra R$ 3,12. "Dá pra um panetone! Pequeno."
 */
const brl = (v: number) => `R$ ${v.toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;

export const {Episode: Episode42, TIMELINE} = makeT3Episode({
  dialogue: dialogueJson as Dialogue,
  voices: voicesJson as VoicesFile,
  scene: () => <Kitchen />,
  floorY: KITCHEN.floorY,
  bolotaX: 600,
  palitoX: 220,
  palitoEnter: {line: 'l4'},
  shocks: [{from: {line: 'l5'}, to: {line: 'l5', edge: 'end', offset: 0.3}}],
  bolota: [
    [{line: 'l2'}, 'happy'],
    [{line: 'l3'}, 'neutral'],
    [{line: 'l3', offset: 1.4}, 'tired'],
    [{line: 'l4'}, 'annoyed'],
    [{line: 'l6'}, 'tired'],
  ],
  bolotaArms: [[{line: 'l2'}, {line: 'l2', edge: 'end'}, 150, 150]],
  cards: [
    {from: -8, to: {line: 'l3'}, content: {title: 'SALDO · 09:00', accent: COLORS.ok, big: {text: brl(3200), color: COLORS.ok}, footer: '13º salário depositado'}},
    {
      from: {line: 'l3'},
      to: {line: 'l5', edge: 'end'},
      content: (frame, at) => {
        const bills = [
          {t: 'Fatura do cartão', v: 1890, f: at({line: 'l3', offset: 0.5})},
          {t: 'IPVA', v: 742.88, f: at({line: 'l3', offset: 1.4})},
          {t: 'Presentes de Natal', v: 364, f: at({line: 'l3', edge: 'end', offset: -0.4})},
          {t: 'Pix do Palito (março)', v: 200, f: at({line: 'l4', offset: 0.4})},
        ];
        const paid = bills.filter((b) => frame >= b.f);
        const target = 3200 - paid.reduce((s, b) => s + b.v, 0);
        const last = paid[paid.length - 1];
        const shown = last ? kf(frame, [last.f, last.f + 8], [target + last.v, target]) : 3200;
        return {
          title: 'SALDO · 09:05',
          accent: COLORS.danger,
          rows: bills.slice(0, Math.max(1, paid.length)).map((b) => ({text: `− ${brl(b.v)}  ${b.t}`, color: COLORS.danger})),
          big: {text: brl(shown), color: target < 100 ? COLORS.danger : COLORS.ink},
        };
      },
    },
    {from: {line: 'l5', edge: 'end'}, to: {line: 'l7', offset: -0.5}, content: {title: 'CARRINHO', accent: COLORS.brandDeep, rows: [{text: '1x Panetone (mini)', bold: true}, {text: 'Total: R$ 3,12 ✓', color: COLORS.ok}]}},
  ],
  question: 'Seu décimo terceiro durou quanto tempo?',
  thumbnailText: ['CAIU', 'O 13º!'],
});
