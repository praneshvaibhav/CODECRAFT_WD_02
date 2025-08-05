let startTime = 0;
let updatedTime = 0;
let difference = 0;
let timerInterval;
let running = false;
let lapCount = 1;

const timeDisplay = document.getElementById('time-display');

const startPauseBtn = document.getElementById('startPauseBtn');
const lapBtn = document.getElementById('lapBtn');
const resetBtn = document.getElementById('resetBtn');
const lapsList = document.getElementById('laps-list');

function formatTime(ms) {
  const milliseconds = Math.floor((ms % 1000) / 10);
  const seconds = Math.floor((ms / 1000) % 60);
  const minutes = Math.floor((ms / (1000 * 60)) % 60);
  const hours = Math.floor(ms / (1000 * 60 * 60));

  return `${hours.toString().padStart(2, '0')}:${minutes
    .toString().padStart(2, '0')}:${seconds
    .toString().padStart(2, '0')}.${milliseconds
    .toString().padStart(2, '0')}`;
}

startPauseBtn.addEventListener('click', () => {
  if (!running) {
    startTime = Date.now() - difference;
    timerInterval = setInterval(() => {
      updatedTime = Date.now() - startTime;
      timeDisplay.textContent = formatTime(updatedTime);
    }, 10);

    running = true;
    startPauseBtn.textContent = 'Pause';
    startPauseBtn.classList.remove('start');
    startPauseBtn.classList.add('pause');
    lapBtn.disabled = false;
    resetBtn.disabled = false;
  } else {
    clearInterval(timerInterval);
    running = false;
    difference = updatedTime;
    startPauseBtn.textContent = 'Resume';
    startPauseBtn.classList.remove('pause');
    startPauseBtn.classList.add('start');
  }
});

resetBtn.addEventListener('click', () => {
  clearInterval(timerInterval);
  running = false;
  timeDisplay.textContent = '00:00:00.00';
  difference = 0;
  lapCount = 1;
  lapsList.innerHTML = '';
  startPauseBtn.textContent = 'Start';
  startPauseBtn.classList.remove('pause');
  startPauseBtn.classList.add('start');
  lapBtn.disabled = true;
  resetBtn.disabled = true;
});

lapBtn.addEventListener('click', () => {
  const lapTime = formatTime(updatedTime);
  const li = document.createElement('li');
  li.textContent = `Lap ${lapCount++}: ${lapTime}`;
  lapsList.appendChild(li);
});
