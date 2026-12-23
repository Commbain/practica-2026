// Скрипт выбирает все блоки .block (описания тем) и включает для них кастомный скролл SimpleBar
const blocks = document.querySelectorAll('.block');

// Настройки скролла: полоса появляется при наведении, можно кликать по треку
const options = {
  autoHide: true,
  forceVisible: false,
  clickOnTrack: true,
  timeout: 1000,
  scrollbarMinSize: 60,
  scrollbarMaxSize: 0
};

// Инициализация SimpleBar для каждого выбранного блока
document.querySelectorAll('.block').forEach(el => {
  new SimpleBar(el, options);
});
