// --- Returning function (bonus multiplier) ---
function multiplier(factor) {
  return function(points) {
    return points * factor;
  };
}
const doublePoints = multiplier(2);

// --- Game variables ---
let score = 0;
let startTime;
let gameTime = 20;
let timerId;

// DOM elements
const startBtn = document.getElementById("startBtn");
const timerEl = document.getElementById("timer");
const scoreEl = document.getElementById("score");
const gameArea = document.getElementById("gameArea");
const resultEl = document.getElementById("result");

// --- Callback for result handling ---
function handleClick(callback) {
  const reactionTime = (Date.now() - startTime) / 1000; // in seconds
  let points = reactionTime < 0.5 ? doublePoints(10) : 10; // fast clicks = bonus
  callback(points, reactionTime);
}

// --- Callback function implementation ---
function showResult(points, reactionTime) {
  score += points;
  scoreEl.textContent = `Score: ${score}`;
  resultEl.textContent = `⏱️ Your time: ${reactionTime.toFixed(2)}s | +${points} points`;
}

// --- Create random shape ---
function createShape() {
  const shape = document.createElement("div");
  const size = Math.floor(Math.random() * 100) + 50; // random size
  shape.style.width = `${size}px`;
  shape.style.height = `${size}px`;
  shape.style.background = "#" + Math.floor(Math.random()*16777215).toString(16);
  shape.classList.add("shape");

  // random circle or square
  shape.style.borderRadius = Math.random() > 0.5 ? "50%" : "0%";

  // random position
  shape.style.top = Math.random() * (gameArea.clientHeight - size) + "px";
  shape.style.left = Math.random() * (gameArea.clientWidth - size) + "px";

  // start timing when shape appears
  startTime = Date.now();

  // add click event
  shape.addEventListener("click", () => {
    handleClick(showResult); // <-- callback used here
    gameArea.innerHTML = ""; // remove old shape
    setTimeout(createShape, Math.random() * 2000); // next shape after delay
  });

  gameArea.appendChild(shape);
}

// --- Timer handling ---
function startTimer() {
  gameTime = 20;
  timerEl.textContent = `Time Left: ${gameTime}s`;
  timerId = setInterval(() => {
    gameTime--;
    timerEl.textContent = `Time Left: ${gameTime}s`;
    if (gameTime <= 0) {
      clearInterval(timerId);
      gameArea.innerHTML = "";
      resultEl.textContent = "⏹️ Game Over!";
    }
  }, 1000);
}

// --- Start game ---
startBtn.addEventListener("click", () => {
  score = 0;
  scoreEl.textContent = "Score: 0";
  resultEl.textContent = "";
  gameArea.innerHTML = "";
  clearInterval(timerId);
  startTimer();
  setTimeout(createShape, Math.random() * 2000); // first shape
});
