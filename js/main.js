const themeBtn = document.getElementById('theme-toggle');
const langBtn = document.getElementById('lang-toggle');
const body = document.body;

if (localStorage.getItem('theme') === 'light') {
  body.classList.add('light-mode');
  if (themeBtn) themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
}
if (localStorage.getItem('lang') === 'ar') toggleLanguage('ar');

if (themeBtn) {
  themeBtn.onclick = () => {
    body.classList.toggle('light-mode');
    const isLight = body.classList.contains('light-mode');
    themeBtn.innerHTML = isLight ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  };
}

if (langBtn) {
  langBtn.onclick = () => {
    const currentLang = body.classList.contains('rtl-mode') ? 'en' : 'ar';
    toggleLanguage(currentLang);
  };
}

function toggleLanguage(lang) {
  if (lang === 'ar') {
    body.classList.add('rtl-mode');
    if (langBtn) langBtn.innerText = 'EN';
    localStorage.setItem('lang', 'ar');
    const hTitle = document.getElementById('hero-title');
    if (hTitle) hTitle.innerHTML = 'يوسف احمد<br /><em>صبري</em>';
    const hDesc = document.getElementById('hero-desc');
    if (hDesc)
      hDesc.innerText =
        'مطور واجهات أمامية | أقوم ببناء تطبيقات React عالية الأداء وبكود نظيف وقابل للتوسع. أصنع الفارق بين التصميم الإبداعي والهندسة البرمجية لتحقيق قيمة طويلة الأمد.';
  } else {
    body.classList.remove('rtl-mode');
    if (langBtn) langBtn.innerText = 'AR';
    localStorage.setItem('lang', 'en');
    const hTitle = document.getElementById('hero-title');
    if (hTitle) hTitle.innerHTML = 'Youssef Ahmed<br /><em>Ezzat</em>';
    const hDesc = document.getElementById('hero-desc');
    if (hDesc)
      hDesc.innerText =
        'Front-End Developer | Building high-performance, pixel-perfect React applications with clean, scalable code. I bridge the gap between creative design and functional engineering to deliver long-term value.';
  }

  document.querySelectorAll('[data-en]').forEach((el) => {
    el.innerText = el.getAttribute(`data-${lang}`);
  });

  document.querySelectorAll('[data-en-html]').forEach((el) => {
    el.innerHTML = el.getAttribute(`data-${lang}-html`);
  });

  document.querySelectorAll('[data-en-ph]').forEach((el) => {
    el.placeholder = el.getAttribute(`data-${lang}-ph`);
  });
}

const menu = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-list');
if (menu && navLinks) {
  menu.onclick = () => {
    menu.classList.toggle('open');
    navLinks.classList.toggle('active');
  };

  document.querySelectorAll('.nav-links a').forEach((n) => {
    n.onclick = () => {
      menu.classList.remove('open');
      navLinks.classList.remove('active');
    };
  });
}
