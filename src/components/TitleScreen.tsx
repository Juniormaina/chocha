import { useState } from 'react';
import { HERO_IMAGE_URL } from '../game/roomsData';
import type { GameMode } from '../game/types';

interface TitleScreenProps {
  mode: GameMode;
  hasSavedRun: boolean;
  bestTimedSeconds: number | null;
  onModeChange: (mode: GameMode) => void;
  onStartNew: () => void;
  onContinue: () => void;
}

function formatTime(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function TitleScreen({
  mode,
  hasSavedRun,
  bestTimedSeconds,
  onModeChange,
  onStartNew,
  onContinue,
}: TitleScreenProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <main className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#14110F]">
      {/* Full-bleed atmospheric artwork */}
      {!imageFailed ? (
        <img
          src={HERO_IMAGE_URL}
          alt="Twilight view from a carved wooden Nairobi veranda looking across glowing city lights toward Mount Kenya"
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#2B2018] via-[#171310] to-[#0E1621]" />
      )}

      {/* Measured contrast scrim */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#14110F]/95 via-[#14110F]/72 to-[#14110F]/28" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#14110F]/85 via-transparent to-[#14110F]/35" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-16 md:px-12">
        <div className="max-w-xl animate-soft-fade">
          <p className="text-sm font-medium text-[#E5B15A]">
            Interactive Escape Room · 1963 – 2019
          </p>

          <h1 className="mt-3 font-display text-[clamp(2.75rem,6vw,4.5rem)] leading-[1.04] font-semibold tracking-tight text-[#F5EFE6] [text-wrap:balance]">
            Nairobi Dispatch
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#E3D7C7]">
            Unlock three illustrated rooms shaped by defining Kenyan moments — from the midnight telegraph of independence to the matatu stage kiosk and the modern railway terminus.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#CBBBA6]">
            <span>3 Rooms</span>
            <span aria-hidden="true">·</span>
            <span>9 Tactile Puzzles</span>
            <span aria-hidden="true">·</span>
            <span>Clues Inside Every Scene</span>
            {bestTimedSeconds !== null && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular text-[#E5B15A]">
                  Best {formatTime(bestTimedSeconds)}
                </span>
              </>
            )}
          </div>

          {/* Mode Segmented Toggle */}
          <div className="mt-8 inline-flex items-center gap-1 rounded-lg border border-[#E0BD86]/20 bg-[#1E1916]/85 p-1 backdrop-blur-xs">
            <button
              type="button"
              onClick={() => onModeChange('relaxed')}
              className={`rounded-md px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                mode === 'relaxed'
                  ? 'bg-[#F5EFE6] text-[#17120D]'
                  : 'text-[#CBBBA6] hover:text-[#F5EFE6]'
              }`}
            >
              Relaxed Mode
            </button>
            <button
              type="button"
              onClick={() => onModeChange('timed')}
              className={`rounded-md px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                mode === 'timed'
                  ? 'bg-[#F5EFE6] text-[#17120D]'
                  : 'text-[#CBBBA6] hover:text-[#F5EFE6]'
              }`}
            >
              20-Min Countdown
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStartNew}
              className="rounded-md bg-[#D99B3C] px-7 py-3 text-sm font-semibold text-[#17120D] shadow-lg transition-colors hover:bg-[#E5AE58] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5AE58]"
            >
              {hasSavedRun ? 'Start New Escape' : 'Start Escape'}
            </button>

            {hasSavedRun && (
              <button
                type="button"
                onClick={onContinue}
                className="rounded-md border border-[#E0BD86]/35 bg-[#1E1916]/75 px-6 py-3 text-sm font-medium text-[#F5EFE6] transition-colors hover:bg-[#2A221C] whitespace-nowrap cursor-pointer"
              >
                Continue Saved Run
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
