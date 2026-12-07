const minutesInput = document.getElementById("minutesInput");
const secondsInput = document.getElementById("secondsInput");
const display = document.getElementById("display");
const statusText = document.getElementById("status");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

let remainingSeconds = 5 * 60;
let intervalId = null;
let audioCtx = null;

function playTickSound() {
  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(900, audioCtx.currentTime);

    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.045);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.05);
  } catch (err) {
    // अगर डिवाइस या ब्राउज़र ऑडियो ब्लॉक करे तो एरर न आए
  }
}

function playDoneSound() {
  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(660, audioCtx.currentTime);

    gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.45);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.46);
  } catch (err) {}
}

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

  // Start बटन दबाने पर ऑडियो अनलॉक और पहला टिक
  playTickSound();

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
      playDoneSound();
    } else {
      playTickSound();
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
