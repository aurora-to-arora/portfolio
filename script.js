const startBtn = document.getElementById('start-btn');
const startScreen = document.getElementById('start-screen');

startBtn.addEventListener('click', () => {
  startScreen.classList.add('start-zoom');

  setTimeout(() => {
    alert('Next: Vehicle Selection Screen 🚗🛵🏍️');
    // Here we’ll load the vehicle screen next
  }, 800);
});
