// Décourage l'accès rapide au code source depuis la page.
// Cette protection côté navigateur peut toujours être contournée.
document.addEventListener('contextmenu', (event) => {
  event.preventDefault();
});

document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  const modifier = event.ctrlKey || event.metaKey;

  const developerTools =
    key === 'f12' ||
    (modifier && event.shiftKey && ['i', 'j', 'c'].includes(key));
  const pageActions = modifier && ['u', 's'].includes(key);

  if (developerTools || pageActions) {
    event.preventDefault();
  }
});
