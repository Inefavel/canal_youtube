import {COLORS} from '../../config/tokens';
import {makeT3Episode} from '../../components/T3Episode';
import type {Dialogue, VoicesFile} from '../../components/timeline';
import dialogueJson from './dialogue.json';
import voicesJson from './voices.json';
import {Computer} from '../../props/Computer';
import {HomeOffice, HOME_OFFICE} from '../../scenes/HomeOffice';

/**
 * EP36 — "Videochamada da Família" (temporada 4)
 * Gancho (frame 0): "Vó entrou na chamada" + só a testa na câmera.
 * Desenvolvimento: câmera no teto, dedo na lente, mudo há 10 minutos.
 * Virada: quando funciona: "Era só pra dar tchau."
 */
export const {Episode: Episode36, TIMELINE} = makeT3Episode({
  dialogue: dialogueJson as Dialogue,
  voices: voicesJson as VoicesFile,
  scene: () => <HomeOffice />,
  floorY: HOME_OFFICE.floorY,
  bolotaX: 500,
  palitoX: 170,
  palitoEnter: {line: 'l5'},
  focusDx: 80,
  speakerNames: {vo: 'VÓ'},
  shocks: [{from: {line: 'l6', edge: 'end'}, to: {line: 'l6', edge: 'end', offset: 0.8}}],
  bolota: [
    [{line: 'l2'}, 'neutral'],
    [{line: 'l4'}, 'annoyed'],
    [{line: 'l5', edge: 'end'}, 'happy'],
  ],
  bolotaLook: [[0, 0.8], [{line: 'l5'}, -0.8], [{line: 'l6'}, 0.8], [{line: 'l7', offset: -0.5}, 0]],
  props: (frame, at) => {
    const stage = frame < at({line: 'l3'}) ? 'Vó (testa)' : frame < at({line: 'l4', edge: 'end'}) ? 'Vó (teto)' : frame < at({line: 'l6'}) ? 'Vó (dedo)' : 'Vó ♥';
    return (
      <Computer
        x={790}
        y={HOME_OFFICE.deskTopY + 10}
        typed={0}
        cursorOn={false}
        screen={{
          kind: 'call',
          title: 'Família',
          timer: frame < at({line: 'l5'}) ? '00:08:12' : '00:10:47',
          tiles: [
            {name: stage, color: '#C56CF0', speaking: frame >= at({line: 'l6'}) && frame < at({line: 'l6', edge: 'end'})},
            {name: 'Bolota', color: COLORS.bolotaBody, speaking: false},
          ],
        }}
      />
    );
  },
  cards: [
    {from: -8, to: {line: 'l2'}, content: {title: 'VÓ ENTROU NA CHAMADA', accent: '#C56CF0', rows: [{text: 'Câmera: mostrando a testa', bold: true}, {text: 'Microfone: 🔇 mudo', color: COLORS.danger}]}},
    {from: {line: 'l5', edge: 'end', offset: 0.1}, to: {line: 'l6'}, content: {title: 'MICROFONE DA VÓ', accent: COLORS.danger, big: {text: 'MUDO · 10 min', color: COLORS.danger}}},
    {from: {line: 'l6', edge: 'end', offset: 0.1}, to: {line: 'l7', offset: -0.5}, content: {title: 'CHAMADA ENCERRADA', accent: '#57606F', rows: [{text: 'Duração: 10 min 47 s', bold: true}, {text: 'Conversa útil: "tchau"'}]}},
  ],
  question: 'Quem da sua família nunca acerta a câmera?',
  thumbnailText: ['TÁ ME', 'OUVINDO?!'],
});
