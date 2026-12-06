import {COLORS} from '../../config/tokens';
import {makeT3Episode} from '../../components/T3Episode';
import type {Dialogue, VoicesFile} from '../../components/timeline';
import dialogueJson from './dialogue.json';
import voicesJson from './voices.json';
import {Bedroom, BEDROOM} from '../../scenes/Bedroom';

/**
 * EP43 — "Aos 20 vs. Aos 30"
 * Gancho (frame 0): "LEVANTAR DA CAMA · AOS 30" + boing + "AI, MINHAS COSTAS!".
 * Desenvolvimento: o Palito pula da cama em 0,3 s; o Bolota precisa de um ritual de 4 passos.
 * Virada: de pé, finalmente... e o celular ficou na cama.
 */
export const {Episode: Episode43, TIMELINE} = makeT3Episode({
  dialogue: dialogueJson as Dialogue,
  voices: voicesJson as VoicesFile,
  scene: () => <Bedroom daylight={0.8} />,
  floorY: BEDROOM.floorY,
  bolotaX: 620,
  palitoX: 240,
  palitoEnter: {line: 'l3'},
  shocks: [{from: {line: 'l6'}, to: {line: 'l6', edge: 'end', offset: 0.5}}],
  bolota: [
    [{line: 'l2'}, 'tired'],
    [{line: 'l3'}, 'annoyed'],
    [{line: 'l4'}, 'tired'],
    [{line: 'l5', offset: 1.2}, 'happy'],
  ],
  bolotaArms: [[{line: 'l4', offset: 1.0}, {line: 'l5', offset: 0.5}, 60, 60]],
  cards: [
    {from: -8, to: {line: 'l3'}, content: {title: 'LEVANTAR DA CAMA', accent: COLORS.danger, big: {text: 'AOS 30', color: COLORS.danger}, footer: 'Tempo estimado: 4 minutos'}},
    {from: {line: 'l3'}, to: {line: 'l4'}, content: {title: 'LEVANTAR DA CAMA', accent: COLORS.ok, big: {text: 'AOS 20: 0,3 s', color: COLORS.ok}, footer: 'Sem aquecimento'}},
    {
      from: {line: 'l4'},
      to: {line: 'l6'},
      content: (frame, at) => {
        const steps = [
          {t: 'Contar até três', f: at({line: 'l4', offset: 0.9})},
          {t: 'Apoiar nas duas mãos', f: at({line: 'l4', offset: 1.5})},
          {t: 'Gemer', f: at({line: 'l4', edge: 'end', offset: -0.4})},
          {t: 'Estalar o joelho', f: at({line: 'l5', offset: 0.5})},
        ];
        const n = steps.filter((s) => frame >= s.f).length;
        return {title: 'AOS 30: PASSO A PASSO', accent: COLORS.brandDeep, rows: steps.map((s, i) => ({text: `${i < n ? '✓' : '○'} ${s.t}`, bold: i < n})), progress: n / steps.length};
      },
    },
    {from: {line: 'l6', edge: 'end', offset: 0.1}, to: {line: 'l7', offset: -0.5}, content: {title: 'CELULAR', accent: COLORS.danger, rows: [{text: 'Local: debaixo do travesseiro', bold: true}, {text: 'Distância: 1 levantada inteira', color: COLORS.danger}]}},
  ],
  question: 'Que barulho seu corpo já faz quando você levanta?',
  thumbnailText: ['AI, MINHAS', 'COSTAS!'],
});
