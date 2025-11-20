const button = document.querySelector('.cute-button');
const heartContainer = document.getElementById('heart-container');

button.addEventListener('click', () => {
  for (let i = 0; i < 20; i++) { // spawn 20 hearts per click
    createHeart();
  }
});

function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.textContent = '❤️';

  // Random horizontal position
  heart.style.left = Math.random() * window.innerWidth + 'px';
  heart.style.fontSize = (15 + Math.random() * 25) + 'px';
  heart.style.animationDuration = (2 + Math.random() * 3) + 's';

  heartContainer.appendChild(heart);

  // Remove the heart after animation ends
  heart.addEventListener('animationend', () => {
    heart.remove();
  });
}
