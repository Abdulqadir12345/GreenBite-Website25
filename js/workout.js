// Rename 'form' to 'workoutForm' to avoid conflict
const workoutForm = document.getElementById("workout-form");
const planEl = document.getElementById("workout-plan");
const timerEl = document.getElementById("workout-timer");

const EXERCISES = {
  arms: [
    "Push-ups",
    "Tricep dips",
    "Bicep curls",
    "Plank shoulder taps",
    "Diamond push-ups",
    "Hammer curls",
  ],
  legs: [
    "Squats",
    "Lunges",
    "Glute bridges",
    "Calf raises",
    "Wall sit",
    "Jump squats",
  ],
  full: [
    "Burpees",
    "Mountain climbers",
    "Jumping jacks",
    "High knees",
    "Plank",
    "Bear crawl",
  ],
};

// Function to pick random exercises from selected area
function pick(arr, n = 4) {
  return arr.slice(0, n);
}

// Function to generate the workout plan
function generatePlan(area) {
  const picks = pick(EXERCISES[area] || EXERCISES.full, 4);
  return picks
    .map((e, i) => `${i + 1}. ${e} — 40s on / 20s rest`)
    .join("<br>");
}

// Function to beep the timer (alarm sound)
function beep(freq = 880, duration = 180) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = freq;
    o.connect(g);
    g.connect(ctx.destination);
    o.start();
    g.gain.setValueAtTime(0.15, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration / 1000);
    setTimeout(() => {
      o.stop();
      ctx.close();
    }, duration + 50);
  } catch (e) {}
}

// Function to create a pulse effect on timer
function pulse(el) {
  el.classList.remove("pulse");
  void el.offsetWidth; // trigger reflow
  el.classList.add("pulse");
}

// Timer function for countdown
function startCountdown(seconds) {
  let remaining = seconds;
  timerEl.textContent = `${remaining}s`;
  pulse(timerEl);
  const id = setInterval(() => {
    remaining--;
    timerEl.textContent = `${remaining}s`;
    pulse(timerEl);
    if ([3, 2, 1].includes(remaining)) beep(660, 120);
    if (remaining <= 0) {
      clearInterval(id);
      beep(980, 250);
      alert("Time!");
    }
  }, 1000);
}

// Event listener to generate plan when form is submitted
workoutForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const area = workoutForm.area.value;
  planEl.innerHTML = generatePlan(area);
});

// Event listener to start the timer
document.getElementById("start-timer")?.addEventListener("click", () =>
  startCountdown(40)
);
