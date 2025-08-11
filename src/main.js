// Toggle coração favoritar
document.querySelectorAll('.favoritar').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    btn.textContent = btn.classList.contains('active') ? '❤️' : '♡';
  });
});
