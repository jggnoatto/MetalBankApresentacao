// Copiar link da página
const copyBtn = document.getElementById('copyLink');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      copyBtn.classList.add('copied');
      setTimeout(()=> copyBtn.classList.remove('copied'), 1800);
    } catch (e) {
      const temp = document.createElement('input');
      temp.value = window.location.href;
      document.body.appendChild(temp);
      temp.select(); document.execCommand('copy'); document.body.removeChild(temp);
      copyBtn.classList.add('copied');
      setTimeout(()=> copyBtn.classList.remove('copied'), 1800);
    }
  });
}

// Acordeão FAQ (acessível)
document.querySelectorAll('.acc__tab').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    const panel = btn.nextElementSibling;
    panel.classList.toggle('is-open', !expanded);
  });
});

// Smooth scroll leve (nos links internos da página)
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    const id = a.getAttribute('href');
    if (id.length > 1 && document.querySelector(id)) {
      e.preventDefault();
      document.querySelector(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
