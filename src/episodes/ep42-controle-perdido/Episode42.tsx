import {COLORS} from '../../config/tokens';
import {makeT3Episode} from '../../components/T3Episode';
import type {Dialogue, VoicesFile} from '../../components/timeline';
import dialogueJson from './dialogue.json';
import voicesJson from './voices.json';
import {Bedroom, BEDROOM} from '../../scenes/Bedroom';

/** EP42 — "O Controle Perdido" (Reels de dezembro, fórmula drama + número + consequência). Versão 3D em episodes3D.tsx. */
export const {Episode: Episode42, TIMELINE} = makeT3Episode({
  dialogue: dialogueJson as Dialogue,
  voices: voicesJson as VoicesFile,
  scene: (_frame) => <Bedroom daylight={1} />,
  floorY: BEDROOM.floorY,
  bolotaX: 600,
  palitoX: 240,
  palitoEnter: {line: 'l3'},
  bolota: [
    [{line: 'l1', edge: 'end'}, 'neutral'],
    [{line: 'l3'}, 'annoyed'],
    [{line: 'l3', edge: 'end'}, 'tired'],
  ],
  cards: [
    {from: -8, to: {line: 'l2'}, content: {title: '20 MIN PROCURANDO', accent: COLORS.danger, big: {text: '20 MIN', color: COLORS.danger}}},
  ],
  question: 'Onde você já achou o controle?',
  thumbnailText: ['20 MIN', 'PROCURANDO'],
});
