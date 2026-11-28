import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS, FONTS, VIDEO} from '../config/tokens';

const FLOOR_Y = 1380;
const COUNTER_Y = 1060;

/** Padaria: painel de senhas, prateleira de pães (que pode estar vazia) e balcão à direita. */
export const Bakery: React.FC<{calling: string; breadLeft: number}> = ({calling, breadLeft}) => {
  const tiles = Array.from({length: 12}, (_, i) => i * 100);
  return (
    <AbsoluteFill>
      <svg width={VIDEO.width} height={VIDEO.height} viewBox={`0 0 ${VIDEO.width} ${VIDEO.height}`}>
        <rect width={VIDEO.width} height={FLOOR_Y} fill={COLORS.bakeryWall} />
        {Array.from({length: 11}, (_, i) => (
          <rect key={i} x={i * 100} y={0} width={50} height={FLOOR_Y} fill={COLORS.bakeryStripe} />
        ))}
        {/* prateleira de pães */}
        {[760, 900].map((y) => (
          <rect key={y} x={480} y={y} width={560} height={22} fill={COLORS.desk} stroke={COLORS.ink} strokeWidth={8} />
        ))}
        {Array.from({length: 12}, (_, i) => i).filter((i) => i < breadLeft).map((i) => (
          <ellipse key={i} cx={530 + (i % 6) * 90} cy={(i < 6 ? 760 : 900) - 24} rx={40} ry={22} fill={COLORS.bread} stroke={COLORS.ink} strokeWidth={6} />
        ))}
        <rect x={560} y={COUNTER_Y} width={520} height={FLOOR_Y - COUNTER_Y} fill={COLORS.counter} stroke={COLORS.ink} strokeWidth={12} />
        <rect x={540} y={COUNTER_Y - 30} width={560} height={40} rx={10} fill="#FFFFFF" stroke={COLORS.ink} strokeWidth={12} />
        <rect y={FLOOR_Y} width={VIDEO.width} height={VIDEO.height - FLOOR_Y} fill="#E8E1D5" />
        {tiles.map((x) => (
          <line key={x} x1={x} x2={x - 120} y1={FLOOR_Y} y2={VIDEO.height} stroke="#CFC6B6" strokeWidth={6} />
        ))}
        <line x1={0} x2={VIDEO.width} y1={FLOOR_Y} y2={FLOOR_Y} stroke={COLORS.ink} strokeWidth={12} />
      </svg>
      <div style={{position: 'absolute', left: 520, top: 520, width: 480, height: 150, background: COLORS.monitor, border: `10px solid ${COLORS.ink}`, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20}}>
        <span style={{fontFamily: FONTS.display, fontSize: 34, color: '#DFE4EA'}}>SENHA</span>
        <span style={{fontFamily: FONTS.display, fontSize: 100, color: COLORS.clockDigits}}>{calling}</span>
      </div>
    </AbsoluteFill>
  );
};

export const BAKERY = {floorY: FLOOR_Y + 90, counterTopY: COUNTER_Y - 30} as const;
