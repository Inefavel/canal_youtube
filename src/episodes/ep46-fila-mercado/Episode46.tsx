import {COLORS} from '../../config/tokens';
import {makeT3Episode} from '../../components/T3Episode';
import type {Dialogue, VoicesFile} from '../../components/timeline';
import dialogueJson from './dialogue.json';
import voicesJson from './voices.json';
import {Supermarket, SUPERMARKET} from '../../scenes/Supermarket';

/** EP46 — "A Fila do Mercado" (Reels de dezembro, fórmula drama + número + consequência). Versão 3D em episodes3D.tsx. */
export const {Episode: Episode46, TIMELINE} = makeT3Episode({
  dialogue: dialogueJson as Dialogue,
  voices: voicesJson as VoicesFile,
  scene: (_frame) => <Supermarket />,
  floorY: SUPERMARKET.floorY,
  bolotaX: 600,
  palitoX: 240,
  palitoEnter: {line: 'l4'},
  bolota: [
    [{line: 'l1', edge: 'end'}, 'neutral'],
    [{line: 'l3'}, 'annoyed'],
    [{line: 'l4', edge: 'end'}, 'tired'],
  ],
  cards: [
    {from: -8, to: {line: 'l2'}, content: {title: 'SÓ 2 NA FRENTE', accent: COLORS.danger, big: {text: 'SÓ 2 NA', color: COLORS.danger}}},
  ],
  question: 'Qual foi sua maior espera numa fila?',
  thumbnailText: ['SÓ 2 NA', 'FRENTE'],
});
