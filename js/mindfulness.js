// Breathing animation: INHALE / EXHALE
const breath = document.getElementById('breath');
let phase = 'inhale';

if (breath) {
  setInterval(() => {
    phase = phase === 'inhale' ? 'exhale' : 'inhale';
    breath.textContent = phase.toUpperCase();
    breath.style.transform = phase === 'inhale' ? 'scale(1.2)' : 'scale(1)';
  }, 4000); // Change every 4 seconds
}

// Meditation Timer (5 minutes)
const timerEl = document.getElementById('meditation-timer');
let t = 300; // 5 minutes in seconds
let running = false;
let intv = null;

// Render the timer in MM:SS format
function render() {
  if (timerEl) {
    timerEl.textContent = new Date(t * 1000).toISOString().substring(14, 19);
  }
}
render();

// Load sessions count (stored in localStorage)
function loadSessions() {
  try {
    return JSON.parse(localStorage.getItem('gb_sessions') || '0') || 0;
  } catch {
    return 0;
  }
}

// Save sessions count (to localStorage)
function saveSessions(n) {
  localStorage.setItem('gb_sessions', JSON.stringify(n));
}

// Update UI with session count
function updateSessionUI() {
  const el = document.getElementById('session-count');
  if (el) el.textContent = loadSessions();
}
updateSessionUI();

// Complete a session and reset the timer
function completeSession() {
  saveSessions(loadSessions() + 1);
  updateSessionUI();
  alert('Session complete ✨');
}

// Start Timer
document.getElementById('timer-start')?.addEventListener('click', () => {
  if (running) return; // Prevent starting multiple timers

  running = true;
  intv = setInterval(() => {
    if (t > 0) {
      t--;
      render();
    } else {
      clearInterval(intv);
      running = false;
      t = 300; // Reset to 5 minutes
      render();
      completeSession();
    }
  }, 1000);
});

// Reset Timer
document.getElementById('timer-reset')?.addEventListener('click', () => {
  clearInterval(intv);
  running = false;
  t = 300; // Reset to 5 minutes
  render();
});
