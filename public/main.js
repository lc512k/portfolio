const heading = document.querySelector('h1');
const button = document.querySelector('button');

button.addEventListener('click', () => {
  heading.textContent = 'Hello, you!';
  button.hidden = true;
});
