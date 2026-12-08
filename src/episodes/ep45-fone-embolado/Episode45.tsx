import {COLORS} from '../../config/tokens';
import {makeT3Episode} from '../../components/T3Episode';
import type {Dialogue, VoicesFile} from '../../components/timeline';
import dialogueJson from './dialogue.json';
import voicesJson from './voices.json';
import {Bus, BUS} from '../../scenes/Bus';

/** EP45 — "O Fone Embolado" (Reels de dezembro, fórmula drama + número + consequência). Versão 3D em episodes3D.tsx. */
export const {Episode: Episode45, TIMELINE} = makeT3Episode({
  dialogue: dialogueJson as Dialogue,
  voices: voicesJson as VoicesFile,
  scene: (frame) => <Bus frame={frame} />,
  floorY: BUS.floorY,
  bolotaX: 600,
  palitoX: 240,
  palitoEnter: {line: 'l4'},
  bolota: [
    [{line: 'l1', edge: 'end'}, 'neutral'],
    [{line: 'l3'}, 'annoyed'],
    [{line: 'l4', edge: 'end'}, 'tired'],
  ],
  cards: [
    {from: -8, to: {line: 'l2'}, content: {title: '7 MIN DE NÓ', accent: COLORS.danger, big: {text: '7 MIN', color: COLORS.danger}}},
  ],
  question: 'Quanto tempo você leva pra desembolar o fone?',
  thumbnailText: ['7 MIN', 'DE NÓ'],
});
