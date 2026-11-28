import React from 'react';
import {COLORS} from '../../config/tokens';
import {makeT3Episode} from '../../components/T3Episode';
import type {Dialogue, VoicesFile} from '../../components/timeline';
import dialogueJson from './dialogue.json';
import voicesJson from './voices.json';
import {Kitchen, KITCHEN} from '../../scenes/Kitchen';

/**
 * EP34 — "Liquidificador às 6h" (temporada 4)
 * Gancho (frame 0): barulho de liquidificador + "SEIS DA MANHÃ?!".
 * Desenvolvimento: o Bolota escondeu o liquidificador.
 * Virada: o Palito bate a vitamina no garfo — e acordou às cinco pra isso.
 */
const Blender: React.FC<{frame: number; on: boolean}> = ({frame, on}) => (
  <div style={{position: 'absolute', left: 860, top: KITCHEN.counterTopY - 240 + (on ? Math.sin(frame * 3) * 4 : 0), width: 120, height: 240}}>
    <div style={{position: 'absolute', left: 10, top: 0, width: 100, height: 170, background: '#B8F5D0', border: `8px solid ${COLORS.ink}`, borderRadius: '10px 10px 30px 30px', opacity: 0.85}} />
    <div style={{position: 'absolute', left: 0, top: 165, width: 120, height: 75, background: COLORS.machine, border: `8px solid ${COLORS.ink}`, borderRadius: 14}} />
  </div>
);

export const {Episode: Episode34, TIMELINE} = makeT3Episode({
  dialogue: dialogueJson as Dialogue,
  voices: voicesJson as VoicesFile,
  scene: () => <Kitchen />,
  floorY: KITCHEN.floorY,
  bolotaX: 620,
  palitoX: 260,
  palitoEnter: null,
  palito: [[0, 'happy']],
  palitoArm: (frame, at) => (frame >= at({line: 'l4', edge: 'end'}) && frame < at({line: 'l6', edge: 'end'}) ? 100 + 25 * Math.sin(frame * 1.8) : null),
  shocks: [{from: {line: 'l5'}, to: {line: 'l5', edge: 'end', offset: 0.3}}],
  bolota: [
    [{line: 'l2'}, 'tired'],
    [{line: 'l3'}, 'happy'],
    [{line: 'l4'}, 'neutral'],
    [{line: 'l6'}, 'tired'],
  ],
  props: (frame, at) => <Blender frame={frame} on={frame < at({line: 'l1', edge: 'end'})} />,
  cards: [
    {from: -8, to: {line: 'l2'}, content: {title: 'DESPERTADOR: LIQUIDIFICADOR', accent: COLORS.danger, big: {text: '06:00', color: COLORS.danger}, footer: 'Volume: 110 decibéis'}},
    {from: {line: 'l4', edge: 'end', offset: 0.1}, to: {line: 'l7', offset: -0.5}, content: {title: 'VITAMINA NO GARFO', accent: COLORS.ok, big: {text: '1 h 00 min'}, progress: 0.08, footer: 'Palito acordou às 05:00'}},
  ],
  question: 'Qual barulho de quem mora com você você não aguenta?',
  thumbnailText: ['SEIS DA', 'MANHÃ?!'],
});
