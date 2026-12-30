export type Language = 'ar' | 'en';

export type RealmId = 'harry-potter' | 'game-of-thrones' | 'lord-of-the-rings';

export type LikertValue = 'strongly-agree' | 'agree' | 'maybe' | 'unlikely' | 'disagree';

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface LikertOption {
  id: LikertValue;
  label: LocalizedText;
  multiplier: number; // +2, +1, 0, -1, -2
}

export interface HouseProfile {
  id: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  motto: LocalizedText;
  description: LocalizedText;
  traits: LocalizedText[];
  elementOrSeat: LocalizedText;
  accentColor: string;
  secondaryColor: string;
  crestImage: string;
  crestStyle: 'banner' | 'transparent' | 'light-emblem';
  crestScale?: number;
  crestInvert?: boolean;
  crestKind:
    | 'gryffindor'
    | 'slytherin'
    | 'ravenclaw'
    | 'hufflepuff'
    | 'stark'
    | 'lannister'
    | 'targaryen'
    | 'baratheon'
    | 'martell'
    | 'tyrell'
    | 'velaryon'
    | 'greyjoy'
    | 'tully'
    | 'arryn'
    | 'bolton'
    | 'hightower'
    | 'men'
    | 'elves'
    | 'dwarves'
    | 'orcs'
    | 'istari'
    | 'hobbits';
}

export interface QuizQuestion {
  id: string;
  prompt: LocalizedText;
  /** Positive weights signal alignment with a house; negative weights signal contrast. */
  weights: Record<string, number>;
}

export interface RealmData {
  id: RealmId;
  title: LocalizedText;
  englishBrand: string;
  shortLabel: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  resultHeading: LocalizedText;
  imagePath: string;
  imagePosition?: string;
  accentHex: string;
  glowRgba: string;
  houses: HouseProfile[];
  questions: QuizQuestion[];
}

export interface ScoreBreakdownItem {
  houseId: string;
  rawScore: number;
  percentage: number; // 0-100 independent psychological alignment score
}

export interface QuizOutcome {
  realmId: RealmId;
  winnerId: string;
  breakdown: ScoreBreakdownItem[];
  answeredCount: number;
}

export interface QuizResultRecord {
  id: string;
  realmId: RealmId;
  houseId: string;
  percentage: number;
  timestamp: number;
}
