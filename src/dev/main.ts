const brandClasses = [
  'sky-theme-brand-base',
  'sky-theme-brand-blackbaud-expressive',
];
const competingBrandClass = 'sky-theme-brand-blackbaud';

document.body.classList.add(
  'local-dev-tokens',
  'sky-theme-modern',
  'sky-theme-mode-light',
  ...brandClasses,
);

document.body.classList.remove('sky-theme-default', competingBrandClass);

// Host apps re-apply their own brand class; keep the preview's brand in place.
new MutationObserver(() => {
  const classList = document.body.classList;

  if (
    classList.contains(competingBrandClass) ||
    brandClasses.some((c) => !classList.contains(c))
  ) {
    classList.remove(competingBrandClass);
    classList.add(...brandClasses);
  }
}).observe(document.body, { attributes: true, attributeFilter: ['class'] });
