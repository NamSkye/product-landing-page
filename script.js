
const menuIcon = document.getElementById('menuIcon');
const navLinks = document.getElementById('navLinks');

menuIcon.addEventListener('click', function() {
    navLinks.classList.toggle('active');
});


const joinBtn = document.getElementById('joinBtn');
const joinMsg = document.getElementById('joinMsg');

joinBtn.addEventListener('click', function() {
    joinMsg.textContent = 'Thanks! A trainer will contact you soon.';
    setTimeout(function() {
        joinMsg.textContent = '';
    }, 3000);
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
        // Close mobile menu after click
        navLinks.classList.remove('active');
    });
});