// Smooth Scroll for navbar links
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Dynamic Year in Footer
const yearSpan = document.getElementById('year');
yearSpan.textContent = new Date().getFullYear();

// Card click animation (simple visual feedback)
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
        card.style.background = '#123456';
        setTimeout(() => {
            card.style.background = '#10263f';
        }, 300);
    });
});
