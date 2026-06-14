# Quick Reference - OnePieceDraw

## 🚀 Commands

```bash
# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android  
npm run android

# Clear cache and restart
npm start -- --clear
```

## 🔑 First-Time Setup

1. Get Gemini API key: https://aistudio.google.com/app/apikey
2. Open app → tap Settings (⚙️)
3. Paste API key → Save

## 📂 Key Files

| File | Purpose |
|------|---------|
| `app/(tabs)/index.tsx` | Home screen - piece picker |
| `app/(tabs)/gallery.tsx` | Gallery view |
| `app/(tabs)/achievements.tsx` | Stats & milestones |
| `app/challenge/[pieceId].tsx` | Drawing challenge |
| `app/feedback/[pieceId].tsx` | AI feedback display |
| `app/settings.tsx` | API key settings |
| `src/data/paintings.ts` | 15 paintings seed data |
| `src/services/geminiAssess.ts` | Gemini API integration |
| `src/store/useAppStore.ts` | Global state (Zustand) |
| `src/utils/slicePainting.ts` | Image cropping |

## 🎨 Customization

### Add More Paintings
Edit `src/data/paintings.ts`:
```typescript
{
  id: 'unique-id',
  title: 'Painting Name',
  artist: 'Artist Name',
  year: '1900',
  wikimediaUrl: 'https://upload.wikimedia.org/...',
  gridSize: 4, // or 6
  pieces: []
}
```

### Change Grid Size
In `paintings.ts`, set `gridSize: 4` (16 pieces) or `gridSize: 6` (36 pieces)

### Modify Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: "#6366f1",    // Indigo
  secondary: "#8b5cf6",  // Purple
  accent: "#ec4899",     // Pink
}
```

## 🔧 Troubleshooting

**TypeScript errors in IDE?**
- Normal before first run
- Will resolve when dev server starts

**"Cannot find module" errors?**
- Run: `npm install`
- Clear cache: `npm start -- --clear`

**API key not saving?**
- Check Settings screen
- Verify key starts with "AIza..."

**Images not loading?**
- Check internet connection
- Wikimedia Commons must be accessible

**App won't build?**
- Delete `node_modules`
- Run `npm install` again
- Try `npm start -- --clear`

## 📱 Testing Flow

1. ✅ Start app → see Home screen
2. ✅ Browse paintings list
3. ✅ Tap a piece → Challenge screen
4. ✅ Upload/take photo
5. ✅ Submit → AI feedback (needs API key)
6. ✅ Check Gallery → see progress
7. ✅ Complete painting → Milestone!

## 🎯 State Management

```typescript
// Access store
import { useAppStore } from '@/store/useAppStore';

const { paintings, userStats, geminiApiKey } = useAppStore();

// Update piece
useAppStore.getState().completePiece(paintingId, pieceId, imageUri, score, feedback);

// Set API key
useAppStore.getState().setGeminiApiKey(key);
```

## 🖼 Image Processing

```typescript
// Slice a painting piece
import { slicePaintingPiece } from '@/utils/slicePainting';

const pieceUri = await slicePaintingPiece(
  wikimediaUrl,
  gridSize,
  row,
  col
);
```

## 🤖 AI Assessment

```typescript
import { assessDrawing } from '@/services/geminiAssess';

const result = await assessDrawing(
  apiKey,
  originalImageUri,
  userDrawingUri
);
// Returns: { score: number, feedback: string }
```

## 📊 Data Structure

```typescript
Painting {
  id: string
  title: string
  artist: string
  year?: string
  wikimediaUrl: string
  gridSize: number (4 or 6)
  pieces: Piece[]
}

Piece {
  id: string
  row: number
  col: number
  status: 'locked' | 'available' | 'completed'
  userImageUri?: string
  originalImageUri?: string
  score?: number
  feedback?: string
}
```

## 🎨 UI Components

All screens use **NativeWind** (Tailwind CSS):
```tsx
<View className="flex-1 bg-gray-50">
  <Text className="text-2xl font-bold text-gray-900">
    Title
  </Text>
  <TouchableOpacity className="bg-primary rounded-xl py-4">
    <Text className="text-white font-bold">Button</Text>
  </TouchableOpacity>
</View>
```

## 📦 Dependencies

- `expo` ~51.0.0
- `expo-router` ~3.5.0
- `react-native` 0.74.0
- `zustand` ^4.5.0
- `nativewind` ^4.0.0
- `expo-image-picker` ~15.0.0
- `expo-file-system` ~17.0.0
- `expo-image-manipulator` ~12.0.0
- `@react-native-async-storage/async-storage` 1.23.0

## 🔗 Useful Links

- Expo Docs: https://docs.expo.dev/
- Gemini API: https://ai.google.dev/gemini-api/docs
- NativeWind: https://www.nativewind.dev/
- Wikimedia: https://commons.wikimedia.org/

---

**Ready to code? Run `npm start` and start building! 🎨**
