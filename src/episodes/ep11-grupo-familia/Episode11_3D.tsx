import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {VIDEO} from '../../config/tokens';
import {sec} from '../../config/timing';
import {EpisodeShell, SPEAKERS} from '../../components/EpisodeShell';
import {TIMELINE} from './Episode11';
import dialogueJson from './dialogue.json';
import type {Dialogue} from '../../components/timeline';

/**
 * EP11 em 3D (teste do novo visual): cenas geradas por IA a partir da folha de modelo
 * (`out/brand/v2/bolota-palito-3d-model-sheet.jpg`), mudas, com as vozes, SFX, música
 * e legendas originais do EP11 por cima.
 */
const dialogue = dialogueJson as Dialogue;
const {startOf, endOf} = TIMELINE;

/** Cortes: cada cena começa num momento do roteiro e vai até a próxima. */
const CUTS: {clip: string; from: number; scale?: number}[] = [
  {clip: 'a-notificacoes', from: 0},
  {clip: 'b-sair-do-grupo', from: startOf('l2') - sec(0.45)},
  {clip: 'c-paz', from: startOf('l3') - sec(0.3), scale: 1.2},
  {clip: 'd-palito-entra', from: startOf('l4') - sec(0.55)},
  {clip: 'e-sem-querer', from: startOf('l5') - sec(0.05)},
  {clip: 'f-familia-2', from: endOf('l5') + sec(0.25)},
  {clip: 'g-odeio-bom-dia', from: startOf('l7') - sec(0.55)},
];

export const Episode11_3D: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const total = TIMELINE.durationInFrames;
  // leve zoom de impacto no "SEM QUERER?!"
  const shock = frame >= startOf('l5') && frame < endOf('l5');
  return (
    <EpisodeShell
      dialogue={dialogue}
      timeline={TIMELINE}
      frame={frame}
      fps={fps}
      camera={{zoom: shock ? 1.08 : 1, focusX: VIDEO.width / 2, focusY: VIDEO.height / 2, shake: shock ? 10 : 0}}
      speakerColors={SPEAKERS.colors}
      speakerNames={SPEAKERS.names}
      irisStart={total - sec(0.5)}
    >
      <AbsoluteFill style={{backgroundColor: '#000'}}>
        {CUTS.map((c, i) => {
          const to = i + 1 < CUTS.length ? CUTS[i + 1].from : total;
          return (
            <Sequence key={c.clip} from={c.from} durationInFrames={to - c.from}>
              <OffthreadVideo src={staticFile(`clips/ep11-3d/${c.clip}.mp4`)} muted style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${c.scale ?? 1})`}} />
            </Sequence>
          );
        })}
      </AbsoluteFill>
    </EpisodeShell>
  );
};
