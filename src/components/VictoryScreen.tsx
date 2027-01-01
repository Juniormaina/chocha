import { ROOMS } from '../game/roomsData';
import type { GameMode } from '../game/types';

interface VictoryScreenProps {
  mode: GameMode;
  elapsedSeconds: number;
  hintsUsed: number;
  bestTimedSeconds: number | null;
  onPlayAgain: () => void;
  onReturnTitle: () => void;
}

function formatDuration(totalSeconds: number) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function VictoryScreen({
  mode,
  elapsedSeconds,
  hintsUsed,
  bestTimedSeconds,
  onPlayAgain,
  onReturnTitle,
}: VictoryScreenProps) {
  return (
    <main className="min-h-screen w-full bg-[#14110F] text-[#F5EFE6]">
      <div className="mx-auto max-w-4xl px-6 py-16 md:py-24 animate-soft-fade">
        <p className="text-sm font-medium text-[#E5B15A]">
          All Three Rooms Cleared
        </p>

        <h1 className="mt-2 font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-tight font-semibold tracking-tight text-[#F5EFE6] [text-wrap:balance]">
          You caught the evening dispatch out of Nairobi.
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBBBA6]">
          From the midnight shortwave of 1963 to the terminus sunset of 2019, every seal, route, and pace mark unlocked in time.
        </p>

        {/* Clean Unboxed Stats */}
        <div className="mt-8 grid grid-cols-2 gap-6 border-y border-[#E0BD86]/20 py-6 sm:grid-cols-4">
          <div>
            <p className="text-xs text-[#CBBBA6]">Elapsed Time</p>
            <p className="mt-1 font-mono-tabular text-2xl font-semibold text-[#F5EFE6]">
              {formatDuration(elapsedSeconds)}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#CBBBA6]">Mode</p>
            <p className="mt-1 text-lg font-medium text-[#F5EFE6]">
              {mode === 'timed' ? '20-Min Timer' : 'Relaxed'}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#CBBBA6]">Hints Used</p>
            <p className="mt-1 font-mono-tabular text-2xl font-semibold text-[#F5EFE6]">
              {hintsUsed}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#CBBBA6]">Best Timed</p>
            <p className="mt-1 font-mono-tabular text-2xl font-semibold text-[#E5B15A]">
              {bestTimedSeconds !== null ? formatDuration(bestTimedSeconds) : '—'}
            </p>
          </div>
        </div>

        {/* Kenyan Historical Timeline Recap */}
        <section className="mt-10">
          <h2 className="font-display text-xl font-semibold text-[#F5EFE6]">
            Moments You Passed Through
          </h2>
          <div className="mt-5 divide-y divide-[#E0BD86]/15 border-t border-[#E0BD86]/15">
            {ROOMS.map((room) => (
              <div
                key={room.id}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[120px_1fr] sm:gap-6"
              >
                <span className="font-mono-tabular text-sm font-medium text-[#E5B15A]">
                  {room.historySummary.year}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-[#F5EFE6]">
                    {room.historySummary.heading}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#CBBBA6]">
                    {room.historySummary.fact}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onPlayAgain}
            className="rounded-md bg-[#D99B3C] px-7 py-3 text-sm font-semibold text-[#17120D] transition-colors hover:bg-[#E5AE58] whitespace-nowrap cursor-pointer"
          >
            Play Again
          </button>
          <button
            type="button"
            onClick={onReturnTitle}
            className="rounded-md border border-[#E0BD86]/30 px-6 py-3 text-sm font-medium text-[#E3D7C7] transition-colors hover:bg-white/5 whitespace-nowrap cursor-pointer"
          >
            Back to Title
          </button>
        </div>
      </div>
    </main>
  );
}
