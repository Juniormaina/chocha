export type GameScreen = 'TITLE_MENU' | 'PLAYING' | 'VICTORY';

export type GameMode = 'timed' | 'relaxed';

export type RoomId = 'room_1963' | 'room_2007' | 'room_2019';

export type ItemId =
  | 'flag_seal'
  | 'vault_key'
  | 'phone_battery'
  | 'stage_key'
  | 'nfc_card';

export type ArtifactId =
  | 'calendar_1963'
  | 'map_1963'
  | 'papers_1963'
  | 'banner_1963'
  | 'seedlings_2007'
  | 'leaf_print_2007'
  | 'matatu_panel_2007'
  | 'receipt_2007'
  | 'runner_poster_2019'
  | 'drawer_2019';

export type PuzzleId =
  | 'radio_1963'
  | 'chest_1963'
  | 'vault_1963'
  | 'cabinet_2007'
  | 'phone_2007'
  | 'board_2007'
  | 'shutter_2007'
  | 'sgr_map_2019'
  | 'pace_clock_2019'
  | 'turnstile_2019';

export interface InventoryItem {
  id: ItemId;
  name: string;
  shortNote: string;
  roomId: RoomId;
}

export interface Hotspot {
  id: string;
  label: string;
  left: number; // percentage 0..100
  top: number;
  width: number;
  height: number;
  kind: 'artifact' | 'puzzle' | 'exit';
  artifactId?: ArtifactId;
  puzzleId?: PuzzleId;
  solvedWhenFlag?: string;
}

export interface HintStep {
  flagMissing?: string; // show this hint if this flag is not yet set
  title: string;
  body: string;
}

export interface RoomDefinition {
  id: RoomId;
  order: number;
  era: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  introNote: string;
  hotspots: Hotspot[];
  hints: HintStep[];
  historySummary: {
    year: string;
    heading: string;
    fact: string;
  };
}

export interface ArtifactDefinition {
  id: ArtifactId;
  title: string;
  era: string;
  sourceLabel: string;
  paragraphs: string[];
  highlightCode?: string;
  highlightLabel?: string;
  theme: 'parchment' | 'blueprint' | 'poster' | 'receipt';
}

export interface SaveData {
  screen: GameScreen;
  mode: GameMode;
  currentRoomId: RoomId;
  unlockedRooms: RoomId[];
  inventory: ItemId[];
  usedItems: ItemId[];
  flags: Record<string, boolean>;
  elapsedSeconds: number;
  hintsUsed: number;
  bestTimedSeconds: number | null;
}

export const TIMED_LIMIT_SECONDS = 20 * 60; // 20 minutes
