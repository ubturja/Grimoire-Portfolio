'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

export const useAudio = (src: string) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const audio = new Audio(src);
      audio.preload = 'auto';
      audioRef.current = audio;
      
      const handleCanPlay = () => setIsReady(true);
      const handleEnded = () => setIsPlaying(false);
      
      audio.addEventListener('canplaythrough', handleCanPlay);
      audio.addEventListener('ended', handleEnded);
      
      return () => {
        audio.removeEventListener('canplaythrough', handleCanPlay);
        audio.removeEventListener('ended', handleEnded);
        audio.pause();
        audio.src = '';
        audioRef.current = null;
      };
    }
  }, [src]);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Prevent audio overlap on rapid clicks
    if (!audio.paused) {
      audio.pause();
    }
    audio.currentTime = 0;

    const playPromise = audio.play();
    
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch((error) => {
          console.warn('Autoplay prevented. Waiting for user interaction to play audio.', error);
          
          // Handle autoplay policy by waiting for user interaction
          const playOnInteraction = () => {
            if (audioRef.current) {
              audioRef.current.play()
                .then(() => setIsPlaying(true))
                .catch(e => console.error('Audio playback failed after interaction:', e));
            }
            cleanupListeners();
          };
          
          const cleanupListeners = () => {
            document.removeEventListener('click', playOnInteraction);
            document.removeEventListener('keydown', playOnInteraction);
            document.removeEventListener('touchstart', playOnInteraction);
          };
          
          document.addEventListener('click', playOnInteraction);
          document.addEventListener('keydown', playOnInteraction);
          document.addEventListener('touchstart', playOnInteraction);
        });
    }
  }, []);

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, []);

  return { play, pause, isPlaying, isReady };
};

