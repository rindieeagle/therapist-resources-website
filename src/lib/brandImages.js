// The static blog and React pages use the same logo files and breakpoints.
export function logoImage(theme, footer = false) {
  const base = theme === 'dark' ? '/tr-logo-blue' : '/tr-logo-white';
  return {
    src: base + '-480.webp',
    srcSet: [240, 480, 720].map(width => base + '-' + width + '.webp ' + width + 'w').join(', '),
    sizes: footer ? '(min-width: 768px) 224px, (min-width: 640px) 208px, 176px' : '(min-width: 640px) 120px, 96px',
    width: 480,
    height: 160,
  };
}
