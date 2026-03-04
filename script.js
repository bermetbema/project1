// плавная прокрутка для ссылок навигации (если браузер не поддерживает CSS)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// анимация появления при скролле
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// кнопка показать/скрыть дополнительную информацию
const toggleBtn = document.getElementById('toggle-info');
const extraInfo = document.getElementById('extra-info');
if (toggleBtn && extraInfo) {
    toggleBtn.addEventListener('click', () => {
        if (extraInfo.classList.contains('hidden')) {
            extraInfo.classList.remove('hidden');
            toggleBtn.textContent = 'Скрыть детали';
        } else {
            extraInfo.classList.add('hidden');
            toggleBtn.textContent = 'Показать детали';
        }
    });
}

// мобильное меню
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });
    // скрыть меню при выборе пункта
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('show');
        });
    });
}
