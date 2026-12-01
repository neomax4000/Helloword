import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ACTINVER, Backdrop, Brand, FONT, Frame, Grain, P} from './pro';
import {Dedo, PhoneShell, PW, ScrContacto, ScrHome, ScrMenu, ScrPin, ScrQuien, ScrResumen} from './appscreens';

const Wrap: React.FC<{title: [string, string]; paso: string; children: React.ReactNode}> = ({title, paso, children}) => (
  <Brand value={ACTINVER}>
    <AbsoluteFill style={{background: P.ink}}>
      <Backdrop moods={[{at: 0, mood: 'actinver'}]} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 230, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 64, letterSpacing: '-0.02em', color: '#fff'}}>
        {title[0]} <span style={{color: '#C9B97A'}}>{title[1]}</span>
      </div>
      <div style={{position: 'absolute', left: (1080 - PW - 28) / 2, top: 320}}>{children}</div>
      <Grain />
      <Frame serie="TUTORIAL · APP ACTINVER" total={60} pasos={[{at: 0, label: paso}]} nota="Pantallas recreadas con datos ficticios. Contenido educativo, no es recomendación de inversión." />
    </AbsoluteFill>
  </Brand>
);

export const AppSample1: React.FC = () => (
  <Wrap title={['ENTRA A', 'TRANSFERIR']} paso="PASO 1 DE 7">
    <PhoneShell>
      <ScrHome />
      <div style={{position: 'absolute', inset: 0}}><Dedo t={1.3} rect={{x: 22, y: 452, w: 84, h: 100, r: 14}} at={1.5} /></div>
    </PhoneShell>
  </Wrap>
);
export const AppSample2: React.FC = () => (
  <Wrap title={['GUARDA Y PON', 'UN ALIAS']} paso="PASO 3 DE 7">
    <PhoneShell>
      <ScrContacto name="María López" chk alias="Renta" aliasOn />
      <div style={{position: 'absolute', inset: 0}}><Dedo t={0.5} rect={{x: 16, y: 420, w: 358, h: 48, r: 10}} at={1.0} /></div>
    </PhoneShell>
  </Wrap>
);
export const AppSample3: React.FC = () => (
  <Wrap title={['A OTROS', 'BANCOS']} paso="PASO 1 DE 7">
    <PhoneShell>
      <ScrMenu />
      <div style={{position: 'absolute', inset: 0}}><Dedo t={0.4} rect={{x: 16, y: 170, w: 358, h: 94, r: 14}} at={1.0} /></div>
    </PhoneShell>
  </Wrap>
);
export const AppSample4: React.FC = () => (
  <Wrap title={['NUEVO', 'CONTACTO']} paso="PASO 2 DE 7">
    <PhoneShell>
      <ScrQuien />
      <div style={{position: 'absolute', inset: 0}}><Dedo t={0.4} rect={{x: 18, y: 280, w: 220, h: 44, r: 12}} at={1.0} /></div>
    </PhoneShell>
  </Wrap>
);
export const AppSample5: React.FC = () => (
  <Wrap title={['VALIDA CON', 'TU TOKEN']} paso="PASO 5 DE 7">
    <PhoneShell><ScrPin n={2} /></PhoneShell>
  </Wrap>
);
export const AppSample6: React.FC = () => (
  <Wrap title={['CONFIRMA TU', 'TRANSFERENCIA']} paso="PASO 7 DE 7">
    <PhoneShell>
      <ScrResumen />
      <div style={{position: 'absolute', inset: 0}}><Dedo t={0.4} rect={{x: 16, y: 766, w: 358, h: 46, r: 23}} at={1.0} /></div>
    </PhoneShell>
  </Wrap>
);
