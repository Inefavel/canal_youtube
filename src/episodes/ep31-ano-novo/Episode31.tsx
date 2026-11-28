import React from 'react';
import {COLORS} from '../../config/tokens';
import {kf} from '../../components/keyframes';
import {makeT3Episode} from '../../components/T3Episode';
import type {Dialogue, VoicesFile} from '../../components/timeline';
import dialogueJson from './dialogue.json';
import voicesJson from './voices.json';
import {Bedroom, BEDROOM} from '../../scenes/Bedroom';

/**
 * EP31 — "Ano Novo, Vida Nova" (temporada 4)
 * Gancho (frame 0): fogos + "1º DE JANEIRO 00:01" + "AGORA VAI!".
 * Desenvolvimento: 47 resoluções; às 00:15, ele risca uma por uma.
 * Virada: sobrou só "comer mais panetone".
 */
const Fireworks: React.FC<{frame: number}> = ({frame}) => (
  <>
    {[[760, 380, '#FECA57'], [880, 470, '#FF6B81'], [700, 520, '#1DD1A1']].map(([x, y, c], i) => {
      const t = ((frame + i * 12) % 36) / 36;
      return (
        <div key={i} style={{position: 'absolute', left: (x as number) - 60 * t, top: (y as number) - 60 * t, width: 120 * t, height: 120 * t, borderRadius: '50%', border: `8px dotted ${c}`, opacity: 1 - t}} />
      );
    })}
  </>
);

export const {Episode: Episode31, TIMELINE} = makeT3Episode({
  dialogue: dialogueJson as Dialogue,
  voices: voicesJson as VoicesFile,
  scene: () => <Bedroom daylight={0.05} />,
  props: (frame) => <Fireworks frame={frame} />,
  floorY: BEDROOM.floorY,
  bolotaX: 640,
  palitoX: 280,
  palitoEnter: {line: 'l3'},
  shocks: [{from: {line: 'l6', edge: 'end'}, to: {line: 'l6', edge: 'end', offset: 0.6}}],
  bolota: [
    [{line: 'l2'}, 'happy'],
    [{line: 'l3'}, 'neutral'],
    [{line: 'l4'}, 'tired'],
    [{line: 'l6'}, 'happy'],
  ],
  bolotaArms: [[{line: 'l1', edge: 'end'}, {line: 'l3'}, 150, 150]],
  cards: [
    {from: -8, to: {line: 'l2'}, content: {title: 'FELIZ ANO NOVO!', accent: COLORS.brandDeep, big: {text: '1º JAN · 00:01'}, footer: 'Ano novo, vida nova'}},
    {
      from: {line: 'l2', offset: 0.4},
      to: {line: 'l6', edge: 'end'},
      content: (frame, at) => {
        const n = Math.max(1, Math.round(kf(frame, [at({line: 'l4'}), at({line: 'l4', edge: 'end'})], [47, 1])));
        return {title: 'RESOLUÇÕES DO BOLOTA', accent: COLORS.bolotaTag, big: {text: `${n} restantes`, color: n > 1 ? COLORS.ink : COLORS.danger}, footer: frame >= at({line: 'l3'}) ? 'Agora: 00:15' : 'Agora: 00:01'};
      },
    },
    {from: {line: 'l6', edge: 'end', offset: 0.1}, to: {line: 'l7', offset: -0.5}, content: {title: 'RESOLUÇÃO 47', accent: COLORS.ok, rows: [{text: '✓ Comer mais panetone', bold: true, color: COLORS.ok}, {text: 'Progresso: 100%'}]}},
  ],
  question: 'Qual resolução de ano novo você já abandonou?',
  thumbnailText: ['AGORA', 'VAI!'],
});

