// Sample paintings data - using Wikimedia Special:FilePath which auto-resolves
// to a valid thumbnail width (avoids "Bad Request" from invalid hardcoded widths).
const FILEPATH = 'https://commons.wikimedia.org/wiki/Special:FilePath/';
const paintings = [
    {
        id: 'starry-night',
        title: 'The Starry Night',
        artist: 'Vincent van Gogh',
        year: '1889',
        imageUrl: FILEPATH + 'Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg?width=1000',
        gridSize: 4
    },
    {
        id: 'mona-lisa',
        title: 'Mona Lisa',
        artist: 'Leonardo da Vinci',
        year: '1503',
        imageUrl: FILEPATH + 'Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg?width=1000',
        gridSize: 4
    },
    {
        id: 'girl-pearl',
        title: 'Girl with a Pearl Earring',
        artist: 'Johannes Vermeer',
        year: '1665',
        imageUrl: FILEPATH + '1665_Girl_with_a_Pearl_Earring.jpg?width=1000',
        gridSize: 4
    },
    {
        id: 'great-wave',
        title: 'The Great Wave off Kanagawa',
        artist: 'Katsushika Hokusai',
        year: '1831',
        imageUrl: FILEPATH + 'The_Great_Wave_off_Kanagawa.jpg?width=1000',
        gridSize: 4
    },
    {
        id: 'scream',
        title: 'The Scream',
        artist: 'Edvard Munch',
        year: '1893',
        imageUrl: FILEPATH + 'Edvard_Munch,_1893,_The_Scream,_oil,_tempera_and_pastel_on_cardboard,_91_x_73_cm,_National_Gallery_of_Norway.jpg?width=1000',
        gridSize: 4
    }
];

// State management
let appState = {
    completedPieces: {},
    apiKey: localStorage.getItem('gemini_api_key') || '',
    stats: {
        piecesCompleted: 0,
        streakDays: 0,
        milestones: []
    }
};

// Load state from localStorage
function loadState() {
    const saved = localStorage.getItem('onepiecedraw_state');
    if (saved) {
        const parsed = JSON.parse(saved);
        appState = { ...appState, ...parsed };
    }
    updateStats();
}

// Save state to localStorage
function saveState() {
    localStorage.setItem('onepiecedraw_state', JSON.stringify(appState));
    updateStats();
}

// Cache of natural image dimensions { w, h } keyed by painting id.
// Loaded WITHOUT crossOrigin so no CORS is involved (we never read pixels).
const naturalSizes = {};

function loadNaturalSize(painting) {
    return new Promise((resolve) => {
        if (naturalSizes[painting.id]) {
            resolve(naturalSizes[painting.id]);
            return;
        }
        const img = new Image();
        img.onload = () => {
            naturalSizes[painting.id] = { w: img.naturalWidth, h: img.naturalHeight };
            resolve(naturalSizes[painting.id]);
        };
        img.onerror = () => resolve(null);
        img.src = painting.imageUrl;
    });
}

// Cache of direct upload.wikimedia.org URLs (which send ACAO:* and avoid the
// Special:FilePath redirect that breaks CORS fetch/canvas export).
const directUrls = {};

async function getDirectImageUrl(painting) {
    if (directUrls[painting.id]) return directUrls[painting.id];
    const m = painting.imageUrl.match(/Special:FilePath\/([^?]+)/);
    if (!m) return painting.imageUrl;
    const filename = decodeURIComponent(m[1]);
    const api = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent('File:' + filename)}&prop=imageinfo&iiprop=url&iiurlwidth=1200&format=json&origin=*`;
    const resp = await fetch(api);
    const data = await resp.json();
    const pages = data.query.pages;
    const page = pages[Object.keys(pages)[0]];
    const info = page.imageinfo[0];
    const url = info.thumburl || info.url;
    directUrls[painting.id] = url;
    return url;
}

// Aspect ratio (width / height) of a painting's natural image.
// Used so containers match the painting's real shape (no cropping).
function aspectRatioStyle(painting) {
    const nat = naturalSizes[painting.id];
    const ar = nat ? nat.w / nat.h : 1;
    return `aspect-ratio:${ar};`;
}

function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}

// Format a piece's width:height ratio for the user (e.g. "3 : 4 (taller)").
// pieceW = imgW/gridSize, pieceH = imgH/gridSize, so the ratio equals imgW:imgH.
function formatRatio(w, h) {
    const rw = Math.round(w), rh = Math.round(h);
    const g = gcd(rw, rh) || 1;
    let sw = rw / g, sh = rh / g;
    // If the simplified ratio is too large, fall back to a 1:N style
    let simple;
    if (sw > 20 || sh > 20) {
        simple = w >= h ? `${(w / h).toFixed(2)} : 1` : `1 : ${(h / w).toFixed(2)}`;
    } else {
        simple = `${sw} : ${sh}`;
    }
    const shape = Math.abs(w - h) < 0.01 ? 'square' : (w > h ? 'wider' : 'taller');
    return { simple, shape };
}

// Build inline CSS to show a single piece (row,col) of a painting.
// The FULL image is sliced into gridSize x gridSize rectangles (NO cropping),
// so nothing important is cut off. The host element must use the painting's
// aspect ratio (see aspectRatioStyle) for the slice to be undistorted.
function pieceBackgroundStyle(painting, row, col) {
    const gs = painting.gridSize;
    const p = (n) => (gs > 1 ? (n / (gs - 1)) * 100 : 0);
    return `background-image:url('${painting.imageUrl}');background-size:${gs * 100}% ${gs * 100}%;background-position:${p(col)}% ${p(row)}%;background-repeat:no-repeat;`;
}

// Preload all natural sizes, then re-render views that depend on them
async function preloadNaturalSizes() {
    await Promise.all(paintings.map(p => loadNaturalSize(p)));
    renderGallery();
    renderSuggestion();
}

// Initialize app
function init() {
    loadState();
    renderPaintingsList();
    renderGallery();
    renderSuggestion();
    preloadNaturalSizes();
    if (appState.apiKey) {
        document.getElementById('api-key-input').value = appState.apiKey;
    }
}

// Tab switching
function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('bg-white', 'border-b-2', 'border-indigo-600');
        btn.classList.add('bg-gray-200');
    });

    // Show selected tab
    document.getElementById(`${tabName}-tab`).classList.add('active');
    const btn = document.querySelector(`[data-tab="${tabName}"]`);
    btn.classList.remove('bg-gray-200');
    btn.classList.add('bg-white', 'border-b-2', 'border-indigo-600');

    // Refresh content
    if (tabName === 'gallery') {
        renderGallery();
    } else if (tabName === 'achievements') {
        renderAchievements();
    }
}

// Render paintings list
function renderPaintingsList() {
    const container = document.getElementById('paintings-list');
    container.innerHTML = '';

    paintings.forEach(painting => {
        const availablePieces = [];
        for (let row = 0; row < painting.gridSize; row++) {
            for (let col = 0; col < painting.gridSize; col++) {
                const pieceId = `${painting.id}_${row}_${col}`;
                if (!appState.completedPieces[pieceId]) {
                    availablePieces.push({ row, col });
                }
            }
        }

        if (availablePieces.length === 0) return;

        const div = document.createElement('div');
        div.className = 'bg-gray-50 rounded-xl p-4 mb-3';
        div.innerHTML = `
            <p class="font-bold text-gray-900 mb-1">${painting.title}</p>
            <p class="text-sm text-gray-600 mb-3">${painting.artist}</p>
            <div class="flex flex-wrap gap-2">
                ${availablePieces.slice(0, 8).map(piece => `
                    <button onclick="openChallenge('${painting.id}', ${piece.row}, ${piece.col})" 
                            class="bg-indigo-100 text-indigo-700 px-3 py-2 rounded-lg font-medium hover:bg-indigo-200">
                        ${piece.row + 1}×${piece.col + 1}
                    </button>
                `).join('')}
                ${availablePieces.length > 8 ? `<span class="text-gray-500 px-3 py-2">+${availablePieces.length - 8} more</span>` : ''}
            </div>
        `;
        container.appendChild(div);
    });
}

// Render gallery
function renderGallery() {
    const container = document.getElementById('gallery-content');
    container.innerHTML = '';

    paintings.forEach(painting => {
        const totalPieces = painting.gridSize * painting.gridSize;
        let completedCount = 0;
        
        for (let row = 0; row < painting.gridSize; row++) {
            for (let col = 0; col < painting.gridSize; col++) {
                const pieceId = `${painting.id}_${row}_${col}`;
                if (appState.completedPieces[pieceId]) {
                    completedCount++;
                }
            }
        }

        const progress = (completedCount / totalPieces) * 100;

        const gs = painting.gridSize;
        const div = document.createElement('div');
        div.className = 'bg-gray-50 rounded-xl p-4 mb-4';
        div.innerHTML = `
            <p class="font-bold text-gray-900 text-lg mb-1">${painting.title}</p>
            <p class="text-sm text-gray-600 mb-3">${painting.artist}</p>
            
            <div class="mb-3">
                <div class="flex justify-between mb-1">
                    <span class="text-sm text-gray-600">Progress</span>
                    <span class="text-sm font-semibold text-indigo-600">${completedCount}/${totalPieces} pieces</span>
                </div>
                <div class="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div class="h-full bg-indigo-600 rounded-full" style="width: ${progress}%"></div>
                </div>
            </div>

            <div class="relative rounded-lg overflow-hidden mx-auto" style="${aspectRatioStyle(painting)} max-width: 420px;">
                <img src="${painting.imageUrl}" alt="" 
                     onerror="this.style.display='none'"
                     class="absolute inset-0 w-full h-full object-fill" style="opacity: 0.35;">
                <div class="piece-grid absolute inset-0" style="grid-template-columns: repeat(${gs}, 1fr); grid-template-rows: repeat(${gs}, 1fr); background: transparent; border: none;">
                    ${Array.from({ length: totalPieces }, (_, i) => {
                        const row = Math.floor(i / gs);
                        const col = i % gs;
                        const pieceId = `${painting.id}_${row}_${col}`;
                        const isCompleted = appState.completedPieces[pieceId];
                        if (isCompleted) {
                            return `
                                <div class="piece-cell" style="aspect-ratio:auto; ${pieceBackgroundStyle(painting, row, col)} color: transparent;">
                                </div>
                            `;
                        }
                        return `
                            <div class="piece-cell" style="aspect-ratio:auto; background: rgba(255,255,255,0.6);"
                                 onclick="openChallenge('${painting.id}', ${row}, ${col})">
                                ${row + 1},${col + 1}
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>

            ${progress === 100 ? '<div class="mt-3 bg-green-50 rounded-lg p-3 text-center text-green-700 font-semibold">🎉 Completed!</div>' : ''}
        `;
        container.appendChild(div);
    });
}

// Render achievements
function renderAchievements() {
    const milestonesContainer = document.getElementById('milestones-list');
    milestonesContainer.innerHTML = '';

    if (appState.stats.milestones.length > 0) {
        const title = document.createElement('h3');
        title.className = 'text-lg font-bold text-gray-900 mb-3';
        title.textContent = 'Milestones';
        milestonesContainer.appendChild(title);

        appState.stats.milestones.forEach(milestone => {
            const div = document.createElement('div');
            div.className = 'bg-gray-50 rounded-xl p-4 mb-3';
            div.innerHTML = `
                <div class="flex items-center">
                    <span class="text-2xl mr-3">🎨</span>
                    <div class="flex-1">
                        <p class="font-bold text-gray-900">${milestone.title}</p>
                        <p class="text-sm text-gray-600">${milestone.artist}</p>
                        <p class="text-xs text-gray-400 mt-1">${new Date(milestone.date).toLocaleDateString()}</p>
                    </div>
                </div>
            `;
            milestonesContainer.appendChild(div);
        });
    }
}

// Update stats display
function updateStats() {
    document.getElementById('pieces-completed').textContent = appState.stats.piecesCompleted;
    document.getElementById('streak-days').textContent = appState.stats.streakDays;
    document.getElementById('milestones').textContent = appState.stats.milestones.length;
}

// Challenge modal
let currentChallenge = null;
let userDrawingFile = null;

// The current daily suggestion (picked once, matches what the button opens)
let suggestedPiece = null;

// Pick and render a random available piece as the daily suggestion
function renderSuggestion() {
    const available = getAvailablePieces();
    const titleEl = document.getElementById('suggestion-title');
    const metaEl = document.getElementById('suggestion-meta');
    if (!titleEl || !metaEl) return;

    if (available.length === 0) {
        suggestedPiece = null;
        titleEl.textContent = '🎉 All pieces completed!';
        metaEl.textContent = 'Amazing work, artist!';
        return;
    }

    // Keep a stable suggestion; only pick a new one if current is gone/done
    if (!suggestedPiece || appState.completedPieces[`${suggestedPiece.paintingId}_${suggestedPiece.row}_${suggestedPiece.col}`]) {
        suggestedPiece = available[Math.floor(Math.random() * available.length)];
    }

    const painting = paintings.find(p => p.id === suggestedPiece.paintingId);
    titleEl.textContent = painting.title;
    metaEl.textContent = `Piece ${suggestedPiece.row + 1}×${suggestedPiece.col + 1} • ${painting.artist}`;
}

// Open the exact piece shown in the suggestion card
function openSuggestedPiece() {
    if (!suggestedPiece) {
        alert('🎉 Congratulations! You have completed all pieces!');
        return;
    }
    openChallenge(suggestedPiece.paintingId, suggestedPiece.row, suggestedPiece.col);
}

// Collect all available (uncompleted) pieces across all paintings
function getAvailablePieces() {
    const available = [];
    paintings.forEach(painting => {
        for (let row = 0; row < painting.gridSize; row++) {
            for (let col = 0; col < painting.gridSize; col++) {
                const pieceId = `${painting.id}_${row}_${col}`;
                if (!appState.completedPieces[pieceId]) {
                    available.push({ paintingId: painting.id, row, col });
                }
            }
        }
    });
    return available;
}

// Pick a random uncompleted piece from a random painting
function openRandomPiece() {
    const available = getAvailablePieces();
    if (available.length === 0) {
        alert('🎉 Congratulations! You have completed all pieces!');
        return;
    }
    const random = available[Math.floor(Math.random() * available.length)];
    openChallenge(random.paintingId, random.row, random.col);
}

function openChallenge(paintingId, row, col) {
    const painting = paintings.find(p => p.id === paintingId);
    if (!painting) return;

    currentChallenge = { painting, row, col };
    
    document.getElementById('challenge-title').textContent = painting.title;
    document.getElementById('challenge-artist').textContent = painting.artist;
    document.getElementById('challenge-piece').textContent = `Piece ${row + 1}×${col + 1}`;
    
    const pieceDisplay = document.getElementById('piece-display');
    const refBox = document.getElementById('reference-box');
    const fullImg = document.getElementById('original-piece-img');

    const ratioEl = document.getElementById('piece-ratio');

    // Apply the painting's real aspect ratio everywhere (no cropping)
    const applyAspect = (w, h) => {
        const ar = w / h;
        refBox.style.aspectRatio = ar;
        pieceDisplay.style.cssText = `aspect-ratio:${ar};` + pieceBackgroundStyle(painting, row, col);
        const { simple, shape } = formatRatio(w, h);
        ratioEl.innerHTML = `📐 Canvas ratio (W : H) <span class="text-indigo-900">${simple}</span> <span class="text-gray-500 font-normal">(${shape})</span>`;
    };
    const cached = naturalSizes[painting.id];
    applyAspect(cached ? cached.w : 1, cached ? cached.h : 1);

    fullImg.src = painting.imageUrl;
    fullImg.onload = () => {
        // Ensure exact dimensions even if preload hadn't finished
        naturalSizes[painting.id] = { w: fullImg.naturalWidth, h: fullImg.naturalHeight };
        applyAspect(fullImg.naturalWidth, fullImg.naturalHeight);
        positionHighlight(painting, row, col);
    };
    
    document.getElementById('challenge-modal').classList.add('active');
    document.getElementById('user-drawing-preview').classList.add('hidden');
    document.getElementById('submit-btn').disabled = true;
    userDrawingFile = null;
}

// Position the red highlight box on the full painting
function positionHighlight(painting, row, col) {
    const img = document.getElementById('original-piece-img');
    const highlight = document.getElementById('piece-highlight');
    
    const displayWidth = img.offsetWidth;
    const displayHeight = img.offsetHeight;
    
    const pieceW = displayWidth / painting.gridSize;
    const pieceH = displayHeight / painting.gridSize;
    
    highlight.style.left = (col * pieceW) + 'px';
    highlight.style.top = (row * pieceH) + 'px';
    highlight.style.width = pieceW + 'px';
    highlight.style.height = pieceH + 'px';
    highlight.style.display = 'block';
}

function closeChallenge() {
    document.getElementById('challenge-modal').classList.remove('active');
    currentChallenge = null;
    userDrawingFile = null;
}

function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    userDrawingFile = file;
    const reader = new FileReader();
    reader.onload = (e) => {
        document.getElementById('user-drawing-img').src = e.target.result;
        document.getElementById('user-drawing-preview').classList.remove('hidden');
        document.getElementById('submit-btn').disabled = false;
    };
    reader.readAsDataURL(file);
}

async function submitDrawing() {
    if (!currentChallenge || !userDrawingFile) return;

    if (!appState.apiKey) {
        alert('Please set your Gemini API key in Settings first!');
        switchTab('settings');
        closeChallenge();
        return;
    }

    const submitBtn = document.getElementById('submit-btn');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '⏳ Assessing...';

    try {
        // Convert image to base64
        const userImageBase64 = await fileToBase64(userDrawingFile);
        
        // Call Gemini API
        const result = await assessWithGemini(appState.apiKey, userImageBase64);
        
        // Mark piece as completed
        const pieceId = `${currentChallenge.painting.id}_${currentChallenge.row}_${currentChallenge.col}`;
        appState.completedPieces[pieceId] = {
            score: result.score,
            feedback: result.feedback,
            userImage: userImageBase64,
            date: new Date().toISOString()
        };
        
        appState.stats.piecesCompleted++;
        
        // Check for milestone
        checkMilestone(currentChallenge.painting);
        
        saveState();
        renderPaintingsList();
        renderGallery();
        renderSuggestion();
        
        // Show feedback
        showFeedback(result.score, result.feedback, userImageBase64, currentChallenge.painting.imageUrl);
        closeChallenge();
        
    } catch (error) {
        alert('Error: ' + error.message);
        submitBtn.disabled = false;
        submitBtn.innerHTML = '✓ Submit for Feedback';
    }
}

function checkMilestone(painting) {
    const totalPieces = painting.gridSize * painting.gridSize;
    let completedCount = 0;
    
    for (let row = 0; row < painting.gridSize; row++) {
        for (let col = 0; col < painting.gridSize; col++) {
            const pieceId = `${painting.id}_${row}_${col}`;
            if (appState.completedPieces[pieceId]) {
                completedCount++;
            }
        }
    }
    
    if (completedCount === totalPieces) {
        const alreadyAchieved = appState.stats.milestones.some(m => m.paintingId === painting.id);
        if (!alreadyAchieved) {
            appState.stats.milestones.push({
                paintingId: painting.id,
                title: painting.title,
                artist: painting.artist,
                date: new Date().toISOString()
            });
        }
    }
}

// Feedback modal
function showFeedback(score, feedback, userImage, originalImage) {
    const emoji = score >= 8 ? '🌟' : score >= 5 ? '👍' : '💪';
    const message = score >= 8 ? 'Excellent work!' : score >= 5 ? 'Good effort!' : 'Keep practicing!';
    const scoreColor = score >= 8 ? 'text-green-600' : score >= 5 ? 'text-yellow-600' : 'text-orange-600';
    
    document.getElementById('feedback-emoji').textContent = emoji;
    document.getElementById('feedback-score').textContent = `${score}/10`;
    document.getElementById('feedback-score').className = `text-5xl font-bold ${scoreColor} mb-2`;
    document.getElementById('feedback-message').textContent = message;
    document.getElementById('feedback-text').textContent = feedback;
    document.getElementById('feedback-user-img').src = userImage;
    document.getElementById('feedback-original-img').src = originalImage;
    
    document.getElementById('feedback-modal').classList.add('active');
}

function closeFeedback() {
    document.getElementById('feedback-modal').classList.remove('active');
}

// Full painting viewer
function viewFullPainting() {
    if (!currentChallenge) return;
    
    const painting = currentChallenge.painting;
    document.getElementById('full-painting-img').src = painting.imageUrl;
    document.getElementById('full-painting-title').textContent = painting.title;
    document.getElementById('full-painting-artist').textContent = `${painting.artist} (${painting.year})`;
    document.getElementById('full-painting-modal').classList.add('active');
}

function closeFullPainting() {
    document.getElementById('full-painting-modal').classList.remove('active');
}

// Expand the current piece into a large fullscreen reference (CSS crop, no CORS)
function expandPiece() {
    if (!currentChallenge) return;
    const { painting, row, col } = currentChallenge;
    const nat = naturalSizes[painting.id];
    const ar = nat ? nat.w / nat.h : 1;

    const el = document.getElementById('piece-expand');
    // Size to viewport while keeping the piece's aspect ratio
    el.style.cssText =
        pieceBackgroundStyle(painting, row, col) +
        `aspect-ratio:${ar}; width:min(92vw, ${(80 * ar).toFixed(2)}vh); max-width:92vw; max-height:80vh; border-radius:8px;`;

    document.getElementById('piece-expand-title').textContent =
        `${painting.title} — Piece ${row + 1}×${col + 1}`;
    if (nat) {
        const { simple, shape } = formatRatio(nat.w, nat.h);
        document.getElementById('piece-expand-ratio').textContent = `Canvas ratio (W : H) ${simple} (${shape})`;
    }
    document.getElementById('piece-expand-modal').classList.add('active');
}

function closePieceExpand() {
    document.getElementById('piece-expand-modal').classList.remove('active');
}

// Download the current piece as a PNG. Fetches the image as a blob (so the
// canvas is NOT cross-origin tainted), crops the piece, and saves it.
function cropAndSave(source, painting, row, col) {
    const gs = painting.gridSize;
    const sw = source.width || source.naturalWidth;
    const sh = source.height || source.naturalHeight;
    const pw = sw / gs;
    const ph = sh / gs;
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(pw);
    canvas.height = Math.round(ph);
    const ctx = canvas.getContext('2d');
    ctx.drawImage(source, col * pw, row * ph, pw, ph, 0, 0, canvas.width, canvas.height);

    canvas.toBlob((b) => {
        const url = URL.createObjectURL(b);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${painting.title.replace(/\s+/g, '_')}_piece_${row + 1}x${col + 1}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
    }, 'image/png');
}

// Load an image (direct upload URL) with crossOrigin so the canvas isn't tainted
function loadCorsImage(url) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = url;
    });
}

async function downloadPiece() {
    if (!currentChallenge) return;
    const { painting, row, col } = currentChallenge;

    let directUrl;
    try {
        directUrl = await getDirectImageUrl(painting);
        console.log('[download] direct URL:', directUrl);
    } catch (e) {
        console.error('[download] getDirectImageUrl failed:', e);
    }

    // Strategy 1: fetch -> blob -> bitmap on the direct URL
    if (directUrl) {
        try {
            const resp = await fetch(directUrl, { mode: 'cors' });
            console.log('[download] fetch status:', resp.status);
            if (!resp.ok) throw new Error('fetch status ' + resp.status);
            const blob = await resp.blob();
            const bmp = await createImageBitmap(blob);
            cropAndSave(bmp, painting, row, col);
            console.log('[download] success via fetch+bitmap');
            return;
        } catch (e) {
            console.error('[download] fetch/bitmap failed:', e);
        }

        // Strategy 2: crossOrigin <img> from the direct URL
        try {
            const img = await loadCorsImage(directUrl);
            cropAndSave(img, painting, row, col);
            console.log('[download] success via crossOrigin img');
            return;
        } catch (e) {
            console.error('[download] crossOrigin img failed:', e);
        }
    }

    // Last resort — open full painting so user can save manually
    console.warn('[download] all strategies failed, opening full painting');
    window.open(painting.imageUrl, '_blank');
    alert('Could not auto-crop this piece. Opened the full painting in a new tab — right-click to save it as your reference.');
}

// Gemini API integration
async function assessWithGemini(apiKey, userImageBase64) {
    const prompt = `You are an art teacher assessing a student's drawing attempt.

Compare the student's drawing with the original artwork piece.

Provide:
1. A score from 1-10 based on accuracy, color matching, line quality, and composition
2. Constructive feedback (2-3 sentences) highlighting what they did well and areas to improve

Format your response EXACTLY as:
SCORE: [number]
FEEDBACK: [your feedback text]`;

    const requestBody = {
        contents: [{
            parts: [
                { text: prompt },
                {
                    inline_data: {
                        mime_type: 'image/jpeg',
                        data: userImageBase64.split(',')[1]
                    }
                }
            ]
        }],
        generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 500
        }
    };

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'API request failed');
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
        throw new Error('No response from AI');
    }

    const scoreMatch = text.match(/SCORE:\s*(\d+)/i);
    const feedbackMatch = text.match(/FEEDBACK:\s*(.+)/is);

    const score = scoreMatch ? parseInt(scoreMatch[1], 10) : 5;
    const feedback = feedbackMatch ? feedbackMatch[1].trim() : text;

    return {
        score: Math.min(10, Math.max(1, score)),
        feedback
    };
}

// Utility functions
function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function saveApiKey() {
    const key = document.getElementById('api-key-input').value.trim();
    if (key) {
        appState.apiKey = key;
        localStorage.setItem('gemini_api_key', key);
        alert('API key saved successfully!');
    } else {
        alert('Please enter a valid API key');
    }
}

// Initialize on load
window.addEventListener('DOMContentLoaded', init);
