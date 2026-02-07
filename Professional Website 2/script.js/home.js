// Wait until DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('The Coding Commando website loaded successfully.');

    // ===== Smooth Scroll for Navigation Buttons =====
    const navButtons = document.querySelectorAll('.nav-button');

    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-target');
            const targetElement = document.querySelector(targetId);
            // If section exists, scroll smoothly
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }

            // Update active button styling
            navButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });

    // ===== Image Slider (Auto-sliding Photos) =====
    const photos = document.querySelectorAll('.sliding-photos img');
    let currentPhoto = 0;

    function showNextPhoto() {
        photos[currentPhoto].classList.remove('visible');
        currentPhoto = (currentPhoto + 1) % photos.length;
        photos[currentPhoto].classList.add('visible');
    }

    // Initial photo visibility
    photos[currentPhoto].classList.add('visible');

    Show the first photo
    photos[currentPhoto].classList.add('visible');

    // Change photo every 3 seconds
    setInterval(showNextPhoto, 3000);

    // ===== Responsive Feedback on Nav Links =====
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            link.style.color = '#00bfff';
            link.style.transition = 'color 0.3s';
        });
    });

});


