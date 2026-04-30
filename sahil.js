const cursor = document.querySelector('.cursor');
const outline = document.querySelector('.cursor-outline');

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';

  setTimeout(() => {
    outline.style.left = e.clientX + 'px';
    outline.style.top = e.clientY + 'px';
  }, 80);
});

document.querySelectorAll('a, .btn, .card').forEach((el) => {
  el.addEventListener('mouseenter', () => {
    outline.classList.add('cursor-grow');
  });

  el.addEventListener('mouseleave', () => {
    outline.classList.remove('cursor-grow');
  });
});