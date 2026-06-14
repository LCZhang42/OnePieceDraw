# OnePieceDraw - Web Demo

A standalone web version of OnePieceDraw for quick testing before deploying to mobile.

## 🚀 Quick Start

### Option 1: Open Directly
Simply open `index.html` in your web browser:
```bash
# Windows
start index.html

# Or just double-click index.html
```

### Option 2: Local Server (Recommended)
For better testing with image uploads:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve

# Using PHP
php -S localhost:8000
```

Then visit: http://localhost:8000

## ✨ Features

### Fully Functional
- ✅ Browse 5 famous paintings
- ✅ Select pieces to draw
- ✅ Upload your drawings
- ✅ **Real Gemini AI feedback** (requires API key)
- ✅ Gallery with progress tracking
- ✅ Achievements & stats
- ✅ Local storage persistence

### How to Use

1. **Get API Key** (Optional for testing UI, required for AI feedback)
   - Visit: https://aistudio.google.com/app/apikey
   - Create a free API key
   - Go to Settings tab → paste key → Save

2. **Browse Paintings**
   - Home tab shows available pieces
   - Click any piece to start drawing challenge

3. **Upload Drawing**
   - Click "Upload Image" 
   - Select your drawing photo
   - Submit for AI feedback

4. **View Progress**
   - Gallery tab shows completion status
   - Achievements tab tracks stats

## 🎨 Included Paintings

1. The Starry Night - Van Gogh (4×4)
2. Mona Lisa - da Vinci (4×4)
3. Girl with a Pearl Earring - Vermeer (4×4)
4. The Great Wave off Kanagawa - Hokusai (4×4)
5. The Scream - Munch (4×4)

## 🔧 Technical Details

- **Pure HTML/CSS/JavaScript** - No build step required
- **Tailwind CSS** via CDN
- **LocalStorage** for state persistence
- **Gemini 1.5 Flash API** for real AI feedback
- **Responsive design** - works on desktop & mobile browsers

## 📝 Testing Checklist

- [ ] Open web page successfully
- [ ] Navigate between tabs
- [ ] View paintings and pieces
- [ ] Upload image file
- [ ] Enter API key in Settings
- [ ] Submit drawing and get AI feedback
- [ ] See piece marked as completed in Gallery
- [ ] Check stats in Achievements

## 🆚 Web vs Mobile App

| Feature | Web Demo | Mobile App |
|---------|----------|------------|
| Browse paintings | ✅ | ✅ |
| Upload drawings | ✅ (file picker) | ✅ (camera + gallery) |
| AI feedback | ✅ | ✅ |
| Progress tracking | ✅ | ✅ |
| Offline support | ❌ | ✅ |
| Native camera | ❌ | ✅ |
| Image slicing | ❌ (shows full painting) | ✅ (crops pieces) |
| Animations | Basic | Advanced (Reanimated) |

## 🎯 Use Cases

### For You
- Quick UI/UX testing
- Test AI feedback without mobile setup
- Demo the concept to others
- Verify Gemini API integration

### For Users
- Try the app before installing
- Desktop drawing practice
- Share via simple URL

## 🔒 Privacy

- All data stored in browser LocalStorage
- API key saved locally only
- No backend server
- Images processed client-side

## 📱 Mobile App

This is a simplified web version. For the full experience with:
- Native camera integration
- Image piece cropping
- Offline support
- Better performance

Run the React Native app:
```bash
cd ..
npm start
```

---

**Ready to test!** Just open `index.html` in your browser! 🎨
