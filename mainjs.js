function toggleMenu() {
      const nav = document.getElementById('site-nav');
      const button = document.querySelector('.menu-toggle');
      const opened = nav.classList.toggle('open');
      button.setAttribute('aria-expanded', String(opened));
    }
    document.getElementById('year').textContent = new Date().getFullYear();
    document.querySelectorAll('#site-nav a').forEach(link => {
      link.addEventListener('click', () => {
        document.getElementById('site-nav').classList.remove('open');
        document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
      });
    });
