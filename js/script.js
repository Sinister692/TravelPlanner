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

});
