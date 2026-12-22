// Opens and closes the site's popups (Popup.astro). They use the browser's popover; older
// browsers without it get an `is-open` class instead.
export const popoverSupported = 'popover' in HTMLElement.prototype;

export function isOpen(el: HTMLElement) {
  return popoverSupported ? el.matches(':popover-open') : el.classList.contains('is-open');
}

export function showPopup(el: HTMLElement, open: boolean) {
  if (isOpen(el) === open) return;
  if (popoverSupported) open ? el.showPopover() : el.hidePopover();
  else el.classList.toggle('is-open', open);
}
