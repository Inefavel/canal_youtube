import {make3DEpisode} from '../components/Episode3D';
import type {Cut3D} from '../components/Episode3D';
import type {Dialogue, Timeline} from '../components/timeline';
import {TIMELINE as EP13} from './ep13-carregador/Episode13';
import {TIMELINE as EP14} from './ep14-spoiler/Episode14';
import {TIMELINE as EP15} from './ep15-entrega/Episode15';
import {TIMELINE as EP16} from './ep16-termos/Episode16';
import {TIMELINE as EP17} from './ep17-promocao/Episode17';
import {TIMELINE as EP18} from './ep18-modo-aviao/Episode18';
import {TIMELINE as EP19} from './ep19-fila-banco/Episode19';
import {TIMELINE as EP20} from './ep20-senha-cartao/Episode20';
import d13 from './ep13-carregador/dialogue.json';
import d14 from './ep14-spoiler/dialogue.json';
import d15 from './ep15-entrega/dialogue.json';
import d16 from './ep16-termos/dialogue.json';
import d17 from './ep17-promocao/dialogue.json';
import d18 from './ep18-modo-aviao/dialogue.json';
import d19 from './ep19-fila-banco/dialogue.json';
import d20 from './ep20-senha-cartao/dialogue.json';

/**
 * Versões 3D dos EP13–EP20 (clipes do vidIQ/MiniMax H3 a partir da folha de modelo 3D).
 * Os .mp4 ficam em public/clips/epNN-3d/ (fora do git; ver download.sh em cada pasta).
 */
const L = (line: string, offset = 0, edge: 'start' | 'end' = 'start') => ({line, edge, offset});
/** Final reaproveitado do EP11 3D: Bolota largado na mesa da cozinha, cara de cansado. */
const DEADPAN_KITCHEN = 'clips/ep11-3d/g-odeio-bom-dia';

type Spec = {id: string; timeline: Timeline; dialogue: unknown; cuts: Cut3D[]; shock?: string[]; names?: Record<string, string>};

const c = (ep: string, name: string, at: Cut3D['at'], extra: Partial<Cut3D> = {}): Cut3D => ({clip: `clips/${ep}-3d/${name}`, at, ...extra});

export const SPECS_3D: Spec[] = [
  {
    id: 'Ep13Carregador3D',
    timeline: EP13,
    dialogue: d13,
    shock: [],
    cuts: [
      c('ep13', '1-um-por-cento', 0),
      c('ep13', '2-toma', L('l2', -0.3)),
      c('ep13', '3-outro-modelo', L('l3', -0.5)),
      c('ep13', '4-mais-cabos', L('l4', -0.3)),
      c('ep13', '5-serve', L('l5', -0.6)),
      c('ep13', '6-nove-horas', L('l6', -0.4)),
      c('ep13', '7-pelo-menos', L('l7', -0.3)),
      {clip: DEADPAN_KITCHEN, at: L('l8', -0.5)},
    ],
  },
  {
    id: 'Ep14Spoiler3D',
    timeline: EP14,
    dialogue: d14,
    shock: ['l4'],
    cuts: [
      c('ep14', '1-episodio-final', 0),
      c('ep14', '2-silencioso', L('l2', -0.4)),
      c('ep14', '3-palito-entra', L('l3', -0.6)),
      c('ep14', '4-o-que', L('l4', -0.2)),
      c('ep14', '5-sufle', L('l5', -0.3)),
      c('ep14', '6-culinaria', L('l6', -0.5)),
      c('ep14', '7-protagonista', L('l7', -0.2)),
      c('ep14', '8-odeio-spoiler', L('l8', -0.5)),
    ],
  },
  {
    id: 'Ep15Entrega3D',
    timeline: EP15,
    dialogue: d15,
    shock: ['l5'],
    cuts: [
      c('ep15', '1-chega-hoje', 0),
      c('ep15', '2-esperando', L('l2', -0.3)),
      c('ep15', '3-quase-18h', L('l3', -0.3)),
      c('ep15', '4-notificacao', L('l4', -0.3)),
      c('ep15', '5-como-assim', L('l5', -0.1)),
      c('ep15', '6-palito-caixa', L('l6', -0.3)),
      c('ep15', '7-de-manha', L('l7', -0.1)),
      c('ep15', '8-bilhete', L('l8', -0.3)),
      {clip: DEADPAN_KITCHEN, at: L('l9', -0.5)},
    ],
  },
  {
    id: 'Ep16Termos3D',
    timeline: EP16,
    dialogue: d16,
    shock: ['l6'],
    cuts: [
      c('ep16', '1-aceitar', 0),
      c('ep16', '2-ler-tudo', L('l2', -0.3)),
      c('ep16', '3-madrugada', L('l3', -0.3)),
      c('ep16', '4-ultima-clausula', L('l4', -0.3)),
      c('ep16', '5-assinatura', L('l5', -0.3)),
      c('ep16', '6-eu-so-li', L('l6', -0.3)),
      c('ep16', '7-de-graca', L('l7', -0.3)),
      c('ep16', '8-letra-miuda', L('l8', -0.5)),
    ],
  },
  {
    id: 'Ep17Promocao3D',
    timeline: EP17,
    dialogue: d17,
    shock: ['l4'],
    cuts: [
      c('ep17', '1-cinquenta', 0),
      c('ep17', '2-compra', L('l2', -0.3)),
      c('ep17', '3-economizei', L('l3', -0.3)),
      c('ep17', '4-setenta', L('l4', -0.3)),
      c('ep17', '5-noventa', L('l5', -0.3)),
      c('ep17', '6-cupom', L('l7', -0.3)),
      c('ep17', '7-odeio-promocao', L('l8', -0.5)),
    ],
  },
  {
    id: 'Ep18ModoAviao3D',
    timeline: EP18,
    dialogue: d18,
    shock: [],
    cuts: [
      c('ep18', '1-detox', 0),
      c('ep18', '2-modo-aviao', L('l2', -0.3)),
      c('ep18', '3-tres-segundos', L('l3', -0.3)),
      c('ep18', '4-meme', L('l4', -0.3)),
      c('ep18', '5-so-um', L('l5', -0.3)),
      c('ep18', '6-noite', L('l5', 0.7, 'end')),
      c('ep18', '7-e-o-detox', L('l7', -0.3)),
      c('ep18', '8-odeio-detox', L('l8', -0.5)),
    ],
  },
  {
    id: 'Ep19FilaBanco3D',
    timeline: EP19,
    dialogue: d19,
    shock: ['l3'],
    names: {painel: 'PAINEL'},
    cuts: [
      c('ep19', '1-senha-001', 0),
      c('ep19', '2-painel', L('l2', -0.3)),
      c('ep19', '3-eu-sou-o-um', L('l3', -0.3)),
      c('ep19', '4-espera', L('l3', 0, 'end')),
      c('ep19', '5-finalmente', L('l4', -0.3)),
      c('ep19', '6-palito-guiche', L('l6', -0.3)),
      c('ep19', '7-outra-senha', L('l7', -0.3)),
      c('ep19', '8-odeio-banco', L('l9', -0.5)),
    ],
  },
  {
    id: 'Ep20SenhaCartao3D',
    timeline: EP20,
    dialogue: d20,
    shock: ['l6'],
    names: {maquina: 'MAQUININHA'},
    cuts: [
      c('ep20', '1-digite', 0),
      c('ep20', '2-incorreta', L('l3', -0.3)),
      c('ep20', '3-cachorro', L('l4', -0.3)),
      c('ep20', '4-bloqueado', L('l6', -0.3)),
      c('ep20', '5-celular', L('l7', -0.3)),
      c('ep20', '6-1234', L('l8', -0.3)),
      c('ep20', '7-odeio-senha', L('l9', -0.5)),
    ],
  },
];

export const EPISODES_3D = SPECS_3D.map((s) => ({
  id: s.id,
  durationInFrames: s.timeline.durationInFrames,
  component: make3DEpisode({
    dialogue: s.dialogue as Dialogue,
    timeline: s.timeline,
    cuts: s.cuts,
    shockLines: s.shock,
    speakerNames: s.names,
  }),
}));
