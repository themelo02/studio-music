import React from 'react';
import { useAudio } from '../context/AudioContext';
import { useCart } from '../context/CartContext';
import { useData } from '../context/DataContext';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Download, 
  ShoppingBag, 
  Sparkles,
  Music,
  Radio
} from 'lucide-react';

export const AudioPlayer: React.FC = () => {
  const { 
    currentItem, 
    isPlaying, 
    currentTime, 
    duration, 
    volume, 
    togglePlay, 
    seek, 
    setVolume, 
    formatTime 
  } = useAudio();

  const { setIsCartOpen } = useCart();
  const { incrementDownload, tracks, beats } = useData();

  if (!currentItem) return null;

  const handleSeekChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    seek(Number(e.target.value));
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(Number(e.target.value));
  };

  const handleDownload = () => {
    if (currentItem.type === 'track') {
      incrementDownload('track', currentItem.id);
    } else if (currentItem.type === 'other_artist') {
      incrementDownload('other_artist', currentItem.id);
    }

    // Trigger simulated browser download
    const link = document.createElement('a');
    link.href = currentItem.audioUrl;
    link.download = `${currentItem.title} - ${currentItem.artistOrProducer} (Melo Music Record).mp3`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const isBeat = currentItem.type === 'beat';
  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#0f1016]/98 border-t-2 border-[#ffd700] shadow-[0_-10px_30px_rgba(0,0,0,0.8)] backdrop-blur-lg px-4 py-3 text-white font-['Outfit'] animate-slideUp">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-6">
        
        {/* Track Metadata & Artwork */}
        <div className="flex items-center gap-3 w-full sm:w-1/3 min-w-0">
          <div className="relative group w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-gray-900 border border-gray-700">
            <img 
              src={currentItem.coverUrl} 
              alt={currentItem.title} 
              className={`w-full h-full object-cover transition-transform duration-500 ${isPlaying ? 'scale-105' : ''}`}
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              {isBeat ? (
                <Radio className="w-5 h-5 text-[#ffd700] animate-pulse" />
              ) : (
                <Music className="w-5 h-5 text-[#ffd700]" />
              )}
            </div>
          </div>
          
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-sm text-white truncate">
                {currentItem.title}
              </h4>
              <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded tracking-wider uppercase ${
                isBeat 
                  ? 'bg-[#ffd700] text-black' 
                  : 'bg-[#ffd700]/20 text-[#ffd700] border border-[#ffd700]/30'
              }`}>
                {isBeat ? 'Beat' : 'Música'}
              </span>
            </div>
            <p className="text-xs text-gray-400 truncate font-medium">
              {currentItem.artistOrProducer}
            </p>
          </div>
        </div>

        {/* Audio Controls & Progress Bar */}
        <div className="flex flex-col items-center gap-1.5 w-full sm:w-2/5">
          <div className="flex items-center gap-4">
            {/* Play / Pause Toggle Button */}
            <button
              onClick={togglePlay}
              className="w-11 h-11 rounded-full bg-gradient-to-r from-[#ffd700] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-black font-extrabold flex items-center justify-center shadow-lg shadow-[#ffd700]/25 hover:scale-105 transition-all duration-200"
            >
              {isPlaying ? <Pause className="w-5 h-5 fill-black" /> : <Play className="w-5 h-5 fill-black ml-0.5" />}
            </button>
          </div>

          {/* Progress Timeline Bar */}
          <div className="w-full flex items-center gap-2 text-xs font-mono text-gray-400">
            <span>{formatTime(currentTime)}</span>
            <div className="relative flex-1 flex items-center">
              <input
                type="range"
                min={0}
                max={duration || 180}
                value={currentTime}
                onChange={handleSeekChange}
                className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-[#ffd700]"
              />
            </div>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Right Tools (Volume, Download, Buy) */}
        <div className="flex items-center justify-end gap-3 w-full sm:w-1/4">
          
          {/* Volume Control */}
          <div className="hidden lg:flex items-center gap-2 bg-[#161722] px-3 py-1.5 rounded-lg border border-gray-800">
            <button 
              onClick={() => setVolume(volume === 0 ? 0.8 : 0)}
              className="text-gray-400 hover:text-[#ffd700]"
            >
              {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={handleVolumeChange}
              className="w-16 h-1 bg-gray-700 rounded appearance-none cursor-pointer accent-[#ffd700]"
            />
          </div>

          {/* Action Button: Free Download vs Buy License */}
          {isBeat ? (
            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#ffd700] to-[#f59e0b] hover:to-[#d97706] text-black font-extrabold text-xs uppercase tracking-wider shadow-md shadow-[#ffd700]/15 transition-transform hover:scale-105"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Licenciar Beat</span>
            </button>
          ) : (
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#ffd700]/15 hover:bg-[#ffd700]/25 text-[#ffd700] border border-[#ffd700]/40 font-bold text-xs uppercase tracking-wider transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Baixar MP3</span>
            </button>
          )}

        </div>

      </div>
    </div>
  );
};
