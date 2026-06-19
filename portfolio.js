document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block:"start"
            });
        }
    });
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// EmailJS contact form handling
emailjs.init('5jLqUtolFkaZiJhsM');

const btn = document.getElementById('button');
const form = document.getElementById('form');

if (form) {
    form.addEventListener('submit', function(event) {
        event.preventDefault();

        if (btn) {
            btn.value = 'Sending...';
            btn.disabled = true;
        }

        const serviceID = 'default_service';
        const templateID = 'template_b9egpzu';

        emailjs.sendForm(serviceID, templateID, this)
            .then(() => {
                if (btn) {
                    btn.value = 'Send Email';
                    btn.disabled = false;
                }
                alert('Sent!');
                form.reset();
            }, (err) => {
                if (btn) {
                    btn.value = 'Send Email';
                    btn.disabled = false;
                }
                console.error(err);
                alert(JSON.stringify(err));
            });
    });
}
