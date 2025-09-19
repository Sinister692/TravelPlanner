document.addEventListener('DOMContentLoaded', () => {

    // --- MODAL LOGIC ---
    const modal = document.getElementById('interests-modal');
    const addInterestsBtn = document.querySelector('.add-interests');
    const closeBtn = document.querySelector('.close-button');
    const doneBtn = document.querySelector('.done-button');
    const tags = document.querySelectorAll('.interest-tags .tag');

    if (addInterestsBtn) {
        addInterestsBtn.onclick = () => {
            modal.style.display = 'block';
        }
    }

    if (closeBtn) {
        closeBtn.onclick = () => {
            modal.style.display = 'none';
        }
    }

    if (doneBtn) {
        doneBtn.onclick = () => {
            modal.style.display = 'none';
        }
    }

    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    }

    tags.forEach(tag => {
        tag.addEventListener('click', () => {
            tag.classList.toggle('selected');
        });
    });

    // --- SCROLL ANIMATION LOGIC ---
    const revealElements = document.querySelectorAll('section');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    // Add the reveal class to all sections that should animate
    revealElements.forEach(element => {
        element.classList.add('reveal');
        revealObserver.observe(element);
    });

    // --- FORM SUBMISSION LOGIC ---
    const tripForm = document.getElementById('trip-form');
    if (tripForm) {
        tripForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Prevent the default form submission
            const destinationInput = document.getElementById('destination-input');
            const destination = destinationInput.value.trim();

            if (destination) {
                // Redirect to the trip page with the destination as a URL parameter
                window.location.href = `trip.html?destination=${encodeURIComponent(destination)}`;
            } else {
                // Optional: Handle empty input, e.g., show an alert or a message
                alert('Please enter a destination.');
            }
        });
    }

    // --- SCROLL-TO-TOP BUTTON LOGIC ---
    const finalCtaButton = document.getElementById('final-cta-button');
    const heroSection = document.getElementById('hero');

    if (finalCtaButton && heroSection) {
        finalCtaButton.addEventListener('click', (event) => {
            event.preventDefault();
            heroSection.scrollIntoView({ behavior: 'smooth' });
        });
    }

});
