import {TutoFondos2Main, TutoFondos2Cover, TF2_TOTAL} from './tuto-fondos-v2';
import {CamCierre, CamCierreCover, CAM_TOTAL} from './cam-cierre';
import {VacPieza, VacPortada, VacCard, VacIntro, VacFinal, VAC_IDS, vacDur} from './vac-todo';
import VACSPEC from './vac-todo-specs.json';
import {Carrusel1, Carrusel2, Carrusel3, CarruselCover} from './carrusel';
import {PlazoMain, PlazoCover, PLAZO_TOTAL} from './plazo';
import {SpeiMain, SpeiCover, SPEI_TOTAL} from './spei';
import {RiesgoMain, RiesgoCover, RIESGO_TOTAL} from './riesgo';
import {HorizonteMain, HorizonteCover, HORIZONTE_TOTAL} from './horizonte';
import {ComisionMain, ComisionCover, COMISION_TOTAL} from './comision';
import {InteresCompuestoMain, InteresCompuestoCover, IC_TOTAL} from './interes-compuesto';
import {AguinaldoMain, AguinaldoCover, AGUI_TOTAL} from './aguinaldo';
import {RetoMain, RetoCover, RETO_TOTAL} from './reto52';
import {BuroMitoMain, BuroMitoCover, BURO_TOTAL} from './buromito';
import {DividendoMain, DividendoCover, DIV_TOTAL} from './dividendo';
import {DemoPiezas} from './piezas/Demo';
import {PortadaTitular} from './piezas/PortadaTitular';
import {CetesAntesMain, CetesAntesCover, CET_TOTAL} from './cetes-antes';
import {NotaAntMain, NotaAntCover, NANT_TOTAL} from './nota-ant';
import {CetesHerenciaMain, CetesHerenciaCover, HER_TOTAL} from './cetes-herencia';
import {CetesMangaMain, CetesMangaCover, CMAN_TOTAL} from './cetes-manga';
import {CetesComicMain, CetesComicCover, CCOM_TOTAL} from './cetes-comic';
import {EtfCelularMain, EtfCelularCover, ETF_TOTAL} from './etf-celular';
import {DeudaPapelMain, DeudaPapelCover, DEUDA_PAPEL_TOTAL} from './deuda-papel';
import {HormigaCafeMain, HormigaCafeCover, HORMIGA_TOTAL} from './hormiga-cafe';
import {LogoOpciones, LogoUbicacion} from './logo-opciones';
import {BuffettFrasesPortada} from './brand-cover';
import {S01Main, S01Cover, S01_TOTAL} from './s01-aguinaldo-partes';
import {S07Main, S07Cover, S07_TOTAL} from './s07-super-ranking';
import {S08Main, S08Cover, S08_TOTAL} from './s08-nvidia-ana';
import {S02Main, S02Cover, S02_TOTAL} from './s02-adp-empleo';
import {S04Main, S04Cover, S04_TOTAL} from './s04-empleo-bls';
import {S03Main, S03Cover, S03_TOTAL} from './s03-afore-gratis';
import {S09Main, S09Cover, S09_TOTAL} from './s09-ahorro-poquito';
import {S10Main, S10Cover, S10_TOTAL} from './s10-umich-esperan';
import {S04Main as S04AltMain, S04Cover as S04AltCover, S04_TOTAL as S04ALT_TOTAL} from './s04-empleo-eeuu';
import {S05Main, S05Cover, S05_TOTAL} from './s05-cetes-inflacion';
import {S15Main, S15Cover, S15_TOTAL} from './s15-aumento-inflacion';
import {S11Main, S11Cover, S11_TOTAL} from './s11-buro-luis';
import {S12Main, S12Cover, S12_TOTAL} from './s12-fed-duelo';
import {S13Main, S13Cover, S13_TOTAL} from './s13-tiempo-dinero';
import {S16Main, S16Cover, S16_TOTAL} from './s16-reto-52';
import {S19Main, S19Cover, S19_TOTAL} from './s19-inflacion-cinco';
import {S21Main, S21Cover, S21_TOTAL} from './s21-afore-comision';
import {Lab1Main, Lab1Cover, LAB1_TOTAL} from './lab-suscripcion';
import {RHormMain, RHormCover, RHORM_TOTAL} from './reto-hormiga';
import {RHBMain, RHBCover, RHB_TOTAL} from './reto-hormiga-b';
import {R52SMain, R52SCover, R52S_TOTAL} from './reto-52sem';
import {RB50Main, RB50Cover, RB50_TOTAL} from './reto-billete50';
import {RCOMain, RCOCover, RCO_TOTAL} from './reto-cocina';
import {RDZMain, RDZCover, RDZ_TOTAL} from './reto-diascero';
import {RE7Main, RE7Cover, RE7_TOTAL} from './reto-elige7';
import {R3DMain, R3DCover, R3D_TOTAL, R3RMain, R3RCover, R3R_TOTAL} from './reto-3sobres';
import {S20Main, S20Cover, S20_TOTAL} from './s20-ahorro-cincuenta';
import {S22Main, S22Cover, S22_TOTAL} from './s22-cetes-cien';
import {S17Main, S17Cover, S17_TOTAL} from './s17-afore-extra';
import {S18Main, S18Cover, S18_TOTAL} from './s18-regla-72';
import {S06Main, S06Cover, S06_TOTAL} from './s06-peso-mito';
import {S14Main, S14Cover, S14_TOTAL} from './s14-fed-sube';
import {CPIMain, CPICover, CPI_TOTAL} from './cpi-eeuu-10dic';
import {PPIMain, PPICover, PPI_TOTAL} from './ppi-previa-15dic';
import {PPINMain, PPINCover, PPIN_TOTAL} from './ppi-nov-15dic';
import {Dolar20Main, Dolar20Cover, DOLAR20_TOTAL} from './dolar-20-11dic';
import {InflMain, InflCover, INFL_TOTAL} from './inflacion-23dic';
import {GHackMain, GHackCover, GHACK_TOTAL} from './google-hackeo-31dic';
import {DesempMain, DesempCover, DESEMP_TOTAL} from './desempleo-previa-30dic';
import {ChipsFMain, ChipsFCover, CHIPSF_TOTAL} from './chips-sin-firma-28dic';
import {CobreMain, CobreCover, COBRE_TOTAL} from './cobre-arancel-1ene';
import {SalMinMain, SalMinCover, SALMIN_TOTAL} from './salario-minimo-27dic';
import {PesoSemMain, PesoSemCover, PESOSEM_TOTAL} from './peso-semana-19dic';
import {VentasMain, VentasCover, VENTAS_TOTAL} from './ventas-eeuu-16dic';
import {Agenda23Main, Agenda23Cover, AGENDA23_TOTAL} from './agenda-23dic';
import {RESICOMain, RESICOCover, RESICO_TOTAL} from './resico-5millones-29dic';
import {Minutas30Main, Minutas30Cover, MINUTAS30_TOTAL} from './minutas-fed-30dic';
import {Chips22Main, Chips22Cover, CHIPS22_TOTAL} from './chips-congreso-22dic';
import {Pce24Main, Pce24Cover, PCE24_TOTAL} from './pce-bolsa-24dic';
import {Ag28Main, Ag28Cover, AG28_TOTAL} from './agenda-semana-28dic';
import {Semana20Main, Semana20Cover, SEMANA20_TOTAL} from './semana-corta-20dic';
import {AnthNdxMain, AnthNdxCover, ANTHNDX_TOTAL} from './anthropic-nasdaq-21dic';
import {Banxico17Main, Banxico17Cover, BANXICO17_TOTAL} from './banxico-17dic';
import {BuffettMain, BuffettCover, BUFFETT_TOTAL} from './buffett-muere';
import {PoemaAguinaldoMain, PoemaAguinaldoCover, POEMA_TOTAL} from './poema-aguinaldo';
import {AhorroDiezMain, AhorroDiezCover, AHORRO_TOTAL} from './ahorro-diez';
import {TarjetaCalMain, TarjetaCalCover, TCAL_TOTAL} from './tarjeta-calendario';
import {FraudeMensajeMain, FraudeMensajeCover, FRAUDE_TOTAL} from './fraude-mensaje';
import {SuperInflacionMain, SuperInflacionCover, SUPER_TOTAL} from './super-inflacion';
import {FondoMaquetaMain, FondoMaquetaCover, FM_TOTAL} from './fondo-maqueta';
import {MinimoMain, MinimoCover, MIN_TOTAL} from './minimo-tarjeta';
import {AforeSemanasMain, AforeSemanasCover, AFORE_TOTAL} from './afore-semanas';
import {UdisMain, UdisCover, UDIS_TOTAL} from './udis';
import {PreviaEnoeMain, PreviaEnoeCover, ENOE_TOTAL} from './previa-enoe';
import {TitularEnoeMain, TitularEnoeCover, TITULAR_TOTAL} from './titular-enoe';
import {QuincenaMinimoMain, QuincenaMinimoCover, QUINCENA_TOTAL} from './quincena-minimo';
import {MarcadorDolarMain, MarcadorDolarCover, MARCADOR_TOTAL} from './marcador-dolar';
import {AgendaSemanaMain, AgendaSemanaCover, AGENDA_TOTAL} from './agenda-semana';
import {MananaFabricasMain, MananaFabricasCover, MANANA_TOTAL} from './manana-fabricas';
import {ExpedienteEmpleoMain, ExpedienteEmpleoCover, EXPEDIENTE_TOTAL} from './expediente-empleo';
import {TasaRealMain as TasaRealEduMain, TasaRealCover as TasaRealEduCover, TASAR_TOTAL} from './tasa-real';
import {DeconstruyendoPruebaMain, DECO_TOTAL} from './deconstruyendo-prueba';
import {DeconstruyendoContinuoMain, DECOC_TOTAL} from './deconstruyendo-continuo';
import {DeconstruyendoFondosMain, DeconstruyendoFondosCover, DECOF_TOTAL} from './deconstruyendo-fondos';
import {NvidiaRecordMain, NvidiaRecordCover, NVR_TOTAL} from './nvidia-record';
import {PesoFedMain, PesoFedCover, PF_TOTAL} from './peso-fed';
import {AnthropicDebutMain, AnthropicDebutCover, ANT_TOTAL} from './anthropic-debut';
import {ViernesNegroMain, ViernesNegroCover, VN_TOTAL} from './viernes-negro';
import {NvidiaSecMain, NvidiaSecCover, NS_TOTAL} from './nvidia-sec';
import {HuangRegresaMain, HuangRegresaCover, HR_TOTAL} from './huang-regresa';
import {TutoFondosMain, TutoFondosCover, TF_TOTAL} from './tuto-fondos';
import {Transferencias, TransfCover, TRANSF_TOTAL} from './transf';
import {AppSample1, AppSample2, AppSample3, AppSample4, AppSample5, AppSample6} from './transf_samples';
import {TarjetaMain, TarjetaCover, TARJ_TOTAL} from './tarjeta-credito';
import {SeguroVidaMain, SeguroVidaCover, SEG_TOTAL} from './seguro-vida';
import {RobotikMain, RobotikCover, ROBO_TOTAL} from './robotik';
import {PprCierreMain, PprCierreCover, PPR_TOTAL} from './ppr-cierre';
import {SpeiEduMain, SpeiEduCover, SPEIE_TOTAL} from './spei-edu';
import {DeudaMain, DeudaCover, DEUDA_TOTAL} from './deuda';
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Composition, Sequence, continueRender, delayRender, staticFile} from 'remotion';
import timing from '../public/timing.json';
import replicaTiming from '../public/replica/timing.json';
import {Replica} from './replica';
import {Narrador} from './narrador';
import {Interes} from './interes';
import {Inflacion} from './inflacion';
import inflacionData from '../public/inflacion/words.json';
import {Ipab} from './ipab';
import {Buro} from './buro';
import buroData from '../public/buro/words.json';
import {Tasa} from './tasa';
import {CatEdu} from './catedu';
import {Afore as AforeVid} from './afore';
import {Fondo as FondoVid} from './fondo';
import {Outlook as OutlookVid} from './outlook';
import {Outlook2 as Outlook2Vid} from './outlook2';
import {BrianTracy as BrianVid} from './briantracy';
import {MsftCred as MsftVid} from './msftcred';
import brianData from '../public/brian/words.json';
import msftData from '../public/msftcred/words.json';
import outlookData from '../public/outlook/words.json';
import outlook2Data from '../public/outlook2/words.json';
import {Ahorrar as AhorrarVid} from './ahorrar';
import {Diversif as DiversifVid} from './diversif';
import diversifData from '../public/diversif/words.json';
import ahorrarData from '../public/ahorrar/words.json';
import fondoData from '../public/fondo/words.json';
import aforeData from '../public/afore/words.json';
import tasaData from '../public/tasa/words.json';
import catEduData from '../public/catedu/words.json';
import {Cat} from './cat';
import {Glosario} from './glosario';
import {Liquidez} from './liquidez';
import {Diversificar} from './diversificar';
import {Value} from './value';
import {Growth} from './growth';
import {TasaReal} from './tasareal';
import {InflaMini} from './inflamini';
import {UdiPrueba} from './udiprueba';
import {Bucle} from './bucle';
import bucleData from '../public/bucle/words.json';
import valueData from '../public/value/words.json';
import growthData from '../public/growth/words.json';
import tasaRealData from '../public/tasareal/words.json';
import inflaMiniData from '../public/inflamini/words.json';
import udiPruebaData from '../public/udiprueba/words.json';
import divData from '../public/diversificar/words.json';
import {Cetes} from './cetes';
import cetesData from '../public/cetes/words.json';
import catData from '../public/cat/words.json';
import liqData from '../public/liquidez/words.json';
import ipabData from '../public/ipab/words.json';
import {Banca} from './banca';
import {Sp500, SP_TOTAL} from './sp500';
import {Actigob, AG_TOTAL} from './actigob';
import {Fondos, FD_TOTAL} from './fondos';
import {Actimed, AM_TOTAL} from './actimed';
import {Vac, VC_TOTAL} from './vac';
import {Compara, CP_TOTAL} from './compara';
import {Vac2, V2_TOTAL} from './vac2';
import {Acticob, AC_TOTAL} from './acticob';
import {Activar, AV_TOTAL} from './activar';
import {Maya, MY_TOTAL} from './maya';
import {Acticre, AR_TOTAL} from './acticre';
import {Actied, AE_TOTAL} from './actied';
import {Actiren, AR2_TOTAL} from './actiren';
import {Acti500, A5_TOTAL} from './acti500';
import {Actieur, AU_TOTAL} from './actieur';
import {Actiai, AU_TOTAL as AI_TOTAL} from './actiai';
import {Actirvt, AU_TOTAL as RVT_TOTAL} from './actirvt';
import {Jpmrvus, AU_TOTAL as JPM_TOTAL} from './jpmrvus';
import {Nomina, AU_TOTAL as NOM_TOTAL} from './nomina';
import {Pasact, PA_TOTAL} from './pasact';
import {VacAd, VA_TOTAL} from './vacad';
import {Protege, PR_TOTAL} from './protege';
import {Actdual, AD_TOTAL} from './actdual';
import {Orion, OR_TOTAL} from './orion';
import bancaData from '../public/banca/words.json';
import interesData from '../public/interes/words.json';
import narrData from '../public/narrador/words.json';
import {Background} from './common';
import {COVER_FRAMES, CoverProps, WithCover} from './cover';
import {C, FPS, H, W, sec} from './theme';
import {Biometricos, Confirmar, Intro, Outro, Paso1, Paso2, Paso3, Permisos, Props, Sms} from './scenes';

const MAP: Record<string, React.FC<Props>> = {
  intro: Intro,
  paso1: Paso1,
  permisos: Permisos,
  paso2: Paso2,
  sms: Sms,
  paso3: Paso3,
  confirmar: Confirmar,
  biometricos: Biometricos,
  outro: Outro,
};

const Main: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '500', '600', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);

  const scenes = timing.scenes as any[];
  return (
    <AbsoluteFill style={{background: C.bg0}}>
      <Background />
      {scenes.map((sc, i) => {
        const from = sec(sc.start);
        const dur = sec(sc.end) - from + (i < scenes.length - 1 ? 8 : 0);
        const Comp = MAP[sc.id];
        return (
          <Sequence key={sc.id} from={from} durationInFrames={dur}>
            <Comp sc={sc} dur={dur} first={i === 0} last={i === scenes.length - 1} />
          </Sequence>
        );
      })}
      <Audio src={staticFile('narracion.wav')} />
    </AbsoluteFill>
  );
};

const ReplicaMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['400', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Replica />;
};

const Sp500Main: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '500', '600', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Sp500 />;
};

const BancaMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '500', '600', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Banca />;
};

const InteresMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['400', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Interes />;
};

const InflacionMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['400', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Inflacion />;
};

const GlosarioMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Glosario />;
};

const LiquidezMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Liquidez />;
};

const DiversificarMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Diversificar />;
};

const GrowthMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Growth />;
};
const UdiPruebaMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <UdiPrueba />;
};
const InflaMiniMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <InflaMini />;
};
const TasaRealMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <TasaReal />;
};
const ValueMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Value />;
};

const CetesMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Cetes />;
};

const CatMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['400', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Cat />;
};

const IpabMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['400', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Ipab />;
};

const BuroMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['400', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Buro />;
};

const TasaMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['400', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Tasa />;
};

const OutlookMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['400', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <OutlookVid />;
};
const FondoMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['400', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <FondoVid />;
};
const DiversifMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['400', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <DiversifVid />;
};
const AhorrarMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['400', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <AhorrarVid />;
};
const AforeMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['400', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <AforeVid />;
};
const CatEduMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['400', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <CatEdu />;
};

const NarradorMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Narrador />;
};

const ActigobMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '600', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Actigob />;
};
const FondosMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '500', '600', '700', '800'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Fondos />;
};
const ActimedMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '600', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Actimed />;
};
const VacMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '600', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Vac />;
};
const ComparaMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '600', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Compara />;
};
const Vac2Main: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '600', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Vac2 />;
};
const ActicobMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '600', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Acticob />;
};
const ProtegeMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '600', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Protege />;
};
const ActdualMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '500', '600', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Actdual />;
};
const OrionMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '500', '600', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Orion />;
};
const ActivarMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '600', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Activar />;
};
const MayaMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '500', '600', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Maya />;
};
const ActicreMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '600', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Acticre />;
};
const ActiedMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '500', '600', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Actied />;
};
const ActirenMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '500', '600', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Actiren />;
};
const Acti500Main: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '500', '600', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Acti500 />;
};
const ActieurMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '500', '600', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Actieur />;
};
const ActiaiMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '500', '600', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Actiai />;
};
const ActirvtMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '500', '600', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Actirvt />;
};
const JpmrvusMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '500', '600', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Jpmrvus />;
};
const NominaMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '500', '600', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Nomina />;
};
const PasactMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '500', '600', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Pasact />;
};
const VacAdMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['300', '400', '600', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <VacAd />;
};
const cv = (cover: CoverProps, C: React.FC) => () => <WithCover cover={cover}><C /></WithCover>;
const COVERS: Record<string, CoverProps> = {
  Sp500: {tag: 'DATO ACTINVER', light: 'El índice', bold: 'S&P 500', sub: '¿Qué es y por qué importa?', icon: 'chart'},
  Banca: {tag: 'TUTORIAL APP', light: 'Banca electrónica', bold: 'Desbloqueo', sub: 'Paso a paso, en segundos', icon: 'phone'},
  Interes: {tag: 'FINANZAS', light: 'Interés', bold: 'Compuesto', sub: 'El efecto bola de nieve', icon: 'coins', logo: false},
  Actigob: {tag: 'DATO ACTINVER', light: 'Fondo', bold: 'ACTIGOB', sub: 'Liquidez diaria, riesgo bajo', icon: 'shield'},
  Fondos: {tag: 'FINANZAS FÁCILES', light: '¿Qué es un', bold: 'fondo de inversión?', sub: 'Explicado con una canasta de fresas', icon: 'basket', logo: false, pal: {bg1: '#0E1024', bg2: '#2A2F5A', acc: '#FFC857', tagText: '#1B1F3B'}},
  Actimed: {tag: 'DATO ACTINVER', light: 'Fondo', bold: 'ACTIMED', sub: 'Para tus metas de 1 a 3 años', icon: 'path'},
  Vac: {tag: 'DATO ACTINVER', light: 'Vida Ahorro', bold: 'Creciente', sub: 'Protejo y ahorro a la vez', icon: 'shield'},
  Compara: {tag: 'DATO ACTINVER', light: 'Pagaré, CD', bold: 'o Fondos', sub: 'Ventajas y desventajas de cada uno', icon: 'chart'},
  Vac2: {tag: 'VAC · CAPÍTULO 2', light: '¿Y si un año', bold: 'no puedo pagar?', sub: 'Periodo de descanso, retiros y aportaciones', icon: 'shield'},
  Acticob: {tag: 'SERIE DEL DÓLAR · 1', light: 'Fondo', bold: 'ACTICOB', sub: 'Para tus gastos y metas en dólares', icon: 'coins'},
  Protege: {tag: 'SERIE DEL DÓLAR · 2', light: 'Fondo', bold: 'PROTEGE', sub: 'Deuda del gobierno de EE.UU.', icon: 'shield'},
  Actdual: {tag: 'SERIE DEL DÓLAR · 3', light: 'Fondo', bold: 'ACTDUAL', sub: '¿Pesos o dólares? ¿Y si no eliges?', icon: 'coins'},
  Orion: {tag: 'SERIE DEUDA EN PESOS · 3', light: 'Fondo', bold: 'ORION', sub: '¿Y si las tasas bajan?', icon: 'chart'},
  Activar: {tag: 'RENTA VARIABLE LOCAL · 1', light: 'Fondo', bold: 'ACTIVAR', sub: 'La bolsa mexicana en un solo fondo', icon: 'chart'},
  Maya: {tag: 'RENTA VARIABLE LOCAL · 2', light: '¿Seguir al índice', bold: 'o superarlo?', sub: 'ACTIVAR y MAYA, frente a frente', icon: 'chart'},
  Acticre: {tag: 'RENTA VARIABLE LOCAL · 3', light: 'Fondo', bold: 'ACTICRE', sub: '¿Habías escuchado de la inversión en valor?', icon: 'chart'},
  Actied: {tag: 'RENTA VARIABLE LOCAL · 4', light: 'Fondo', bold: 'ACTIED', sub: '¿Crees que el nearshoring va a cambiar a México?', icon: 'path'},
  Actiren: {tag: 'SERIE DEUDA EN PESOS · 1', light: 'Fondo', bold: 'ACTIREN', sub: '¿Dinero que vas a necesitar pronto?', icon: 'coins'},
  Acti500: {tag: 'DATO ACTINVER', light: 'Fondo', bold: 'ACTI500', sub: 'Las 500 empresas más grandes de EE.UU.', icon: 'chart'},
  Actieur: {tag: 'DATO ACTINVER', light: 'Fondo', bold: 'ACTIEUR', sub: '¿Solo piensas en el dólar?', icon: 'coins'},
  Actiai: {tag: 'DATO ACTINVER', light: 'Fondo', bold: 'ACTIAI', sub: '¿Y si inviertes en la IA?', icon: 'chart'},
  Actirvt: {tag: 'DATO ACTINVER', light: 'Fondo', bold: 'ACTIRVT', sub: '¿Bolsa con protección de capital?', icon: 'shield'},
  Nomina: {tag: 'TUTORIAL APP', light: 'Trae tu nómina', bold: 'a Actinver', sub: 'Gratis y desde tu app', icon: 'phone'},
  Jpmrvus: {tag: 'DATO ACTINVER', light: 'Fondo', bold: 'JPMRVUS', sub: 'Value o growth: no tienes que elegir', icon: 'chart'},
  Pasact: {tag: 'FINANZAS FÁCILES', light: 'Fondo pasivo', bold: 'vs fondo activo', sub: 'Piloto automático o piloto manual', icon: 'chart'},
  VacAd: {tag: 'ACTINVER · ZURICH', light: 'Vida Ahorro', bold: 'Creciente', sub: 'Seguro de vida con ahorro', icon: 'coins'},
  Inflacion: {tag: 'FINANZAS FÁCILES', light: '¿Tu dinero en el', bold: 'colchón pierde valor?', sub: 'Qué es la inflación, explicado fácil', icon: 'coins', logo: false, pal: {bg1: '#0E1024', bg2: '#2A2F5A', acc: '#FFC857', tagText: '#1B1F3B'}},
  Ipab: {tag: 'FINANZAS FÁCILES', light: '¿El IPAB de verdad', bold: 'protege tu dinero?', sub: 'Qué cubre y qué no, explicado fácil', icon: 'shield', logo: false, pal: {bg1: '#0E1024', bg2: '#2A2F5A', acc: '#FFC857', tagText: '#1B1F3B'}},
  Buro: {tag: 'FINANZAS FÁCILES', light: '¿El Buró de Crédito es una', bold: 'lista negra?', sub: 'Qué es y cómo revisar el tuyo', icon: 'shield', logo: false, pal: {bg1: '#0E1024', bg2: '#2A2F5A', acc: '#FFC857', tagText: '#1B1F3B'}},
  Diversif: {tag: 'FINANZAS FÁCILES', light: 'No pongas todo', bold: 'en la misma canasta', sub: 'Qué es diversificar tu dinero', icon: 'coins', logo: false, pal: {bg1: '#0E1024', bg2: '#2A2F5A', acc: '#FFC857', tagText: '#1B1F3B'}},
  Ahorrar: {tag: 'FINANZAS FÁCILES', light: 'Ahorrar no es', bold: 'lo mismo que invertir', sub: 'La diferencia que casi nadie explica', icon: 'coins', logo: false, pal: {bg1: '#0E1024', bg2: '#2A2F5A', acc: '#FFC857', tagText: '#1B1F3B'}},
  BrianTracy: {tag: 'SIN CONFIRMACIÓN OFICIAL', light: 'Brian', bold: 'Tracy', sub: 'Lo que sí sabemos y lo que no', icon: 'path', logo: false, pal: {bg1: '#1B2742', bg2: '#0B1020', acc: '#FFB020', tagText: '#0B1020'}},
  MsftCred: {tag: 'CAÍDA DE MICROSOFT', light: 'Te puede devolver', bold: 'dinero', sub: 'Pero hay que pedirlo', icon: 'coins', logo: false, pal: {bg1: '#2A0F18', bg2: '#0B1020', acc: '#FFB020', tagText: '#0B1020'}},
  Outlook2: {tag: 'SEGUIMIENTO · 13 NOV', light: 'Se cayó', bold: 'Outlook', sub: 'Ya sabemos qué pasó y qué hacer', icon: 'shield', logo: false, pal: {bg1: '#2A0F18', bg2: '#0B1020', acc: '#FF4D4F', tagText: '#FFFFFF'}},
  Outlook: {tag: 'ÚLTIMA HORA · 12 NOV', light: 'Se cayó', bold: 'Outlook', sub: 'Qué pasó y qué hacer hoy con tu dinero', icon: 'shield', logo: false, pal: {bg1: '#2A0F18', bg2: '#0B1020', acc: '#FF4D4F', tagText: '#FFFFFF'}},
  Fondo: {tag: 'FINANZAS FÁCILES', light: 'Una emergencia no avisa,', bold: 'tu ahorro debe estar listo', sub: 'El fondo de emergencia, explicado fácil', icon: 'shield', logo: false, pal: {bg1: '#0E1024', bg2: '#2A2F5A', acc: '#FFC857', tagText: '#1B1F3B'}},
  Afore: {tag: 'FINANZAS FÁCILES', light: 'Tu Afore maneja', bold: 'dinero que es tuyo', sub: 'Qué es y quién la maneja, explicado fácil', icon: 'shield', logo: false, pal: {bg1: '#0E1024', bg2: '#2A2F5A', acc: '#FFC857', tagText: '#1B1F3B'}},
  CatEdu: {tag: 'FINANZAS FÁCILES', light: 'Misma tasa,', bold: 'distinto costo', sub: 'El CAT, explicado fácil', icon: 'coins', logo: false, pal: {bg1: '#0E1024', bg2: '#2A2F5A', acc: '#FFC857', tagText: '#1B1F3B'}},
  Tasa: {tag: 'FINANZAS FÁCILES', light: '¿Qué es la', bold: 'tasa de interés?', sub: 'El precio del dinero, explicado fácil', icon: 'coins', logo: false, pal: {bg1: '#0E1024', bg2: '#2A2F5A', acc: '#FFC857', tagText: '#1B1F3B'}},
  Cat: {tag: 'GLOSARIO FINANCIERO', light: 'Tu crédito cuesta', bold: 'más que su tasa', sub: 'El CAT, explicado en 20 segundos', icon: 'coins', logo: false, pal: {bg1: '#0E1024', bg2: '#2A2F5A', acc: '#FFC857', tagText: '#1B1F3B'}},
  Glosario: {tag: 'GLOSARIO FINANCIERO', light: 'Tu crédito cuesta', bold: 'más que su tasa', sub: 'El CAT, explicado en 20 segundos', icon: 'coins', logo: false, theme: 'light'},
  Diversificar: {tag: 'GLOSARIO FINANCIERO', light: 'No todo en', bold: 'un solo lugar', sub: 'Diversificar, explicado en 20 segundos', icon: 'coins', logo: false, theme: 'light'},
  Liquidez: {tag: 'GLOSARIO FINANCIERO', light: 'Tu dinero atrapado', bold: 'no te salva', sub: 'La liquidez, explicada en 20 segundos', icon: 'coins', logo: false, theme: 'light'},
  Bucle: {tag: 'GLOSARIO FINANCIERO', light: 'Tu dinero guardado', bold: 'pierde valor', sub: 'Inflación en bucle', icon: 'coins', logo: false, theme: 'light'},
  Growth: {tag: 'GLOSARIO FINANCIERO', light: 'Empresas que crecen', bold: 'rápido: growth', sub: 'Growth, explicado en 20 segundos', icon: 'chart', logo: false, theme: 'light'},
  UdiPrueba: {tag: 'GLOSARIO FINANCIERO', light: 'Una unidad que', bold: 'cambia cada día: UDI', sub: 'La UDI, explicada en 20 segundos', icon: 'coins', logo: false, theme: 'light'},
  InflaMini: {tag: 'GLOSARIO FINANCIERO', light: 'Tu dinero compra', bold: 'menos cada año', sub: 'La inflación, explicada en 20 segundos', icon: 'coins', logo: false, theme: 'light'},
  TasaReal: {tag: 'GLOSARIO FINANCIERO', light: 'Tu dinero crece,', bold: 'pero ¿rinde? Tasa real', sub: 'Tasa real, explicada en 20 segundos', icon: 'chart', logo: false, theme: 'light'},
  Value: {tag: 'GLOSARIO FINANCIERO', light: 'Barato no siempre', bold: 'es buen negocio', sub: 'Value, explicado en 20 segundos', icon: 'coins', logo: false, theme: 'light'},
  Cetes: {tag: 'GLOSARIO FINANCIERO', light: '¿Puedes prestarle dinero', bold: 'al gobierno?', sub: 'Los Cetes, explicados en 20 segundos', icon: 'coins', logo: false, theme: 'light'},
  Narrador: {tag: 'MI HISTORIA', light: 'Mi', bold: 'Carrera', sub: 'Cómo llegué hasta aquí', icon: 'path', logo: false},
};
const FondosC = cv(COVERS.Fondos, FondosMain);
const ActigobC = cv(COVERS.Actigob, ActigobMain);
const ActimedC = cv(COVERS.Actimed, ActimedMain);
const VacC = cv(COVERS.Vac, VacMain);
const ComparaC = cv(COVERS.Compara, ComparaMain);
const Vac2C = cv(COVERS.Vac2, Vac2Main);
const ActicobC = cv(COVERS.Acticob, ActicobMain);
const ProtegeC = cv(COVERS.Protege, ProtegeMain);
const ActdualC = cv(COVERS.Actdual, ActdualMain);
const OrionC = cv(COVERS.Orion, OrionMain);
const ActivarC = cv(COVERS.Activar, ActivarMain);
const MayaC = cv(COVERS.Maya, MayaMain);
const ActicreC = cv(COVERS.Acticre, ActicreMain);
const ActiedC = cv(COVERS.Actied, ActiedMain);
const ActirenC = cv(COVERS.Actiren, ActirenMain);
const Acti500C = cv(COVERS.Acti500, Acti500Main);
const ActieurC = cv(COVERS.Actieur, ActieurMain);
const ActiaiC = cv(COVERS.Actiai, ActiaiMain);
const ActirvtC = cv(COVERS.Actirvt, ActirvtMain);
const JpmrvusC = cv(COVERS.Jpmrvus, JpmrvusMain);
const NominaC = cv(COVERS.Nomina, NominaMain);
const PasactC = cv(COVERS.Pasact, PasactMain);
const VacAdC = cv(COVERS.VacAd, VacAdMain);
const InflacionC = cv(COVERS.Inflacion, InflacionMain);
const IpabC = cv(COVERS.Ipab, IpabMain);
const BuroC = cv(COVERS.Buro, BuroMain);
const TasaC = cv(COVERS.Tasa, TasaMain);
const AforeC = cv(COVERS.Afore, AforeMain);
const FondoC = cv(COVERS.Fondo, FondoMain);
const OutlookC = cv(COVERS.Outlook, OutlookMain);
const Outlook2C = cv(COVERS.Outlook2, Outlook2Vid);
const BrianC = cv(COVERS.BrianTracy, BrianVid);
const MsftC = cv(COVERS.MsftCred, MsftVid);
const AhorrarC = cv(COVERS.Ahorrar, AhorrarMain);
const DiversifC = cv(COVERS.Diversif, DiversifMain);
const CatEduC = cv(COVERS.CatEdu, CatEduMain);
const CatC = cv(COVERS.Cat, CatMain);
const GlosarioC = cv(COVERS.Glosario, GlosarioMain);
const LiquidezC = cv(COVERS.Liquidez, LiquidezMain);
const DiversificarC = cv(COVERS.Diversificar, DiversificarMain);
const BucleMain: React.FC = () => {
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['400', '700'].map((w) => (document as any).fonts.load(`${w} 40px Poppins`)))
      .catch(() => null)
      .then(() => continueRender(handle));
  }, [handle]);
  return <Bucle />;
};
const BucleC = cv(COVERS.Bucle, BucleMain);
const GrowthC = cv(COVERS.Growth, GrowthMain);
const TasaRealC = cv(COVERS.TasaReal, TasaRealMain);
const InflaMiniC = cv(COVERS.InflaMini, InflaMiniMain);
const UdiPruebaC = cv(COVERS.UdiPrueba, UdiPruebaMain);
const ValueC = cv(COVERS.Value, ValueMain);
const CetesC = cv(COVERS.Cetes, CetesMain);
const Sp500C = cv(COVERS.Sp500, Sp500Main), BancaC = cv(COVERS.Banca, BancaMain), InteresC = cv(COVERS.Interes, InteresMain), NarradorC = cv(COVERS.Narrador, NarradorMain);

export const Root: React.FC = () => (
  <>
    <Composition id="Bienvenida" component={Main} durationInFrames={sec(timing.total)} fps={FPS} width={W} height={H} />
    <Composition id="Replica" component={ReplicaMain} durationInFrames={sec(replicaTiming.total)} fps={FPS} width={W} height={H} />
    <Composition id="Sp500" component={Sp500Main} durationInFrames={sec(SP_TOTAL)} fps={FPS} width={W} height={H} />
    <Composition id="Banca" component={BancaMain} durationInFrames={sec(bancaData.total)} fps={FPS} width={W} height={H} />
    <Composition id="Ipab" component={IpabMain} durationInFrames={sec(ipabData.total)} fps={FPS} width={W} height={H} />
    <Composition id="Afore" component={AforeMain} durationInFrames={sec(aforeData.total)} fps={FPS} width={W} height={H} />
    <Composition id="Diversif" component={DiversifMain} durationInFrames={sec(diversifData.total)} fps={FPS} width={W} height={H} />
    <Composition id="Ahorrar" component={AhorrarMain} durationInFrames={sec(ahorrarData.total)} fps={FPS} width={W} height={H} />
    <Composition id="Outlook" component={OutlookMain} durationInFrames={sec(outlookData.total)} fps={FPS} width={W} height={H} />
    <Composition id="BrianTracy" component={BrianVid} durationInFrames={sec(brianData.total)} fps={FPS} width={W} height={H} />
    <Composition id="BrianTracyC" component={BrianC} durationInFrames={sec(brianData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="MsftCred" component={MsftVid} durationInFrames={sec(msftData.total)} fps={FPS} width={W} height={H} />
    <Composition id="MsftCredC" component={MsftC} durationInFrames={sec(msftData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Outlook2" component={Outlook2Vid} durationInFrames={sec(outlook2Data.total)} fps={FPS} width={W} height={H} />
    <Composition id="Outlook2C" component={Outlook2C} durationInFrames={sec(outlook2Data.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="OutlookC" component={OutlookC} durationInFrames={sec(outlookData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Fondo" component={FondoMain} durationInFrames={sec(fondoData.total)} fps={FPS} width={W} height={H} />
    <Composition id="CatEdu" component={CatEduMain} durationInFrames={sec(catEduData.total)} fps={FPS} width={W} height={H} />
    <Composition id="Tasa" component={TasaMain} durationInFrames={sec(tasaData.total)} fps={FPS} width={W} height={H} />
    <Composition id="Buro" component={BuroMain} durationInFrames={sec(buroData.total)} fps={FPS} width={W} height={H} />
    <Composition id="Cat" component={CatMain} durationInFrames={sec(catData.total)} fps={FPS} width={W} height={H} />
    <Composition id="Cetes" component={CetesMain} durationInFrames={sec(cetesData.total)} fps={FPS} width={W} height={H} />
    <Composition id="Liquidez" component={LiquidezMain} durationInFrames={sec(liqData.total)} fps={FPS} width={W} height={H} />
    <Composition id="Bucle" component={BucleMain} durationInFrames={sec(bucleData.total)} fps={FPS} width={W} height={H} />
    <Composition id="Growth" component={GrowthMain} durationInFrames={sec(growthData.total)} fps={FPS} width={W} height={H} />
    <Composition id="UdiPrueba" component={UdiPruebaMain} durationInFrames={sec(udiPruebaData.total)} fps={FPS} width={W} height={H} />
    <Composition id="InflaMini" component={InflaMiniMain} durationInFrames={sec(inflaMiniData.total)} fps={FPS} width={W} height={H} />
    <Composition id="TasaReal" component={TasaRealMain} durationInFrames={sec(tasaRealData.total)} fps={FPS} width={W} height={H} />
    <Composition id="Value" component={ValueMain} durationInFrames={sec(valueData.total)} fps={FPS} width={W} height={H} />
    <Composition id="Diversificar" component={DiversificarMain} durationInFrames={sec(divData.total)} fps={FPS} width={W} height={H} />
    <Composition id="Glosario" component={GlosarioMain} durationInFrames={sec(catData.total)} fps={FPS} width={W} height={H} />
    <Composition id="Inflacion" component={InflacionMain} durationInFrames={sec(inflacionData.total)} fps={FPS} width={W} height={H} />
    <Composition id="Interes" component={InteresMain} durationInFrames={sec(interesData.total)} fps={FPS} width={W} height={H} />
    <Composition id="Narrador" component={NarradorMain} durationInFrames={sec(narrData.total)} fps={FPS} width={W} height={H} />
    <Composition id="Fondos" component={FondosMain} durationInFrames={sec(FD_TOTAL)} fps={FPS} width={W} height={H} />
    <Composition id="FondosC" component={FondosC} durationInFrames={sec(FD_TOTAL) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Actigob" component={ActigobMain} durationInFrames={sec(AG_TOTAL)} fps={FPS} width={W} height={H} />
    <Composition id="ActigobC" component={ActigobC} durationInFrames={sec(AG_TOTAL) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Actimed" component={ActimedMain} durationInFrames={sec(AM_TOTAL)} fps={FPS} width={W} height={H} />
    <Composition id="ActimedC" component={ActimedC} durationInFrames={sec(AM_TOTAL) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Vac" component={VacMain} durationInFrames={sec(VC_TOTAL)} fps={FPS} width={W} height={H} />
    <Composition id="VacC" component={VacC} durationInFrames={sec(VC_TOTAL) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Compara" component={ComparaMain} durationInFrames={sec(CP_TOTAL)} fps={FPS} width={W} height={H} />
    <Composition id="ComparaC" component={ComparaC} durationInFrames={sec(CP_TOTAL) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Vac2" component={Vac2Main} durationInFrames={sec(V2_TOTAL)} fps={FPS} width={W} height={H} />
    <Composition id="Vac2C" component={Vac2C} durationInFrames={sec(V2_TOTAL) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Acticob" component={ActicobMain} durationInFrames={sec(AC_TOTAL)} fps={FPS} width={W} height={H} />
    <Composition id="ActicobC" component={ActicobC} durationInFrames={sec(AC_TOTAL) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Protege" component={ProtegeMain} durationInFrames={sec(PR_TOTAL)} fps={FPS} width={W} height={H} />
    <Composition id="ProtegeC" component={ProtegeC} durationInFrames={sec(PR_TOTAL) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Actdual" component={ActdualMain} durationInFrames={sec(AD_TOTAL)} fps={FPS} width={W} height={H} />
    <Composition id="ActdualC" component={ActdualC} durationInFrames={sec(AD_TOTAL) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Orion" component={OrionMain} durationInFrames={sec(OR_TOTAL)} fps={FPS} width={W} height={H} />
    <Composition id="OrionC" component={OrionC} durationInFrames={sec(OR_TOTAL) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Activar" component={ActivarMain} durationInFrames={sec(AV_TOTAL)} fps={FPS} width={W} height={H} />
    <Composition id="ActivarC" component={ActivarC} durationInFrames={sec(AV_TOTAL) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Maya" component={MayaMain} durationInFrames={sec(MY_TOTAL)} fps={FPS} width={W} height={H} />
    <Composition id="MayaC" component={MayaC} durationInFrames={sec(MY_TOTAL) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Acticre" component={ActicreMain} durationInFrames={sec(AR_TOTAL)} fps={FPS} width={W} height={H} />
    <Composition id="ActicreC" component={ActicreC} durationInFrames={sec(AR_TOTAL) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Actied" component={ActiedMain} durationInFrames={sec(AE_TOTAL)} fps={FPS} width={W} height={H} />
    <Composition id="ActiedC" component={ActiedC} durationInFrames={sec(AE_TOTAL) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Actiren" component={ActirenMain} durationInFrames={sec(AR2_TOTAL)} fps={FPS} width={W} height={H} />
    <Composition id="ActirenC" component={ActirenC} durationInFrames={sec(AR2_TOTAL) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Acti500" component={Acti500Main} durationInFrames={sec(A5_TOTAL)} fps={FPS} width={W} height={H} />
    <Composition id="Acti500C" component={Acti500C} durationInFrames={sec(A5_TOTAL) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Actieur" component={ActieurMain} durationInFrames={sec(AU_TOTAL)} fps={FPS} width={W} height={H} />
    <Composition id="ActieurC" component={ActieurC} durationInFrames={sec(AU_TOTAL) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Actiai" component={ActiaiMain} durationInFrames={sec(AI_TOTAL)} fps={FPS} width={W} height={H} />
    <Composition id="ActiaiC" component={ActiaiC} durationInFrames={sec(AI_TOTAL) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Actirvt" component={ActirvtMain} durationInFrames={sec(RVT_TOTAL)} fps={FPS} width={W} height={H} />
    <Composition id="ActirvtC" component={ActirvtC} durationInFrames={sec(RVT_TOTAL) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Nomina" component={NominaMain} durationInFrames={sec(NOM_TOTAL)} fps={FPS} width={W} height={H} />
    <Composition id="NominaC" component={NominaC} durationInFrames={sec(NOM_TOTAL) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Jpmrvus" component={JpmrvusMain} durationInFrames={sec(JPM_TOTAL)} fps={FPS} width={W} height={H} />
    <Composition id="JpmrvusC" component={JpmrvusC} durationInFrames={sec(JPM_TOTAL) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Pasact" component={PasactMain} durationInFrames={sec(PA_TOTAL)} fps={FPS} width={W} height={H} />
    <Composition id="PasactC" component={PasactC} durationInFrames={sec(PA_TOTAL) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="VacAd" component={VacAdMain} durationInFrames={sec(VA_TOTAL)} fps={FPS} width={W} height={H} />
    <Composition id="VacAdC" component={VacAdC} durationInFrames={sec(VA_TOTAL) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="Sp500C" component={Sp500C} durationInFrames={sec(SP_TOTAL) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="BancaC" component={BancaC} durationInFrames={sec(bancaData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="InflacionC" component={InflacionC} durationInFrames={sec(inflacionData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="IpabC" component={IpabC} durationInFrames={sec(ipabData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="AforeC" component={AforeC} durationInFrames={sec(aforeData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="DiversifC" component={DiversifC} durationInFrames={sec(diversifData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="AhorrarC" component={AhorrarC} durationInFrames={sec(ahorrarData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="FondoC" component={FondoC} durationInFrames={sec(fondoData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="CatEduC" component={CatEduC} durationInFrames={sec(catEduData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="TasaC" component={TasaC} durationInFrames={sec(tasaData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="BuroC" component={BuroC} durationInFrames={sec(buroData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="CatC" component={CatC} durationInFrames={sec(catData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="CetesC" component={CetesC} durationInFrames={sec(cetesData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="LiquidezC" component={LiquidezC} durationInFrames={sec(liqData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="BucleC" component={BucleC} durationInFrames={sec(bucleData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="GrowthC" component={GrowthC} durationInFrames={sec(growthData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="UdiPruebaC" component={UdiPruebaC} durationInFrames={sec(udiPruebaData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="InflaMiniC" component={InflaMiniC} durationInFrames={sec(inflaMiniData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="TasaRealC" component={TasaRealC} durationInFrames={sec(tasaRealData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="ValueC" component={ValueC} durationInFrames={sec(valueData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="DiversificarC" component={DiversificarC} durationInFrames={sec(divData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="GlosarioC" component={GlosarioC} durationInFrames={sec(catData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="InteresC" component={InteresC} durationInFrames={sec(interesData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="DeconstruyendoPrueba" component={DeconstruyendoPruebaMain} durationInFrames={Math.round(DECO_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="DeconstruyendoContinuo" component={DeconstruyendoContinuoMain} durationInFrames={Math.round(DECOC_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="DeconstruyendoFondos" component={DeconstruyendoFondosMain} durationInFrames={Math.round(DECOF_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="DeconstruyendoFondosCover" component={DeconstruyendoFondosCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Aguinaldo" component={AguinaldoMain} durationInFrames={Math.round(AGUI_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="CarruselCover" component={CarruselCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Carrusel1" component={Carrusel1} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Carrusel2" component={Carrusel2} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Carrusel3" component={Carrusel3} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Reto52" component={RetoMain} durationInFrames={Math.round(RETO_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Reto52Cover" component={RetoCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="BuroMito" component={BuroMitoMain} durationInFrames={Math.round(BURO_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="AforeSemanas" component={AforeSemanasMain} durationInFrames={Math.round(AFORE_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="AforeSemanasCover" component={AforeSemanasCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Dividendo" component={DividendoMain} durationInFrames={Math.round(DIV_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Minimo" component={MinimoMain} durationInFrames={Math.round(MIN_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="MinimoCover" component={MinimoCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="NotaAnt" component={NotaAntMain} durationInFrames={Math.round(NANT_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="NotaAntCover" component={NotaAntCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="CetesHerencia" component={CetesHerenciaMain} durationInFrames={Math.round(HER_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="CetesHerenciaCover" component={CetesHerenciaCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="CetesManga" component={CetesMangaMain} durationInFrames={Math.round(CMAN_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="CetesMangaCover" component={CetesMangaCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="CetesComic" component={CetesComicMain} durationInFrames={Math.round(CCOM_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="CetesComicCover" component={CetesComicCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="CetesAntes" component={CetesAntesMain} durationInFrames={Math.round(CET_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="FondoMaqueta" component={FondoMaquetaMain} durationInFrames={Math.round(FM_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="FondoMaquetaCover" component={FondoMaquetaCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="EtfCelular" component={EtfCelularMain} durationInFrames={Math.round(ETF_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="EtfCelularCover" component={EtfCelularCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="DeudaPapel" component={DeudaPapelMain} durationInFrames={Math.round(DEUDA_PAPEL_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="DeudaPapelCover" component={DeudaPapelCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="HormigaCafe" component={HormigaCafeMain} durationInFrames={Math.round(HORMIGA_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="SuperInflacion" component={SuperInflacionMain} durationInFrames={Math.round(SUPER_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="SuperInflacionCover" component={SuperInflacionCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="FraudeMensaje" component={FraudeMensajeMain} durationInFrames={Math.round(FRAUDE_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="FraudeMensajeCover" component={FraudeMensajeCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="TarjetaCal" component={TarjetaCalMain} durationInFrames={Math.round(TCAL_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="TarjetaCalCover" component={TarjetaCalCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="AhorroDiez" component={AhorroDiezMain} durationInFrames={Math.round(AHORRO_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="AhorroDiezCover" component={AhorroDiezCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="LogoOpciones" component={LogoOpciones} durationInFrames={1} fps={30} width={1080} height={1350} />
    <Composition id="LogoUbicacion" component={LogoUbicacion} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="BuffettFrasesPortada" component={BuffettFrasesPortada} durationInFrames={1} fps={30} width={1080} height={1350} />
    <Composition id="S01Aguinaldo" component={S01Main} durationInFrames={Math.round(S01_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="S01Cover" component={S01Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="S07Super" component={S07Main} durationInFrames={Math.round(S07_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="S07Cover" component={S07Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="S08Nvidia" component={S08Main} durationInFrames={Math.round(S08_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="S08Cover" component={S08Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="S02Adp" component={S02Main} durationInFrames={Math.round(S02_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="S02Cover" component={S02Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="S04Empleo" component={S04Main} durationInFrames={Math.round(S04_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="S04Cover" component={S04Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="S03Afore" component={S03Main} durationInFrames={Math.round(S03_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="S03Cover" component={S03Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="S09Ahorro" component={S09Main} durationInFrames={Math.round(S09_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="S09Cover" component={S09Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="S10Umich" component={S10Main} durationInFrames={Math.round(S10_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="S10Cover" component={S10Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="S04AltEmpleo" component={S04AltMain} durationInFrames={Math.round(S04ALT_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="S04AltCover" component={S04AltCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="S05Cetes" component={S05Main} durationInFrames={Math.round(S05_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="S05Cover" component={S05Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="S15Aumento" component={S15Main} durationInFrames={Math.round(S15_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="S15Cover" component={S15Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="S11Buro" component={S11Main} durationInFrames={Math.round(S11_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="S11Cover" component={S11Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="S12Fed" component={S12Main} durationInFrames={Math.round(S12_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="S12Cover" component={S12Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="S13Tiempo" component={S13Main} durationInFrames={Math.round(S13_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="S13Cover" component={S13Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="S16Reto" component={S16Main} durationInFrames={Math.round(S16_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="S16Cover" component={S16Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="S19Inflacion" component={S19Main} durationInFrames={Math.round(S19_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="S19Cover" component={S19Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="S21Afore" component={S21Main} durationInFrames={Math.round(S21_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="S21Cover" component={S21Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Lab1" component={Lab1Main} durationInFrames={Math.round(LAB1_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Lab1Cover" component={Lab1Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="RHorm" component={RHormMain} durationInFrames={Math.round(RHORM_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="RHormCover" component={RHormCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="RHB" component={RHBMain} durationInFrames={Math.round(RHB_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="RHBCover" component={RHBCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="R52S" component={R52SMain} durationInFrames={Math.round(R52S_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="R52SCover" component={R52SCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="R3D" component={R3DMain} durationInFrames={Math.round(R3D_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="R3DCover" component={R3DCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="R3R" component={R3RMain} durationInFrames={Math.round(R3R_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="RB50" component={RB50Main} durationInFrames={Math.round(RB50_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="RCO" component={RCOMain} durationInFrames={Math.round(RCO_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="RDZ" component={RDZMain} durationInFrames={Math.round(RDZ_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="RE7" component={RE7Main} durationInFrames={Math.round(RE7_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="RE7Cover" component={RE7Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="RB50Cover" component={RB50Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="RCOCover" component={RCOCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="RDZCover" component={RDZCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="R3RCover" component={R3RCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="S20Ahorro" component={S20Main} durationInFrames={Math.round(S20_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="S20Cover" component={S20Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="S22Cetes" component={S22Main} durationInFrames={Math.round(S22_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="S22Cover" component={S22Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="S17Afore" component={S17Main} durationInFrames={Math.round(S17_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="S17Cover" component={S17Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="S18Regla" component={S18Main} durationInFrames={Math.round(S18_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="S18Cover" component={S18Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="S06Peso" component={S06Main} durationInFrames={Math.round(S06_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="S06Cover" component={S06Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="AnthNdx" component={AnthNdxMain} durationInFrames={Math.round(ANTHNDX_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="AnthNdxCover" component={AnthNdxCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Banxico17" component={Banxico17Main} durationInFrames={Math.round(BANXICO17_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Banxico17Cover" component={Banxico17Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Ventas16" component={VentasMain} durationInFrames={Math.round(VENTAS_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Ventas16Cover" component={VentasCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Agenda23" component={Agenda23Main} durationInFrames={Math.round(AGENDA23_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Agenda23Cover" component={Agenda23Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="RESICO29" component={RESICOMain} durationInFrames={Math.round(RESICO_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="RESICO29Cover" component={RESICOCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Minutas30" component={Minutas30Main} durationInFrames={Math.round(MINUTAS30_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Minutas30Cover" component={Minutas30Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Pce24" component={Pce24Main} durationInFrames={Math.round(PCE24_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Pce24Cover" component={Pce24Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Ag28" component={Ag28Main} durationInFrames={Math.round(AG28_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Ag28Cover" component={Ag28Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Semana20" component={Semana20Main} durationInFrames={Math.round(SEMANA20_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Semana20Cover" component={Semana20Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Chips22" component={Chips22Main} durationInFrames={Math.round(CHIPS22_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Chips22Cover" component={Chips22Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Dolar20" component={Dolar20Main} durationInFrames={Math.round(DOLAR20_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Dolar20Cover" component={Dolar20Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Infl" component={InflMain} durationInFrames={Math.round(INFL_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="InflCover" component={InflCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="ChipsF" component={ChipsFMain} durationInFrames={Math.round(CHIPSF_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Desemp" component={DesempMain} durationInFrames={Math.round(DESEMP_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="GHack" component={GHackMain} durationInFrames={Math.round(GHACK_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="GHackCover" component={GHackCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="DesempCover" component={DesempCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Cobre" component={CobreMain} durationInFrames={Math.round(COBRE_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="CobreCover" component={CobreCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="ChipsFCover" component={ChipsFCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="SalMin" component={SalMinMain} durationInFrames={Math.round(SALMIN_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="SalMinCover" component={SalMinCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="PesoSem" component={PesoSemMain} durationInFrames={Math.round(PESOSEM_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="PesoSemCover" component={PesoSemCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="CPIEEUU" component={CPIMain} durationInFrames={Math.round(CPI_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="CPICover" component={CPICover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="PPIPrevia" component={PPIMain} durationInFrames={Math.round(PPI_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="PPICover" component={PPICover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="PPINov" component={PPINMain} durationInFrames={Math.round(PPIN_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="PPINovCover" component={PPINCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="S14Fed" component={S14Main} durationInFrames={Math.round(S14_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="S14Cover" component={S14Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="BuffettMuere" component={BuffettMain} durationInFrames={Math.round(BUFFETT_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="BuffettCover" component={BuffettCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="PoemaAguinaldo" component={PoemaAguinaldoMain} durationInFrames={Math.round(POEMA_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="PoemaAguinaldoCover" component={PoemaAguinaldoCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="HormigaCafeCover" component={HormigaCafeCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="CetesAntesCover" component={CetesAntesCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="DemoPiezas" component={DemoPiezas} durationInFrames={330} fps={30} width={1080} height={1920} />
    <Composition id="DemoPortada" component={() => <PortadaTitular antes="TUS CETES" resaltada="PAGAN MENOS" despues="QUE HACE UN AÑO" />} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="DividendoCover" component={DividendoCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="BuroMitoCover" component={BuroMitoCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="AguinaldoCover" component={AguinaldoCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Udis" component={UdisMain} durationInFrames={Math.round(UDIS_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="PreviaEnoe" component={PreviaEnoeMain} durationInFrames={Math.round(ENOE_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="TitularEnoe" component={TitularEnoeMain} durationInFrames={Math.round(TITULAR_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="TitularEnoeCover" component={TitularEnoeCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="QuincenaMinimo" component={QuincenaMinimoMain} durationInFrames={Math.round(QUINCENA_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="QuincenaMinimoCover" component={QuincenaMinimoCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="MarcadorDolar" component={MarcadorDolarMain} durationInFrames={Math.round(MARCADOR_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="MarcadorDolarCover" component={MarcadorDolarCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="AgendaSemana" component={AgendaSemanaMain} durationInFrames={Math.round(AGENDA_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="AgendaSemanaCover" component={AgendaSemanaCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="MananaFabricas" component={MananaFabricasMain} durationInFrames={Math.round(MANANA_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="MananaFabricasCover" component={MananaFabricasCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="ExpedienteEmpleo" component={ExpedienteEmpleoMain} durationInFrames={Math.round(EXPEDIENTE_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="ExpedienteEmpleoCover" component={ExpedienteEmpleoCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="PreviaEnoeCover" component={PreviaEnoeCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="UdisCover" component={UdisCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="TasaRealEdu" component={TasaRealEduMain} durationInFrames={Math.round(TASAR_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="TasaRealEduCover" component={TasaRealEduCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="NvidiaRecord" component={NvidiaRecordMain} durationInFrames={Math.round(NVR_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="NvidiaRecordCover" component={NvidiaRecordCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="PesoFed" component={PesoFedMain} durationInFrames={Math.round(PF_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="AnthropicDebut" component={AnthropicDebutMain} durationInFrames={Math.round(ANT_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="AnthropicDebutCover" component={AnthropicDebutCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="ViernesNegro" component={ViernesNegroMain} durationInFrames={Math.round(VN_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="NvidiaSec" component={NvidiaSecMain} durationInFrames={Math.round(NS_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="NvidiaSecCover" component={NvidiaSecCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="HuangRegresa" component={HuangRegresaMain} durationInFrames={Math.round(HR_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="HuangRegresaCover" component={HuangRegresaCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="ViernesNegroCover" component={ViernesNegroCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="PesoFedCover" component={PesoFedCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="TutoFondos" component={TutoFondosMain} durationInFrames={Math.round(TF_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="TutoFondosCover" component={TutoFondosCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Transferencias" component={Transferencias} durationInFrames={Math.round(TRANSF_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="AppSample1" component={AppSample1} durationInFrames={60} fps={30} width={1080} height={1920} />
    <Composition id="AppSample2" component={AppSample2} durationInFrames={60} fps={30} width={1080} height={1920} />
    <Composition id="AppSample3" component={AppSample3} durationInFrames={60} fps={30} width={1080} height={1920} />
    <Composition id="AppSample4" component={AppSample4} durationInFrames={60} fps={30} width={1080} height={1920} />
    <Composition id="AppSample5" component={AppSample5} durationInFrames={60} fps={30} width={1080} height={1920} />
    <Composition id="AppSample6" component={AppSample6} durationInFrames={60} fps={30} width={1080} height={1920} />
    <Composition id="TransfCover" component={TransfCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Tarjeta" component={TarjetaMain} durationInFrames={Math.round(TARJ_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="TarjetaCover" component={TarjetaCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="SeguroVida" component={SeguroVidaMain} durationInFrames={Math.round(SEG_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="SeguroVidaCover" component={SeguroVidaCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Robotik" component={RobotikMain} durationInFrames={Math.round(ROBO_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="PprCierre" component={PprCierreMain} durationInFrames={Math.round(PPR_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="PprCierreCover" component={PprCierreCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="RobotikCover" component={RobotikCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="SpeiEdu" component={SpeiEduMain} durationInFrames={Math.round(SPEIE_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="SpeiEduCover" component={SpeiEduCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Deuda" component={DeudaMain} durationInFrames={Math.round(DEUDA_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="DeudaCover" component={DeudaCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Spei" component={SpeiMain} durationInFrames={Math.round(SPEI_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Plazo" component={PlazoMain} durationInFrames={Math.round(PLAZO_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="PlazoCover" component={PlazoCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="SpeiCover" component={SpeiCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Riesgo" component={RiesgoMain} durationInFrames={Math.round(RIESGO_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="RiesgoCover" component={RiesgoCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Horizonte" component={HorizonteMain} durationInFrames={Math.round(HORIZONTE_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="HorizonteCover" component={HorizonteCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="Comision" component={ComisionMain} durationInFrames={Math.round(COMISION_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="ComisionCover" component={ComisionCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="InteresCompuesto" component={InteresCompuestoMain} durationInFrames={Math.round(IC_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="InteresCompuestoCover" component={InteresCompuestoCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="NarradorC" component={NarradorC} durationInFrames={sec(narrData.total) + COVER_FRAMES} fps={FPS} width={W} height={H} />
    {VAC_IDS.map((id) => {
      const nm = id.replace('vac-todo-', 'VacTodo').replace('vac-glo-', 'VacGlo');
      return (
        <React.Fragment key={id}>
          <Composition id={nm + 'V'} component={VacPieza as any} defaultProps={{id, o: 'v'}} durationInFrames={Math.round(vacDur(id, 'v') * 30)} fps={30} width={1080} height={1920} />
          <Composition id={nm + 'H'} component={VacPieza as any} defaultProps={{id, o: 'h'}} durationInFrames={Math.round(vacDur(id, 'h') * 30)} fps={30} width={1920} height={1080} />
          <Composition id={nm + 'VCover'} component={VacPortada as any} defaultProps={{id, o: 'v'}} durationInFrames={30} fps={30} width={1080} height={1920} />
          <Composition id={nm + 'Card'} component={VacCard as any} defaultProps={{n: (VACSPEC as any)[id].n, titulo: (VACSPEC as any)[id].titulo}} durationInFrames={50} fps={30} width={1920} height={1080} />
        </React.Fragment>
      );
    })}
    <Composition id="VacIntro" component={VacIntro} durationInFrames={150} fps={30} width={1920} height={1080} />
    <Composition id="VacFinal" component={VacFinal} durationInFrames={240} fps={30} width={1920} height={1080} />
    <Composition id="VacPortadaH" component={VacPortada as any} defaultProps={{id: 'vac-todo-02', o: 'h'}} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="CamCierre" component={CamCierre as any} durationInFrames={Math.round(CAM_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="CamCierreCover" component={CamCierreCover} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="TutoFondos2" component={TutoFondos2Main as any} durationInFrames={Math.round(TF2_TOTAL * 30)} fps={30} width={1080} height={1920} />
    <Composition id="TutoFondos2Cover" component={TutoFondos2Cover} durationInFrames={30} fps={30} width={1080} height={1920} />
  </>
);
