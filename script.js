const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');
if (burger && nav) {
  burger.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
}

const fgocModal = document.getElementById('fgocModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const closeFgocBtn = document.getElementById('closeFgocBtn');
const openButtons = [
  document.getElementById('openFgocBtn'),
  document.getElementById('openFgocBtnHero')
].filter(Boolean);

function openModal() {
  if (!fgocModal) return;
  fgocModal.classList.add('open');
  fgocModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closeModal() {
  if (!fgocModal) return;
  fgocModal.classList.remove('open');
  fgocModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

openButtons.forEach(button => button.addEventListener('click', openModal));
if (closeFgocBtn) closeFgocBtn.addEventListener('click', closeModal);
if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && fgocModal && fgocModal.classList.contains('open')) {
    closeModal();
  }
});
