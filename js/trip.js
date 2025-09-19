document.addEventListener('DOMContentLoaded', () => {
    // Get the URL parameters
    const params = new URLSearchParams(window.location.search);
    const destination = params.get('destination');

    // Find the title element
    const tripTitle = document.getElementById('trip-title');

    if (tripTitle) {
        if (destination) {
            // Capitalize the first letter of the destination
            const capitalizedDestination = destination.charAt(0).toUpperCase() + destination.slice(1);
            // Update the title with the destination
            tripTitle.textContent = `Your Unforgettable Journey to ${capitalizedDestination}`;
        } else {
            // Fallback text if no destination is provided
            tripTitle.textContent = 'Your Unforgettable Journey';
        }
    }
});
