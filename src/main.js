const SLIDES_COUNT = 3;
const CODE_ARROW_LEFT = 'ArrowLeft';
const CODE_ARROW_RIGHT = 'ArrowRight';
const CODE_SPACE = 'Space';
const FA_PAUSE = '<i class="fas fa-pause"></i>';
const FA_PLAY = '<i class="fas fa-play"></i>';
const TIMER_INTERVAL = 2000;

let currentSlide = 0;
let isPlaying = true;
let timerId = null;
let swipeStartX = 0;
let swipeEndX = 0;

let carousel, slidesContainer, slides, indicatorsContainer, indicators,
  controlsContainer, pauseBtn, prevBtn, nextBtn;

function cacheDom() {
  carousel = document.querySelector('#carousel');
  slidesContainer = document.querySelector('#slides-container');
  slides = Array.from(document.querySelectorAll('.slide'));
  indicatorsContainer = document.querySelector('#indicators-container');
  indicators = Array.from(document.querySelectorAll('.indicator'));
  controlsContainer = document.querySelector('#controls-container');
  pauseBtn = document.querySelector('#pause-btn');
  prevBtn = document.querySelector('#prev-btn');
  nextBtn = document.querySelector('#next-btn');
}

function setActiveSlide(index) {
  slides.forEach(s => s.classList.remove('active'));
  indicators.forEach(i => i.classList.remove('active'));

  slides[index].classList.add('active');
  indicators[index].classList.add('active');
}

function goToSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  setActiveSlide(currentSlide);
}

function nextSlide() {
  goToSlide(currentSlide + 1);
}

function prevSlide() {
  goToSlide(currentSlide - 1);
}

function startTimer() {
  stopTimer();
  timerId = setInterval(nextSlide, TIMER_INTERVAL);
  isPlaying = true;
  pauseBtn.innerHTML = FA_PAUSE;
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
  isPlaying = false;
  pauseBtn.innerHTML = FA_PLAY;
}

function stopTimerOnUserAction() {
  stopTimer();
}

function pausePlayHandler() {
  isPlaying ? stopTimer() : startTimer();
}

function nextHandler() {
  stopTimerOnUserAction();
  nextSlide();
}

function prevHandler() {
  stopTimerOnUserAction();
  prevSlide();
}

function indicatorClickHandler(e) {
  if (!e.target.classList.contains('indicator')) return;
  stopTimerOnUserAction();
  goToSlide(+e.target.dataset.slideTo);
}

function keydownHandler(e) {
  if (e.code === CODE_SPACE) e.preventDefault();

  switch (e.code) {
    case CODE_ARROW_LEFT:
      prevHandler();
      break;
    case CODE_ARROW_RIGHT:
      nextHandler();
      break;
    case CODE_SPACE:
      pausePlayHandler();
      break;
  }
}

function swipeStartHandler(e) {
  const point =
    (e.touches && e.touches[0]) ||
    (e.changedTouches && e.changedTouches[0]) ||
    e;

  swipeStartX = point.clientX ?? point.pageX ?? point.screenX ?? 0;
}

function swipeEndHandler(e) {
  const point =
    (e.changedTouches && e.changedTouches[0]) ||
    (e.touches && e.touches[0]) ||
    e;

  swipeEndX = point.clientX ?? point.pageX ?? point.screenX ?? 0;

  const delta = swipeEndX - swipeStartX;

  if (delta > 100) prevHandler();
  if (delta < -100) nextHandler();
}

function init() {
  cacheDom();
  setActiveSlide(0);

  pauseBtn.addEventListener('click', pausePlayHandler);
  prevBtn.addEventListener('click', prevHandler);
  nextBtn.addEventListener('click', nextHandler);

  indicatorsContainer.addEventListener('click', indicatorClickHandler);
  document.addEventListener('keydown', keydownHandler);

  slidesContainer.addEventListener('touchstart', swipeStartHandler, { passive: true });
  slidesContainer.addEventListener('touchend', swipeEndHandler);
  slidesContainer.addEventListener('mousedown', swipeStartHandler);
  slidesContainer.addEventListener('mouseup', swipeEndHandler);
  slidesContainer.addEventListener('dragstart', e => e.preventDefault());

  startTimer();
}

window.currentSlide = currentSlide;
window.isPlaying = isPlaying;
window.timerId = timerId;
window.swipeStartX = swipeStartX;
window.swipeEndX = swipeEndX;

window.pausePlayHandler = pausePlayHandler;
window.nextHandler = nextHandler;
window.prevHandler = prevHandler;
window.indicatorClickHandler = indicatorClickHandler;
window.keydownHandler = keydownHandler;
window.swipeStartHandler = swipeStartHandler;
window.swipeEndHandler = swipeEndHandler;
window.init = init;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
