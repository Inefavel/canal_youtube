import {COLORS} from '../../config/tokens';
import {makeT3Episode} from '../../components/T3Episode';
import type {Dialogue, VoicesFile} from '../../components/timeline';
import dialogueJson from './dialogue.json';
import voicesJson from './voices.json';
import {Kitchen, KITCHEN} from '../../scenes/Kitchen';

/** EP41 — "A Meia Sumida" (Reels de dezembro, fórmula drama + número + consequência). Versão 3D em episodes3D.tsx. */
export const {Episode: Episode41, TIMELINE} = makeT3Episode({
  dialogue: dialogueJson as Dialogue,
  voices: voicesJson as VoicesFile,
  scene: (_frame) => <Kitchen />,
  floorY: KITCHEN.floorY,
  bolotaX: 600,
  palitoX: 240,
  palitoEnter: {line: 'l4'},
  bolota: [
    [{line: 'l1', edge: 'end'}, 'neutral'],
    [{line: 'l3'}, 'annoyed'],
    [{line: 'l4', edge: 'end'}, 'tired'],
  ],
  cards: [
    {from: -8, to: {line: 'l2'}, content: {title: 'SÓ 1 ROUPA 3 MEIAS?!', accent: COLORS.danger, big: {text: 'SÓ 1 ROUPA', color: COLORS.danger}}},
  ],
  question: 'Quantas meias você já perdeu na máquina?',
  thumbnailText: ['SÓ 1 ROUPA', '3 MEIAS?!'],
});
