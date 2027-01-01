import { Check, Eye, KeyRound, Search } from 'lucide-react';
import { useState } from 'react';
import type { Hotspot, RoomDefinition } from '../game/types';

interface GameSceneProps {
  room: RoomDefinition;
  flags: Record<string, boolean>;
  showHotspots: boolean;
  onHotspotClick: (hotspot: Hotspot) => void;
}

export function GameScene({
  room,
  flags,
  showHotspots,
  onHotspotClick,
}: GameSceneProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="relative mx-auto w-full max-w-[1260px] overflow-hidden rounded-lg border border-[#E0BD86]/20 bg-[#1B1613] shadow-2xl">
      <div className="relative aspect-[16/9] w-full select-none">
        {!imageFailed ? (
          <img
            src={room.imageUrl}
            alt={`${room.title} — ${room.subtitle}`}
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover"
            draggable={false}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#2B2018] via-[#1C1612] to-[#111820] p-8 text-center">
            <p className="text-sm text-[#D99B3C]">{room.era}</p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-[#F5EFE6]">
              {room.title}
            </h2>
            <p className="mt-2 max-w-md text-sm text-[#CBBBA6]">
              {room.introNote}
            </p>
          </div>
        )}

        {/* Interactive Hotspot Overlays */}
        {room.hotspots.map((hotspot) => {
          const isSolved = Boolean(
            hotspot.solvedWhenFlag && flags[hotspot.solvedWhenFlag]
          );
          const isHovered = hoveredId === hotspot.id;
          const isVisible = showHotspots || isHovered;

          return (
            <button
              key={hotspot.id}
              type="button"
              onClick={() => onHotspotClick(hotspot)}
              onMouseEnter={() => setHoveredId(hotspot.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(hotspot.id)}
              onBlur={() => setHoveredId(null)}
              aria-label={`${hotspot.label}${isSolved ? ' (completed)' : ''}`}
              style={{
                left: `${hotspot.left}%`,
                top: `${hotspot.top}%`,
                width: `${hotspot.width}%`,
                height: `${hotspot.height}%`,
              }}
              className={`group absolute cursor-pointer rounded-md transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5AE58] ${
                isVisible
                  ? isSolved
                    ? 'border border-[#43B37A]/80 bg-[#1E6B43]/15'
                    : 'border-2 border-[#E5AE58]/90 bg-[#D99B3C]/12 shadow-[0_0_0_1px_rgba(20,17,15,0.45)_inset]'
                  : 'border border-transparent bg-transparent'
              }`}
            >
              {/* Small completion tick when solved */}
              {isSolved && (
                <span className="absolute top-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#1E6B43] text-[#F5EFE6] shadow-md">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
              )}

              {/* Subtle label on hover or Reveal Areas */}
              {(isHovered || showHotspots) && (
                <span
                  className={`pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-[#14110F]/90 px-2.5 py-1 text-xs font-medium text-[#F5EFE6] shadow-lg backdrop-blur-xs border border-[#E0BD86]/30 flex items-center gap-1.5 ${
                    hotspot.top < 20 ? 'top-2' : '-top-8'
                  }`}
                >
                  {isSolved ? (
                    <Check className="h-3 w-3 text-[#4CC98B]" />
                  ) : hotspot.kind === 'exit' ? (
                    <KeyRound className="h-3 w-3 text-[#E5AE58]" />
                  ) : hotspot.kind === 'puzzle' ? (
                    <Eye className="h-3 w-3 text-[#E5AE58]" />
                  ) : (
                    <Search className="h-3 w-3 text-[#E0BD86]" />
                  )}
                  <span>{hotspot.label}</span>
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
