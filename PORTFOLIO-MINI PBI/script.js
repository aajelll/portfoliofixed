setTimeout(() => {
    const cards = document.querySelectorAll('.project-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('show');
        }, index * 400);
    });
}, 2000);

document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const successMessage = document.getElementById('successMessage');
    successMessage.style.display = 'block';

    this.reset();
            
    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 2000);
});