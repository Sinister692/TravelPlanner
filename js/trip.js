document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const destination = params.get('destination');

    const tripTitle = document.getElementById('trip-title');
    const itineraryContainer = document.querySelector('.itinerary-container');
    const sidebar = document.querySelector('.trip-sidebar');

    // Normalize destination for case-insensitive matching
    const normalizedDestination = destination ? destination.trim().toLowerCase() : '';

    // Check if the destination exists in our curated itineraries
    const itineraryData = itineraries[normalizedDestination];

    if (itineraryData) {
        // --- Destination Found: Build the dynamic page ---

        // 1. Update the main title
        const capitalizedDestination = destination.charAt(0).toUpperCase() + destination.slice(1);
        tripTitle.textContent = `Your Unforgettable Journey to ${capitalizedDestination}`;

        // 2. Generate and inject the schedule
        itineraryContainer.innerHTML = itineraryData.schedule.map(day => createDayScheduleHTML(day)).join('');

        // 3. Generate and inject sidebar content, preserving map and button
        const hotelsHTML = createSuggestionHTML("Suggested Stays", itineraryData.hotels);
        const restaurantsHTML = createSuggestionHTML("Top Restaurants", itineraryData.restaurants);
        const mapWidget = sidebar.querySelector('.sidebar-widget:nth-child(2)');
        const buttonWidget = sidebar.querySelector('.sidebar-widget:nth-child(3)');

        const mapHTML = mapWidget ? mapWidget.outerHTML : '';
        const buttonHTML = buttonWidget ? buttonWidget.outerHTML : '';

        sidebar.innerHTML = hotelsHTML + restaurantsHTML + mapHTML + buttonHTML;

    } else {
        // --- Destination Not Found: Use the default placeholder content ---
        if (destination) {
            const capitalizedDestination = destination.charAt(0).toUpperCase() + destination.slice(1);
            tripTitle.textContent = `A General Travel Guide for ${capitalizedDestination}`;
        } else {
            tripTitle.textContent = 'Your Unforgettable Journey';
        }
        // The default static HTML in trip.html will be used as the fallback.
    }
});

function createDayScheduleHTML(dayData) {
    const activitiesHTML = dayData.activities.map(activity => `
        <div class="day-item">
            <div class="item-icon"><i class="${activity.icon}"></i></div>
            <div class="item-details">
                <h3>${activity.title}</h3>
                <p>${activity.description}</p>
            </div>
        </div>
    `).join('');

    return `
        <div class="day-schedule">
            <h2>${dayData.day}: ${dayData.title}</h2>
            ${activitiesHTML}
        </div>
    `;
}

function createSuggestionHTML(title, items) {
    const itemsHTML = items.map(item => `
        <div class="suggestion-card">
            <h4>${item.name}</h4>
            <p>${item.detail}</p>
        </div>
    `).join('');

    return `
        <div class="sidebar-widget">
            <h3>${title}</h3>
            ${itemsHTML}
        </div>
    `;
}
