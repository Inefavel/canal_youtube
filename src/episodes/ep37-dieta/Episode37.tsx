import React from 'react';
import {COLORS} from '../../config/tokens';
import {makeT3Episode} from '../../components/T3Episode';
import type {Dialogue, VoicesFile} from '../../components/timeline';
import dialogueJson from './dialogue.json';
import voicesJson from './voices.json';
import {Kitchen, KITCHEN} from '../../scenes/Kitchen';

/**
 * EP37 — "Dieta da Segunda" (temporada 4; ideia reserva da T1)
 * Gancho (frame 0): calendário "SEGUNDA" + "A DIETA COMEÇA HOJE!".
 * Desenvolvimento: às 10h, um pão de queijo "pequeno".
 * Virada: o Palito adia a dieta para a segunda seguinte e comemora com bolo.
 */
const Cake: React.FC = () => (
  <svg style={{position: 'absolute', left: 820, top: KITCHEN.counterTopY - 150}} width={200} height={160} viewBox="0 0 200 160">
    <rect x={20} y={60} width={160} height={90} rx={14} fill="#FF9FF3" stroke={COLORS.ink} strokeWidth={8} />
    <rect x={20} y={60} width={160} height={26} rx={10} fill="#FFFFFF" stroke={COLORS.ink} strokeWidth={6} />
    <rect x={94} y={20} width={12} height={40} fill="#FECA57" stroke={COLORS.ink} strokeWidth={4} />
    <circle cx={100} cy={14} r={8} fill="#FF9F43" />
  </svg>
);

export const {Episode: Episode37, TIMELINE} = makeT3Episode({
  dialogue: dialogueJson as Dialogue,
  voices: voicesJson as VoicesFile,
  scene: () => <Kitchen />,
  floorY: KITCHEN.floorY,
  bolotaX: 640,
  palitoX: 260,
  palitoEnter: {line: 'l3'},
  bolota: [
    [{line: 'l1', edge: 'end'}, 'happy'],
    [{line: 'l2'}, 'tired'],
    [{line: 'l4'}, 'happy'],
  ],
  bolotaArms: [[{line: 'l1', edge: 'end'}, {line: 'l2'}, 150, 150], [{line: 'l5', edge: 'end'}, {line: 'l6', offset: -0.5}, 150, 150]],
  props: (frame, at) => (frame >= at({line: 'l5', edge: 'end'}) ? <Cake /> : null),
  cards: [
    {from: -8, to: {line: 'l2'}, content: {title: 'CALENDÁRIO', accent: COLORS.ok, big: {text: 'SEGUNDA', color: COLORS.ok}, footer: 'Dia 1 da dieta'}},
    {from: {line: 'l2', offset: 0.6}, to: {line: 'l3', offset: -0.6}, content: {title: 'DIETA · 10:00', accent: COLORS.danger, rows: [{text: '1 pão de queijo ("pequeno")', bold: true}, {text: 'Dieta durou: 2 h 47 min', color: COLORS.danger}]}},
    {from: {line: 'l3', edge: 'end'}, to: {line: 'l6', offset: -0.5}, content: {title: 'NOVA DATA DA DIETA', accent: COLORS.palitoTag, big: {text: 'SEGUNDA QUE VEM'}, footer: 'Hoje: bolo de comemoração'}},
  ],
  question: 'Sua dieta dura até que horas da segunda?',
  thumbnailText: ['A DIETA', 'COMEÇA HOJE!'],
});
