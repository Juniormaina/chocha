import {
  ArrowDown,
  ArrowUp,
  Check,
  ChevronRight,
  KeyRound,
  Lock,
  Radio,
  Unlock,
  X,
} from 'lucide-react';
import { useState } from 'react';
import {
  playClick,
  playDTMF,
  playFlapClack,
  playPhoneBoot,
  playPickup,
  playRadioTick,
  playStadiumChime,
  playUnlock,
  playWrong,
} from '../game/sound';
import type { ItemId, PuzzleId } from '../game/types';
import { ItemIcon } from './ItemIcon';

interface PuzzleModalProps {
  puzzleId: PuzzleId;
  flags: Record<string, boolean>;
  inventory: ItemId[];
  selectedItem: ItemId | null;
  onClose: () => void;
  onSolve: (
    flag: string,
    options?: {
      grantItem?: ItemId;
      consumeItem?: ItemId;
      toast?: string;
      advanceRoom?: boolean;
    }
  ) => void;
  onSetFlag: (flag: string, toast?: string) => void;
  onSelectItem: (item: ItemId | null) => void;
}

export function PuzzleModal(props: PuzzleModalProps) {
  const { puzzleId, onClose } = props;

  const titles: Record<PuzzleId, string> = {
    radio_1963: 'Shortwave Radio Cabinet',
    chest_1963: 'Mahogany Dispatch Chest',
    vault_1963: 'Steel Exit Vault Door',
    cabinet_2007: 'Botanical Cabinet Lock',
    phone_2007: 'Kiosk Keypad Phone',
    board_2007: 'Split-Flap Departure Board',
    shutter_2007: 'Steel Shutter Exit Gate',
    sgr_map_2019: 'SGR Corridor Map Console',
    pace_clock_2019: 'Marathon Pace Clock',
    turnstile_2019: 'Platform Exit Turnstile',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={titles[puzzleId]}
      onClick={onClose}
    >
      <div
        className="animate-soft-fade relative w-full max-w-xl rounded-lg border border-[#E0BD86]/25 bg-[#1E1916] p-6 text-[#F5EFE6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#D99B3C]">
              Interactive Mechanism
            </p>
            <h2 className="mt-0.5 font-display text-2xl font-semibold tracking-tight text-[#F5EFE6]">
              {titles[puzzleId]}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close puzzle"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-[#CBBBA6] transition-colors hover:bg-white/10 hover:text-[#F5EFE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B3C]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {puzzleId === 'radio_1963' && <RadioPuzzle {...props} />}
        {puzzleId === 'chest_1963' && <FlagChestPuzzle {...props} />}
        {puzzleId === 'vault_1963' && <VaultDialPuzzle {...props} />}
        {puzzleId === 'cabinet_2007' && <BotanicalLockPuzzle {...props} />}
        {puzzleId === 'phone_2007' && <PhoneUSSDPuzzle {...props} />}
        {puzzleId === 'board_2007' && <SplitFlapPuzzle {...props} />}
        {puzzleId === 'shutter_2007' && <ShutterExitPuzzle {...props} />}
        {puzzleId === 'sgr_map_2019' && <SGRMapPuzzle {...props} />}
        {puzzleId === 'pace_clock_2019' && <PaceClockPuzzle {...props} />}
        {puzzleId === 'turnstile_2019' && <TurnstilePuzzle {...props} />}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ROOM 1: 1963 UHURU TELEGRAPH                                               */
/* -------------------------------------------------------------------------- */

function RadioPuzzle({ flags, onSolve, onClose }: PuzzleModalProps) {
  const solved = Boolean(flags.radio_1963_solved);
  const [freq, setFreq] = useState(1945);
  const [shaking, setShaking] = useState(false);

  const proximity = Math.max(0, 1 - Math.abs(freq - 1963) / 60);
  const needlePct = ((freq - 1900) / 100) * 100;

  const handleChange = (val: number) => {
    setFreq(val);
    playRadioTick(Math.max(0, 1 - Math.abs(val - 1963) / 50));
  };

  const handleLockIn = () => {
    if (freq === 1963) {
      playUnlock();
      onSolve('radio_1963_solved', {
        grantItem: 'flag_seal',
        toast: 'Relay locked at 1963 kHz — recovered Shield Medallion!',
      });
    } else {
      playWrong();
      setShaking(true);
      setTimeout(() => setShaking(false), 300);
    }
  };

  if (solved) {
    return (
      <div className="space-y-4 text-center py-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1E6B43]/25 text-[#4CC98B]">
          <Radio className="h-6 w-6" />
        </div>
        <p className="text-sm text-[#D9CEBE]">
          The shortwave dial is locked cleanly on <span className="font-mono-tabular font-semibold text-[#F5EFE6]">1963 kHz</span>. The hidden speaker latch stands open.
        </p>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md bg-[#D99B3C] px-5 py-2 text-sm font-semibold text-[#17120D] hover:bg-[#E5AE58]"
        >
          Return to Room
        </button>
      </div>
    );
  }

  return (
    <div className={`space-y-5 ${shaking ? 'animate-shake' : ''}`}>
      <p className="text-sm leading-relaxed text-[#CBBBA6]">
        Sweep the brass tuning dial to catch the midnight broadcast frequency noted on the December wall calendar.
      </p>

      {/* Analog Dial Face */}
      <div className="rounded-md border border-[#E0BD86]/25 bg-[#120F0C] p-5">
        <div className="mb-3 flex items-center justify-between font-mono-tabular text-xs text-[#CBBBA6]">
          <span>1900 kHz</span>
          <span className="text-lg font-semibold text-[#E5B15A]">
            {freq} kHz
          </span>
          <span>2000 kHz</span>
        </div>

        <div className="relative h-14 overflow-hidden rounded border border-[#E0BD86]/20 bg-gradient-to-b from-[#2A2118] to-[#1A1410]">
          {/* Scale Ticks */}
          <div className="flex h-full items-end justify-between px-2 pb-1.5 opacity-45">
            {Array.from({ length: 21 }).map((_, idx) => (
              <div
                key={idx}
                className={`w-px bg-[#F5EFE6] ${idx % 5 === 0 ? 'h-6' : 'h-3'}`}
              />
            ))}
          </div>
          {/* Live Glowing Needle */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-[#D94D3D] shadow-[0_0_8px_#D94D3D] transition-all duration-75"
            style={{ left: `${needlePct}%` }}
          />
        </div>

        {/* Signal Clarity Meter */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-xs text-[#CBBBA6]">Signal clarity</span>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full transition-all duration-100"
              style={{
                width: `${Math.round(proximity * 100)}%`,
                backgroundColor: proximity > 0.96 ? '#4CC98B' : '#D99B3C',
              }}
            />
          </div>
          <span className="w-12 text-right font-mono-tabular text-xs text-[#F5EFE6]">
            {Math.round(proximity * 100)}%
          </span>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleChange(Math.max(1900, freq - 1))}
            aria-label="Tune down 1 kHz"
            className="h-10 w-10 rounded border border-[#E0BD86]/25 bg-[#2A221C] font-mono-tabular text-lg hover:bg-[#3A2F27]"
          >
            −
          </button>
          <input
            type="range"
            min={1900}
            max={2000}
            step={1}
            value={freq}
            onChange={(e) => handleChange(Number(e.target.value))}
            aria-label="Shortwave frequency kHz"
            className="flex-1 accent-[#D99B3C] cursor-pointer"
          />
          <button
            type="button"
            onClick={() => handleChange(Math.min(2000, freq + 1))}
            aria-label="Tune up 1 kHz"
            className="h-10 w-10 rounded border border-[#E0BD86]/25 bg-[#2A221C] font-mono-tabular text-lg hover:bg-[#3A2F27]"
          >
            +
          </button>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="rounded-md border border-[#E0BD86]/25 px-4 py-2 text-sm text-[#D9CEBE] hover:bg-white/5"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleLockIn}
          className="rounded-md bg-[#D99B3C] px-5 py-2 text-sm font-semibold text-[#17120D] hover:bg-[#E5AE58]"
        >
          Lock Frequency
        </button>
      </div>
    </div>
  );
}

const FLAG_COLORS = [
  { id: 'black', label: 'Black', hex: '#141414' },
  { id: 'red', label: 'Red', hex: '#B82820' },
  { id: 'green', label: 'Green', hex: '#1B6B3A' },
  { id: 'gold', label: 'Ochre', hex: '#C89232' },
  { id: 'blue', label: 'Indigo', hex: '#1D4168' },
];

function FlagChestPuzzle({
  flags,
  inventory,
  selectedItem,
  onSolve,
  onSetFlag,
  onClose,
}: PuzzleModalProps) {
  const solved = Boolean(flags.chest_1963_solved);
  const sealInserted = Boolean(flags.chest_seal_inserted);
  const hasSeal = inventory.includes('flag_seal');
  const [bands, setBands] = useState<[number, number, number]>([4, 3, 0]);
  const [shaking, setShaking] = useState(false);

  const cycleBand = (idx: 0 | 1 | 2) => {
    playClick();
    setBands((prev) => {
      const next: [number, number, number] = [...prev] as [number, number, number];
      next[idx] = (next[idx] + 1) % FLAG_COLORS.length;
      return next;
    });
  };

  const handleInsertSeal = () => {
    if (!hasSeal) {
      playWrong();
      setShaking(true);
      setTimeout(() => setShaking(false), 300);
      return;
    }
    playPickup();
    onSetFlag('chest_seal_inserted', 'Shield Medallion clicked into the brass clasp.');
  };

  const handleOpen = () => {
    const isOrderRight =
      FLAG_COLORS[bands[0]].id === 'black' &&
      FLAG_COLORS[bands[1]].id === 'red' &&
      FLAG_COLORS[bands[2]].id === 'green';

    if (sealInserted && isOrderRight) {
      playUnlock();
      onSolve('chest_1963_solved', {
        grantItem: 'vault_key',
        consumeItem: 'flag_seal',
        toast: 'Dispatch chest unlatched — recovered Brass Vault Key!',
      });
    } else {
      playWrong();
      setShaking(true);
      setTimeout(() => setShaking(false), 300);
    }
  };

  if (solved) {
    return (
      <div className="space-y-4 py-4 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1E6B43]/25 text-[#4CC98B]">
          <Unlock className="h-6 w-6" />
        </div>
        <p className="text-sm text-[#D9CEBE]">
          The mahogany dispatch chest is open. You already collected the <strong className="text-[#F5EFE6]">Brass Vault Key</strong>.
        </p>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md bg-[#D99B3C] px-5 py-2 text-sm font-semibold text-[#17120D] hover:bg-[#E5AE58]"
        >
          Return to Room
        </button>
      </div>
    );
  }

  return (
    <div className={`space-y-5 ${shaking ? 'animate-shake' : ''}`}>
      <p className="text-sm leading-relaxed text-[#CBBBA6]">
        Set the three flag color bars from top to bottom and fasten the Shield Medallion into the center clasp.
      </p>

      <div className="space-y-2 rounded-md border border-[#E0BD86]/25 bg-[#120F0C] p-4">
        {([0, 1, 2] as const).map((idx) => {
          const c = FLAG_COLORS[bands[idx]];
          return (
            <button
              key={idx}
              type="button"
              onClick={() => cycleBand(idx)}
              style={{ backgroundColor: c.hex }}
              className="flex h-12 w-full items-center justify-between rounded border border-white/25 px-4 text-sm font-medium text-white shadow-inner transition-transform active:scale-[0.99] cursor-pointer"
            >
              <span>Band {idx + 1}</span>
              <span className="rounded bg-black/45 px-2.5 py-0.5 text-xs">
                {c.label} · Click to cycle
              </span>
            </button>
          );
        })}

        <div className="pt-3 flex items-center justify-between gap-4 border-t border-white/10">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-dashed border-[#E0BD86]/50 bg-[#1F1813]">
              {sealInserted ? (
                <ItemIcon id="flag_seal" className="h-9 w-9" />
              ) : (
                <Lock className="h-4 w-4 text-[#CBBBA6]/60" />
              )}
            </div>
            <div>
              <p className="text-sm font-medium text-[#F5EFE6]">
                {sealInserted ? 'Shield Medallion Mounted' : 'Empty Clasp Socket'}
              </p>
              <p className="text-xs text-[#CBBBA6]">
                {sealInserted
                  ? 'Ready to unlock.'
                  : hasSeal
                    ? selectedItem === 'flag_seal'
                      ? 'Click Insert to mount your selected medallion.'
                      : 'You carry the Shield Medallion from the radio.'
                    : 'Find the Shield Medallion inside the shortwave radio.'}
              </p>
            </div>
          </div>

          {!sealInserted && (
            <button
              type="button"
              onClick={handleInsertSeal}
              disabled={!hasSeal}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                hasSeal
                  ? 'bg-[#D99B3C] text-[#17120D] hover:bg-[#E5AE58]'
                  : 'bg-white/10 text-[#CBBBA6]/50 cursor-not-allowed'
              }`}
            >
              Insert Seal
            </button>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="rounded-md border border-[#E0BD86]/25 px-4 py-2 text-sm text-[#D9CEBE] hover:bg-white/5"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleOpen}
          className="rounded-md bg-[#D99B3C] px-5 py-2 text-sm font-semibold text-[#17120D] hover:bg-[#E5AE58]"
        >
          Unlatch Chest
        </button>
      </div>
    </div>
  );
}

function VaultDialPuzzle({
  flags,
  inventory,
  onSolve,
  onSetFlag,
  onClose,
}: PuzzleModalProps) {
  const keyInserted = Boolean(flags.vault_key_inserted);
  const hasKey = inventory.includes('vault_key');
  const [digits, setDigits] = useState([0, 0, 0, 0]);
  const [shaking, setShaking] = useState(false);

  const nudge = (idx: number, delta: number) => {
    playClick();
    setDigits((prev) => {
      const next = [...prev];
      next[idx] = (next[idx] + delta + 10) % 10;
      return next;
    });
  };

  const handleUnlock = () => {
    const code = digits.join('');
    if (keyInserted && code === '1212') {
      playUnlock();
      onSolve('room_1963_escaped', {
        consumeItem: 'vault_key',
        toast: 'Vault unbolted — stepping forward to 2007 Nairobi!',
        advanceRoom: true,
      });
    } else {
      playWrong();
      setShaking(true);
      setTimeout(() => setShaking(false), 300);
    }
  };

  return (
    <div className={`space-y-5 ${shaking ? 'animate-shake' : ''}`}>
      <p className="text-sm leading-relaxed text-[#CBBBA6]">
        Insert the Brass Vault Key and spin the four tumblers to the Jamhuri Day code (Day · Month).
      </p>

      <div className="flex items-center justify-between rounded-md border border-[#E0BD86]/25 bg-[#120F0C] p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-md border border-dashed border-[#E0BD86]/45 bg-[#1E1813]">
            {keyInserted ? (
              <ItemIcon id="vault_key" className="h-8 w-8" />
            ) : (
              <KeyRound className="h-5 w-5 text-[#CBBBA6]/60" />
            )}
          </div>
          <div>
            <p className="text-sm font-medium text-[#F5EFE6]">
              {keyInserted ? 'Vault Key Turned' : 'Keyhole Locked'}
            </p>
            <p className="text-xs text-[#CBBBA6]">
              {keyInserted
                ? 'Now set the four-digit seal below.'
                : hasKey
                  ? 'Ready to insert Brass Vault Key.'
                  : 'Recover the key from the mahogany dispatch chest.'}
            </p>
          </div>
        </div>
        {!keyInserted && (
          <button
            type="button"
            disabled={!hasKey}
            onClick={() => {
              playPickup();
              onSetFlag('vault_key_inserted', 'Brass Vault Key inserted into steel door.');
            }}
            className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap ${
              hasKey
                ? 'bg-[#D99B3C] text-[#17120D] hover:bg-[#E5AE58]'
                : 'bg-white/10 text-[#CBBBA6]/50 cursor-not-allowed'
            }`}
          >
            Insert Key
          </button>
        )}
      </div>

      <NumericTumblers digits={digits} onNudge={nudge} labels={['D', 'D', 'M', 'M']} />

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="rounded-md border border-[#E0BD86]/25 px-4 py-2 text-sm text-[#D9CEBE] hover:bg-white/5"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleUnlock}
          className="rounded-md bg-[#D99B3C] px-5 py-2 text-sm font-semibold text-[#17120D] hover:bg-[#E5AE58]"
        >
          Unlock Vault Door
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ROOM 2: 2004–2007 MATATU STAGE & KIOSK                                     */
/* -------------------------------------------------------------------------- */

function BotanicalLockPuzzle({ flags, onSolve, onClose }: PuzzleModalProps) {
  const solved = Boolean(flags.cabinet_2007_solved);
  const [digits, setDigits] = useState([2, 0, 0, 0]);
  const [shaking, setShaking] = useState(false);

  const nudge = (idx: number, delta: number) => {
    playClick();
    setDigits((prev) => {
      const next = [...prev];
      next[idx] = (next[idx] + delta + 10) % 10;
      return next;
    });
  };

  const handleUnlock = () => {
    if (digits.join('') === '2004') {
      playUnlock();
      onSolve('cabinet_2007_solved', {
        grantItem: 'phone_battery',
        toast: 'Cabinet opened — recovered charged Keypad Battery!',
      });
    } else {
      playWrong();
      setShaking(true);
      setTimeout(() => setShaking(false), 300);
    }
  };

  if (solved) {
    return (
      <div className="space-y-4 py-4 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1E6B43]/25 text-[#4CC98B]">
          <Unlock className="h-6 w-6" />
        </div>
        <p className="text-sm text-[#D9CEBE]">
          The Green Belt cabinet is open. You recovered the spare <strong className="text-[#F5EFE6]">Keypad Battery</strong>.
        </p>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md bg-[#D99B3C] px-5 py-2 text-sm font-semibold text-[#17120D] hover:bg-[#E5AE58]"
        >
          Return to Room
        </button>
      </div>
    );
  }

  return (
    <div className={`space-y-5 ${shaking ? 'animate-shake' : ''}`}>
      <p className="text-sm leading-relaxed text-[#CBBBA6]">
        Enter the year Wangari Maathai received the Nobel Peace Prize to unlock the wooden cabinet beneath the seedlings.
      </p>
      <NumericTumblers digits={digits} onNudge={nudge} labels={['Y', 'Y', 'Y', 'Y']} />
      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="rounded-md border border-[#E0BD86]/25 px-4 py-2 text-sm text-[#D9CEBE] hover:bg-white/5"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleUnlock}
          className="rounded-md bg-[#D99B3C] px-5 py-2 text-sm font-semibold text-[#17120D] hover:bg-[#E5AE58]"
        >
          Open Cabinet
        </button>
      </div>
    </div>
  );
}

function PhoneUSSDPuzzle({
  flags,
  inventory,
  onSolve,
  onSetFlag,
  onClose,
}: PuzzleModalProps) {
  const solved = Boolean(flags.phone_2007_solved);
  const powered = Boolean(flags.phone_powered);
  const hasBattery = inventory.includes('phone_battery');

  const [step, setStep] = useState<'dial' | 'pin'>('dial');
  const [input, setInput] = useState('');
  const [message, setMessage] = useState('Dial USSD code (*334#)');
  const [shaking, setShaking] = useState(false);

  const pressKey = (k: string) => {
    if (!powered) return;
    playDTMF(k);
    if (input.length < 8) {
      setInput((prev) => prev + k);
    }
  };

  const handleSend = () => {
    if (!powered) return;
    if (step === 'dial') {
      if (input === '*334#') {
        playPickup();
        setStep('pin');
        setInput('');
        setMessage('Stage Pass Menu · Enter launch year PIN');
      } else {
        playWrong();
        setMessage('Invalid code. Check launch flyer (*334#).');
        setInput('');
        setShaking(true);
        setTimeout(() => setShaking(false), 300);
      }
    } else {
      if (input === '2007') {
        playUnlock();
        onSolve('phone_2007_solved', {
          grantItem: 'stage_key',
          consumeItem: 'phone_battery',
          toast: 'SMS Confirmed: Routes 046 · 111 · 033 — Brass Stage Key dispensed!',
        });
      } else {
        playWrong();
        setMessage('Wrong PIN. Try the mobile launch year.');
        setInput('');
        setShaking(true);
        setTimeout(() => setShaking(false), 300);
      }
    }
  };

  if (solved) {
    return (
      <div className="space-y-4 py-4 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1E6B43]/25 text-[#4CC98B]">
          <Check className="h-6 w-6" />
        </div>
        <div className="mx-auto max-w-xs rounded border border-[#4CC98B]/40 bg-[#1B2B23] p-4 font-mono-tabular text-xs text-[#D3F5E4]">
          <p className="font-semibold">DISPATCH CONFIRMED</p>
          <p className="mt-1">Evening Board: 046 · 111 · 033</p>
          <p className="mt-1 opacity-80">Brass Stage Key issued.</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md bg-[#D99B3C] px-5 py-2 text-sm font-semibold text-[#17120D] hover:bg-[#E5AE58]"
        >
          Return to Room
        </button>
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center gap-4 ${shaking ? 'animate-shake' : ''}`}>
      {!powered ? (
        <div className="flex w-full items-center justify-between gap-4 rounded-md border border-[#E0BD86]/25 bg-[#120F0C] p-4">
          <div>
            <p className="text-sm font-medium text-[#F5EFE6]">Battery Missing</p>
            <p className="text-xs text-[#CBBBA6]">
              {hasBattery
                ? 'Insert your recovered Keypad Battery to power on.'
                : 'Check the botanical cabinet below the seedlings.'}
            </p>
          </div>
          <button
            type="button"
            disabled={!hasBattery}
            onClick={() => {
              playPhoneBoot();
              onSetFlag('phone_powered', 'Keypad phone powered on!');
            }}
            className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap ${
              hasBattery
                ? 'bg-[#D99B3C] text-[#17120D] hover:bg-[#E5AE58]'
                : 'bg-white/10 text-[#CBBBA6]/50 cursor-not-allowed'
            }`}
          >
            Fit Battery
          </button>
        </div>
      ) : null}

      {/* Classic Candybar Handset */}
      <div className="w-64 rounded-2xl border-2 border-[#3E4C5C] bg-[#222B36] p-4 shadow-xl">
        <div className="mb-3 h-24 rounded-md border border-black/40 bg-[#9AB093] p-2.5 font-mono-tabular text-[#172116] shadow-inner flex flex-col justify-between">
          {powered ? (
            <>
              <div className="flex justify-between text-[10px] opacity-80">
                <span>NAIROBI</span>
                <span>{step === 'pin' ? 'PIN' : 'USSD'}</span>
              </div>
              <p className="text-[11px] leading-tight font-medium">{message}</p>
              <p className="text-right text-lg font-bold tracking-wider min-h-[24px]">
                {step === 'pin' ? '•'.repeat(input.length) : input || '_'}
              </p>
            </>
          ) : (
            <div className="flex h-full items-center justify-center text-xs opacity-55">
              NO POWER
            </div>
          )}
        </div>

        <div className="mb-2 flex gap-2">
          <button
            type="button"
            disabled={!powered}
            onClick={handleSend}
            className="flex-1 rounded bg-[#1E6B43] py-2 text-xs font-semibold text-white hover:bg-[#248050] disabled:opacity-40 cursor-pointer"
          >
            Send
          </button>
          <button
            type="button"
            disabled={!powered}
            onClick={() => {
              playClick();
              setInput('');
            }}
            className="flex-1 rounded bg-[#3B4654] py-2 text-xs font-semibold text-white hover:bg-[#4B5868] disabled:opacity-40 cursor-pointer"
          >
            Clear
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map((k) => (
            <button
              key={k}
              type="button"
              disabled={!powered}
              onClick={() => pressKey(k)}
              className="rounded bg-[#34404E] py-2.5 font-mono-tabular text-sm font-semibold text-[#F5EFE6] shadow-sm transition-transform hover:bg-[#425163] active:scale-95 disabled:opacity-40 cursor-pointer"
            >
              {k}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const ROUTE_OPTIONS = ['014', '023', '033', '046', '058', '102', '111', '125'];

function SplitFlapPuzzle({ flags, onSolve, onClose }: PuzzleModalProps) {
  const solved = Boolean(flags.board_2007_solved);
  const [slots, setSlots] = useState<[number, number, number]>([0, 4, 1]);
  const [shaking, setShaking] = useState(false);

  const cycle = (idx: 0 | 1 | 2, delta: number) => {
    playFlapClack();
    setSlots((prev) => {
      const next: [number, number, number] = [...prev] as [number, number, number];
      next[idx] = (next[idx] + delta + ROUTE_OPTIONS.length) % ROUTE_OPTIONS.length;
      return next;
    });
  };

  const handleConfirm = () => {
    const r0 = ROUTE_OPTIONS[slots[0]];
    const r1 = ROUTE_OPTIONS[slots[1]];
    const r2 = ROUTE_OPTIONS[slots[2]];
    if (r0 === '046' && r1 === '111' && r2 === '033') {
      playUnlock();
      onSolve('board_2007_solved', {
        toast: 'Departure board synced (046 · 111 · 033) — shutter gate power unlocked!',
      });
    } else {
      playWrong();
      setShaking(true);
      setTimeout(() => setShaking(false), 300);
    }
  };

  if (solved) {
    return (
      <div className="space-y-4 py-4 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1E6B43]/25 text-[#4CC98B]">
          <Check className="h-6 w-6" />
        </div>
        <p className="text-sm text-[#D9CEBE]">
          Evening routes are set cleanly: <span className="font-mono-tabular font-semibold text-[#F5EFE6]">046 · 111 · 033</span>. The steel shutter lock is now powered.
        </p>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md bg-[#D99B3C] px-5 py-2 text-sm font-semibold text-[#17120D] hover:bg-[#E5AE58]"
        >
          Return to Room
        </button>
      </div>
    );
  }

  return (
    <div className={`space-y-5 ${shaking ? 'animate-shake' : ''}`}>
      <p className="text-sm leading-relaxed text-[#CBBBA6]">
        Flip the mechanical departure flaps to match the three active Nairobi routes from the matatu panel and dispatch SMS.
      </p>

      <div className="grid grid-cols-3 gap-3 rounded-md border border-[#E0BD86]/25 bg-[#120F0C] p-4">
        {(['Kawangware', 'Ngong', 'Eastlands'] as const).map((label, idx) => (
          <div key={label} className="flex flex-col items-center gap-2">
            <span className="text-[11px] text-[#CBBBA6]">{label}</span>
            <button
              type="button"
              onClick={() => cycle(idx as 0 | 1 | 2, 1)}
              aria-label={`Next route for ${label}`}
              className="flex h-8 w-full items-center justify-center rounded bg-[#2A221C] hover:bg-[#3A2F27]"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
            <div className="flex h-16 w-full items-center justify-center rounded border border-white/15 bg-[#0A0908] font-mono-tabular text-2xl font-semibold tracking-widest text-[#F5EFE6] shadow-inner">
              {ROUTE_OPTIONS[slots[idx]]}
            </div>
            <button
              type="button"
              onClick={() => cycle(idx as 0 | 1 | 2, -1)}
              aria-label={`Previous route for ${label}`}
              className="flex h-8 w-full items-center justify-center rounded bg-[#2A221C] hover:bg-[#3A2F27]"
            >
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="rounded-md border border-[#E0BD86]/25 px-4 py-2 text-sm text-[#D9CEBE] hover:bg-white/5"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleConfirm}
          className="rounded-md bg-[#D99B3C] px-5 py-2 text-sm font-semibold text-[#17120D] hover:bg-[#E5AE58]"
        >
          Sync Board
        </button>
      </div>
    </div>
  );
}

function ShutterExitPuzzle({ flags, inventory, onSolve, onClose }: PuzzleModalProps) {
  const boardReady = Boolean(flags.board_2007_solved);
  const hasKey = inventory.includes('stage_key');
  const [shaking, setShaking] = useState(false);

  const handleOpen = () => {
    if (boardReady && hasKey) {
      playUnlock();
      onSolve('room_2007_escaped', {
        consumeItem: 'stage_key',
        toast: 'Steel shutter raised — arriving at the Nairobi Terminus!',
        advanceRoom: true,
      });
    } else {
      playWrong();
      setShaking(true);
      setTimeout(() => setShaking(false), 300);
    }
  };

  return (
    <div className={`space-y-5 ${shaking ? 'animate-shake' : ''}`}>
      <p className="text-sm leading-relaxed text-[#CBBBA6]">
        The steel exit shutter requires two clearances before it will lift: the evening departure board must be synced, and the Brass Stage Key must be turned.
      </p>

      <div className="space-y-2.5 rounded-md border border-[#E0BD86]/25 bg-[#120F0C] p-4 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-[#CBBBA6]">Departure Board (046 · 111 · 033)</span>
          <span className={boardReady ? 'font-medium text-[#4CC98B]' : 'text-[#E5927C]'}>
            {boardReady ? 'Synced' : 'Pending'}
          </span>
        </div>
        <div className="flex items-center justify-between border-t border-white/10 pt-2.5">
          <span className="text-[#CBBBA6]">Brass Stage Key</span>
          <span className={hasKey ? 'font-medium text-[#4CC98B]' : 'text-[#E5927C]'}>
            {hasKey ? 'In tray' : 'Missing'}
          </span>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="rounded-md border border-[#E0BD86]/25 px-4 py-2 text-sm text-[#D9CEBE] hover:bg-white/5"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleOpen}
          className="rounded-md bg-[#D99B3C] px-5 py-2 text-sm font-semibold text-[#17120D] hover:bg-[#E5AE58]"
        >
          Turn Key & Raise Shutter
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ROOM 3: 2017–2019 SGR TERMINUS & MARATHON                                  */
/* -------------------------------------------------------------------------- */

const SGR_STATIONS = [
  { id: 'mtito', label: 'Mtito Andei', elev: '760 m' },
  { id: 'nairobi', label: 'Nairobi Terminus', elev: '1,795 m' },
  { id: 'mombasa', label: 'Mombasa Terminus', elev: '0 m · Coast' },
  { id: 'voi', label: 'Voi', elev: '560 m' },
];

const CORRECT_SGR_ORDER = ['mombasa', 'voi', 'mtito', 'nairobi'];

function SGRMapPuzzle({ flags, onSolve, onClose }: PuzzleModalProps) {
  const solved = Boolean(flags.sgr_map_2019_solved);
  const [picked, setPicked] = useState<string[]>([]);
  const [shaking, setShaking] = useState(false);

  const toggleStation = (id: string) => {
    playClick();
    if (picked.includes(id)) {
      setPicked((prev) => prev.filter((s) => s !== id));
    } else {
      setPicked((prev) => [...prev, id]);
    }
  };

  const handleConfirm = () => {
    const match =
      picked.length === CORRECT_SGR_ORDER.length &&
      picked.every((id, i) => id === CORRECT_SGR_ORDER[i]);

    if (match) {
      playUnlock();
      onSolve('sgr_map_2019_solved', {
        grantItem: 'nfc_card',
        toast: 'Corridor verified — desk drawer popped open with Boarding Card!',
      });
    } else {
      playWrong();
      setPicked([]);
      setShaking(true);
      setTimeout(() => setShaking(false), 300);
    }
  };

  if (solved) {
    return (
      <div className="space-y-4 py-4 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1E6B43]/25 text-[#4CC98B]">
          <Check className="h-6 w-6" />
        </div>
        <p className="text-sm text-[#D9CEBE]">
          Madaraka Express route confirmed: <strong className="text-[#F5EFE6]">Mombasa → Voi → Mtito Andei → Nairobi</strong>. You collected the Boarding Card from the unlocked drawer.
        </p>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md bg-[#D99B3C] px-5 py-2 text-sm font-semibold text-[#17120D] hover:bg-[#E5AE58]"
        >
          Return to Room
        </button>
      </div>
    );
  }

  return (
    <div className={`space-y-5 ${shaking ? 'animate-shake' : ''}`}>
      <p className="text-sm leading-relaxed text-[#CBBBA6]">
        Tap the four Madaraka Express stations in ascending order from the Indian Ocean coast up to the Nairobi highlands.
      </p>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {SGR_STATIONS.map((station) => {
          const orderIdx = picked.indexOf(station.id);
          const isPicked = orderIdx >= 0;
          return (
            <button
              key={station.id}
              type="button"
              onClick={() => toggleStation(station.id)}
              className={`flex items-center justify-between rounded-md border px-4 py-3 text-left transition-colors cursor-pointer ${
                isPicked
                  ? 'border-[#D99B3C] bg-[#D99B3C]/15 text-[#F5EFE6]'
                  : 'border-[#E0BD86]/20 bg-[#120F0C] text-[#D9CEBE] hover:border-[#E0BD86]/50'
              }`}
            >
              <div>
                <p className="text-sm font-medium">{station.label}</p>
                <p className="font-mono-tabular text-[11px] opacity-70">
                  {station.elev}
                </p>
              </div>
              {isPicked ? (
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#D99B3C] font-mono-tabular text-xs font-bold text-[#17120D]">
                  {orderIdx + 1}
                </span>
              ) : (
                <ChevronRight className="h-4 w-4 opacity-40" />
              )}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={() => setPicked([])}
          className="text-xs text-[#CBBBA6] hover:text-[#F5EFE6]"
        >
          Reset order
        </button>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-[#E0BD86]/25 px-4 py-2 text-sm text-[#D9CEBE] hover:bg-white/5"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={picked.length < 4}
            onClick={handleConfirm}
            className="rounded-md bg-[#D99B3C] px-5 py-2 text-sm font-semibold text-[#17120D] hover:bg-[#E5AE58] disabled:opacity-40"
          >
            Verify Corridor
          </button>
        </div>
      </div>
    </div>
  );
}

function PaceClockPuzzle({ flags, onSolve, onClose }: PuzzleModalProps) {
  const solved = Boolean(flags.pace_clock_2019_solved);
  const [hr, setHr] = useState(2);
  const [min, setMin] = useState(0);
  const [sec, setSec] = useState(0);
  const [shaking, setShaking] = useState(false);

  const nudge = (unit: 'h' | 'm' | 's', delta: number) => {
    playClick();
    if (unit === 'h') setHr((v) => (v + delta + 10) % 10);
    if (unit === 'm') setMin((v) => (v + delta + 60) % 60);
    if (unit === 's') setSec((v) => (v + delta + 60) % 60);
  };

  const handleLock = () => {
    if (hr === 1 && min === 59 && sec === 40) {
      playStadiumChime();
      onSolve('pace_clock_2019_solved', {
        toast: 'Clock locked at 01:59:40 — exit turnstile energized!',
      });
    } else {
      playWrong();
      setShaking(true);
      setTimeout(() => setShaking(false), 300);
    }
  };

  if (solved) {
    return (
      <div className="space-y-4 py-4 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1E6B43]/25 text-[#4CC98B]">
          <Check className="h-6 w-6" />
        </div>
        <p className="text-sm text-[#D9CEBE]">
          The pillar chronograph glows at <span className="font-mono-tabular font-semibold text-[#F5EFE6]">01 : 59 : 40</span>. No human is limited.
        </p>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md bg-[#D99B3C] px-5 py-2 text-sm font-semibold text-[#17120D] hover:bg-[#E5AE58]"
        >
          Return to Room
        </button>
      </div>
    );
  }

  return (
    <div className={`space-y-5 ${shaking ? 'animate-shake' : ''}`}>
      <p className="text-sm leading-relaxed text-[#CBBBA6]">
        Set the marathon pace clock to the exact historic October 12, 2019 finish time shown on the runner poster below it.
      </p>

      <div className="grid grid-cols-3 gap-3 rounded-md border border-[#E0BD86]/25 bg-[#120F0C] p-5">
        {[
          { label: 'Hours', unit: 'h' as const, val: hr, step: 1 },
          { label: 'Minutes', unit: 'm' as const, val: min, step: 1 },
          { label: 'Seconds', unit: 's' as const, val: sec, step: 5 },
        ].map((item) => (
          <div key={item.label} className="flex flex-col items-center gap-2">
            <span className="text-[11px] text-[#CBBBA6]">{item.label}</span>
            <button
              type="button"
              onClick={() => nudge(item.unit, item.step)}
              aria-label={`Increase ${item.label}`}
              className="flex h-8 w-full items-center justify-center rounded bg-[#2A221C] hover:bg-[#3A2F27]"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
            <div className="flex h-16 w-full items-center justify-center rounded border border-white/15 bg-[#0A0908] font-mono-tabular text-3xl font-semibold text-[#F5EFE6]">
              {String(item.val).padStart(2, '0')}
            </div>
            <button
              type="button"
              onClick={() => nudge(item.unit, -item.step)}
              aria-label={`Decrease ${item.label}`}
              className="flex h-8 w-full items-center justify-center rounded bg-[#2A221C] hover:bg-[#3A2F27]"
            >
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      <p className="text-center text-xs text-[#CBBBA6]/80">
        Tip: Seconds adjust in steps of 5.
      </p>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="rounded-md border border-[#E0BD86]/25 px-4 py-2 text-sm text-[#D9CEBE] hover:bg-white/5"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleLock}
          className="rounded-md bg-[#D99B3C] px-5 py-2 text-sm font-semibold text-[#17120D] hover:bg-[#E5AE58]"
        >
          Set Pace Time
        </button>
      </div>
    </div>
  );
}

function TurnstilePuzzle({
  flags,
  inventory,
  onSolve,
  onSetFlag,
  onClose,
}: PuzzleModalProps) {
  const clockReady = Boolean(flags.pace_clock_2019_solved);
  const cardTapped = Boolean(flags.nfc_tapped);
  const hasCard = inventory.includes('nfc_card');
  const [digits, setDigits] = useState([2, 0, 1, 0]);
  const [shaking, setShaking] = useState(false);

  const nudge = (idx: number, delta: number) => {
    playClick();
    setDigits((prev) => {
      const next = [...prev];
      next[idx] = (next[idx] + delta + 10) % 10;
      return next;
    });
  };

  const handleDepart = () => {
    if (clockReady && cardTapped && digits.join('') === '2017') {
      playUnlock();
      onSolve('room_2019_escaped', {
        consumeItem: 'nfc_card',
        toast: 'Departure lever engaged — you escaped Nairobi Dispatch!',
        advanceRoom: true,
      });
    } else {
      playWrong();
      setShaking(true);
      setTimeout(() => setShaking(false), 300);
    }
  };

  return (
    <div className={`space-y-4 ${shaking ? 'animate-shake' : ''}`}>
      <p className="text-sm leading-relaxed text-[#CBBBA6]">
        Complete all three clearances to slide open the glass platform doors into the Nairobi sunset.
      </p>

      <div className="space-y-2 rounded-md border border-[#E0BD86]/25 bg-[#120F0C] p-4 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-[#CBBBA6]">1. Pace Clock (01:59:40)</span>
          <span className={clockReady ? 'font-medium text-[#4CC98B]' : 'text-[#E5927C]'}>
            {clockReady ? 'Energized' : 'Pending'}
          </span>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-2.5">
          <span className="text-[#CBBBA6]">2. NFC Boarding Card</span>
          {cardTapped ? (
            <span className="font-medium text-[#4CC98B]">Verified</span>
          ) : (
            <button
              type="button"
              disabled={!hasCard}
              onClick={() => {
                playPickup();
                onSetFlag('nfc_tapped', 'Boarding Card tapped on turnstile.');
              }}
              className={`rounded px-3 py-1 text-xs font-semibold ${
                hasCard
                  ? 'bg-[#D99B3C] text-[#17120D] hover:bg-[#E5AE58]'
                  : 'bg-white/10 text-[#CBBBA6]/50 cursor-not-allowed'
              }`}
            >
              {hasCard ? 'Tap Card' : 'Missing'}
            </button>
          )}
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs text-[#CBBBA6]">
          3. Enter Madaraka Express inaugural year (May 31 plaque in desk drawer)
        </p>
        <NumericTumblers digits={digits} onNudge={nudge} labels={['Y', 'Y', 'Y', 'Y']} />
      </div>

      <div className="flex justify-end gap-3 pt-1">
        <button
          type="button"
          onClick={onClose}
          className="rounded-md border border-[#E0BD86]/25 px-4 py-2 text-sm text-[#D9CEBE] hover:bg-white/5"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleDepart}
          className="rounded-md bg-[#D99B3C] px-5 py-2 text-sm font-semibold text-[#17120D] hover:bg-[#E5AE58]"
        >
          Pull Departure Lever
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SHARED NUMERIC TUMBLERS                                                    */
/* -------------------------------------------------------------------------- */

function NumericTumblers({
  digits,
  onNudge,
  labels,
}: {
  digits: number[];
  onNudge: (idx: number, delta: number) => void;
  labels?: string[];
}) {
  return (
    <div className="grid grid-cols-4 gap-3 rounded-md border border-[#E0BD86]/25 bg-[#120F0C] p-4">
      {digits.map((digit, idx) => (
        <div key={idx} className="flex flex-col items-center gap-1.5">
          {labels && (
            <span className="font-mono-tabular text-[11px] text-[#CBBBA6]/70">
              {labels[idx]}
            </span>
          )}
          <button
            type="button"
            onClick={() => onNudge(idx, 1)}
            aria-label={`Increase digit ${idx + 1}`}
            className="flex h-8 w-full items-center justify-center rounded bg-[#2A221C] hover:bg-[#3A2F27] cursor-pointer"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
          <div className="flex h-14 w-full items-center justify-center rounded border border-[#E0BD86]/25 bg-[#0A0908] font-mono-tabular text-2xl font-semibold text-[#E5B15A]">
            {digit}
          </div>
          <button
            type="button"
            onClick={() => onNudge(idx, -1)}
            aria-label={`Decrease digit ${idx + 1}`}
            className="flex h-8 w-full items-center justify-center rounded bg-[#2A221C] hover:bg-[#3A2F27] cursor-pointer"
          >
            <ArrowDown className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
