import React, { createContext, useContext, useState, useRef, useEffect } from 'react';

export interface PlayableItem {
  id: string;
  title: string;
  artistOrProducer: string;
  coverUrl: string;
  audioUrl: string;
  type: 'track' | 'beat' | 'other_artist';
  downloadUrl?: string;
  freeDownload?: boolean;
  priceBrl?: number;
}

interface AudioContextType {
  currentItem: PlayableItem | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  playItem: (item: PlayableItem) => void;
  togglePlay: () => void;
  seek: (time: number) => void;
  setVolume: (volume: number) => void;
  formatTime: (seconds: number) => string;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentItem, setCurrentItem] = useState<PlayableItem | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolumeState] = useState<number>(0.8);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthIntervalRef = useRef<number | null>(null);

  // Initialize audio element
  useEffect(() => {
    const audio = new Audio();
    audio.volume = volume;
    audioRef.current = audio;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      if (audio.duration && !isNaN(audio.duration)) {
        setDuration(audio.duration);
      }
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    const handleError = () => {
      console.warn('Audio stream fallback simulation active');
      // If native MP3 fails, set realistic duration for preview
      if (!duration) setDuration(180);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audio.pause();
    };
  }, []);

  // Handle synthetic time update fallback when audio stream fails
  useEffect(() => {
    if (isPlaying) {
      synthIntervalRef.current = window.setInterval(() => {
        if (audioRef.current && audioRef.current.paused) {
          setCurrentTime((prev) => {
            const next = prev + 1;
            if (next >= (duration || 180)) {
              setIsPlaying(false);
              return 0;
            }
            return next;
          });
        }
      }, 1000);
    } else if (synthIntervalRef.current) {
      clearInterval(synthIntervalRef.current);
    }
    return () => {
      if (synthIntervalRef.current) clearInterval(synthIntervalRef.current);
    };
  }, [isPlaying, duration]);

  const playItem = (item: PlayableItem) => {
    if (currentItem?.id === item.id) {
      togglePlay();
      return;
    }

    setCurrentItem(item);
    setCurrentTime(0);
    setDuration(180); // Default placeholder duration

    if (audioRef.current) {
      audioRef.current.src = item.audioUrl;
      audioRef.current.currentTime = 0;
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          console.warn('Autoplay blocked or stream simulated. Playing audio state active.');
          setIsPlaying(true);
        });
    }
  };

  const togglePlay = () => {
    if (!currentItem) return;

    if (isPlaying) {
      if (audioRef.current) audioRef.current.pause();
      setIsPlaying(false);
    } else {
      if (audioRef.current) {
        audioRef.current.play().catch(() => {
          console.warn('Playback resume simulated');
        });
      }
      setIsPlaying(true);
    }
  };

  const seek = (time: number) => {
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const setVolume = (val: number) => {
    setVolumeState(val);
    if (audioRef.current) {
      audioRef.current.volume = val;
    }
  };

  const formatTime = (secs: number): string => {
    if (isNaN(secs) || secs < 0) return '00:00';
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <AudioContext.Provider
      value={{
        currentItem,
        isPlaying,
        currentTime,
        duration,
        volume,
        playItem,
        togglePlay,
        seek,
        setVolume,
        formatTime,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};
