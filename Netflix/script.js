const themeToggle = document.getElementById('theme-toggle');
const storedTheme = localStorage.getItem('preferredTheme');
const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

function applyTheme(theme) {
    const isLight = theme === 'light';

    document.documentElement.classList.toggle('light-theme', isLight);
    themeToggle.textContent = '';
    themeToggle.setAttribute('aria-pressed', String(isLight));
    themeToggle.setAttribute('aria-label', isLight ? 'Ativar modo escuro' : 'Ativar modo claro');
    localStorage.setItem('preferredTheme', theme);
}

function initTheme() {
    const theme = storedTheme || (prefersLight ? 'light' : 'dark');
    applyTheme(theme);
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const nextTheme = document.documentElement.classList.contains('light-theme') ? 'dark' : 'light';
        applyTheme(nextTheme);
    });
}

    const profileLinks = document.querySelectorAll('.profile');

    function saveActiveProfile(link) {
        const img = link.querySelector('img');
        const caption = link.querySelector('figcaption');
        if (!img) return;

        const imageSrc = img.getAttribute('src') || '';
        const imageName = imageSrc.split('/').pop() || imageSrc;
        const profileName = caption?.textContent.trim() || imageName;

        localStorage.setItem('perfilAtivoNome', profileName);
        localStorage.setItem('perfilAtivoImagem', imageSrc);
        localStorage.setItem('perfilAtivoImagemNome', imageName);
    }

    profileLinks.forEach((link) => {
        link.addEventListener('click', () => saveActiveProfile(link));
    });

