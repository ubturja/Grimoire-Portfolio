'use client';

import { useEffect } from 'react';
import { useAudio } from '@/hooks/useAudio';

export default function GlobalClickAudio() {
  const { play } = useAudio('/sounds/page-turn.mp3');

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Play sound if a button or a link (or their children) is clicked
      if (target.closest('button') || target.closest('a')) {
        play();
      }
    };

    document.addEventListener('click', handleClick);
    return () => {
      document.removeEventListener('click', handleClick);
    };
  }, [play]);

  return null;
}
