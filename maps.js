// Initialize the map and set the view to Cape Town, South Africa
const map = L.map('map').setView([-33.9249, 18.4241], 10); // Cape Town coordinates

// Add OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

// Project / Event locations
const locations = [
    { name: "Khayelitsha Tree Planting", coords: [-33.9442, 18.7020], date: "June 2024" },
    { name: "Durban Beach Clean-up", coords: [-29.8587, 31.0218], date: "March 2025" },
    { name: "Johannesburg Recycling Drive", coords: [-26.2041, 28.0473], date: "January 2025" },
];

// Add markers dynamically with popups showing name + date
locations.forEach(location => {
    L.marker(location.coords)
        .addTo(map)
        .bindPopup(`<b>${location.name}</b><br>Date: ${location.date}`);
});

// Optional: highlight a key project area with a circle
L.circle([-33.9442, 18.7020], { // Khayelitsha location
    color: 'green',
    fillColor: '#a7d129',
    fillOpacity: 0.2,
    radius: 500, // in meters
}).addTo(map);
