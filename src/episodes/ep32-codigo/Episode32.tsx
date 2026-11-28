import React from 'react';
import {COLORS} from '../../config/tokens';
import {kf} from '../../components/keyframes';
import {makeT3Episode} from '../../components/T3Episode';
import type {Dialogue, VoicesFile} from '../../components/timeline';
import dialogueJson from './dialogue.json';
import voicesJson from './voices.json';
import {HomeOffice, HOME_OFFICE} from '../../scenes/HomeOffice';

/**
 * EP32 — "Código de Verificação" (temporada 4)
 * Gancho (frame 0): "Digite o código enviado por SMS" + vibração.
 * Desenvolvimento: códigos expiram; doze pedidos e nada.
 * Virada: o Palito cadastrou o número dele na conta do Bolota.
 */
const Phone: React.FC<{x: number; y: number; glow: boolean}> = ({x, y, glow}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 60, height: 100, borderRadius: 12, background: glow ? '#9AD8FF' : COLORS.monitor, border: `6px solid ${COLORS.ink}`}} />
);

export const {Episode: Episode32, TIMELINE} = makeT3Episode({
  dialogue: dialogueJson as Dialogue,
  voices: voicesJson as VoicesFile,
  scene: () => <HomeOffice />,
  floorY: HOME_OFFICE.floorY,
  bolotaX: 580,
  palitoX: 220,
  palitoEnter: {line: 'l5'},
  shocks: [{from: {line: 'l6'}, to: {line: 'l6', edge: 'end', offset: 0.2}}],
  bolota: [
    [{line: 'l2'}, 'neutral'],
    [{line: 'l3'}, 'annoyed'],
    [{line: 'l4'}, 'tired'],
    [{line: 'l7'}, 'annoyed'],
  ],
  bolotaArms: [[{line: 'l1', edge: 'end'}, {line: 'l5'}, 15, 70]],
  bolotaLookY: [[{line: 'l1', edge: 'end'}, 0.5], [{line: 'l5'}, 0]],
  palitoArm: (frame, at) => (frame >= at({line: 'l5'}) && frame < at({line: 'l6'}) ? 95 : null),
  props: (frame, at) => (
    <>
      {frame < at({line: 'l5'}) ? <Phone x={830} y={1120} glow={false} /> : null}
      {frame >= at({line: 'l5'}) ? <Phone x={370} y={1000} glow={Math.floor(frame / 5) % 2 === 0} /> : null}
    </>
  ),
  cards: [
    {from: -8, to: {line: 'l2', edge: 'end'}, content: {title: 'VERIFICAÇÃO EM 2 ETAPAS', accent: COLORS.bankBlue, rows: [{text: 'Digite o código enviado por SMS', bold: true}, {text: '_ _ _ _ _ _', color: '#57606F'}]}},
    {from: {line: 'l3'}, to: {line: 'l5', offset: -0.6}, content: (frame, at) => ({title: 'CÓDIGO EXPIRADO', accent: COLORS.danger, big: {text: `Pedidos: ${Math.round(kf(frame, [at({line: 'l3'}), at({line: 'l4', edge: 'end'})], [2, 12]))}`, color: COLORS.danger}, footer: 'Recebidos: 0'})},
    {from: {line: 'l5', edge: 'end', offset: 0.1}, to: {line: 'l8', offset: -0.5}, content: {title: 'CELULAR DO PALITO', accent: COLORS.palitoTag, big: {text: '12 SMS', color: COLORS.palitoTag}, footer: 'Seu código é: 481516 (e mais 11)'}},
  ],
  question: 'SMS ou e-mail: por onde o código chega mais rápido pra você?',
  thumbnailText: ['CADÊ O', 'CÓDIGO?!'],
});
