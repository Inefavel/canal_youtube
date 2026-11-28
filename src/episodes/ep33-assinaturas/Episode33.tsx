import {COLORS} from '../../config/tokens';
import {kf} from '../../components/keyframes';
import {makeT3Episode} from '../../components/T3Episode';
import type {Dialogue, VoicesFile} from '../../components/timeline';
import dialogueJson from './dialogue.json';
import voicesJson from './voices.json';
import {HomeOffice, HOME_OFFICE} from '../../scenes/HomeOffice';

/**
 * EP33 — "Assinaturas Esquecidas" (temporada 4)
 * Gancho (frame 0): extrato com "17 assinaturas ativas" + alarme.
 * Desenvolvimento: cancela tudo... menos a meditação que nunca abriu.
 * Virada: o Palito assina também, "tá com desconto".
 */
export const {Episode: Episode33, TIMELINE} = makeT3Episode({
  dialogue: dialogueJson as Dialogue,
  voices: voicesJson as VoicesFile,
  scene: () => <HomeOffice />,
  floorY: HOME_OFFICE.floorY,
  bolotaX: 560,
  palitoX: 200,
  palitoEnter: {line: 'l4'},
  shocks: [{from: {line: 'l6', edge: 'end'}, to: {line: 'l6', edge: 'end', offset: 0.7}}],
  bolota: [
    [{line: 'l2'}, 'annoyed'],
    [{line: 'l3'}, 'happy'],
    [{line: 'l5'}, 'tired'],
  ],
  bolotaArms: [[{line: 'l2'}, {line: 'l2', edge: 'end'}, 120, 120]],
  cards: [
    {from: -8, to: {line: 'l2'}, content: {title: 'EXTRATO DO MÊS', accent: COLORS.danger, big: {text: '17 assinaturas', color: COLORS.danger}, footer: 'Total: R$ 389,70/mês'}},
    {from: {line: 'l2'}, to: {line: 'l4', offset: -0.6}, content: (frame, at) => {
      const n = Math.max(1, Math.round(kf(frame, [at({line: 'l2'}), at({line: 'l2', edge: 'end'})], [17, 1])));
      return {title: 'ASSINATURAS ATIVAS', accent: n > 1 ? COLORS.danger : COLORS.ok, big: {text: String(n)}, footer: n === 1 ? 'Restante: Meditação Zen (nunca aberto)' : 'Cancelando...'};
    }},
    {from: {line: 'l6', edge: 'end', offset: 0.1}, to: {line: 'l7', offset: -0.5}, content: {title: 'MEDITAÇÃO ZEN', accent: '#8854D0', rows: [{text: 'Novo assinante: Palito', bold: true}, {text: 'Plano família: Bolota + Palito', color: COLORS.danger}]}},
  ],
  question: 'Quantas assinaturas você paga e nem usa?',
  thumbnailText: ['17', 'ASSINATURAS?!'],
});
