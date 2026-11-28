import {COLORS} from '../../config/tokens';
import {makeT3Episode} from '../../components/T3Episode';
import type {Dialogue, VoicesFile} from '../../components/timeline';
import dialogueJson from './dialogue.json';
import voicesJson from './voices.json';
import {CarCabin, CarDashboard, CAR} from '../../scenes/Car';

/**
 * EP38 — "Recalculando Rota" (temporada 4)
 * Gancho (frame 0): "Recalculando..." + bipe do GPS.
 * Desenvolvimento: direita, direita, direita... a mesma rua.
 * Virada: "Você chegou ao ponto de partida." O Palito chegou antes, a pé.
 */
export const {Episode: Episode38, TIMELINE} = makeT3Episode({
  dialogue: dialogueJson as Dialogue,
  voices: voicesJson as VoicesFile,
  scene: (frame, at) => <CarCabin frame={frame} moving={frame < at({line: 'l5'})} />,
  floorY: CAR.floorY,
  bolotaX: 330,
  palitoX: 800,
  palitoScale: 0.55,
  palitoEnter: {line: 'l6'},
  speakerNames: {gps: 'GPS'},
  focusDx: 120,
  shocks: [{from: {line: 'l5'}, to: {line: 'l5', edge: 'end', offset: 0.2}}],
  bolota: [
    [{line: 'l2', edge: 'end'}, 'annoyed'],
    [{line: 'l4'}, 'tired'],
    [{line: 'l6'}, 'neutral'],
  ],
  bolotaLook: [[0, 0.6], [{line: 'l6'}, 0.8], [{line: 'l7', offset: -0.5}, 0]],
  front: (frame, at) => {
    const gps = frame >= at({line: 'l5'}) ? 'Partida 🏁' : frame >= at({line: 'l3'}) ? 'Vire à direita ↱' : 'Recalculando...';
    return <CarDashboard gps={gps} flash={frame < at({line: 'l1', edge: 'end'}) && Math.floor(frame / 6) % 2 === 0} />;
  },
  cards: [
    {from: {line: 'l4'}, to: {line: 'l5'}, content: (frame, at) => ({title: 'GPS', accent: COLORS.bankBlue, big: {text: `Direita × ${Math.min(14, 1 + Math.floor((frame - at({line: 'l4'})) / 6))}`}, footer: 'Distância percorrida: 14 km · Distância real: 0'})},
    {from: {line: 'l6', edge: 'end', offset: 0.1}, to: {line: 'l7', offset: -0.5}, content: {title: 'PALITO', accent: COLORS.palitoTag, rows: [{text: 'Foi a pé · 12 min', bold: true}, {text: 'Bolota de carro: 1 h 10 min', color: COLORS.danger}]}},
  ],
  question: 'Enquete: você confia no GPS (1) ou no instinto (2)?',
  thumbnailText: ['RECALCULANDO', 'ROTA?!'],
});
