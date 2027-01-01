// Keep the original button and its click handler when the toolbar scrolls away.
function bindFloatingFolderBack(button) {
  if (!button) return;
  const mobile = window.matchMedia('(max-width: 760px)');
  button.addEventListener('click', () => {
    if (mobile.matches) window.scrollTo(0, 0);
  });

  // Preserve the button's space so fixing it never shifts the gallery.
  const slot = document.createElement('span');
  slot.className = 'folder-back-slot';
  slot.setAttribute('aria-hidden', 'true');
  button.before(slot);

  const toolbar = button.closest('.mapper-tools, .topbar');
  const observer = new IntersectionObserver(([entry]) => {
    const floating = entry.boundingClientRect.top < 0 && entry.intersectionRatio < 1;
    if (floating && !button.classList.contains('floating-back')) {
      slot.style.width = button.offsetWidth + 'px';
      slot.style.height = button.offsetHeight + 'px';
    }
    button.classList.toggle('floating-back', floating);
  }, { threshold: [0, 1] });
  observer.observe(toolbar);
}
