// 1. Efeito de Scroll no Header
const header = document.querySelector('.header-site');
const nav = document.querySelector('.nav-container');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        nav.style.background = 'rgba(0, 0, 0, 0.95)';
        nav.style.padding = '10px 5%';
        nav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.5)';
    } else {
        nav.style.background = 'rgba(0, 0, 0, 0.8)';
        nav.style.padding = '20px 5%';
        nav.style.boxShadow = 'none';
    }
});

// 2. Revelar elementos ao rolar (Scroll Reveal)
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, observerOptions);

document.querySelectorAll('.car-card').forEach(card => {
    card.classList.add('hidden'); // Começa invisível
    observer.observe(card);
});

// 3. Feedback do Formulário
const form = document.querySelector('.form-contato');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button');
    btn.innerText = 'Enviando...';
    btn.style.opacity = '0.7';
    
    // Simula um envio profissional
    setTimeout(() => {
        alert('Obrigado! Nossa equipe de especialistas entrará em contato em breve.');
        form.reset();
        btn.innerText = 'Enviar Proposta';
        btn.style.opacity = '1';
    }, 1500);
});