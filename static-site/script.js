function updateClock() {
  document.getElementById('clock').textContent = new Date().toLocaleTimeString();
}
updateClock();
setInterval(updateClock, 1000);

let visits = Number(localStorage.getItem('visits') || 0) + 1;
localStorage.setItem('visits', visits);
document.getElementById('visits').textContent = visits;
