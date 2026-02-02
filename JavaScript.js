lucide.createIcons();

// Animation d'entrée au scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Effet de parallaxe léger sur l'aura au mouvement de souris
document.addEventListener('mousemove', (e) => {
    const x = (window.innerWidth / 2 - e.clientX) / 25;
    const y = (window.innerHeight / 2 - e.clientY) / 25;
    
    const auras = document.querySelectorAll('.aura');
    auras[0].style.transform = `translate(${x}px, ${y}px)`;
    auras[1].style.transform = `translate(${-x}px, ${-y}px)`;
});

// Compteur pour les stats (se lance au scroll)
const startStats = () => {
    const nums = document.querySelectorAll('.stat-num');
    nums.forEach(num => {
        const target = +num.getAttribute('data-val');
        let current = 0;
        const speed = target / 50;
        const update = () => {
            if (current < target) {
                current += speed;
                num.innerText = Math.ceil(current);
                setTimeout(update, 30);
            } else {
                num.innerText = target;
            }
        };
        update();
    });
};

// Lancement unique du compteur
let countDone = false;
window.addEventListener('scroll', () => {
    const statsPos = document.getElementById('stats').getBoundingClientRect().top;
    if (statsPos < window.innerHeight && !countDone) {
        startStats();
        countDone = true;
    }
});

// Optionnel : Smooth Scroll pour les liens internes
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});