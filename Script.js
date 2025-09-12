function toggleSection(id) {
  const content = document.getElementById(id);
  const arrow = id === 'skills-content' ? document.getElementById('skills-arrow') : document.getElementById('lang-arrow');

  if (content.classList.contains('hidden')) {
    content.classList.remove('hidden');
    if (arrow) arrow.textContent = "▼";
  } else {
    content.classList.add('hidden');
    if (arrow) arrow.textContent = "▲";
  }
}