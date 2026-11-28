import {COLORS} from '../../config/tokens';
import {makeT3Episode} from '../../components/T3Episode';
import type {Dialogue, VoicesFile} from '../../components/timeline';
import dialogueJson from './dialogue.json';
import voicesJson from './voices.json';
import {Bedroom, BEDROOM} from '../../scenes/Bedroom';

/**
 * EP40 — "Retrospectiva" (fim da temporada 4)
 * Gancho (frame 0): "SUA RETROSPECTIVA DO ANO" + ding.
 * Desenvolvimento: 300 horas esperando (entregas, filas, atualizações).
 * Virada: o "artista mais ouvido" é o áudio de 7:43 do Palito.
 */
const RECAP = ['Entregas: 47 h', 'Filas: 112 h', 'Atualizações: 98 h', 'Captchas: 43 h'];

export const {Episode: Episode40, TIMELINE} = makeT3Episode({
  dialogue: dialogueJson as Dialogue,
  voices: voicesJson as VoicesFile,
  scene: () => <Bedroom daylight={0.6} />,
  floorY: BEDROOM.floorY,
  bolotaX: 640,
  palitoX: 280,
  palitoEnter: {line: 'l5'},
  speakerNames: {app: 'RETROSPECTIVA'},
  shocks: [{from: {line: 'l3'}, to: {line: 'l3', edge: 'end', offset: 0.3}}],
  bolota: [
    [{line: 'l1', edge: 'end'}, 'happy'],
    [{line: 'l2', offset: 1.5}, 'neutral'],
    [{line: 'l3', edge: 'end', offset: 0.3}, 'tired'],
    [{line: 'l5', edge: 'end'}, 'annoyed'],
  ],
  cards: [
    {from: -8, to: {line: 'l2'}, content: {title: 'SUA RETROSPECTIVA 2026', accent: '#1DB954', big: {text: '🎉 Chegou!', color: '#1DB954'}, footer: 'Bolota & Palito · 40 episódios'}},
    {from: {line: 'l2'}, to: {line: 'l4'}, content: (frame, at) => {
      const n = Math.min(RECAP.length, 1 + Math.floor((frame - at({line: 'l2'})) / 18));
      return {title: 'TEMPO ESPERANDO', accent: COLORS.danger, rows: RECAP.slice(0, n).map((t) => ({text: t, bold: true})), footer: 'Total: 300 horas'};
    }},
    {from: {line: 'l4'}, to: {line: 'l6', offset: -0.5}, content: {title: 'MAIS OUVIDO DO ANO', accent: '#1DB954', rows: [{text: '#1 Áudio do Palito (7:43)', bold: true}, {text: '#2 "Recalculando rota"'}, {text: '#3 Alarme do captcha'}]}},
  ],
  question: 'Qual foi o seu episódio favorito do ano?',
  thumbnailText: ['SUA', 'RETROSPECTIVA'],
});
