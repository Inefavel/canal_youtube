import React from 'react';
import {Composition, Still} from 'remotion';
import {VIDEO} from './config/tokens';
import {Episode01, TIMELINE as EP01} from './episodes/ep01-cafe-segunda/Episode01';
import {Episode02, TIMELINE as EP02} from './episodes/ep02-senha-perfeita/Episode02';
import {Episode03, TIMELINE as EP03} from './episodes/ep03-despertador/Episode03';
import {Episode04, TIMELINE as EP04} from './episodes/ep04-wifi-visita/Episode04';
import {Episode05, TIMELINE as EP05} from './episodes/ep05-atualizacao-2/Episode05';
import {Episode06, TIMELINE as EP06} from './episodes/ep06-academia-amanha/Episode06';
import {Episode07, TIMELINE as EP07} from './episodes/ep07-boleto/Episode07';
import {Episode08, TIMELINE as EP08} from './episodes/ep08-reuniao/Episode08';
import {Episode09, TIMELINE as EP09} from './episodes/ep09-audio-5-minutos/Episode09';
import {Episode10, TIMELINE as EP10} from './episodes/ep10-feliz-sexta/Episode10';
import {Episode11, TIMELINE as EP11} from './episodes/ep11-grupo-familia/Episode11';
import {Episode11_3D} from './episodes/ep11-grupo-familia/Episode11_3D';
import {EPISODES_3D} from './episodes/episodes3D';
import {Episode12, TIMELINE as EP12} from './episodes/ep12-captcha/Episode12';
import {Episode13, TIMELINE as EP13} from './episodes/ep13-carregador/Episode13';
import {Episode14, TIMELINE as EP14} from './episodes/ep14-spoiler/Episode14';
import {Episode15, TIMELINE as EP15} from './episodes/ep15-entrega/Episode15';
import {Episode16, TIMELINE as EP16} from './episodes/ep16-termos/Episode16';
import {Episode17, TIMELINE as EP17} from './episodes/ep17-promocao/Episode17';
import {Episode18, TIMELINE as EP18} from './episodes/ep18-modo-aviao/Episode18';
import {Episode19, TIMELINE as EP19} from './episodes/ep19-fila-banco/Episode19';
import {Episode20, TIMELINE as EP20} from './episodes/ep20-senha-cartao/Episode20';
import {Episode21, TIMELINE as EP21} from './episodes/ep21-conta-de-luz/Episode21';
import {Episode22, TIMELINE as EP22} from './episodes/ep22-wifi-vizinho/Episode22';
import {Episode23, TIMELINE as EP23} from './episodes/ep23-balanca/Episode23';
import {Episode24, TIMELINE as EP24} from './episodes/ep24-reuniao/Episode24';
import {Episode25, TIMELINE as EP25} from './episodes/ep25-ultimo-pedaco/Episode25';
import {Episode26, TIMELINE as EP26} from './episodes/ep26-atualizacao/Episode26';
import {Episode27, TIMELINE as EP27} from './episodes/ep27-autoatendimento/Episode27';
import {Episode28, TIMELINE as EP28} from './episodes/ep28-viva-voz/Episode28';
import {Episode29, TIMELINE as EP29} from './episodes/ep29-seguro/Episode29';
import {Episode30, TIMELINE as EP30} from './episodes/ep30-fim-de-ano/Episode30';
import {Episode31, TIMELINE as EP31} from './episodes/ep31-ano-novo/Episode31';
import {Episode32, TIMELINE as EP32} from './episodes/ep32-codigo/Episode32';
import {Episode33, TIMELINE as EP33} from './episodes/ep33-assinaturas/Episode33';
import {Episode34, TIMELINE as EP34} from './episodes/ep34-liquidificador/Episode34';
import {Episode35, TIMELINE as EP35} from './episodes/ep35-fila-pao/Episode35';
import {Episode36, TIMELINE as EP36} from './episodes/ep36-videochamada/Episode36';
import {Episode37, TIMELINE as EP37} from './episodes/ep37-dieta/Episode37';
import {Episode38, TIMELINE as EP38} from './episodes/ep38-gps/Episode38';
import {Episode41, TIMELINE as EP41} from './episodes/ep41-meia-sumida/Episode41';
import {Episode42, TIMELINE as EP42} from './episodes/ep42-controle-perdido/Episode42';
import {Episode43, TIMELINE as EP43} from './episodes/ep43-elevador/Episode43';
import {Episode44, TIMELINE as EP44} from './episodes/ep44-geladeira/Episode44';
import {Episode45, TIMELINE as EP45} from './episodes/ep45-fone-embolado/Episode45';
import {Episode46, TIMELINE as EP46} from './episodes/ep46-fila-mercado/Episode46';
import {Episode47, TIMELINE as EP47} from './episodes/ep47-guarda-chuva/Episode47';
import {Episode39, TIMELINE as EP39} from './episodes/ep39-montagem/Episode39';
import {Episode40, TIMELINE as EP40} from './episodes/ep40-retrospectiva/Episode40';
import {BANNER, ChannelBanner} from './branding/ChannelBanner';
import {PROFILE, ProfilePicture} from './branding/ProfilePicture';
import {PROMO, PromoPost} from './branding/PromoPost';
import {FOLLOW_POSTS, FollowPost} from './branding/FollowPosts';

/** Registro de todos os episódios. Para um novo episódio: crie a pasta em src/episodes e adicione uma <Composition>. */
export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Ep01CafeSegunda"
      component={Episode01}
      durationInFrames={EP01.durationInFrames}
      fps={VIDEO.fps}
      width={VIDEO.width}
      height={VIDEO.height}
    />
    <Still id="Ep01Thumb" component={Episode01} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition
      id="Ep02SenhaPerfeita"
      component={Episode02}
      durationInFrames={EP02.durationInFrames}
      fps={VIDEO.fps}
      width={VIDEO.width}
      height={VIDEO.height}
    />
    <Still id="Ep02Thumb" component={Episode02} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition
      id="Ep03Despertador"
      component={Episode03}
      durationInFrames={EP03.durationInFrames}
      fps={VIDEO.fps}
      width={VIDEO.width}
      height={VIDEO.height}
    />
    <Still id="Ep03Thumb" component={Episode03} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep04WifiVisita" component={Episode04} durationInFrames={EP04.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep04Thumb" component={Episode04} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep05Atualizacao2" component={Episode05} durationInFrames={EP05.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep05Thumb" component={Episode05} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep06AcademiaAmanha" component={Episode06} durationInFrames={EP06.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep06Thumb" component={Episode06} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep07Boleto" component={Episode07} durationInFrames={EP07.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep07Thumb" component={Episode07} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep08Reuniao" component={Episode08} durationInFrames={EP08.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep08Thumb" component={Episode08} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep09Audio5Minutos" component={Episode09} durationInFrames={EP09.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep09Thumb" component={Episode09} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep10FelizSexta" component={Episode10} durationInFrames={EP10.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep10Thumb" component={Episode10} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep11GrupoFamilia" component={Episode11} durationInFrames={EP11.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep11Thumb" component={Episode11} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep11GrupoFamilia3D" component={Episode11_3D} durationInFrames={EP11.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    {EPISODES_3D.map((e) => (
      <Composition key={e.id} id={e.id} component={e.component} durationInFrames={e.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    ))}
    <Composition id="Ep12Captcha" component={Episode12} durationInFrames={EP12.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep12Thumb" component={Episode12} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep13Carregador" component={Episode13} durationInFrames={EP13.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep13Thumb" component={Episode13} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep14Spoiler" component={Episode14} durationInFrames={EP14.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep14Thumb" component={Episode14} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep15Entrega" component={Episode15} durationInFrames={EP15.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep15Thumb" component={Episode15} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep16Termos" component={Episode16} durationInFrames={EP16.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep16Thumb" component={Episode16} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep17Promocao" component={Episode17} durationInFrames={EP17.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep17Thumb" component={Episode17} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep18ModoAviao" component={Episode18} durationInFrames={EP18.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep18Thumb" component={Episode18} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep19FilaBanco" component={Episode19} durationInFrames={EP19.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep19Thumb" component={Episode19} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep20SenhaCartao" component={Episode20} durationInFrames={EP20.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep20Thumb" component={Episode20} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep21ContaDeLuz" component={Episode21} durationInFrames={EP21.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep21Thumb" component={Episode21} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep22WifiVizinho" component={Episode22} durationInFrames={EP22.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep22Thumb" component={Episode22} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep23Balanca" component={Episode23} durationInFrames={EP23.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep23Thumb" component={Episode23} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep24Reuniao" component={Episode24} durationInFrames={EP24.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep24Thumb" component={Episode24} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep25UltimoPedaco" component={Episode25} durationInFrames={EP25.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep25Thumb" component={Episode25} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep26Atualizacao" component={Episode26} durationInFrames={EP26.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep26Thumb" component={Episode26} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep27Autoatendimento" component={Episode27} durationInFrames={EP27.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep27Thumb" component={Episode27} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep28VivaVoz" component={Episode28} durationInFrames={EP28.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep28Thumb" component={Episode28} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep29Seguro" component={Episode29} durationInFrames={EP29.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep29Thumb" component={Episode29} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep30FimDeAno" component={Episode30} durationInFrames={EP30.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep30Thumb" component={Episode30} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep31AnoNovo" component={Episode31} durationInFrames={EP31.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep31Thumb" component={Episode31} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep32Codigo" component={Episode32} durationInFrames={EP32.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep32Thumb" component={Episode32} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep33Assinaturas" component={Episode33} durationInFrames={EP33.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep33Thumb" component={Episode33} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep34Liquidificador" component={Episode34} durationInFrames={EP34.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep34Thumb" component={Episode34} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep35FilaPao" component={Episode35} durationInFrames={EP35.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep35Thumb" component={Episode35} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep36Videochamada" component={Episode36} durationInFrames={EP36.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep36Thumb" component={Episode36} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep37Dieta" component={Episode37} durationInFrames={EP37.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep37Thumb" component={Episode37} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep38Gps" component={Episode38} durationInFrames={EP38.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep38Thumb" component={Episode38} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep39Montagem" component={Episode39} durationInFrames={EP39.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep39Thumb" component={Episode39} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep47GuardaChuva" component={Episode47} durationInFrames={EP47.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep46FilaMercado" component={Episode46} durationInFrames={EP46.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep45FoneEmbolado" component={Episode45} durationInFrames={EP45.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep44Geladeira" component={Episode44} durationInFrames={EP44.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep43Elevador" component={Episode43} durationInFrames={EP43.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep42ControlePerdido" component={Episode42} durationInFrames={EP42.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep41MeiaSumida" component={Episode41} durationInFrames={EP41.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="Ep40Retrospectiva" component={Episode40} durationInFrames={EP40.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Still id="Ep40Thumb" component={Episode40} defaultProps={{thumbnail: true}} width={VIDEO.width} height={VIDEO.height} />
    <Still id="ProfilePicture" component={ProfilePicture} width={PROFILE.width} height={PROFILE.height} />
    <Still id="PromoPost" component={PromoPost} width={PROMO.width} height={PROMO.height} />
    {FOLLOW_POSTS.map((_, i) => (
      <Still key={i} id={`Follow${String(i + 1).padStart(2, '0')}`} component={FollowPost} defaultProps={{index: i}} width={PROMO.width} height={PROMO.height} />
    ))}
    <Still id="ChannelBanner" component={ChannelBanner} defaultProps={{showSafeArea: false}} width={BANNER.width} height={BANNER.height} />
  </>
);
