// footer year
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Rotating slogans (smooth fade) ---------- */
const slogans = [
  "Eat real food, not too much.",
  "Small habits, big changes.",
  "Move a little every day.",
  "Colour your plate with plants.",
  "Sleep well, live well."
];
const sloganEl = document.getElementById('slogan');
let sIdx = 0;
function swapSlogan(){
  if (!sloganEl) return;
  sloganEl.classList.remove('fade-in');
  sloganEl.classList.add('fade-out');
  setTimeout(()=>{
    sIdx = (sIdx + 1) % slogans.length;
    sloganEl.textContent = slogans[sIdx];
    sloganEl.classList.remove('fade-out');
    sloganEl.classList.add('fade-in');
  }, 400);
}
if (sloganEl) setInterval(swapSlogan, 4000);

/* ---------- Daily tip (no-repeat on refresh) ---------- */
const tips = [
  "Drink a glass of water first thing in the morning.",
  "Add a fist-sized veg to each meal.",
  "Take a 5-minute walk between study sessions.",
  "Aim for 7–8 hours of sleep tonight.",
  "Swap one sugary drink for water today."
];
const tipEl = document.getElementById('daily-tip');
try {
  const todayKey = new Date().toISOString().slice(0,10); // YYYY-MM-DD
  const saved = JSON.parse(localStorage.getItem('gb_tip') || 'null');
  let tip;
  if (saved && saved.date === todayKey) {
    tip = saved.text;
  } else {
    // choose a tip that’s different from yesterday’s if possible
    const last = saved?.text;
    const pool = tips.filter(t => t !== last);
    tip = pool.length ? pool[Math.floor(Math.random()*pool.length)] : tips[0];
    localStorage.setItem('gb_tip', JSON.stringify({date: todayKey, text: tip}));
  }
  if (tipEl) tipEl.textContent = tip;
} catch { if (tipEl) tipEl.textContent = tips[0]; }

/* ---------- Newsletter store (local only) ---------- */
const form = document.getElementById('newsletter-form');
if (form){
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    if (!email) return;
    localStorage.setItem('gb_newsletter', email);
    form.reset();
    alert('Subscribed locally!');
  });
}

/* ---------- Scroll reveal for the tip card ---------- */
const reveal = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver((entries)=>{
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('revealed');
      obs.unobserve(e.target);
    }
  });
},{threshold:0.2});
reveal.forEach(el => obs.observe(el));

/* ---------- Dev tip: avoid stale cache during development ---------- */
// If you previously had a service worker registered, unregister it while developing:
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then(rs => rs.forEach(r => r.unregister()));
}
