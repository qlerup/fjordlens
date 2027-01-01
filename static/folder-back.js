// Keep the button's existing navigation, including each gallery's root and selection rules.
function bindFolderBackSwipe(button, currentPath) {
  const main = button?.closest('main');
  if (!main) return;
  const mobile = window.matchMedia('(max-width: 760px)');
  let start = null;
  function reset() {
    start = null;
    main.removeEventListener('touchmove', track);
  }

  button.addEventListener('click', () => {
    if (mobile.matches) window.scrollTo(0, 0);
  });
  const enabled = () => mobile.matches && !button.disabled && button.getClientRects().length
    && !document.querySelector('#viewer:not(.hidden), #shareViewer:not(.hidden), .modal:not(.hidden), .mapper-header-menu.open');

  main.addEventListener('touchstart', event => {
    reset();
    const point = event.touches[0];
    if (event.touches.length !== 1 || point.clientX > 24 || !enabled()
        || event.target.closest('input, textarea, select, button, video, [role="dialog"]')) return;
    const path = currentPath();
    if (!path) return;
    start = { x: point.clientX, y: point.clientY, path };
    main.addEventListener('touchmove', track, { passive: false });
  }, { passive: true });

  function track(event) {
    if (!start) return;
    if (event.touches.length !== 1) return reset();
    const point = event.touches[0];
    const dx = point.clientX - start.x;
    const dy = Math.abs(point.clientY - start.y);
    if (dx < -8 || (dy > 10 && dy > dx)) return reset();
    if (dx > 10 && dx > 2 * dy && event.cancelable) event.preventDefault();
  }

  main.addEventListener('touchcancel', reset, { passive: true });
  main.addEventListener('touchend', event => {
    const origin = start;
    reset();
    if (!origin || event.touches.length || origin.path !== currentPath() || !enabled()) return;
    const point = event.changedTouches[0];
    const dx = point.clientX - origin.x;
    if (dx >= 72 && dx > 2 * Math.abs(point.clientY - origin.y)) {
      if (event.cancelable) event.preventDefault();
      button.click();
    }
  });
}
