const menu = document.querySelector('#menu');
const toggle = document.querySelector('#toggle');

function setOpen(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  if (open) menu.querySelector('a').focus({ preventScroll: true });
}

toggle.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setOpen(false);
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setOpen(false);
});
document.querySelector('nav').addEventListener('focusout', event => {
  if (!menu.contains(event.relatedTarget) && !toggle.contains(event.relatedTarget)) setOpen(false);
});
window.addEventListener('resize', () => {
  const focused = menu.contains(document.activeElement);
  setOpen(false);
  if (focused && toggle.offsetWidth) toggle.focus();
});
document.body.classList.add('enhanced');

const example = document.querySelector('.example');
if (example) {
  const answers = example.querySelector('.answers');
  const responses = answers.querySelectorAll('p');
  const group = example.querySelector('[role="group"]');
  const buttons = group.querySelectorAll('button');
  const result = example.querySelector('[aria-live]');

  function select(index) {
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    result.textContent = responses[index].textContent;
  }

  buttons.forEach((button, index) => button.addEventListener('click', () => select(index)));
  select(0);
  answers.hidden = true;
  group.hidden = false;
  result.hidden = false;
}
