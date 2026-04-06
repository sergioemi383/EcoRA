// Efecto de Scroll en el Header
window.addEventListener('scroll', () => {
    const header = document.getElementById('main-header');
    if (window.scrollY > 100) {
        header.style.background = '#112d22';
        header.style.padding = '10px 5%';
    } else {
        header.style.background = '#1B4332';
        header.style.padding = '20px 5%';
    }
});

// Función para abrir encuestas reales
function openForms(tipo) {
    let url = "";
    if (tipo === '1') {
        url = "https://docs.google.com/forms/d/e/1FAIpQLSeAoQcFZboaehLANV1XbNnOWMtlZQ_r6Mk7EfeNVCC8Karjtw/viewform?usp=dialog";
    } else {
        url = "https://docs.google.com/forms/d/e/1FAIpQLSdskq4sWWxE7pOGEErUivq61_yZLdWgPfrbQQDFsVIkaAhz_g/viewform?usp=dialog";
    }
    window.open(url, '_blank');
}

// Animación de entrada para las tarjetas de información
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.info-card').forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "all 0.8s ease-out";
    observer.observe(card);
});