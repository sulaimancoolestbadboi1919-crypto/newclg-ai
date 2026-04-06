// ================================================================
//   FLIPFLOP - game.js (with MongoDB integration)
//   Screens: Start -> Mode Popup -> Game -> Win Popup
// ================================================================

'use strict';

// ================================
//  CONFIG
// ================================
const GameConfig = {
  easy:   { rows: 4, cols: 4, name: 'easy'   },
  medium: { rows: 4, cols: 5, name: 'medium' },
  hard:   { rows: 5, cols: 6, name: 'hard'   }
};

// ================================
//  THEMES
// ================================
const THEMES = {
  default: {
    name: 'Default',
    emojis: ['🎮','🎯','🎨','🎭','🎪','🎬','🎤','🎸','🎹','🎺','🏆','⚽','🏀','🎲','🧩','🦄','🐉','🍕','🍦','🌈','🚀','💎','🌊','🎃','🔮']
  },
  cartoon: {
    name: 'Cartoon',
    emojis: ['🦁','🐯','🐻','🐨','🐼','🐸','🦊','🦝','🐙','🦄','🐲','🤡','👻','👽','🤖','🎃','🐰','🐹','🐭','🐱','🐶','🐷','🐮','🐵','🐔','🐧']
  },
  india: {
    name: 'India',
    emojis: ['🇮🇳','🕌','🕉️','🛕','🐂','🐄','🐘','🦚','🌺','🥻','🪔','🕯️','🍛','🥘','🫓','🍚','🏏','🎯','🪷','🌸','🎆','🏔️','🌾','🥭','🚂']
  },
  sports: {
    name: 'Sports',
    emojis: ['⚽','🏀','🎲','🧩','🦄','🐉','🍕','🍦','🌈','🚀','💎','🌊','🎃','🔮','🦁','🐯','🐻','🐨','🐼','🐸','🦊','🦝','🐙','🦄','🐲','🤡','👻','👽','🤖','🎃','🐰','🐹','🐭','🐱','🐶','🐷','🐮','🐵','🐔','🐧']
  },
  stationary: {
    name: 'Stationary',
    emojis: ['✏️','📚','📓','📝','📌','🔖','📐','📏','📎','🖊️','🖌️','📌','📎','📒','🗂️','📁','📂','🗃️','📋','📃','📄','📰','📖','📗','📘','📙','📔','🛍️','🎒']
  },
  birds: {
    name: 'Birds',
    emojis: ['🦅','🦆','🦉','🦜','🦢','🦩','🦚','🦃','🐓','🐔','🐦','🐧','🐥','🐤','🕊️','🦆','🦅','🦉','🦇','🦜','🦢','🦩','🕊️','🦚','🦃','🐓','🐔','🐦','🐧','🐥','🐤']
  },
  countries: {
    name: 'Countries',
    emojis: ['🇺🇸','🇬🇧','🇯🇵','🇩🇪','🇫🇷','🇨🇦','🇮🇹','🇧🇷','🇦🇺','🇨🇳','🇷🇺','🇮🇳','🇲🇽','🇪🇸','🇰🇷','🇳🇱','🇸🇦','🇨🇭','🇳🇴','🇸🇪','🇧🇪','🇦🇹','🇮🇪','🇫🇮','🇵🇱','🇬🇷','🇵🇹','🇩🇰','🇨🇿','🇯🇵','🇲🇾']
  },
  trees: {
    name: 'Trees',
    emojis: ['🌳','🌲','🌴','🌵','🎋','🎍','🌿','🍀','🌾','🌱','🌻','🌹','🌷','🌺','🌙','🌞','⭐','🌟','✨','💫','☄️','🌠','🌌','🌃','🌆','🌇','🌉','🌊','🌋']
  },
  pandas: {
    name: 'Pandas',
    emojis: ['🐼','🐻','🐨','🐻‍❄️','🦧','🐻','🐼','🐻','🐨','🐻‍❄️','🦧','🐻','🐼','🐻','🐨','🐻‍❄️','🦧','🐻','🐼','🐻','🐨','🐻‍❄️','🦧','🐻','🐼','🐻','🐨','🐻‍❄️','🦧','🐻']
  },
  vehicles: {
    name: 'Vehicles',
    emojis: ['🚗','🚕','🚙','🚌','🚎','🏎️','🚓','🚑','🚒','🚐','🚚','🚛','🚜','🏍️','🛵','🚲','🛴','🛹','🛼','🚁','🛸','🚀','✈️','🛩️','🛫','🛬','🚂','🚃','🚋','🚞','🚝','🚟','🚠','🚡','🚢','🚣','🚤','🚥','🚦','🚧','🚨','🚩','🚪','🚫','🚬','🚰','🚱','🚲','🚳','🚴','🚵','🚶','🚷','🚸','🚹','🚺','🚻','🚼','🚽','🚾','🚿','🛀','🛁','🛂','🛃','🛄','🛅','🛆','🛇','🛈','🛉','🛊','🛋','🛌','🛍','🛎','🛏','🛐','🛑','🛒','🛓','🛔','🛕','🛖','🛗','🛘','🛙','🛚','🛛','🛜','🛝','🛞','🛟','🛠','🛡','🛢','🛣','🛤','🛥','🛦','🛧','🛨','🛩','🛪','🛫','🛬','🛰','🛱','🛲','🛳','🛴','🛵','🛶','🛷','🛸','🛹','🛺','🛻','🛼','🛽','🛾','🛿']
  },
  vegetables: {
    name: 'Vegetables',
    emojis: ['🥕','🥦','🥒','🍅','🥬','🌽','🥔','🍠','🥐','🍞','🥖','🥨','🧀','🥚','🍳','🥓','🥩','🥔','🥒','🥦','🥬','🌽','🥔','🍠','🥐','🍞','🥖','🥨','🧀','🥚','🍳','🥓','🥩','🥔','🥒','🥦','🥬','🌽','🥔','🍠','🥐','🍞','🥖','🥨','🧀','🥚','🍳','🥓','🥩','🥔','🥒','🥦','🥬','🌽','🥔','🍠','🥐','🍞','🥖','🥨','🧀','🥚','🍳','🥓','🥩']
  },
  planets: {
    name: 'Planets',
    emojis: ['🌍','🌙','☀️','🪐','⭐','🌎','🌏','🌐','🌑','🌒','🌓','🌔','🌕','🌖','🌗','🌘','🌙','🌍','🌎','🌏','🌐','🪐','⭐','✨','💫','☄️','🌠','🌌','🚀','🛸','🛰️','🌍','🌎','🌏','🌐','🪐','⭐','✨','💫','☄️','🌠','🌌']
  },
  fruits: {
    name: 'Fruits',
    emojis: ['🍎','🍌','🍇','🍓','🍊','🍉','🍒','🍑','🥝','🍍','🥭','🍈','🍋','🥥','🥑','🍏','🍐','🫐','🍅','🥕','🌽','🥔','🍠','🥐','🍞','🥖','🥨','🧀','🥚','🍳','🥓','🥩','🥔','🥒','🥦','🥬','🌽','🥔','🍠','🥐','🍞','🥖','🥨','🧀','🥚','🍳','🥓','🥩','🥔','🥒','🥦','🥬','🌽','🥔','🍠','🥐','🍞','🥖','🥨','🧀','🥚','🍳','🥓','🥩']
  }
};

let currentTheme = 'default';

const EMOJI_POOL = [
  '🎮','🎯','🎨','🎭','🎪','🎬','🎤','🎸',
  '🎹','🎺','🏆','⚽','🏀','🎲','🧩',
  '🦄','🐉','🍕','🍦','🌈','🚀','💎','🌊','🎃','🔮'
];

// STATE
const State = {
  difficulty: null,      // GameConfig key
  cards:      [],        // { emoji, uid } shuffled deck
  flipped:    [],        // indices of currently flipped (unmatched) cards
  matched:    0,         // count of matched cards
  moves:      0,
  time:       0,
  timerID:    null,
  busy:       false,     // lock while checking pair
  bestMoves:  {},        // { easy: n, medium: n, hard: n }
  bestTime:   {},        // { easy: n, medium: n, hard: n }
  playerName: null,      // Current player name
  sessionId:  null       // MongoDB session ID
};

// DOM REFS
const $ = id => document.getElementById(id);

const DOM = {
  startScreen:    $('startScreen'),
  gameScreen:     $('gameScreen'),
  modeOverlay:    $('modeOverlay'),
  winOverlay:     $('winOverlay'),
  loginOverlay:   $('loginOverlay'),
  playBtn:        $('playBtn'),
  modeCloseBtn:   $('modeCloseBtn'),
  backBtn:        $('backBtn'),
  restartBtn:     $('restartBtn'),
  playAgainBtn:   $('playAgainBtn'),
  menuBtn:        $('menuBtn'),
  gameGrid:       $('gameGrid'),
  movesCounter:   $('movesCounter'),
  timerDisplay:   $('timerDisplay'),
  finalMoves:     $('finalMoves'),
  finalTime:      $('finalTime'),
  diffBadge:      $('diffBadge'),
  newHighscoreRow: $('newHighscoreRow'),
  confettiWrap:   $('confettiWrap')
};

// AUTHENTICATION SYSTEM
const Auth = {
  isLoggedIn: false,
  user: null,
  requiresAuth: false,
  
  // Check if user needs to login for specific features
  checkAuth: (feature) => {
    const premiumFeatures = ['vip-themes', 'save-progress', 'leaderboard'];
    return !Auth.isLoggedIn && premiumFeatures.includes(feature);
  },
  
  // Show login popup for specific feature
  showLoginFor: (feature) => {
    Auth.requiresAuth = true;
    Auth.featureRequested = feature;
    openOverlay(DOM.loginOverlay);
  },
  
  // Handle successful login
  loginSuccess: (userData) => {
    Auth.isLoggedIn = true;
    Auth.user = userData;
    closeOverlay(DOM.loginOverlay);
    console.log('✅ User logged in:', userData);
    
    // Continue with requested feature
    if (Auth.featureRequested) {
      Auth.continueWithFeature(Auth.featureRequested);
    }
  },
  
  // Continue with feature after login
  continueWithFeature: (feature) => {
    switch(feature) {
      case 'vip-themes':
        // Enable VIP theme selection
        console.log('👑 VIP themes unlocked');
        break;
      case 'save-progress':
        // Save game progress
        console.log('💾 Progress saved');
        break;
      case 'leaderboard':
        // Show leaderboard
        console.log('🏆 Leaderboard accessible');
        break;
    }
    Auth.featureRequested = null;
  }
};

// LOGIN POPUP EVENT LISTENERS
const loginCloseBtn = document.getElementById('loginCloseBtn');
const facebookLogin = document.getElementById('facebookLogin');
const instagramLogin = document.getElementById('instagramLogin');
const guestLogin = document.getElementById('guestLogin');

if (loginCloseBtn) {
  loginCloseBtn.addEventListener('click', () => closeOverlay(DOM.loginOverlay));
}

if (DOM.loginOverlay) {
  DOM.loginOverlay.addEventListener('click', e => {
    if (e.target === DOM.loginOverlay) closeOverlay(DOM.loginOverlay);
  });
}

// Social login handlers
if (facebookLogin) {
  facebookLogin.addEventListener('click', () => {
    console.log('📘 Facebook login initiated');
    // Simulate Facebook OAuth flow
    setTimeout(() => {
      Auth.loginSuccess({
        provider: 'facebook',
        name: 'John Doe',
        email: 'john.doe@example.com',
        avatar: '📘'
      });
    }, 1500);
  });
}

if (instagramLogin) {
  instagramLogin.addEventListener('click', () => {
    console.log('📷 Instagram login initiated');
    // Simulate Instagram OAuth flow
    setTimeout(() => {
      Auth.loginSuccess({
        provider: 'instagram',
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        avatar: '📷'
      });
    }, 1500);
  });
}

// Guest login handler
if (guestLogin) {
  guestLogin.addEventListener('click', () => {
    console.log('👤 Continuing as guest');
    Auth.loginSuccess({
      provider: 'guest',
      name: 'Guest User',
      email: null,
      avatar: '👤'
    });
  });
}

// VIP THEME AUTHENTICATION
document.querySelectorAll('.vip-card').forEach(card => {
  card.addEventListener('click', (e) => {
    if (Auth.checkAuth('vip-themes')) {
      e.stopPropagation();
      Auth.showLoginFor('vip-themes');
      return;
    }
    
    // Original theme selection logic continues...
  });
});

document.querySelectorAll('.vip-card .theme-select-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const card = btn.closest('.vip-card');
    if (card) {
      if (Auth.checkAuth('vip-themes')) {
        Auth.showLoginFor('vip-themes');
        return;
      }
      
      // Original theme selection logic continues...
    }
  });
});

function showScreen(screenEl) {
  [DOM.startScreen, DOM.gameScreen].forEach(s => s.classList.add('hidden'));
  screenEl.classList.remove('hidden');
}

function openOverlay(overlayEl)  { overlayEl.classList.add('active'); }
function closeOverlay(overlayEl) { overlayEl.classList.remove('active'); }

// UTILITY
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function formatTime(secs) {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

// SOUND EFFECTS
function playMatchSound() {
  // Create a pleasant "ding" sound using Web Audio API
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  // High pitched pleasant tone
  oscillator.frequency.setValueAtTime(880, audioContext.currentTime); // A5 note
  oscillator.frequency.exponentialRampToValueAtTime(1760, audioContext.currentTime + 0.1); // A6 note
  
  // Quick fade out
  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
  
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.3);
}

// DECK GENERATION
function buildDeck(cfg) {
  const { rows, cols } = cfg;
  const pairsNeeded = (rows * cols) / 2;
  const emojis = shuffle([...THEMES[currentTheme].emojis]).slice(0, pairsNeeded);

  const deck = [];
  emojis.forEach((emoji, i) => {
    deck.push({ emoji, uid: i });
    deck.push({ emoji, uid: i });
  });
  return shuffle(deck);
}

// RENDERING
function renderGrid(cfg) {
  const { rows, cols } = cfg;
  DOM.gameGrid.innerHTML = '';
  DOM.gameGrid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
  DOM.gameGrid.style.gridTemplateRows = `repeat(${rows}, 1fr)`;

  State.cards.forEach((card, index) => {
    const btn = document.createElement('button');
    btn.className = 'card';
    btn.dataset.index = index;
    btn.innerHTML = `
      <div class="card-front">
        <div class="card-emoji">${card.emoji}</div>
      </div>
      <div class="card-back"></div>
    `;

    btn.addEventListener('click', () => onCardClick(index, btn));
    DOM.gameGrid.appendChild(btn);
  });
}

// CARD CLICK HANDLER
function onCardClick(index, cardEl) {
  // Guard conditions
  if (State.busy)                                return;
  if (cardEl.classList.contains('flipped'))      return;
  if (cardEl.classList.contains('matched'))      return;
  if (State.flipped.length >= 2)                 return;

  // Start timer on first card
  if (State.flipped.length === 0 && !State.timerID) {
    startTimer();
  }

  // Flip card
  cardEl.classList.add('flipped');
  State.flipped.push(index);

  // Check pair when 2 cards are flipped
  if (State.flipped.length === 2) {
    State.busy = true;
    State.moves++;
    updateStats();
    setTimeout(checkPair, 650);
  }
}

// PAIR CHECK
function checkPair() {
  const [i1, i2] = State.flipped;
  const c1 = State.cards[i1];
  const c2 = State.cards[i2];
  const el1 = cardEl(i1);
  const el2 = cardEl(i2);

  if (c1.uid === c2.uid) {
    // MATCH
    el1.classList.add('matched');
    el2.classList.add('matched');
    State.matched += 2;

    // Play match sound if sound is enabled
    if (Settings.sound) {
      playMatchSound();
    }

    if (State.matched === State.cards.length) {
      // All matched -> win
      setTimeout(triggerWin, 400);
    }
  } else {
    // NO MATCH
    el1.classList.add('shake');
    el2.classList.add('shake');

    // Vibrate if wrong match and vibrate is enabled
    if (Settings.vibrate && navigator.vibrate) {
      navigator.vibrate([50, 30, 50]);
    }

    setTimeout(() => {
      el1.classList.remove('flipped', 'shake');
      el2.classList.remove('flipped', 'shake');
    }, 420);
  }

  // Reset for next turn
  State.flipped = [];
  State.busy = false;
}

function cardEl(index) {
  return DOM.gameGrid.children[index];
}

// TIMER
function startTimer() {
  State.timerID = setInterval(() => {
    State.time++;
    updateStats();
  }, 1000);
}

function stopTimer() {
  if (State.timerID) {
    clearInterval(State.timerID);
    State.timerID = null;
  }
}

// STATS UPDATE
function updateStats() {
  DOM.movesCounter.textContent = State.moves;
  DOM.timerDisplay.textContent = formatTime(State.time);
}

// WIN HANDLER
function triggerWin() {
  stopTimer();
  
  // Update best scores
  const diff = State.difficulty;
  if (!State.bestMoves[diff] || State.moves < State.bestMoves[diff]) {
    State.bestMoves[diff] = State.moves;
  }
  if (!State.bestTime[diff] || State.time < State.bestTime[diff]) {
    State.bestTime[diff] = State.time;
  }

  // Show win screen
  DOM.finalMoves.textContent = State.moves;
  DOM.finalTime.textContent = formatTime(State.time);
  DOM.diffBadge.textContent = diff.toUpperCase();
  
  // Check for new highscore
  const isNewHighscore = !State.bestMoves[diff] || State.moves === State.bestMoves[diff];
  DOM.newHighscoreRow.style.display = isNewHighscore ? 'flex' : 'none';

  // Confetti effect
  createConfetti();

  openOverlay(DOM.winOverlay);
}

function createConfetti() {
  const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b', '#6ab04c'];
  const confettiCount = 50;

  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti-piece';
    confetti.style.left = Math.random() * 100 + '%';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.animationDelay = Math.random() * 0.5 + 's';
    confetti.style.animationDuration = (Math.random() * 1 + 1) + 's';
    
    DOM.confettiWrap.appendChild(confetti);
    
    // Remove after animation
    setTimeout(() => confetti.remove(), 2000);
  }
}

// RESTART FUNCTIONALITY
DOM.restartBtn.addEventListener('click', () => {
  if (State.difficulty && State.playerName) {
    State.cards = buildDeck(GameConfig[State.difficulty]);
    State.flipped = [];
    State.matched = 0;
    State.moves = 0;
    State.time = 0;
    State.busy = false;
    stopTimer();
    updateStats();
    renderGrid(GameConfig[State.difficulty]);
    DOM.restartBtn.style.transform = 'rotate(360deg)';
    setTimeout(() => {
      DOM.restartBtn.style.transform = 'rotate(0deg)';
    }, 300);
  }
});

// SETTINGS
const Settings = {
  music: true,
  sound: true,
  vibrate: false,
  haptic: true,
  themeColor: 'yellow',
  animationStyle: 'smooth',
  cardStyle: 'soft'
};

// Open/Close Settings
const settingsBtn = document.querySelector('.s-settings');
const settingsOverlay = document.getElementById('settingsOverlay');
const settingsCloseBtn = document.getElementById('settingsCloseBtn');

if (settingsBtn) {
  settingsBtn.addEventListener('click', () => openOverlay(settingsOverlay));
}
if (settingsCloseBtn) {
  settingsCloseBtn.addEventListener('click', () => closeOverlay(settingsOverlay));
}
if (settingsOverlay) {
  settingsOverlay.addEventListener('click', e => {
    if (e.target === settingsOverlay) closeOverlay(settingsOverlay);
  });
}

// More Games Popup Function
function showMoreGamesPopup() {
  // Create popup content
  const popupContent = `
    <div class="more-games-popup">
      <div class="popup-icon">🎮</div>
      <h2>MORE GAMES</h2>
      <p>Exciting new games coming soon!</p>
      <div class="coming-soon-list">
        <div class="game-item">
          <span class="game-emoji">🧩</span>
          <span class="game-name">Puzzle Mania</span>
          <span class="game-status">Coming Soon</span>
        </div>
        <div class="game-item">
          <span class="game-emoji">🎯</span>
          <span class="game-name">Target Master</span>
          <span class="game-status">Coming Soon</span>
        </div>
        <div class="game-item">
          <span class="game-emoji">🏁</span>
          <span class="game-name">Speed Racer</span>
          <span class="game-status">Coming Soon</span>
        </div>
      </div>
      <button class="close-popup-btn">CLOSE</button>
    </div>
  `;
  
  // Create overlay
  const overlay = document.createElement('div');
  overlay.className = 'overlay active';
  overlay.innerHTML = popupContent;
  
  // Add to page
  document.body.appendChild(overlay);
  
  // Add close functionality
  const closeBtn = overlay.querySelector('.close-popup-btn');
  closeBtn.addEventListener('click', () => {
    overlay.classList.remove('active');
    setTimeout(() => document.body.removeChild(overlay), 300);
  });
  
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('active');
      setTimeout(() => document.body.removeChild(overlay), 300);
    }
  });
}

// GAME ICON FUNCTIONALITY - More Games
const gameIconBtn = document.querySelector('.s-more');
if (gameIconBtn) {
  gameIconBtn.addEventListener('click', () => {
    // Show a simple "Coming Soon" popup
    showMoreGamesPopup();
    
    // Trigger haptic feedback if enabled
    if (Settings.haptic && navigator.vibrate) {
      navigator.vibrate(10);
    }
  });
}

// HOME PAGE SOUND TOGGLE
const homeSoundBtn = document.querySelector('.s-sound');
if (homeSoundBtn) {
  // Set initial state based on Settings
  homeSoundBtn.classList.toggle('active', Settings.sound);
  updateSoundIcon(homeSoundBtn, Settings.sound);
  
  homeSoundBtn.addEventListener('click', () => {
    homeSoundBtn.classList.toggle('active');
    Settings.sound = homeSoundBtn.classList.contains('active');
    updateSoundIcon(homeSoundBtn, Settings.sound);
    console.log('Home sound toggle:', Settings.sound);
    
    // Trigger haptic feedback if enabled
    if (Settings.haptic && navigator.vibrate) {
      navigator.vibrate(10);
    }
    
    // Update settings popup sound button to match
    const settingsSoundBtn = document.getElementById('soundToggle');
    if (settingsSoundBtn) {
      settingsSoundBtn.classList.toggle('active', Settings.sound);
    }
  });
}

// Update sound icon based on state
function updateSoundIcon(button, isSoundOn) {
  if (isSoundOn) {
    button.innerHTML = '🔊<span class="sound-waves">🌊</span>';
    button.classList.add('sound-on');
  } else {
    button.innerHTML = '🔇';
    button.classList.remove('sound-on');
  }
}

// Toggle Buttons (Music, Sound, Vibrate, Haptic)
document.querySelectorAll('.toggle-btn').forEach(btn => {
  const setting = btn.dataset.setting;
  
  // Set initial state
  if (Settings[setting]) {
    btn.classList.add('active');
  }
  
  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    Settings[setting] = btn.classList.contains('active');
    console.log('Setting changed:', setting, Settings[setting]);
    
    // Sync home page sound button if sound setting changed
    if (setting === 'sound') {
      const homeSoundBtn = document.querySelector('.s-sound');
      if (homeSoundBtn) {
        homeSoundBtn.classList.toggle('active', Settings.sound);
        updateSoundIcon(homeSoundBtn, Settings.sound);
      }
      
      // Update settings sound icon too
      const settingsSoundIcon = btn.querySelector('.toggle-icon');
      if (settingsSoundIcon) {
        updateSettingsSoundIcon(settingsSoundIcon, Settings.sound);
      }
    }
    
    // Trigger haptic feedback if enabled
    if (Settings.haptic && navigator.vibrate) {
      navigator.vibrate(10);
    }
  });
});

// Update settings sound icon
function updateSettingsSoundIcon(icon, isSoundOn) {
  if (isSoundOn) {
    icon.textContent = '🔊';
    icon.classList.add('sound-on');
  } else {
    icon.textContent = '🔇';
    icon.classList.remove('sound-on');
  }
}

// Initialize settings sound icon
const settingsSoundBtn = document.getElementById('soundToggle');
if (settingsSoundBtn) {
  const settingsSoundIcon = settingsSoundBtn.querySelector('.toggle-icon');
  if (settingsSoundIcon) {
    updateSettingsSoundIcon(settingsSoundIcon, Settings.sound);
  }
}

// Color Selection
document.querySelectorAll('.color-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    Settings.themeColor = btn.dataset.color;
    console.log('Theme color changed:', Settings.themeColor);
    
    // Apply color theme
    applyThemeColor(Settings.themeColor);
  });
});

function applyThemeColor(color) {
  // Implementation for applying theme color
  console.log('Applying theme color:', color);
}

// INITIALIZATION

// INFO BUTTON -> navigate to about page
const infoBtn = document.querySelector('.s-info');
if (infoBtn) {
  infoBtn.addEventListener('click', () => {
    window.location.href = 'about.html';
  });
}

// THEME SELECTION
const themeCards = document.querySelectorAll('.theme-card');
themeCards.forEach(card => {
  card.addEventListener('click', () => {
    const theme = card.dataset.theme;
    if (theme && THEMES[theme]) {
      currentTheme = theme;
      
      // Update UI
      themeCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      
      console.log('Theme selected:', theme);
    }
  });
});

const themeSelectBtns = document.querySelectorAll('.theme-select-btn');
themeSelectBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const card = btn.closest('.theme-card');
    if (card) {
      const theme = card.dataset.theme;
      if (theme && THEMES[theme]) {
        currentTheme = theme;
        
        // Update UI
        themeCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        
        console.log('Theme selected via button:', theme);
        
        // Close theme overlay
        const themeOverlay = document.getElementById('themeOverlay');
        if (themeOverlay) {
          closeOverlay(themeOverlay);
        }
      }
    }
  });
});

// MODE SELECTION
DOM.playBtn.addEventListener('click', () => openOverlay(DOM.modeOverlay));
DOM.modeCloseBtn.addEventListener('click', () => closeOverlay(DOM.modeOverlay));

if (DOM.modeOverlay) {
  DOM.modeOverlay.addEventListener('click', e => {
    if (e.target === DOM.modeOverlay) closeOverlay(DOM.modeOverlay);
  });
}

// Difficulty buttons
document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const diff = btn.dataset.diff;
    if (diff && GameConfig[diff]) {
      State.difficulty = diff;
      startGame(diff);
    }
  });
});

function startGame(difficulty) {
  const cfg = GameConfig[difficulty];
  State.difficulty = difficulty;
  State.cards = buildDeck(cfg);
  State.flipped = [];
  State.matched = 0;
  State.moves = 0;
  State.time = 0;
  State.busy = false;
  
  updateStats();
  renderGrid(cfg);
  showScreen(DOM.gameScreen);
  closeOverlay(DOM.modeOverlay);
}

// BACK TO MENU
DOM.backBtn.addEventListener('click', () => {
  stopTimer();
  showScreen(DOM.startScreen);
});

// PLAY AGAIN
DOM.playAgainBtn.addEventListener('click', () => {
  closeOverlay(DOM.winOverlay);
  startGame(State.difficulty);
});

// MENU FROM WIN SCREEN
DOM.menuBtn.addEventListener('click', () => {
  closeOverlay(DOM.winOverlay);
  showScreen(DOM.startScreen);
});

// STARTUP
showScreen(DOM.startScreen);