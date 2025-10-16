// Toggle Ingredients
document.getElementById('toggleIngredients').addEventListener('click', function() {
  const ingredients = document.getElementById('ingredients');
  ingredients.classList.toggle('hidden');
  this.textContent = ingredients.classList.contains('hidden') ? 'Show Ingredients' : 'Hide Ingredients';
});

// Toggle Steps
document.getElementById('toggleSteps').addEventListener('click', function() {
  const steps = document.getElementById('steps');
  steps.classList.toggle('hidden');
  this.textContent = steps.classList.contains('hidden') ? 'Show Steps' : 'Hide Steps';
});

// Step Progress + Timer
let currentStep = 0;
let timerInterval;
let seconds = 0;
const stepsList = document.querySelectorAll('#steps li');
const nextBtn = document.getElementById('nextStep');
const startBtn = document.getElementById('startCooking');
const progress = document.getElementById('progress');
const timerDisplay = document.getElementById('timer');

// 🧁 Start Cooking
startBtn.addEventListener('click', () => {
  if (stepsList.length === 0) return;

  clearInterval(timerInterval);
  seconds = 0;
  updateTimer();
  timerInterval = setInterval(updateTimer, 1000);

  currentStep = 0;
  stepsList.forEach(step => step.classList.remove('active'));
  stepsList[currentStep].classList.add('active');

  nextBtn.classList.remove('hidden');
  startBtn.classList.add('hidden');
  progress.style.width = `${((currentStep + 1) / stepsList.length) * 100}%`;
});

// 🍰 Next Step
nextBtn.addEventListener('click', () => {
  if (currentStep < stepsList.length - 1) {
    stepsList[currentStep].classList.remove('active');
    currentStep++;
    stepsList[currentStep].classList.add('active');
    progress.style.width = `${((currentStep + 1) / stepsList.length) * 100}%`;
  } else {
    clearInterval(timerInterval);
    nextBtn.classList.add('hidden');
    startBtn.classList.remove('hidden');
    stepsList[currentStep].classList.remove('active');
    progress.style.width = '100%';
    alert('🎉 Cake is ready! Enjoy your dessert!');
  }
});

// 🕒 Timer Function
function updateTimer() {
  seconds++;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  timerDisplay.textContent = `⏱ Timer: ${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
