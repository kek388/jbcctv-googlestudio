export function trackWhatsAppClick() {
  const { gtag } = window as Window & { gtag?: (...args: unknown[]) => void };
  gtag?.('event', 'conversion', {
    send_to: 'AW-17394455118/m1e7CP3zmvgaEM6kqeZA',
  });
}

export function initWhatsAppTracking() {
  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href]');
    if (link?.hostname === 'wa.me') trackWhatsAppClick();
  });
}
