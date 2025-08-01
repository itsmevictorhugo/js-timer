const start = document.querySelector(".start");
const pause = document.querySelector(".pause");
const time = document.querySelector(".time");
const reset = document.querySelector(".reset");

start.addEventListener("click", startTime);
pause.addEventListener("click", pauseTime);
reset.addEventListener('dblclick', resetTime);

let i = 0;
let timer;

function startTime() {
  timer = setInterval(() => {
    time.innerText = i++;
  }, 100);
  start.setAttribute("disabled", "");
}

function pauseTime() {
  clearInterval(timer);
  start.removeAttribute("disabled");
}

function resetTime() {
  time.innerText = 0;
  i = 0;
}
