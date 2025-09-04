/* ==========  LOADER LOGIC  ========== */
const loadingNumber = document.querySelector('#loadingNumber');
const loadingCircle = document.querySelector('.loading-circle');
const loaderWrapper = document.getElementById('loader-wrapper');
const mainForm     = document.getElementById('mainForm');
let load = 0;

const loaderInterval = setInterval(() => {
  load += (load < 100);
  loadingNumber.textContent = load;
  loadingCircle.style.background = `
    conic-gradient(from 0deg at 50% 50%, 
    rgba(111,123,247,1) 0%, 
    rgba(155,248,244,1) ${load}%, 
    #ecf0f3 ${load}%)`;

  if (load === 100) {
    clearInterval(loaderInterval);
    loaderWrapper.style.opacity = 0;
    mainForm.style.opacity = 1;
    setTimeout(() => loaderWrapper.remove(), 600);
  }
}, 30);

/* ==========  ORIGINAL FORM JS  ========== */
let switchCtn  = document.querySelector("#switch-cnt");
let switchC1   = document.querySelector("#switch-c1");
let switchC2   = document.querySelector("#switch-c2");
let switchCircle = document.querySelectorAll(".switch__circle");
let switchBtn    = document.querySelectorAll(".switch-btn");
let aContainer   = document.querySelector("#a-container");
let bContainer   = document.querySelector("#b-container");
let allButtons   = document.querySelectorAll(".submit");

const prevent = e => e.preventDefault();

const changeForm = () => {
  switchCtn.classList.add("is-gx");
  setTimeout(() => switchCtn.classList.remove("is-gx"), 1500);

  switchCtn.classList.toggle("is-txr");
  switchCircle[0].classList.toggle("is-txr");
  switchCircle[1].classList.toggle("is-txr");

  switchC1.classList.toggle("is-hidden");
  switchC2.classList.toggle("is-hidden");
  aContainer.classList.toggle("is-txl");
  bContainer.classList.toggle("is-txl");
  bContainer.classList.toggle("is-z200");
};

window.addEventListener("load", () => {
  [...allButtons].forEach(btn => btn.addEventListener("click", prevent));
  [...switchBtn].forEach(btn => btn.addEventListener("click", changeForm));
});