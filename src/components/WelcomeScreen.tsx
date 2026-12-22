import React, { useEffect, useState } from 'react';
import renderColor from '../assets/klk/render-color.png';
import renderColorless from '../assets/klk/render-colorless.png';
import moonTexture from '../assets/klk/moon-texture.png';

type WelcomeScreenProps = {
  onEnter: () => void;
};

const characterVars = {
  '--welcome-character-color': `url(${renderColor})`,
  '--welcome-character-bw': `url(${renderColorless})`,
  '--welcome-moon': `url(${moonTexture})`,
} as React.CSSProperties;

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onEnter }) => {
  const message = 'BIENVENIDO A MI PORTAFOLIO';
  const [typedText, setTypedText] = useState('');

  useEffect(() => {
    if (typedText.length >= message.length) return;

    const timeout = window.setTimeout(() => {
      setTypedText(message.slice(0, typedText.length + 1));
    }, 48);

    return () => window.clearTimeout(timeout);
  }, [typedText]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter') onEnter();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onEnter]);

  return (
    <section
      className="welcome-screen"
      aria-label="Bienvenida"
      style={characterVars}
    >
      <div className="welcome-grid" aria-hidden="true" />
      <div className="welcome-noise" aria-hidden="true" />

      {/* Luna del banner, al lado opuesto del personaje */}
      <div className="welcome-moon" aria-hidden="true" />

      {/* Personaje de fondo (sin banner) */}
      <div className="welcome-character" aria-hidden="true">
        <div className="welcome-character-back" />
        <div className="welcome-character-front" />
      </div>

      <div className="welcome-meta welcome-meta-left" aria-hidden="true">
        <span>USER: JUAN BERRO</span>
        <span>STATUS: ONLINE</span>
      </div>
      <div className="welcome-meta welcome-meta-right" aria-hidden="true">
        <span>PORTFOLIO / 2026</span>
        <span>SYS.VER 1.0</span>
      </div>

      <main className="welcome-content">
        <p className="welcome-kicker">// INICIALIZANDO EXPERIENCIA DIGITAL</p>
        <h1 className="welcome-title" data-text={typedText}>
          {typedText}
          <span className="welcome-cursor" aria-hidden="true" />
        </h1>
        <p className="welcome-subtitle">
          Desarrollador tecnólogo <span>•</span> Full-stack <span>•</span> Backend
        </p>
        <button className="welcome-enter" type="button" onClick={onEnter}>
          <span>[ ENTRAR AL PORTAFOLIO ]</span>
        </button>
      </main>

      <div className="welcome-footer" aria-hidden="true">
        <span>SCROLL_DISABLED</span>
        <span>PRESS ENTER</span>
      </div>
    </section>
  );
};
