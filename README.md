# OnePieceDraw – Daily Drawing Growth App

A React Native mobile app where users improve their drawing skills by recreating individual pieces from famous paintings, with AI-powered feedback.

## 🎨 Concept

- Famous paintings are divided into grid pieces (4×4 or 6×6)
- Users pick any available piece to draw
- Upload or photograph their drawing
- Get AI feedback via Google Gemini Vision (score + constructive critique)
- Completed pieces appear in their personal gallery
- Complete all pieces of a painting to unlock a milestone achievement

## 🛠 Tech Stack

- **Framework**: React Native + Expo (SDK 51+)
- **Navigation**: Expo Router (file-based routing)
- **UI**: NativeWind (Tailwind CSS for React Native)
- **State**: Zustand
- **Storage**: AsyncStorage + expo-file-system (local only)
- **AI**: Google Gemini 1.5 Flash Vision API (free tier)
- **Paintings**: Wikimedia Commons (public domain)

## 📦 Installation

```bash
# Install dependencies
npm install

# Start the development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

## 🔑 Setup

1. **Get a Gemini API Key** (free):
   - Visit: https://aistudio.google.com/app/apikey
   - Sign in with Google
   - Create API key
   - Enter it in the app's Settings screen

2. **First Launch**:
   - The app will prompt you to enter your API key
   - Browse available paintings and pieces
   - Start drawing!

## 📁 Project Structure

```
OnePieceDraw/
├── app/                    # Expo Router screens
│   ├── (tabs)/
│   │   ├── index.tsx       # Home / Daily piece picker
│   │   ├── gallery.tsx     # Gallery view
│   │   └── achievements.tsx
│   ├── challenge/[pieceId].tsx
│   ├── feedback/[pieceId].tsx
│   └── settings.tsx
├── src/
│   ├── data/paintings.ts   # Seed data (15 famous paintings)
│   ├── services/geminiAssess.ts
│   ├── store/useAppStore.ts
│   ├── types/index.ts
│   └── utils/slicePainting.ts
├── assets/
└── app.json
```

## 🎯 Features

### Phase 1-3 (Core)
- ✅ Tab navigation (Home, Gallery, Achievements)
- ✅ 15 pre-seeded famous paintings from Wikimedia
- ✅ Piece selection and drawing challenge screen
- ✅ Image upload via camera or gallery
- ✅ AI assessment with Gemini Vision
- ✅ Feedback screen with score and comparison

### Phase 4-5 (Gallery & Milestones)
- ✅ Gallery view showing painting progress
- ✅ Milestone detection when painting is complete
- ✅ Achievements screen with stats

### Phase 6 (Polish) - Future
- ⏳ Daily streak tracking
- ⏳ Onboarding flow
- ⏳ Smooth animations (Reanimated 3)

## 🖼 Paintings Included

1. The Starry Night – Van Gogh
2. Mona Lisa – Leonardo da Vinci
3. Girl with a Pearl Earring – Vermeer
4. The Great Wave off Kanagawa – Hokusai
5. The Scream – Edvard Munch
6. The Birth of Venus – Botticelli
7. The Last Supper – Leonardo da Vinci
8. The Creation of Adam – Michelangelo
9. Guernica – Picasso
10. The Persistence of Memory – Dalí
11. The Night Watch – Rembrandt
12. The Kiss – Gustav Klimt
13. American Gothic – Grant Wood
14. Sunflowers – Van Gogh
15. Water Lilies – Claude Monet

## 🔒 Privacy

- All data stored locally on device
- No backend server
- User provides their own Gemini API key
- Images never uploaded except to Gemini API for assessment

## 📝 License

MIT

## 🚀 Next Steps

After running `npm install`, you can:
1. Test on Expo Go: `npm start` → scan QR code
2. Build for production: `eas build`
3. Customize paintings in `src/data/paintings.ts`
4. Adjust grid sizes (4×4 or 6×6) per painting
