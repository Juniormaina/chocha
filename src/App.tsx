import {
  Eye,
  EyeOff,
  Lightbulb,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArtifactModal } from './components/ArtifactModal';
import { GameScene } from './components/GameScene';
import { ItemIcon } from './components/ItemIcon';
import { PuzzleModal } from './components/PuzzleModals';
import { TitleScreen } from './components/TitleScreen';
import { VictoryScreen } from './components/VictoryScreen';
import { ARTIFACTS, ITEMS, ROOMS } from './game/roomsData';
import {
  playClick,
  playInspect,
  playPickup,
  playVictory,
  setMuted as setSoundMuted,
} from './game/sound';
import {
  TIMED_LIMIT_SECONDS,
  type ArtifactId,
  type GameMode,
  type GameScreen,
  type Hotspot,
  type ItemId,
  type PuzzleId,
  type RoomId,
  type SaveData,
} from './game/types';

const STORAGE_KEY = 'nairobi_dispatch_save_v1';

function createInitialSave(
  mode: GameMode = 'relaxed',
  bestTimedSeconds: number | null = null
): SaveData {
  return {
    screen: 'TITLE_MENU',
    mode,
    currentRoomId: 'room_1963',
    unlockedRooms: ['room_1963'],
    inventory: [],
    usedItems: [],
    flags: {},
    elapsedSeconds: 0,
    hintsUsed: 0,
    bestTimedSeconds,
  };
}

function loadSave(): SaveData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialSave();
    const parsed = JSON.parse(raw) as Partial<SaveData>;
    return {
      ...createInitialSave(),
      ...parsed,
      unlockedRooms:
        Array.isArray(parsed.unlockedRooms) && parsed.unlockedRooms.length > 0
          ? parsed.unlockedRooms
          : ['room_1963'],
      inventory: Array.isArray(parsed.inventory) ? parsed.inventory : [],
      usedItems: Array.isArray(parsed.usedItems) ? parsed.usedItems : [],
      flags: parsed.flags && typeof parsed.flags === 'object' ? parsed.flags : {},
    };
  } catch {
    return createInitialSave();
  }
}

function formatClock(totalSeconds: number): string {
  const clamped = Math.max(0, totalSeconds);
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function App() {
  const [save, setSave] = useState<SaveData>(() => loadSave());
  const [muted, setMuted] = useState(false);
  const [showHotspots, setShowHotspots] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ItemId | null>(null);
  const [activeArtifact, setActiveArtifact] = useState<ArtifactId | null>(null);
  const [activePuzzle, setActivePuzzle] = useState<PuzzleId | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [timeExpiredOpen, setTimeExpiredOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const currentRoom = useMemo(
    () => ROOMS.find((r) => r.id === save.currentRoomId) ?? ROOMS[0],
    [save.currentRoomId]
  );

  const hasSavedRun = useMemo(() => {
    return (
      save.elapsedSeconds > 0 ||
      save.inventory.length > 0 ||
      Object.keys(save.flags).length > 0 ||
      save.currentRoomId !== 'room_1963'
    );
  }, [save]);

  // Persist save to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
    } catch {
      // Ignore storage quota errors
    }
  }, [save]);

  // Keep sound engine synced
  useEffect(() => {
    setSoundMuted(muted);
  }, [muted]);

  // Timer tick while actively playing
  useEffect(() => {
    if (save.screen !== 'PLAYING' || timeExpiredOpen) return;
    const id = window.setInterval(() => {
      setSave((prev) => {
        const nextElapsed = prev.elapsedSeconds + 1;
        if (prev.mode === 'timed' && nextElapsed >= TIMED_LIMIT_SECONDS) {
          setTimeExpiredOpen(true);
        }
        return { ...prev, elapsedSeconds: nextElapsed };
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [save.screen, timeExpiredOpen]);

  // Auto-dismiss transient feedback toast
  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 4200);
    return () => window.clearTimeout(id);
  }, [toast]);

  // Close open overlays with Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (activeArtifact) setActiveArtifact(null);
      else if (activePuzzle) setActivePuzzle(null);
      else if (showResetConfirm) setShowResetConfirm(false);
      else if (showHint) setShowHint(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArtifact, activePuzzle, showResetConfirm, showHint]);

  const showMessage = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  const handleStartNew = () => {
    playClick();
    setSelectedItem(null);
    setActiveArtifact(null);
    setActivePuzzle(null);
    setShowHint(false);
    setShowResetConfirm(false);
    setTimeExpiredOpen(false);
    setSave((prev) => ({
      ...createInitialSave(prev.mode, prev.bestTimedSeconds),
      screen: 'PLAYING',
    }));
    showMessage('Inspect objects across the room to uncover clues and locks.');
  };

  const handleContinue = () => {
    playClick();
    setSave((prev) => ({ ...prev, screen: 'PLAYING' }));
  };

  const handleModeChange = (mode: GameMode) => {
    playClick();
    setSave((prev) => ({ ...prev, mode }));
  };

  const handleHotspotClick = (hotspot: Hotspot) => {
    if (hotspot.kind === 'artifact' && hotspot.artifactId) {
      playInspect();
      setActiveArtifact(hotspot.artifactId);
      return;
    }
    if (hotspot.puzzleId) {
      playClick();
      setActivePuzzle(hotspot.puzzleId);
    }
  };

  const handleSetFlag = (flag: string, message?: string) => {
    setSave((prev) => ({
      ...prev,
      flags: { ...prev.flags, [flag]: true },
    }));
    if (message) showMessage(message);
  };

  const handleSolvePuzzle = (
    flag: string,
    options?: {
      grantItem?: ItemId;
      consumeItem?: ItemId;
      toast?: string;
      advanceRoom?: boolean;
    }
  ) => {
    setSave((prev) => {
      const nextFlags = { ...prev.flags, [flag]: true };
      let nextInventory = [...prev.inventory];
      const nextUsed = [...prev.usedItems];

      if (options?.consumeItem) {
        nextInventory = nextInventory.filter((i) => i !== options.consumeItem);
        if (!nextUsed.includes(options.consumeItem)) {
          nextUsed.push(options.consumeItem);
        }
      }
      if (
        options?.grantItem &&
        !nextInventory.includes(options.grantItem) &&
        !nextUsed.includes(options.grantItem)
      ) {
        nextInventory.push(options.grantItem);
      }

      let nextRoomId: RoomId = prev.currentRoomId;
      let nextUnlocked = [...prev.unlockedRooms];
      let nextScreen: GameScreen = prev.screen;
      let nextBest = prev.bestTimedSeconds;

      if (options?.advanceRoom) {
        const roomIdx = ROOMS.findIndex((r) => r.id === prev.currentRoomId);
        if (roomIdx >= 0 && roomIdx < ROOMS.length - 1) {
          const target = ROOMS[roomIdx + 1].id;
          nextRoomId = target;
          if (!nextUnlocked.includes(target)) {
            nextUnlocked.push(target);
          }
        } else {
          nextScreen = 'VICTORY';
          if (prev.mode === 'timed') {
            nextBest =
              prev.bestTimedSeconds === null
                ? prev.elapsedSeconds
                : Math.min(prev.bestTimedSeconds, prev.elapsedSeconds);
          }
          playVictory();
        }
      } else if (options?.grantItem) {
        playPickup();
      }

      return {
        ...prev,
        flags: nextFlags,
        inventory: nextInventory,
        usedItems: nextUsed,
        currentRoomId: nextRoomId,
        unlockedRooms: nextUnlocked,
        screen: nextScreen,
        bestTimedSeconds: nextBest,
      };
    });

    if (options?.consumeItem && selectedItem === options.consumeItem) {
      setSelectedItem(null);
    }
    if (options?.toast) showMessage(options.toast);
    if (options?.advanceRoom) {
      setActivePuzzle(null);
      setShowHint(false);
    }
  };

  const handleOpenHint = () => {
    playClick();
    if (!showHint) {
      setSave((prev) => ({ ...prev, hintsUsed: prev.hintsUsed + 1 }));
    }
    setShowHint((v) => !v);
  };

  const activeHint = useMemo(() => {
    return (
      currentRoom.hints.find(
        (h) => !h.flagMissing || !save.flags[h.flagMissing]
      ) ?? currentRoom.hints[currentRoom.hints.length - 1]
    );
  }, [currentRoom, save.flags]);

  const timeDisplay =
    save.mode === 'timed'
      ? formatClock(TIMED_LIMIT_SECONDS - save.elapsedSeconds)
      : formatClock(save.elapsedSeconds);

  const isLowTime =
    save.mode === 'timed' && TIMED_LIMIT_SECONDS - save.elapsedSeconds <= 120;

  if (save.screen === 'TITLE_MENU') {
    return (
      <TitleScreen
        mode={save.mode}
        hasSavedRun={hasSavedRun}
        bestTimedSeconds={save.bestTimedSeconds}
        onModeChange={handleModeChange}
        onStartNew={handleStartNew}
        onContinue={handleContinue}
      />
    );
  }

  if (save.screen === 'VICTORY') {
    return (
      <VictoryScreen
        mode={save.mode}
        elapsedSeconds={save.elapsedSeconds}
        hintsUsed={save.hintsUsed}
        bestTimedSeconds={save.bestTimedSeconds}
        onPlayAgain={handleStartNew}
        onReturnTitle={() =>
          setSave((prev) => ({ ...prev, screen: 'TITLE_MENU' }))
        }
      />
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#14110F] text-[#F5EFE6]">
      {/* Compact Unobtrusive Top HUD */}
      <header className="sticky top-0 z-30 border-b border-[#E0BD86]/15 bg-[#14110F]/95 px-4 py-3 backdrop-blur-xs md:px-6">
        <div className="mx-auto flex max-w-[1260px] items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              playClick();
              setSave((prev) => ({ ...prev, screen: 'TITLE_MENU' }));
            }}
            className="font-display text-lg font-semibold tracking-tight text-[#F5EFE6] whitespace-nowrap shrink-0 hover:text-[#E5B15A] transition-colors cursor-pointer"
          >
            Nairobi Dispatch
          </button>

          {/* Unlocked Room Switcher */}
          <nav
            aria-label="Rooms"
            className="hidden items-center gap-1 rounded-lg bg-[#1E1916] p-1 sm:flex"
          >
            {ROOMS.map((room) => {
              const unlocked = save.unlockedRooms.includes(room.id);
              const active = room.id === save.currentRoomId;
              return (
                <button
                  key={room.id}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => {
                    playClick();
                    setSave((prev) => ({ ...prev, currentRoomId: room.id }));
                    setShowHint(false);
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#D99B3C] text-[#17120D]'
                      : unlocked
                        ? 'text-[#CBBBA6] hover:text-[#F5EFE6] cursor-pointer'
                        : 'text-[#CBBBA6]/35 cursor-not-allowed'
                  }`}
                >
                  {room.order}. {room.era}
                </button>
              );
            })}
          </nav>

          {/* Timer + Functional Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span
              className={`mr-1 font-mono-tabular text-sm font-medium ${
                isLowTime ? 'text-[#E57363]' : 'text-[#E3D7C7]'
              }`}
              title={
                save.mode === 'timed' ? 'Time remaining' : 'Elapsed time'
              }
            >
              {timeDisplay}
            </span>

            <button
              type="button"
              onClick={() => {
                playClick();
                setShowHotspots((v) => !v);
              }}
              title={showHotspots ? 'Hide interactive areas' : 'Highlight interactive areas'}
              aria-label={showHotspots ? 'Hide interactive areas' : 'Highlight interactive areas'}
              className={`flex h-9 w-9 items-center justify-center rounded-md border transition-colors cursor-pointer ${
                showHotspots
                  ? 'border-[#D99B3C] bg-[#D99B3C]/20 text-[#E5B15A]'
                  : 'border-transparent text-[#CBBBA6] hover:bg-white/8 hover:text-[#F5EFE6]'
              }`}
            >
              {showHotspots ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={handleOpenHint}
              title="Show hint"
              aria-label="Show hint"
              className={`flex h-9 w-9 items-center justify-center rounded-md border transition-colors cursor-pointer ${
                showHint
                  ? 'border-[#D99B3C] bg-[#D99B3C]/20 text-[#E5B15A]'
                  : 'border-transparent text-[#CBBBA6] hover:bg-white/8 hover:text-[#F5EFE6]'
              }`}
            >
              <Lightbulb className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              title={muted ? 'Unmute sound' : 'Mute sound'}
              aria-label={muted ? 'Unmute sound' : 'Mute sound'}
              className="flex h-9 w-9 items-center justify-center rounded-md text-[#CBBBA6] transition-colors hover:bg-white/8 hover:text-[#F5EFE6] cursor-pointer"
            >
              {muted ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                playClick();
                setShowResetConfirm(true);
              }}
              title="Restart game"
              aria-label="Restart game"
              className="flex h-9 w-9 items-center justify-center rounded-md text-[#CBBBA6] transition-colors hover:bg-white/8 hover:text-[#F5EFE6] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Play Stage */}
      <main className="mx-auto flex w-full max-w-[1260px] flex-1 flex-col justify-center gap-3 px-4 py-4 md:px-6">
        {/* Subtle Room Caption + Active Toast */}
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
            <h1 className="font-display text-xl font-semibold text-[#F5EFE6] md:text-2xl">
              {currentRoom.title}
            </h1>
            <span className="text-xs text-[#CBBBA6]">
              Room {currentRoom.order} of {ROOMS.length} · {currentRoom.subtitle}
            </span>
          </div>

          {toast ? (
            <p className="animate-soft-fade text-xs font-medium text-[#E5B15A]">
              {toast}
            </p>
          ) : (
            <p className="text-xs text-[#A99B89]">
              {selectedItem
                ? `Selected: ${ITEMS[selectedItem].name}`
                : currentRoom.introNote}
            </p>
          )}
        </div>

        {/* Inline Hint Banner (only shown when toggled) */}
        {showHint && activeHint && (
          <div className="animate-soft-fade flex items-start justify-between gap-4 rounded-md border border-[#E0BD86]/30 bg-[#221B15] px-4 py-3 text-sm">
            <div>
              <p className="text-xs font-medium text-[#E5B15A]">
                Hint · {activeHint.title}
              </p>
              <p className="mt-0.5 text-[#E8DDD0]">{activeHint.body}</p>
            </div>
            <button
              type="button"
              onClick={() => setShowHint(false)}
              aria-label="Dismiss hint"
              className="text-[#CBBBA6] hover:text-[#F5EFE6] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Full 16:9 Interactive Illustrated Room */}
        <GameScene
          room={currentRoom}
          flags={save.flags}
          showHotspots={showHotspots}
          onHotspotClick={handleHotspotClick}
        />

        {/* Docked Bottom Inventory Tray (never overlaps room hotspots) */}
        <section
          aria-label="Inventory tray"
          className="flex min-h-[72px] flex-wrap items-center justify-between gap-4 rounded-lg border border-[#E0BD86]/15 bg-[#1B1613] px-4 py-2.5"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="mr-1 text-xs font-medium text-[#A99B89]">
              Satchel
            </span>

            {save.inventory.length === 0 ? (
              <span className="text-xs text-[#8E8070]">
                Empty — solve room mechanisms to recover items.
              </span>
            ) : (
              save.inventory.map((itemId) => {
                const item = ITEMS[itemId];
                const isSelected = selectedItem === itemId;
                return (
                  <button
                    key={itemId}
                    type="button"
                    onClick={() => {
                      playClick();
                      setSelectedItem((prev) =>
                        prev === itemId ? null : itemId
                      );
                    }}
                    className={`flex items-center gap-2.5 rounded-md border px-3 py-1.5 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#D99B3C] bg-[#D99B3C]/18 text-[#F5EFE6]'
                        : 'border-[#E0BD86]/20 bg-[#14110F] text-[#E3D7C7] hover:border-[#E0BD86]/45'
                    }`}
                  >
                    <ItemIcon id={itemId} className="h-7 w-7 shrink-0" />
                    <span className="text-xs font-medium whitespace-nowrap">
                      {item.name}
                    </span>
                  </button>
                );
              })
            )}
          </div>

          {selectedItem ? (
            <p className="text-xs text-[#CBBBA6] max-w-sm truncate">
              {ITEMS[selectedItem].shortNote}
            </p>
          ) : (
            <button
              type="button"
              onClick={() => {
                playClick();
                setShowHotspots((v) => !v);
              }}
              className="text-xs text-[#E5B15A] hover:underline whitespace-nowrap cursor-pointer"
            >
              {showHotspots ? 'Hide outlines' : 'Outline clickable objects'}
            </button>
          )}
        </section>
      </main>

      {/* Clue Artifact Viewer */}
      {activeArtifact && (
        <ArtifactModal
          artifact={ARTIFACTS[activeArtifact]}
          onClose={() => setActiveArtifact(null)}
        />
      )}

      {/* Interactive Puzzle Close-Up */}
      {activePuzzle && (
        <PuzzleModal
          puzzleId={activePuzzle}
          flags={save.flags}
          inventory={save.inventory}
          selectedItem={selectedItem}
          onClose={() => setActivePuzzle(null)}
          onSolve={handleSolvePuzzle}
          onSetFlag={handleSetFlag}
          onSelectItem={setSelectedItem}
        />
      )}

      {/* Reset Confirmation */}
      {showResetConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Restart escape room"
          onClick={() => setShowResetConfirm(false)}
        >
          <div
            className="animate-soft-fade w-full max-w-sm rounded-lg border border-[#E0BD86]/25 bg-[#1E1916] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="font-display text-xl font-semibold text-[#F5EFE6]">
              Restart from Room 1?
            </h2>
            <p className="mt-2 text-sm text-[#CBBBA6]">
              Your current room progress and satchel items will be cleared. Your best timed record is kept.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="rounded-md border border-[#E0BD86]/25 px-4 py-2 text-sm text-[#E3D7C7] hover:bg-white/5 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleStartNew}
                className="rounded-md bg-[#B83227] px-4 py-2 text-sm font-semibold text-[#F5EFE6] hover:bg-[#CF3B2F] cursor-pointer"
              >
                Restart Game
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Countdown Expired Overlay */}
      {timeExpiredOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/78 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Time is up"
        >
          <div className="animate-soft-fade w-full max-w-sm rounded-lg border border-[#E0BD86]/25 bg-[#1E1916] p-6 shadow-2xl">
            <h2 className="font-display text-xl font-semibold text-[#F5EFE6]">
              Dawn Has Broken
            </h2>
            <p className="mt-2 text-sm text-[#CBBBA6]">
              The 20-minute countdown expired. You can restart for a clean timed run or switch to Relaxed Mode to finish escaping.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setTimeExpiredOpen(false);
                  setSave((prev) => ({ ...prev, mode: 'relaxed' }));
                }}
                className="rounded-md border border-[#E0BD86]/30 px-4 py-2 text-sm text-[#F5EFE6] hover:bg-white/5 cursor-pointer"
              >
                Keep Exploring
              </button>
              <button
                type="button"
                onClick={handleStartNew}
                className="rounded-md bg-[#D99B3C] px-4 py-2 text-sm font-semibold text-[#17120D] hover:bg-[#E5AE58] cursor-pointer"
              >
                Restart Run
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
