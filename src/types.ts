export interface TimelineMilestone {
  title: string;
  type: 'language' | 'project' | 'framework' | 'current';
  description: string;
  tech: string;
  date: string;
}

export interface ProjectDetail {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  systemFlow: string;
}

export interface ProblemCase {
  id: string;
  title: string;
  challenge: string;
  investigation: string;
  solution: string;
  takeaway: string;
}

// Game State Types for Chess Card Simulator
export interface ChessPiece {
  id: string;
  type: 'pawn' | 'knight' | 'bishop' | 'rook' | 'queen' | 'king';
  color: 'white' | 'black';
  row: number;
  col: number;
  hp: number;
  maxHp: number;
  atk: number;
}

export interface ChessCard {
  id: string;
  title: string;
  type: 'attack' | 'defense' | 'special';
  description: string;
  cost: number;
  effect: (target: ChessPiece, self: ChessPiece) => { hpDiff: number; state: string };
}

// Rainbow Holdem Simulator Types
export interface RainbowHoldemState {
  playerChips: number;
  aiChips: number;
  pot: number;
  playerHand: number[]; // numbers 1-10
  aiHand: number[];     // numbers 1-10
  communityCards: number[]; // up to 4 cards, index matches progression
  revealedCommunityCount: number;
  bettingRound: number; // 0 to 4
  currentTurn: 'player' | 'ai' | 'showdown';
  gameState: 'login' | 'lobby' | 'playing' | 'over';
  lastAction: string;
  playerRevealedIndex: number;
}

// Omok & Alkkagi Game Types
export interface OmokStone {
  row: number;
  col: number;
  color: 'black' | 'white';
}

export interface AlkkagiStone {
  id: string;
  color: 'black' | 'white';
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  isAlive: boolean;
  isTargeted?: boolean;
}
