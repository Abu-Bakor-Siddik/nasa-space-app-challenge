
(() => {
  const field = document.querySelector('.star-field');

  if (field) {
    for (let i = 0; i < 48; i++) {
      const star = document.createElement('span');

      star.className = 'tiny-star';

      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;

      star.style.setProperty(
        '--delay',
        `${Math.random() * 4}s`
      );

      star.style.setProperty(
        '--duration',
        `${2 + Math.random() * 3}s`
      );

      field.appendChild(star);
    }
  }
})();
