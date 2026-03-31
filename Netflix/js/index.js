document.addEventListener('DOMContentLoaded', () => {
    const profileLinks = document.querySelectorAll('.perfil');

    function saveActiveProfile(link) {
        const img = link.querySelector('img');
        const caption = link.querySelector('.nome-perfil');
        if (!img) return;

        const imageSrc = img.getAttribute('src') || '';
        const imageName = imageSrc.split('/').pop() || imageSrc;
        const profileName = caption?.textContent.trim() || imageName;

        localStorage.setItem('perfilAtivo', imageName); /* armazenamento do nome da imagem */
        localStorage.setItem('perfilAtivoNome', profileName); /* nome amigável para exibir */
        localStorage.setItem('perfilAtivoImagem', imageSrc); /* caminho da imagem para exibir */
        localStorage.setItem('perfilAtivoImagemNome', imageName); /* nome do arquivo da imagem */
    }

    profileLinks.forEach((link) => {
        link.addEventListener('click', () => saveActiveProfile(link));
    });
});