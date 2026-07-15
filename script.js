const pad = document.getElementById("pad");
const padText = document.getElementById("padText");
const lastValue = document.getElementById("lastValue");
const bestValue = document.getElementById("bestValue");
const avgValue = document.getElementById("avgValue");

const STATE = { IDLE: "idle", WAITING: "waiting", GO: "go", EARLY: "early" };
let state = STATE.IDLE;
let timeoutId = null;
let goStartTime = 0;
let history = [];
let best = Number(localStorage.getItem("reaktionstest-best")) || null;

updateStats();

function setState(next, text, className) {
  state = next;
  padText.textContent = text;
  pad.className = "pad" + (className ? ` ${className}` : "");
}

function startRound() {
  setState(STATE.WAITING, "Warte auf Grün …", "waiting");
  const delay = 1500 + Math.random() * 2500;
  timeoutId = setTimeout(() => {
    goStartTime = performance.now();
    setState(STATE.GO, "JETZT KLICKEN!", "go");
  }, delay);
}

function handleClick() {
  if (state === STATE.IDLE) {
    startRound();
    return;
  }

  if (state === STATE.WAITING) {
    clearTimeout(timeoutId);
    setState(STATE.EARLY, "Zu früh! Nochmal klicken zum Neustart.", "early");
    return;
  }

  if (state === STATE.GO) {
    const reactionMs = Math.round(performance.now() - goStartTime);
    recordResult(reactionMs);
    setState(STATE.IDLE, `${reactionMs} ms — nochmal klicken`, "");
    return;
  }

  if (state === STATE.EARLY) {
    setState(STATE.IDLE, "Klicken zum Starten", "");
    return;
  }
}

function recordResult(ms) {
  lastValue.textContent = `${ms} ms`;

  if (best === null || ms < best) {
    best = ms;
    localStorage.setItem("reaktionstest-best", String(best));
  }

  history.push(ms);
  if (history.length > 5) history.shift();

  updateStats();
}

function updateStats() {
  bestValue.textContent = best !== null ? `${best} ms` : "–";
  if (history.length) {
    const avg = Math.round(history.reduce((a, b) => a + b, 0) / history.length);
    avgValue.textContent = `${avg} ms`;
  } else {
    avgValue.textContent = "–";
  }
}

pad.addEventListener("click", handleClick);
