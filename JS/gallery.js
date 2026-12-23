const viewer = document.querySelector('.viewer');
const photos = Array.from(document.querySelectorAll('.gal img'));
const preview = viewer.querySelector('img');
const caption = viewer.querySelector('span');
let currentPhoto = 0;
let direction = 1;

preview.addEventListener('load', () => {
  if (!viewer.open || !preview.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  preview.getAnimations().forEach(animation => animation.cancel());
  preview.animate([
    { opacity: 0.55, transform: 'translateX(' + direction * 18 + 'px) scale(0.985)' },
    { opacity: 1, transform: 'none' }
  ], { duration: 600, easing: 'cubic-bezier(.22, 1, .36, 1)' });
});

function showPhoto(index) {
  direction = viewer.open ? Math.sign(index - currentPhoto) : 0;
  currentPhoto = (index + photos.length) % photos.length;
  const photo = photos[currentPhoto];
  preview.src = photo.src;
  preview.alt = photo.alt;
  caption.textContent = (currentPhoto + 1) + ' / ' + photos.length + '  -  ' + photo.alt;
}

if (typeof viewer.showModal === 'function') {
  photos.forEach((photo, index) => {
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.setAttribute('aria-label', 'Enlarge photo: ' + photo.alt);
    photo.replaceWith(trigger);
    trigger.append(photo);
    trigger.addEventListener('click', () => {
      showPhoto(index);
      viewer.showModal();
    });
  });

  viewer.querySelector('.close-viewer').addEventListener('click', () => viewer.close());
  viewer.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => showPhoto(currentPhoto + Number(button.dataset.step)));
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') showPhoto(currentPhoto + 1);
    if (event.key === 'ArrowLeft') showPhoto(currentPhoto - 1);
  });

  let start;
  preview.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  });
  preview.addEventListener('touchend', event => {
    if (!start || event.touches.length) return;
    const end = event.changedTouches[0];
    const distance = end.clientX - start.clientX;
    if (Math.abs(distance) > Math.max(50, Math.abs(end.clientY - start.clientY))) {
      showPhoto(currentPhoto + (distance < 0 ? 1 : -1));
    }
    start = null;
  });
}
