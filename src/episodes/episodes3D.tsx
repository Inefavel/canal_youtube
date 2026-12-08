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
import {TIMELINE as EP21} from './ep21-conta-de-luz/Episode21';
import {TIMELINE as EP22} from './ep22-wifi-vizinho/Episode22';
import {TIMELINE as EP23} from './ep23-balanca/Episode23';
import {TIMELINE as EP24} from './ep24-reuniao/Episode24';
import {TIMELINE as EP25} from './ep25-ultimo-pedaco/Episode25';
import {TIMELINE as EP26} from './ep26-atualizacao/Episode26';
import {TIMELINE as EP27} from './ep27-autoatendimento/Episode27';
import {TIMELINE as EP28} from './ep28-viva-voz/Episode28';
import {TIMELINE as EP29} from './ep29-seguro/Episode29';
import {TIMELINE as EP30} from './ep30-fim-de-ano/Episode30';
import d21 from './ep21-conta-de-luz/dialogue.json';
import d22 from './ep22-wifi-vizinho/dialogue.json';
import d23 from './ep23-balanca/dialogue.json';
import d24 from './ep24-reuniao/dialogue.json';
import d25 from './ep25-ultimo-pedaco/dialogue.json';
import d26 from './ep26-atualizacao/dialogue.json';
import d27 from './ep27-autoatendimento/dialogue.json';
import d28 from './ep28-viva-voz/dialogue.json';
import d29 from './ep29-seguro/dialogue.json';
import d30 from './ep30-fim-de-ano/dialogue.json';
import {TIMELINE as EP31} from './ep31-ano-novo/Episode31';
import {TIMELINE as EP32} from './ep32-codigo/Episode32';
import {TIMELINE as EP33} from './ep33-assinaturas/Episode33';
import {TIMELINE as EP34} from './ep34-liquidificador/Episode34';
import {TIMELINE as EP35} from './ep35-fila-pao/Episode35';
import {TIMELINE as EP36} from './ep36-videochamada/Episode36';
import {TIMELINE as EP37} from './ep37-dieta/Episode37';
import {TIMELINE as EP38} from './ep38-gps/Episode38';
import {TIMELINE as EP39} from './ep39-montagem/Episode39';
import {TIMELINE as EP40} from './ep40-retrospectiva/Episode40';
import d31 from './ep31-ano-novo/dialogue.json';
import d32 from './ep32-codigo/dialogue.json';
import d33 from './ep33-assinaturas/dialogue.json';
import d34 from './ep34-liquidificador/dialogue.json';
import d35 from './ep35-fila-pao/dialogue.json';
import d36 from './ep36-videochamada/dialogue.json';
import d37 from './ep37-dieta/dialogue.json';
import d38 from './ep38-gps/dialogue.json';
import d39 from './ep39-montagem/dialogue.json';
import d40 from './ep40-retrospectiva/dialogue.json';
import {TIMELINE as EP41} from './ep41-meia-sumida/Episode41';
import d41 from './ep41-meia-sumida/dialogue.json';
import {TIMELINE as EP42} from './ep42-controle-perdido/Episode42';
import d42 from './ep42-controle-perdido/dialogue.json';
import {TIMELINE as EP43} from './ep43-elevador/Episode43';
import d43 from './ep43-elevador/dialogue.json';
import {TIMELINE as EP44} from './ep44-geladeira/Episode44';
import d44 from './ep44-geladeira/dialogue.json';
import {TIMELINE as EP45} from './ep45-fone-embolado/Episode45';
import d45 from './ep45-fone-embolado/dialogue.json';
import {TIMELINE as EP46} from './ep46-fila-mercado/Episode46';
import d46 from './ep46-fila-mercado/dialogue.json';
import {TIMELINE as EP47} from './ep47-guarda-chuva/Episode47';
import d47 from './ep47-guarda-chuva/dialogue.json';

/**
 * Versões 3D dos EP13–EP20 (clipes do vidIQ/MiniMax H3 a partir da folha de modelo 3D).
 * Os .mp4 ficam em public/clips/epNN-3d/ (fora do git; ver download.sh em cada pasta).
 */
const L = (line: string, offset = 0, edge: 'start' | 'end' = 'start') => ({line, edge, offset});
/** Final reaproveitado do EP11 3D: Bolota largado na mesa da cozinha, cara de cansado. */
const DEADPAN_KITCHEN = 'clips/ep11-3d/g-odeio-bom-dia';

type Spec = {id: string; timeline: Timeline; dialogue: unknown; cuts: Cut3D[]; shock?: string[]; names?: Record<string, string>; question?: string};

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
    question: 'Quantos minutos você aguenta sem celular? Só o número',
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
    question: 'Quantos minutos durou sua maior fila? Só o número',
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
    question: 'Você lembra a senha do seu cartão? Sim ou não',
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
  // ---- Temporada 3 (gancho no 1º segundo + cartela "E VOCÊ?") ----
  {
    id: 'Ep21ContaDeLuz3D', timeline: EP21, dialogue: d21, shock: ['l1'],
    question: 'Qual foi a conta mais absurda que já chegou pra você?',
    cuts: [c('ep21', '1-conta', 0), c('ep21', '2-economia', L('l2', -0.3)), c('ep21', '3-desliga-tudo', L('l3', -0.3)), c('ep21', '4-escuro', L('l4', -0.3)), c('ep21', '5-vela', L('l5', -0.3)), c('ep21', '6-ar-gato', L('l6', -0.3)), c('ep21', '7-sem-gato', L('l7', -0.3)), c('ep21', '8-fresquinho', L('l8', -0.3)), c('ep21', '9-odeio-conta', L('l9', -0.5))],
  },
  {
    id: 'Ep22WifiVizinho3D', timeline: EP22, dialogue: d22, shock: ['l1'],
    question: 'Você já pediu a senha do Wi-Fi do vizinho? 1 = sim, 2 = nunca',
    cuts: [c('ep22', '1-sem-internet', 0), c('ep22', '2-rede-aberta', L('l2', -0.3)), c('ep22', '3-senhas', L('l3', -0.3)), c('ep22', '4-desisto', L('l4', -0.3)), c('ep22', '5-palito-senha', L('l5', -0.3)), c('ep22', '6-conectou', L('l6', -0.4)), c('ep22', '7-rede-minha', L('l7', -0.3)), c('ep22', '8-odeio-wifi', L('l8', -0.5))],
  },
  {
    id: 'Ep23Balanca3D', timeline: EP23, dialogue: d23, shock: ['l1', 'l4'],
    question: 'Qual é a sua desculpa favorita na balança?',
    cuts: [c('ep23', '1-erro', 0), c('ep23', '2-tira-sapato', L('l2', -0.3)), c('ep23', '3-respiracao', L('l3', -0.3), {scale: 1.36}), c('ep23', '4-cento-vinte', L('l4', -0.3)), c('ep23', '5-pe-palito', L('l5', -0.3)), c('ep23', '6-pisando', L('l6', -0.2)), c('ep23', '7-apoio-moral', L('l7', -0.2)), c('ep23', '8-odeio-balanca', L('l8', -0.5))],
  },
  {
    id: 'Ep24Reuniao3D', timeline: EP24, dialogue: d24, shock: ['l1'],
    question: 'Quanto tempo durou a sua pior reunião?',
    cuts: [c('ep24', '1-tres-horas', 0), c('ep24', '2-pauta', L('l2', -0.3)), c('ep24', '3-azul', L('l3', -0.3)), c('ep24', '4-ouvir-todos', L('l4', -0.3)), c('ep24', '5-palito-cor', L('l5', -0.3)), c('ep24', '6-outra-reuniao', L('l6', -0.5)), c('ep24', '7-odeio-reuniao', L('l7', -0.5))],
  },
  {
    id: 'Ep25UltimoPedaco3D', timeline: EP25, dialogue: d25, shock: ['l1'],
    question: 'Último pedaço: você divide ou disputa?',
    cuts: [c('ep25', '1-ultimo-pedaco', 0), c('ep25', '2-disputa', L('l2', -0.1)), c('ep25', '3-metade', L('l5', -0.3)), c('ep25', '4-cade-pizza', L('l6', -0.3)), c('ep25', '5-entregador', L('l7', -0.3)), c('ep25', '6-odeio-dividir', L('l8', -0.5))],
  },
  {
    id: 'Ep26Atualizacao3D', timeline: EP26, dialogue: d26, shock: ['l1'], names: {celular: 'CELULAR'},
    question: 'Qual atualização acabou com o seu celular?',
    cuts: [c('ep26', '1-147', 0), c('ep26', '2-reiniciando', L('l2', -0.3)), c('ep26', '3-nove-vezes', L('l3', -0.3)), c('ep26', '4-sem-voltar', L('l4', -0.3)), c('ep26', '5-unico-botao', L('l5', -0.3)), c('ep26', '6-emojis', L('l6', -0.3)), c('ep26', '7-odeio-atualizacao', L('l7', -0.5))],
  },
  {
    id: 'Ep27Autoatendimento3D', timeline: EP27, dialogue: d27, shock: ['l4'], names: {maquina: 'CAIXA'},
    question: 'Caixa normal ou autoatendimento? Responde aqui',
    cuts: [c('ep27', '1-item-inesperado', 0), c('ep27', '2-banana', L('l2', -0.3)), c('ep27', '3-de-novo', L('l3', -0.3)), c('ep27', '4-nem-coloquei', L('l4', -0.3)), c('ep27', '5-atendente', L('l5', -0.3)), c('ep27', '6-trabalha-aqui', L('l6', -0.3)), c('ep27', '7-mochila', L('l7', -0.3)), {clip: 'clips/ep20-3d/7-odeio-senha', at: L('l8', -0.5)}],
  },
  {
    id: 'Ep28VivaVoz3D', timeline: EP28, dialogue: d28, shock: ['l2'], names: {palito: 'ÁUDIO DO PALITO', chefe: 'PASSAGEIRO AO LADO'},
    question: 'Já passou vergonha com áudio no viva-voz?',
    cuts: [c('ep28', '1-audio', 0), c('ep28', '2-para', L('l2', -0.3)), c('ep28', '3-ronca', L('l3', -0.3)), c('ep28', '4-ninguem-ouviu', L('l4', -0.3)), c('ep28', '5-chefe', L('l5', -0.3)), c('ep28', '6-odeio-viva-voz', L('l6', -0.5))],
  },
  {
    id: 'Ep29Seguro3D', timeline: EP29, dialogue: d29, shock: ['l1'],
    question: 'Você faz seguro do celular ou vive perigosamente?',
    cuts: [c('ep29', '1-celular-caindo', 0), c('ep29', '2-peguei', L('l2', -0.2)), c('ep29', '3-e-o-cafe', L('l3', -0.3)), c('ep29', '4-notebook', L('l5', -0.3)), c('ep29', '5-seguro-cobre', L('l6', -0.3)), c('ep29', '6-so-celular', L('l7', -0.3)), c('ep29', '7-odeio-seguro', L('l8', -0.5))],
  },
  {
    id: 'Ep30FimDeAno3D', timeline: EP30, dialogue: d30, shock: ['l1'],
    question: 'Quantas metas deste ano você cumpriu? Seja sincero',
    cuts: [c('ep30', '1-dezembro', 0), c('ep30', '2-metas', L('l2', -0.3)), c('ep30', '3-zero-de-tres', L('l3', -0.3)), c('ep30', '4-cumpri-todas', L('l4', -0.3)), c('ep30', '5-quais', L('l5', -0.3)), c('ep30', '6-acordar-comer', L('l6', -0.3)), c('ep30', '7-odeio-fim-de-ano', L('l7', -0.5))],
  },

  // ---- Temporada 4 ----
  {
    id: 'Ep31AnoNovo3D', timeline: EP31, dialogue: d31, shock: ['l1'],
    question: 'Qual resolução de ano novo você já abandonou?',
    cuts: [c('ep31', '1-agora-vai', 0), c('ep31', '2-resolucoes', L('l2', -0.3)), c('ep31', '3-meia-noite', L('l3', -0.3)), c('ep31', '4-risca', L('l4', -0.3)), c('ep31', '5-panetone', L('l5', -0.3)), c('ep31', '6-odeio-ano-novo', L('l7', -0.5))],
  },
  {
    id: 'Ep32Codigo3D', timeline: EP32, dialogue: d32, shock: ['l6'], names: {app: 'APP'},
    question: 'SMS ou e-mail: por onde o código chega mais rápido pra você?',
    cuts: [c('ep32', '1-digite', 0), c('ep32', '2-cade', L('l2', -0.3)), c('ep32', '3-expirado', L('l3', -0.3)), c('ep32', '4-doze', L('l4', -0.3)), c('ep32', '5-palito-codigos', L('l5', -0.3)), c('ep32', '6-cadastrou', L('l6', -0.3)), c('ep32', '7-quer-o-codigo', L('l7', -0.3)), c('ep32', '8-odeio-codigo', L('l8', -0.5))],
  },
  {
    id: 'Ep33Assinaturas3D', timeline: EP33, dialogue: d33, shock: ['l1'],
    question: 'Quantas assinaturas você paga e nem usa?',
    cuts: [c('ep33', '1-dezessete', 0), c('ep33', '2-cancela', L('l2', -0.3)), c('ep33', '3-meditacao', L('l3', -0.3)), c('ep33', '4-ansiedade', L('l4', -0.3)), c('ep33', '5-palito-assina', L('l6', -0.3)), c('ep33', '6-odeio-assinatura', L('l7', -0.5))],
  },
  {
    id: 'Ep34Liquidificador3D', timeline: EP34, dialogue: d34, shock: ['l1', 'l5'],
    question: 'Qual barulho de quem mora com você você não aguenta?',
    cuts: [c('ep34', '1-seis-da-manha', 0), c('ep34', '2-vitamina', L('l2', -0.4)), c('ep34', '3-escondi', L('l3', -0.3)), c('ep34', '4-garfo', L('l4', -0.3)), c('ep34', '5-no-garfo', L('l5', -0.2)), c('ep34', '6-odeio-vitamina', L('l7', -0.5))],
  },
  {
    id: 'Ep35FilaPao3D', timeline: EP35, dialogue: d35, shock: ['l1'], names: {painel: 'PAINEL'},
    question: 'Enquete: pão francês ou pão de queijo? Responde 1 ou 2!',
    cuts: [c('ep35', '1-senha-98', 0), c('ep35', '2-finalmente', L('l2', -0.3)), c('ep35', '3-acabou', L('l4', -0.3)), c('ep35', '4-trabalha-aqui', L('l5', -0.2)), c('ep35', '5-ultimo-pao', L('l6', -0.3)), c('ep35', '6-odeio-padaria', L('l7', -0.5))],
  },
  {
    id: 'Ep36Videochamada3D', timeline: EP36, dialogue: d36, shock: [], names: {vo: 'VÓ'},
    question: 'Quem da sua família nunca acerta a câmera?',
    cuts: [c('ep36', '1-teto', 0), c('ep36', '2-camera', L('l2', -0.3)), c('ep36', '3-dedo', L('l3', -0.3)), c('ep36', '4-mudo', L('l5', -0.3)), c('ep36', '5-tchau', L('l6', -0.3)), c('ep36', '6-odeio-videochamada', L('l7', -0.5))],
  },
  {
    id: 'Ep37Dieta3D', timeline: EP37, dialogue: d37, shock: ['l1'],
    question: 'Sua dieta dura até que horas da segunda?',
    cuts: [c('ep37', '1-dieta', 0), c('ep37', '2-pao-de-queijo', L('l2', -0.3)), c('ep37', '3-segunda-que-vem', L('l3', -0.3)), c('ep37', '4-nem-conta', L('l4', -0.3)), c('ep37', '5-bolo', L('l5', -0.3)), c('ep37', '6-odeio-segunda', L('l6', -0.5))],
  },
  {
    id: 'Ep38Gps3D', timeline: EP38, dialogue: d38, shock: ['l2'], names: {gps: 'GPS'},
    question: 'Enquete: você confia no GPS (1) ou no instinto (2)?',
    cuts: [c('ep38', '1-recalculando', 0), c('ep38', '2-direita', L('l3', -0.3)), c('ep38', '3-ponto-de-partida', L('l5', -0.3)), c('ep38', '4-palito-a-pe', L('l6', -0.3)), c('ep38', '5-odeio-gps', L('l7', -0.5))],
  },
  {
    id: 'Ep39Montagem3D', timeline: EP39, dialogue: d39, shock: ['l1'],
    question: 'Já montou móvel e sobrou parafuso?',
    cuts: [c('ep39', '1-147-pecas', 0), c('ep39', '2-manual', L('l2', -0.3)), c('ep39', '3-pronto', L('l3', -0.3)), c('ep39', '4-parafusos', L('l4', -0.3)), c('ep39', '5-normal', L('l5', -0.3)), c('ep39', '6-desaba', L('l6', -0.4)), c('ep39', '7-odeio-montar', L('l7', -0.5))],
  },
  {
    id: 'Ep40Retrospectiva3D', timeline: EP40, dialogue: d40, shock: ['l3'], names: {app: 'RETROSPECTIVA'},
    question: 'Qual foi o seu episódio favorito do ano?',
    cuts: [c('ep40', '1-retrospectiva', 0), c('ep40', '2-300-horas', L('l2', -0.3)), c('ep40', '3-trezentas', L('l3', -0.3)), c('ep40', '4-audio-palito', L('l4', -0.3)), c('ep40', '5-artista', L('l5', -0.3)), c('ep40', '6-odeio-retrospectiva', L('l6', -0.5))],
  },
  {
    id: 'Ep41MeiaSumida3D', timeline: EP41, dialogue: d41, shock: ['l3'],
    question: 'Quantas meias você já perdeu na máquina?',
    cuts: [c('ep41', 'a', 0, {length: 8}), c('ep41', 'b', L('l4', -0.4), {length: 8})],
  },
  {
    id: 'Ep42ControlePerdido3D', timeline: EP42, dialogue: d42, shock: [],
    question: 'Onde você já achou o controle?',
    cuts: [c('ep42', 'a', 0, {length: 8}), c('ep42', 'b', L('l4', -0.4), {length: 8})],
  },
  {
    id: 'Ep43Elevador3D', timeline: EP43, dialogue: d43, shock: [],
    question: 'Você espera o elevador ou vai de escada?',
    cuts: [c('ep43', 'a', 0, {length: 8}), c('ep43', 'b', L('l4', -0.4), {length: 8})],
  },
  {
    id: 'Ep44Geladeira3D', timeline: EP44, dialogue: d44, shock: [],
    question: 'Quantas vezes você abre a geladeira por noite?',
    cuts: [c('ep44', 'a', 0, {length: 8}), c('ep44', 'b', L('l4', -0.4), {length: 8})],
  },
  {
    id: 'Ep45FoneEmbolado3D', timeline: EP45, dialogue: d45, shock: [],
    question: 'Quanto tempo você leva pra desembolar o fone?',
    cuts: [c('ep45', 'a', 0, {length: 8}), c('ep45', 'b', L('l4', -0.4), {length: 8})],
  },
  {
    id: 'Ep46FilaMercado3D', timeline: EP46, dialogue: d46, shock: ['l3'],
    question: 'Qual foi sua maior espera numa fila?',
    cuts: [c('ep46', 'a', 0, {length: 8}), c('ep46', 'b', L('l4', -0.4), {length: 8})],
  },
  {
    id: 'Ep47GuardaChuva3D', timeline: EP47, dialogue: d47, shock: [],
    question: 'Você leva guarda-chuva ou arrisca?',
    cuts: [c('ep47', 'a', 0, {length: 8}), c('ep47', 'b', L('l4', -0.4), {length: 8})],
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
    question: s.question,
  }),
}));
