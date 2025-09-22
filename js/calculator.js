const formC = document.getElementById('calc-form');
const out = document.getElementById('results');

function mifflinStJeor(gender, weight, height, age) {
  const s = (gender === 'Male') ? 5 : -161;
  return Math.round((10 * weight) + (6.25 * height) - (5 * age) + s);
}

formC?.addEventListener('submit', (e) => {
  e.preventDefault();
  const age = +document.getElementById('age').value;
  const gender = document.getElementById('gender').value;
  const height = +document.getElementById('height').value;
  const weight = +document.getElementById('weight').value;
  const activity = +document.getElementById('activity').value;

  const bmr = mifflinStJeor(gender, weight, height, age);
  const tdee = Math.round(bmr * activity);

  const carbs = Math.round((0.50 * tdee) / 4);    // 50% of calories / 4 cal per g
  const protein = Math.round((0.20 * tdee) / 4);  // 20%
  const fat = Math.round((0.30 * tdee) / 9);      // 30%

  out.innerHTML = `
    <h2>Results</h2>
    <p><strong>BMR:</strong> ${bmr} kcal/day</p>
    <p><strong>TDEE (with activity):</strong> ${tdee} kcal/day</p>
    <h3>Macros (grams/day)</h3>
    <ul>
      <li>${carbs} g Carbs (50%)</li>
      <li>${protein} g Protein (20%)</li>
      <li>${fat} g Fat (30%)</li>
    </ul>
  `;
});
