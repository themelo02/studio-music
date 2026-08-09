import React from 'react';
import { Track } from '../types';
import { X, FileText, Music, ExternalLink, Download } from 'lucide-react';
import { useAudio } from '../context/AudioContext';

interface LyricModalProps {
  track: Track | null;
  onClose: () => void;
}

export const LyricModal: React.FC<LyricModalProps> = ({ track, onClose }) => {
  const { playItem } = useAudio();

  if (!track) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#12131c] border border-[#ffd700]/30 rounded-2xl max-w-xl w-full max-h-[85vh] overflow-y-auto p-6 text-white shadow-2xl relative font-['Outfit']">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white bg-gray-800/50 rounded-xl"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-4 mb-6 pb-4 border-b border-gray-800">
          <img 
            src={track.coverUrl} 
            alt={track.title} 
            className="w-16 h-16 rounded-xl object-cover border border-[#ffd700]/30"
          />
          <div>
            <span className="bg-[#ffd700]/10 text-[#ffd700] text-[10px] font-bold px-2 py-0.5 rounded uppercase border border-[#ffd700]/30">
              {track.genre}
            </span>
            <h3 className="text-xl font-extrabold text-white mt-1">
              {track.title}
            </h3>
            <p className="text-xs text-gray-400">
              Por <span className="text-[#ffd700] font-bold">{track.artist}</span>
            </p>
          </div>
        </div>

        <div className="mb-6">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-[#ffd700]" />
            Letra Oficial:
          </h4>
          <div className="bg-[#171822] p-4 rounded-xl border border-gray-800 whitespace-pre-line text-sm text-gray-200 leading-relaxed font-mono">
            {track.lyrics || "Letra ainda não disponível para esta música."}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-800">
          <button
            onClick={() => {
              playItem({
                id: track.id,
                title: track.title,
                artistOrProducer: track.artist,
                coverUrl: track.coverUrl,
                audioUrl: track.audioUrl,
                type: 'track',
                freeDownload: track.freeDownload,
              });
              onClose();
            }}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#ffd700] text-black font-extrabold rounded-xl text-xs uppercase hover:scale-105 transition-all"
          >
            <Music className="w-4 h-4" />
            <span>Ouvir Música</span>
          </button>

          {track.spotifyUrl && (
            <a
              href={track.spotifyUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-[#ffd700] transition-colors"
            >
              <span>Ouvir no Spotify</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

      </div>
    </div>
  );
};
