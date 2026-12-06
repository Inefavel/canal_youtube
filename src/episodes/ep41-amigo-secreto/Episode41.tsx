import React from 'react';
import {COLORS, FONTS} from '../../config/tokens';
import {makeT3Episode} from '../../components/T3Episode';
import type {Dialogue, VoicesFile} from '../../components/timeline';
import dialogueJson from './dialogue.json';
import voicesJson from './voices.json';
import {HomeOffice, HOME_OFFICE} from '../../scenes/HomeOffice';

/**
 * EP41 — "Amigo Secreto da Firma" (especial de fim de ano)
 * Gancho (frame 0): papelzinho do sorteio "VOCÊ TIROU: O CHEFE" + boing.
 * Desenvolvimento: limite de R$ 50; o Palito compra o presente por ele: caneca "Melhor Funcionário".
 * Virada: o chefe amou... e escolheu o Bolota pra organizar a festa do ano que vem.
 */

/** Caneca de presente erguida na mão do Palito (na frente dos personagens). */
const Mug: React.FC = () => (
  <div style={{position: 'absolute', left: 420, top: 700, width: 120, height: 130, background: '#FFFFFF', border: `8px solid ${COLORS.ink}`, borderRadius: '10px 10px 24px 24px'}}>
    <div style={{position: 'absolute', right: -46, top: 24, width: 40, height: 60, border: `8px solid ${COLORS.ink}`, borderLeft: 'none', borderRadius: '0 30px 30px 0'}} />
    <div style={{position: 'absolute', inset: 12, fontFamily: FONTS.display, fontSize: 18, lineHeight: 1.05, textAlign: 'center', color: COLORS.danger}}>MELHOR FUNCIO-NÁRIO</div>
  </div>
);

export const {Episode: Episode41, TIMELINE} = makeT3Episode({
  dialogue: dialogueJson as Dialogue,
  voices: voicesJson as VoicesFile,
  scene: () => <HomeOffice />,
  floorY: HOME_OFFICE.floorY,
  bolotaX: 600,
  palitoX: 220,
  palitoEnter: {line: 'l4'},
  shocks: [
    {from: {line: 'l5'}, to: {line: 'l5', edge: 'end', offset: 0.2}},
    {from: {line: 'l6', edge: 'end'}, to: {line: 'l6', edge: 'end', offset: 0.6}},
  ],
  bolota: [
    [{line: 'l2'}, 'annoyed'],
    [{line: 'l3'}, 'tired'],
    [{line: 'l4'}, 'happy'],
    [{line: 'l6'}, 'neutral'],
  ],
  bolotaArms: [[{line: 'l3'}, {line: 'l3', edge: 'end'}, 140, 140]],
  front: (frame, at) => (frame >= at({line: 'l4', offset: 0.6}) && frame < at({line: 'l6', edge: 'end'}) ? <Mug /> : null),
  cards: [
    {from: -8, to: {line: 'l2', edge: 'end'}, content: {title: 'AMIGO SECRETO DA FIRMA', accent: COLORS.danger, big: {text: 'VOCÊ TIROU: O CHEFE', color: COLORS.danger}, footer: 'Limite: R$ 50,00'}},
    {from: {line: 'l2', edge: 'end'}, to: {line: 'l4'}, content: {title: 'IDEIAS DE PRESENTE', accent: COLORS.brandDeep, rows: [{text: '✗ Vinho bom: R$ 180'}, {text: '✗ Gravata: R$ 120'}, {text: '✗ Aumento: não se aplica'}], footer: 'Orçamento: R$ 50,00'}},
    {from: {line: 'l6', edge: 'end', offset: 0.1}, to: {line: 'l7', offset: -0.5}, content: {title: 'COMUNICADO INTERNO', accent: COLORS.bankBlue, rows: [{text: 'Organizador da festa de 2027:', bold: true}, {text: 'BOLOTA 🎉', bold: true, color: COLORS.danger}]}},
  ],
  question: 'Qual o pior presente que você já ganhou no amigo secreto?',
  thumbnailText: ['TIREI', 'O CHEFE?!'],
});
