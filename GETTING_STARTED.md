# Getting Started with OnePieceDraw

## ✅ Installation Complete!

All dependencies have been installed successfully. The app is ready to run.

## 🚀 Quick Start

### 1. Start the Development Server

```bash
npm start
```

This will start the Expo development server. You'll see a QR code in your terminal.

### 2. Run on Your Device

**Option A: Expo Go (Easiest)**
- Install "Expo Go" app from App Store (iOS) or Play Store (Android)
- Scan the QR code with your camera (iOS) or Expo Go app (Android)

**Option B: iOS Simulator** (Mac only)
```bash
npm run ios
```

**Option C: Android Emulator**
```bash
npm run android
```

## 🔑 First-Time Setup

1. **Get Your Free Gemini API Key**:
   - Visit: https://aistudio.google.com/app/apikey
   - Sign in with your Google account
   - Click "Create API Key"
   - Copy the key (starts with "AIza...")

2. **Enter API Key in App**:
   - Open the app
   - Tap the Settings button (⚙️) on the Home screen
   - Paste your API key
   - Tap "Save API Key"

3. **Start Drawing**!
   - Browse the 15 famous paintings
   - Pick any piece to draw
   - Upload or photograph your drawing
   - Get AI-powered feedback instantly

## 📱 App Structure

### Home Tab
- View today's suggested piece
- Browse all available pieces from any painting
- Quick access to Settings

### Gallery Tab
- See your progress on each painting
- View completed pieces in a grid
- Track completion percentage

### Achievements Tab
- Total pieces completed
- Current drawing streak
- Completed paintings (milestones)

## 🎨 How It Works

1. **Pick a Piece**: Choose any grid piece from any of the 15 famous paintings
2. **Draw It**: Recreate the piece by hand on paper or digitally
3. **Upload**: Take a photo or upload your drawing
4. **Get Feedback**: Gemini Vision AI compares your drawing to the original and gives:
   - A score from 1-10
   - Specific constructive feedback
   - Tips for improvement
5. **Build Your Gallery**: Completed pieces appear in your gallery
6. **Unlock Milestones**: Complete all pieces of a painting for an achievement

## 🖼 Included Paintings

- The Starry Night (Van Gogh) - 4×4 grid
- Mona Lisa (da Vinci) - 4×4 grid
- Girl with a Pearl Earring (Vermeer) - 4×4 grid
- The Great Wave off Kanagawa (Hokusai) - 4×4 grid
- The Scream (Munch) - 4×4 grid
- The Birth of Venus (Botticelli) - 4×4 grid
- The Last Supper (da Vinci) - 6×6 grid
- The Creation of Adam (Michelangelo) - 6×6 grid
- Guernica (Picasso) - 6×6 grid
- The Persistence of Memory (Dalí) - 4×4 grid
- The Night Watch (Rembrandt) - 6×6 grid
- The Kiss (Klimt) - 4×4 grid
- American Gothic (Wood) - 4×4 grid
- Sunflowers (Van Gogh) - 4×4 grid
- Water Lilies (Monet) - 4×4 grid

## 🛠 Tech Stack

- **React Native + Expo** (SDK 51)
- **Expo Router** for navigation
- **NativeWind** (Tailwind CSS)
- **Zustand** for state management
- **AsyncStorage** for local persistence
- **Gemini 1.5 Flash** for AI feedback
- **Wikimedia Commons** for painting images

## 📝 Tips for Best Results

1. **Good Lighting**: Take photos in bright, even lighting
2. **Clear Background**: Use a plain background for your drawing
3. **Square Crop**: The app will crop to square, so frame accordingly
4. **Practice Daily**: Build a streak by drawing one piece per day
5. **Start Simple**: Begin with 4×4 grid paintings before tackling 6×6

## 🔒 Privacy

- All data stored locally on your device
- No account required
- No backend server
- Images only sent to Gemini API for assessment (using your own API key)

## 🐛 Troubleshooting

**"API Key Required" Error**
- Go to Settings and enter your Gemini API key
- Make sure you copied the entire key (starts with "AIza...")

**Image Upload Not Working**
- Grant camera/photo library permissions when prompted
- Check your device settings if permissions were denied

**Original Piece Not Loading**
- Ensure you have internet connection
- Images are downloaded from Wikimedia Commons

**App Won't Start**
- Try: `npm start -- --clear`
- Or delete `node_modules` and run `npm install` again

## 📚 Next Steps

- Explore the codebase in `/app` and `/src`
- Customize paintings in `src/data/paintings.ts`
- Adjust grid sizes (4×4 or 6×6) per painting
- Add more paintings from Wikimedia Commons

## 🎯 Future Enhancements (Phase 6)

- Daily streak tracking with notifications
- Onboarding tutorial for new users
- Smooth animations with Reanimated 3
- Social sharing of completed paintings
- Custom painting uploads

---

**Ready to start your artistic journey? Run `npm start` and begin drawing! 🎨**
