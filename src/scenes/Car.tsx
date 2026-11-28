import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS, FONTS, VIDEO} from '../config/tokens';

const DASH_Y = 1420;

/** Carro por dentro, visto do banco do passageiro: para-brisa com a rua passando. */
export const CarCabin: React.FC<{frame: number; moving: boolean}> = ({frame, moving}) => {
  const shift = moving ? (frame * 14) % 200 : 0;
  return (
    <AbsoluteFill>
      <svg width={VIDEO.width} height={VIDEO.height} viewBox={`0 0 ${VIDEO.width} ${VIDEO.height}`}>
        <rect width={VIDEO.width} height={VIDEO.height} fill={COLORS.carInterior} />
        {/* para-brisa */}
        <path d="M 60 420 Q 540 330 1020 420 L 1060 1120 L 20 1120 Z" fill="#9AD8FF" stroke={COLORS.ink} strokeWidth={14} />
        <path d="M 40 900 L 1040 900 L 1060 1120 L 20 1120 Z" fill="#747D8C" />
        {Array.from({length: 4}, (_, i) => (
          <rect key={i} x={520} y={910 + ((i * 60 + shift) % 220)} width={40} height={30} fill="#F1F2F6" />
        ))}
        {[180, 860].map((x) => (
          <rect key={x} x={x - 60} y={700} width={120} height={200} fill="#A4B0BE" stroke={COLORS.ink} strokeWidth={6} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

/** Painel e volante: desenhado por cima dos personagens. Mostra a tela do GPS. */
export const CarDashboard: React.FC<{gps: string; flash: boolean}> = ({gps, flash}) => (
  <AbsoluteFill>
    <svg width={VIDEO.width} height={VIDEO.height} viewBox={`0 0 ${VIDEO.width} ${VIDEO.height}`}>
      <path d={`M 0 ${DASH_Y} Q 540 ${DASH_Y - 80} 1080 ${DASH_Y} L 1080 1920 L 0 1920 Z`} fill={COLORS.monitor} stroke={COLORS.ink} strokeWidth={14} />
      <circle cx={330} cy={DASH_Y + 110} r={150} fill="none" stroke={COLORS.ink} strokeWidth={34} />
      <circle cx={330} cy={DASH_Y + 110} r={40} fill={COLORS.ink} />
    </svg>
    <div style={{position: 'absolute', left: 620, top: DASH_Y - 20, width: 360, height: 200, background: flash ? '#FFE3E3' : '#E9FBF1', border: `10px solid ${COLORS.ink}`, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: FONTS.display, fontSize: 36, color: COLORS.ink, padding: 12}}>
      {gps}
    </div>
  </AbsoluteFill>
);

export const CAR = {floorY: 1470, dashY: DASH_Y} as const;
