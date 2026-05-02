'use client';

import { useEffect, useState, useMemo } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { type ISourceOptions } from '@tsparticles/engine';
import { loadSlim } from '@tsparticles/slim';

export default function AntiMagicParticles() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const options: ISourceOptions = useMemo(
    () => ({
      background: {
        color: {
          value: 'transparent',
        },
      },
      fpsLimit: 60, // Optimized for mobile
      particles: {
        color: {
          value: ['#000000', '#0a192f', '#0B1021'], // Black and deep blue
        },
        move: {
          direction: 'top',
          enable: true,
          outModes: {
            default: 'out',
          },
          random: true,
          speed: 0.8,
          straight: false,
        },
        number: {
          density: {
            enable: true,
            width: 800,
            height: 800,
          },
          value: 40, // Low number for performance
        },
        opacity: {
          value: { min: 0.1, max: 0.6 },
          animation: {
            enable: true,
            speed: 0.5,
            sync: false,
          },
        },
        shape: {
          type: 'circle',
        },
        size: {
          value: { min: 5, max: 25 },
          animation: {
            enable: true,
            speed: 1,
            sync: false,
          },
        },
      },
      detectRetina: true,
    }),
    [],
  );

  if (!init) {
    return <div className="fixed inset-0 z-[-1] pointer-events-none bg-transparent" />;
  }

  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none bg-transparent">
      <Particles id="tsparticles" options={options} className="opacity-80 mix-blend-screen" />
    </div>
  );
}

