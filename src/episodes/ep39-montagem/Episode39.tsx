import React from 'react';
import {COLORS} from '../../config/tokens';
import {kf} from '../../components/keyframes';
import {makeT3Episode} from '../../components/T3Episode';
import type {Dialogue, VoicesFile} from '../../components/timeline';
import dialogueJson from './dialogue.json';
import voicesJson from './voices.json';
import {Bedroom, BEDROOM} from '../../scenes/Bedroom';

/**
 * EP39 — "Manual de Montagem" (temporada 4)
 * Gancho (frame 0): caixa de "147 peças" explodindo + whoosh.
 * Desenvolvimento: 6 horas depois, armário pronto e 23 parafusos sobrando.
 * Virada: o Palito encosta ("olha que firme!") e o armário desmonta.
 */
const Wardrobe: React.FC<{built: number; collapse: number}> = ({built, collapse}) => {
  const parts = [
    {x: 820, y: 700, w: 30, h: 600, r: -70},
    {x: 1010, y: 700, w: 30, h: 600, r: 80},
    {x: 820, y: 700, w: 220, h: 30, r: -20},
    {x: 820, y: 1000, w: 220, h: 26, r: 30},
    {x: 850, y: 730, w: 80, h: 560, r: -95},
    {x: 930, y: 730, w: 80, h: 560, r: 100},
  ];
  return (
    <>
      {parts.slice(0, Math.max(0, Math.round(built * parts.length))).map((p, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: p.x + collapse * (i - 2.5) * 40,
            top: p.y + collapse * (1300 - p.y - p.h / 2),
            width: p.w,
            height: p.h,
            background: i >= 4 ? '#D9A06B' : '#B07A4E',
            border: `7px solid ${COLORS.ink}`,
            borderRadius: 6,
            transform: `rotate(${collapse * p.r}deg)`,
          }}
        />
      ))}
    </>
  );
};

export const {Episode: Episode39, TIMELINE} = makeT3Episode({
  dialogue: dialogueJson as Dialogue,
  voices: voicesJson as VoicesFile,
  scene: () => <Bedroom daylight={1} />,
  floorY: BEDROOM.floorY,
  bolotaX: 520,
  palitoX: 200,
  palitoEnter: {line: 'l4'},
  shocks: [{from: {line: 'l6', edge: 'end', offset: 0.1}, to: {line: 'l6', edge: 'end', offset: 1.3}}],
  bolota: [
    [{line: 'l2'}, 'neutral'],
    [{line: 'l2', edge: 'end'}, 'tired'],
    [{line: 'l3'}, 'happy'],
    [{line: 'l5'}, 'neutral'],
  ],
  bolotaArms: [[{line: 'l2', edge: 'end'}, {line: 'l3'}, 120, 120]],
  bolotaLook: [[0, 0.8], [{line: 'l4'}, -0.8], [{line: 'l6', edge: 'end'}, 0.8], [{line: 'l7', offset: -0.5}, 0]],
  props: (frame, at) => {
    const built = kf(frame, [at({line: 'l2', edge: 'end'}), at({line: 'l3'})], [0, 1]);
    const collapse = kf(frame, [at({line: 'l6', edge: 'end'}), at({line: 'l6', edge: 'end', offset: 0.5})], [0, 1]);
    return <Wardrobe built={built} collapse={collapse} />;
  },
  cards: [
    {from: -8, to: {line: 'l2'}, content: {title: 'ARMÁRIO FÁCIL MONTAGEM', accent: COLORS.danger, big: {text: '147 peças', color: COLORS.danger}, footer: 'Tempo estimado: 20 min'}},
    {from: {line: 'l2', edge: 'end', offset: 0.2}, to: {line: 'l3'}, content: (frame, at) => ({title: 'MONTANDO...', accent: COLORS.brandDeep, big: {text: `${Math.round(kf(frame, [at({line: 'l2', edge: 'end'}), at({line: 'l3'})], [0, 6]))} h`}, progress: kf(frame, [at({line: 'l2', edge: 'end'}), at({line: 'l3'})], [0, 1])})},
    {from: {line: 'l4'}, to: {line: 'l6', edge: 'end'}, content: {title: 'PEÇAS QUE SOBRARAM', accent: '#57606F', big: {text: '23 parafusos'}, footer: '"Deve ser normal"'}},
  ],
  question: 'Já montou móvel e sobrou parafuso?',
  thumbnailText: ['147', 'PEÇAS?!'],
});
