import React, { createContext, useContext, useState, ReactNode } from 'react';

interface MusicContextType {
  isPlaying: boolean;
  startMusic: () => void;
  stopMusic: () => void;
}

const MusicContext = createContext<MusicContextType | undefined>(undefined);

export const MusicProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const startMusic = () => setIsPlaying(true);
  const stopMusic = () => setIsPlaying(false);

  return (
    <MusicContext.Provider value={{ isPlaying, startMusic, stopMusic }}>
      {children}
    </MusicContext.Provider>
  );
};

export const useMusic = () => {
  const context = useContext(MusicContext);
  if (context === undefined) {
    throw new Error('useMusic must be used within a MusicProvider');
  }
  return context;
};