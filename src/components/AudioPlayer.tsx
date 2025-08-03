import React, { useEffect, useRef } from 'react';

interface AudioPlayerProps {
  shouldPlay: boolean;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ shouldPlay }) => {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (shouldPlay) {
      // Set volume to a comfortable level
      audio.volume = 1.0;
      audio.play().catch(console.error);
    } else {
      audio.pause();
    }
  }, [shouldPlay]);

  return (
    <audio
      ref={audioRef}
      loop
      preload="auto"
    >
      {/* Local audio file - place your music file in the public folder */}
      <source src="/limbo.mp3" type="audio/mpeg" />
    </audio>
  );
};