export interface Piece {
  id: string;
  row: number;
  col: number;
  status: 'locked' | 'available' | 'completed';
  userImageUri?: string;
  originalImageUri?: string;
  score?: number;
  feedback?: string;
}

export interface Painting {
  id: string;
  title: string;
  artist: string;
  year?: string;
  wikimediaUrl: string;
  gridSize: number;
  pieces: Piece[];
}

export interface Milestone {
  paintingId: string;
  title: string;
  artist: string;
  date: string;
}

export interface UserStats {
  totalPiecesCompleted: number;
  milestonesAchieved: Milestone[];
  streakDays: number;
  lastDrawingDate?: string;
}

export interface AppState {
  paintings: Painting[];
  userStats: UserStats;
  geminiApiKey: string;
  
  setPaintings: (paintings: Painting[]) => void;
  updatePiece: (paintingId: string, pieceId: string, updates: Partial<Piece>) => void;
  completePiece: (paintingId: string, pieceId: string, userImageUri: string, score: number, feedback: string) => void;
  setGeminiApiKey: (key: string) => void;
  getAvailablePieces: () => Array<Piece & { painting: Painting }>;
  checkAndAddMilestone: (paintingId: string) => void;
}
