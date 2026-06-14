import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState, Painting, Piece } from '../types';
import { seedPaintings } from '../data/paintings';

const STORAGE_KEY = '@onepiecedraw_state';

export const useAppStore = create<AppState>((set, get) => ({
  paintings: [],
  userStats: {
    totalPiecesCompleted: 0,
    milestonesAchieved: [],
    streakDays: 0,
  },
  geminiApiKey: '',

  setPaintings: (paintings) => {
    set({ paintings });
    saveState(get());
  },

  updatePiece: (paintingId, pieceId, updates) => {
    set((state) => ({
      paintings: state.paintings.map((painting) =>
        painting.id === paintingId
          ? {
              ...painting,
              pieces: painting.pieces.map((piece) =>
                piece.id === pieceId ? { ...piece, ...updates } : piece
              ),
            }
          : painting
      ),
    }));
    saveState(get());
  },

  completePiece: (paintingId, pieceId, userImageUri, score, feedback) => {
    set((state) => {
      const newPaintings = state.paintings.map((painting) =>
        painting.id === paintingId
          ? {
              ...painting,
              pieces: painting.pieces.map((piece) =>
                piece.id === pieceId
                  ? { ...piece, status: 'completed' as const, userImageUri, score, feedback }
                  : piece
              ),
            }
          : painting
      );

      return {
        paintings: newPaintings,
        userStats: {
          ...state.userStats,
          totalPiecesCompleted: state.userStats.totalPiecesCompleted + 1,
          lastDrawingDate: new Date().toISOString(),
        },
      };
    });
    
    get().checkAndAddMilestone(paintingId);
    saveState(get());
  },

  setGeminiApiKey: (key) => {
    set({ geminiApiKey: key });
    AsyncStorage.setItem('@onepiecedraw_gemini_key', key);
  },

  getAvailablePieces: () => {
    const state = get();
    const result: Array<Piece & { painting: Painting }> = [];
    
    state.paintings.forEach((painting) => {
      painting.pieces.forEach((piece) => {
        if (piece.status === 'available') {
          result.push({ ...piece, painting });
        }
      });
    });
    
    return result;
  },

  checkAndAddMilestone: (paintingId) => {
    const state = get();
    const painting = state.paintings.find((p) => p.id === paintingId);
    
    if (!painting) return;
    
    const allCompleted = painting.pieces.every((piece) => piece.status === 'completed');
    const alreadyAchieved = state.userStats.milestonesAchieved.some(
      (m) => m.paintingId === paintingId
    );
    
    if (allCompleted && !alreadyAchieved) {
      set((state) => ({
        userStats: {
          ...state.userStats,
          milestonesAchieved: [
            ...state.userStats.milestonesAchieved,
            {
              paintingId: painting.id,
              title: painting.title,
              artist: painting.artist,
              date: new Date().toISOString(),
            },
          ],
        },
      }));
      saveState(get());
    }
  },
}));

async function saveState(state: AppState) {
  try {
    const { paintings, userStats } = state;
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ paintings, userStats }));
  } catch (error) {
    console.error('Failed to save state:', error);
  }
}

export async function loadState() {
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    const geminiKey = await AsyncStorage.getItem('@onepiecedraw_gemini_key');
    
    if (stored) {
      const { paintings, userStats } = JSON.parse(stored);
      useAppStore.setState({ 
        paintings, 
        userStats,
        geminiApiKey: geminiKey || '',
      });
    } else {
      useAppStore.setState({ 
        paintings: seedPaintings(),
        geminiApiKey: geminiKey || '',
      });
    }
  } catch (error) {
    console.error('Failed to load state:', error);
    useAppStore.setState({ paintings: seedPaintings() });
  }
}
