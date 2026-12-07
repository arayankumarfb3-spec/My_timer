
const minutesInput = document.getElementById("minutesInput");
const secondsInput = document.getElementById("secondsInput");
const display = document.getElementById("display");
const statusText = document.getElementById("status");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

let remainingSeconds = 5 * 60;
let intervalId = null;

function formatTime(totalSec) {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function updateDisplay() {
  display.textContent = formatTime(remainingSeconds);
}

function getInputSeconds() {
  const mins = Math.max(0, parseInt(minutesInput.value, 10) || 0);
  let secs = Math.max(0, parseInt(secondsInput.value, 10) || 0);
  if (secs > 59) {
    secs = 59;
    secondsInput.value = 59;
  }
  return mins * 60 + secs;
}

function startTimer() {
  if (intervalId !== null) return;

  if (remainingSeconds <= 0) {
    remainingSeconds = getInputSeconds();
  }
  if (remainingSeconds <= 0) {
    statusText.textContent = "कृपया 0 से बड़ा समय डालें";
    return;
  }

  statusText.textContent = "Running...";
  intervalId = setInterval(() => {
    remainingSeconds--;
    updateDisplay();

    if (remainingSeconds <= 0) {
      clearInterval(intervalId);
      intervalId = null;
      remainingSeconds = 0;
      updateDisplay();
      statusText.textContent = "Time Up! समय पूरा हो गया";
    }
  }, 1000);
}

function pauseTimer() {
  if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
    statusText.textContent = "Paused";
  }
}

function resetTimer() {
  pauseTimer();
  remainingSeconds = getInputSeconds();
  updateDisplay();
  statusText.textContent = "Reset हो गया";
}

minutesInput.addEventListener("change", () => {
  if (intervalId === null) {
    remainingSeconds = getInputSeconds();
    updateDisplay();
  }
});

secondsInput.addEventListener("change", () => {
  if (intervalId === null) {
    remainingSeconds = getInputSeconds();
    updateDisplay();
  }
});

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

updateDisplay();
