import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, VIDEO} from '../config/tokens';
import {ScreenCard} from './ScreenCard';
import {sec} from '../config/timing';
import {EpisodeShell, SPEAKERS} from './EpisodeShell';
import type {Dialogue, Timeline} from './timeline';

/** Momento do roteiro: segundos absolutos ou relativo ao início/fim de uma fala. */
export type Cue3D = number | {line: string; edge?: 'start' | 'end'; offset?: number};

export type Cut3D = {
  /** Caminho em `public/` (sem `.mp4`), ex.: `clips/ep13-3d/a-bateria`. */
  clip: string;
  at: Cue3D;
  /** Duração real do clipe (s). Padrão: 4,45 (clipes de 4 s do MiniMax H3). */
  length?: number;
  /** Zoom para cortar bordas indesejadas. */
  scale?: number;
};

/**
 * Versão 3D de um episódio: clipes gerados por IA (mudos), um por trecho do roteiro,
 * com as vozes, SFX, música e legendas originais por cima. Um clipe mais curto que
 * o trecho toca mais devagar (até 0,65x).
 */
export const make3DEpisode = (opts: {
  dialogue: Dialogue;
  timeline: Timeline;
  cuts: Cut3D[];
  speakerNames?: Record<string, string>;
  /** Falas com tremor de câmera (gritos). */
  shockLines?: string[];
  /** Pergunta final (cartela "E VOCÊ?") depois da última fala, como nos episódios da T3. */
  question?: string;
}): React.FC => {
  const {dialogue, timeline, cuts} = opts;
  const at = (c: Cue3D) =>
    typeof c === 'number' ? sec(c) : (c.edge === 'end' ? timeline.endOf(c.line) : timeline.startOf(c.line)) + sec(c.offset ?? 0);
  const total = timeline.durationInFrames;
  const starts = cuts.map((c, i) => (i === 0 ? 0 : at(c.at)));
  const lastLine = dialogue.lines[dialogue.lines.length - 1].id;
  const questionAt = timeline.endOf(lastLine) + sec(0.3);

  const Episode: React.FC = () => {
    const frame = useCurrentFrame();
    const {fps} = useVideoConfig();
    const shock = (opts.shockLines ?? []).some((l) => frame >= timeline.startOf(l) && frame < timeline.endOf(l));
    return (
      <EpisodeShell
        dialogue={dialogue}
        timeline={timeline}
        frame={frame}
        fps={fps}
        camera={{zoom: shock ? 1.08 : 1, focusX: VIDEO.width / 2, focusY: VIDEO.height / 2, shake: shock ? 10 : 0}}
        speakerColors={SPEAKERS.colors}
        speakerNames={{...SPEAKERS.names, ...opts.speakerNames}}
        irisStart={total - sec(0.5)}
        overlay={
          opts.question ? (
            <ScreenCard
              frame={frame}
              fps={fps}
              start={questionAt}
              end={total + 10}
              title="E VOCÊ?"
              accent={COLORS.brandDeep}
              rows={[{text: opts.question, bold: true}, {text: 'Responde nos comentários!', color: '#57606F'}]}
              top={620}
            />
          ) : null
        }
      >
        <AbsoluteFill style={{backgroundColor: '#000'}}>
          {cuts.map((c, i) => {
            const from = starts[i];
            const to = i + 1 < cuts.length ? starts[i + 1] : total;
            const rate = Math.min(1, Math.max(0.65, (c.length ?? 4.45) / ((to - from) / fps)));
            return (
              <Sequence key={c.clip + i} from={from} durationInFrames={to - from}>
                <OffthreadVideo
                  src={staticFile(`${c.clip}.mp4`)}
                  muted
                  playbackRate={rate}
                  style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${c.scale ?? 1})`}}
                />
              </Sequence>
            );
          })}
        </AbsoluteFill>
      </EpisodeShell>
    );
  };
  return Episode;
};
