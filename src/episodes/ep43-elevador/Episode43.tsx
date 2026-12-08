import {COLORS} from '../../config/tokens';
import {makeT3Episode} from '../../components/T3Episode';
import type {Dialogue, VoicesFile} from '../../components/timeline';
import dialogueJson from './dialogue.json';
import voicesJson from './voices.json';
import {Bedroom, BEDROOM} from '../../scenes/Bedroom';

/** EP43 — "O Elevador" (Reels de dezembro, fórmula drama + número + consequência). Versão 3D em episodes3D.tsx. */
export const {Episode: Episode43, TIMELINE} = makeT3Episode({
  dialogue: dialogueJson as Dialogue,
  voices: voicesJson as VoicesFile,
  scene: (_frame) => <Bedroom daylight={1} />,
  floorY: BEDROOM.floorY,
  bolotaX: 600,
  palitoX: 240,
  palitoEnter: {line: 'l4'},
  bolota: [
    [{line: 'l1', edge: 'end'}, 'neutral'],
    [{line: 'l3'}, 'annoyed'],
    [{line: 'l4', edge: 'end'}, 'tired'],
  ],
  cards: [
    {from: -8, to: {line: 'l2'}, content: {title: '4 MIN DE ELEVADOR', accent: COLORS.danger, big: {text: '4 MIN', color: COLORS.danger}}},
  ],
  question: 'Você espera o elevador ou vai de escada?',
  thumbnailText: ['4 MIN', 'DE ELEVADOR'],
});
