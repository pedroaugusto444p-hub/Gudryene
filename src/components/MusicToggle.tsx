import {Music, VolumeX} from 'lucide-react';

interface MusicToggleProps {
  enabled: boolean;
  onToggle: () => void;
}

export function MusicToggle({enabled, onToggle}: MusicToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={enabled}
      aria-label={
        enabled
          ? 'Desativar música instrumental de piano'
          : 'Ativar música instrumental de piano'
      }
      className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium tracking-wide whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C673] ${
        enabled
          ? 'border border-[#E8C673]/55 bg-[#E8C673]/18 text-[#F9ECCB] shadow-[0_0_18px_rgba(232,198,115,0.18)] hover:bg-[#E8C673]/28'
          : 'border border-white/15 bg-white/8 text-[#DED6C9] hover:border-white/25 hover:bg-white/12 hover:text-white'
      }`}
    >
      {enabled ? (
        <Music className="h-3.5 w-3.5 shrink-0 text-[#F3D98D]" aria-hidden="true" />
      ) : (
        <VolumeX className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
      )}
      <span>{enabled ? 'Piano suave: ligado' : 'Música suave'}</span>
    </button>
  );
}
