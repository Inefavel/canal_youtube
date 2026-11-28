import {COLORS} from '../../config/tokens';
import {kf} from '../../components/keyframes';
import {makeT3Episode} from '../../components/T3Episode';
import type {Dialogue, VoicesFile} from '../../components/timeline';
import dialogueJson from './dialogue.json';
import voicesJson from './voices.json';
import {Bakery, BAKERY} from '../../scenes/Bakery';

/**
 * EP35 — "Fila do Pão" (temporada 4)
 * Gancho (frame 0): senha 98, painel chamando 12 + ding.
 * Desenvolvimento: 20 minutos de fila (time-lapse no painel e na prateleira).
 * Virada: acabou o pão francês; o atendente é o Palito, com o último pão guardado.
 */
export const {Episode: Episode35, TIMELINE} = makeT3Episode({
  dialogue: dialogueJson as Dialogue,
  voices: voicesJson as VoicesFile,
  scene: (frame, at) => {
    const n = frame < at({line: 'l1', edge: 'end'}) ? 12 : Math.round(kf(frame, [at({line: 'l1', edge: 'end'}), at({line: 'l2'})], [12, 98]));
    const bread = Math.round(kf(frame, [at({line: 'l1', edge: 'end'}), at({line: 'l2'})], [12, 0]));
    return <Bakery calling={String(n).padStart(2, '0')} breadLeft={bread} />;
  },
  floorY: BAKERY.floorY,
  bolotaX: 360,
  palitoX: 880,
  palitoEnter: {line: 'l4'},
  shocks: [{from: {line: 'l5'}, to: {line: 'l5', edge: 'end', offset: 0.2}}],
  bolota: [
    [{line: 'l1', edge: 'end'}, 'tired'],
    [{line: 'l2'}, 'happy'],
    [{line: 'l4', offset: 0.8}, 'annoyed'],
    [{line: 'l6', edge: 'end'}, 'annoyed'],
  ],
  palitoArm: (frame, at) => (frame >= at({line: 'l6'}) ? 120 : null),
  cards: [
    {from: -8, to: {line: 'l1', edge: 'end', offset: 0.3}, content: {title: 'SUA SENHA', accent: COLORS.brandDeep, big: {text: '98'}, footer: 'Chamando: 12'}},
    {from: {line: 'l6', edge: 'end', offset: 0.1}, to: {line: 'l7', offset: -0.5}, content: {title: 'ÚLTIMO PÃO FRANCÊS', accent: COLORS.palitoTag, rows: [{text: 'Reservado: Palito (funcionário)', bold: true}, {text: 'Pão de queijo: também acabou', color: COLORS.danger}]}},
  ],
  question: 'Enquete: pão francês ou pão de queijo? Responde 1 ou 2!',
  thumbnailText: ['SENHA 98', 'CHAMANDO 12?!'],
});
