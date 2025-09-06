/*
 * North Island Figure-8 Trip Interactive Itinerary
 * JavaScript functionality for the trip planner application
 */

// Trip data with all 9 days
const TRIP_DATA = {
    days: [
        {
            title: 'Day 1',
            subtitle: 'Marton',
            accommodation: 'Yellow Submarine (Airbnb)',
            drive: '',
            distance: 0,
            coords: [-40.0696, 175.3807],
            prevCoords: null,
            images: [
                'images/Day1.webp',
                'images/Day1-2.avif',
                'images/Day1-3.avif',
                'images/Day1-4.avif',
                'images/day1smores.jpg',
                'images/Day1walk.webp'
            ],
            activities: [
                'Relax in Yellow Submarine pod',
                'Dinner in Marton',
                'Evening bush walk'
            ]
        },
        {
            title: 'Day 2',
            subtitle: 'New Plymouth',
            accommodation: 'Fitzroy Beach Holiday Park / Camp',
            drive: '3h 30min from Marton',
            distance: 280,
            coords: [-39.0558, 174.0645],
            prevCoords: [-40.0696, 175.3807],
            images: [
                'images/day2camp.jpg',
                'images/day2dinner.webp',
                'images/day2falls.avif',
                'images/day2park.jpg',
                'images/day2sunset.jpg',
                'images/day2zoo.jpg'
            ],
            activities: [
                'Catch up with brother and Lisa',
                'Brooklands Zoo',
                'Coastal Walkway + Te Rewa Rewa Bridge',
                'Dawson Falls (Mt Taranaki)',
                'Pukekura Park walk',
                'Fitzroy Beach sunset',
                '⛽ Approx Daily fuel: ~$43 (280km)'
            ]
        },
        {
            title: 'Day 3',
            subtitle: 'Raglan',
            accommodation: 'Akatea Hill Hideaway',
            drive: '3h 45min from New Plymouth',
            distance: 240,
            coords: [-37.8011, 174.8718],
            prevCoords: [-39.0558, 174.0645],
            images: [
                'images/day3airbnb.avif',
                'images/day3bed.avif',
                'images/day3coffee.avif',
                'images/day3falls.jpg',
                'images/day3forestairbnb.avif',
                'images/day3inside.avif',
                'images/day3steak.jpg',
                'images/day3towns.webp'
            ],
            activities: [
                'Bridal Veil Falls walk',
                'Explore Raglan cafés & surf shops',
                'Ngarunui Beach sunset',
                '⛽ Approx Daily fuel: ~$37 (240km)'
            ]
        },
        {
            title: 'Day 4',
            subtitle: 'Waitomo → Rotorua',
            accommodation: 'Rotorua Thermal Holiday Park / Camp',
            drive: '4h total driving',
            distance: 300,
            coords: [-38.1368, 176.2497],
            prevCoords: [-37.8011, 174.8718],
            waypoints: [[-38.2614, 175.1037]],
            images: [
                'images/day4camp.jpg',
                'images/day4eatstreet.jpg',
                'images/day4glowworms.jpg',
                'images/day4stroll.jpg'
            ],
            activities: [
                'Waitomo Glowworm Caves tour',
                'Dinner at Eat Street',
                'Rotorua lakefront stroll',
                'Campground hot pools',
                '⛽ Approx Daily fuel: ~$46 (300km)'
            ]
        },
        {
            title: 'Day 5',
            subtitle: 'Rotorua',
            accommodation: 'Budget hotel (refresh & laundry)',
            drive: '',
            distance: 50,
            coords: [-38.1368, 176.2497],
            prevCoords: null,
            images: [
                'images/day5roturua.avif',
                'images/day5roturuawater.jpg',
                'images/day5zoo.webp',
                'images/roturuahotpools.webp',
                'images/roturuakarts.webp'
            ],
            activities: [
                'Zorb Rotorua',
                'Go-Karts or Skyline Luge',
                'Wai-O-Tapu Thermal Wonderland',
                'Paradise Valley Springs Zoo',
                'Kuirau Park geothermal walk',
                'Polynesian Spa Hot Pools',
                '⛽ Approx Daily fuel: ~$8 (local driving)'
            ]
        },
        {
            title: 'Day 6',
            subtitle: 'Taupō → Napier',
            accommodation: 'TBD - Seeing Friends',
            drive: '3h 30min total',
            distance: 280,
            coords: [-39.4928, 176.9120],
            prevCoords: [-38.1368, 176.2497],
            waypoints: [[-38.6857, 176.0702]],
            images: [
                'images/day6taupo.jpg',
                'images/day6walk.jpg',
                'images/fay6water.jpg',
                'images/day6napier.jpg'
            ],
            activities: [
                'Orakei Korako Geothermal Park',
                'Huka Falls',
                'Tupapakurua Falls Track',
                'Spa Thermal Park hot stream',
                'Aratiatia Rapids',
                'Evening in Napier/Hastings with friends',
                '⛽ Approx Daily fuel: ~$43 (280km)'
            ]
        },
        {
            title: 'Day 7',
            subtitle: 'Hobbiton → Mt Maunganui',
            accommodation: 'Beachside Holiday Park / Camp',
            drive: '5h total driving',
            distance: 400,
            coords: [-37.6878, 176.1651],
            prevCoords: [-39.4928, 176.9120],
            waypoints: [[-37.8723, 175.6837]],
            images: [
                'images/day7hobbiton.jpg',
                'images/day7lunch.jpg',
                'images/day7mount.jpg',
                'images/day7swim.jpg',
                'images/day7camp.jpg'
            ],
            activities: [
                'Hobbiton Movie Set Tour',
                'Mount Maunganui beach swim',
                'Mount Hot Pools',
                'Summit Hike (1h climb)',
                '⛽ Approx Daily fuel: ~$62 (400km)'
            ]
        },
        {
            title: 'Day 8',
            subtitle: 'Lake Rotoiti',
            accommodation: 'Kotare Lakeside Studio',
            drive: '2h from Mt Maunganui',
            distance: 160,
            coords: [-37.8376, 176.4171],
            prevCoords: [-37.6878, 176.1651],
            images: [
                'images/day8airbnb.avif',
                'images/day8kayaklake.jpg',
                'images/day8water.avif',
                'images/day8water2.avif',
                'images/day8waterworms.jpg'
            ],
            activities: [
                'Lake Rotoiti swim/kayak',
                'Sunset by the lake',
                'Secluded lakeside retreat',
                '⛽ Approx Daily fuel: ~$25 (160km)'
            ]
        },
        {
            title: 'Day 9',
            subtitle: 'Wellington Ferry',
            accommodation: 'Ferry to South Island',
            drive: '5h to Wellington',
            distance: 450,
            coords: [-41.2865, 174.7762],
            prevCoords: [-37.8376, 176.4171],
            waypoints: [[-40.4734, 175.2808]],
            images: [
                'images/day9leaving.jpg',
                'images/day9walk.jpg',
                'images/walk9falcon.jpg',
                'images/walkroturua.jpg'
            ],
            activities: [
                'Levin lunch stop/stroll?',
                'Lake Horowhenua walk',
                'Wellington ferry check‑in',
                'Journey closer to Hanzo begins!',
                '⛽ Approx Daily fuel: ~$69 (450km)',
                '💰 Total trip fuel: ~$333'
            ]
        }
    ]
};

// Theme configurations
const THEMES = ['theme-green', 'theme-peach', 'theme-lavender', 'theme-sky'];
let currentThemeIndex = 0;
let currentDayIndex = 0;
let musicPlaying = false;
let maps = {};
let isTransitioning = false; // Prevent multiple swipes during transition

// Initialise application
function init() {
    generateLeaves();
    renderDaySelector();
    renderDay(0);
    setupEventListeners();
    setupMobileSwipe();
}

// Generate floating leaves animation with better distribution
function generateLeaves() {
    const container = document.getElementById('leaves-container');
    container.innerHTML = '';
    
    for (let i = 0; i < 15; i++) {
        const leaf = document.createElement('img');
        leaf.className = 'leaf';
        leaf.src = 'images/mainleaf.png';
        leaf.onerror = function() {
            this.style.display = 'none';
        };
        
        const size = 20 + Math.random() * 40;
        const left = Math.random() * 100;
        const duration = 12 + Math.random() * 15;
        
        // Create varied initial positions to prevent clustering
        const initialOffset = Math.random() * 100; // Random percentage through animation
        const animationName = i % 2 === 0 ? 'fall' : 'fall-offset'; // Alternate between animations
        
        // Calculate delay to spread out the leaves
        const delay = -duration * (initialOffset / 100); // Negative delay starts animation partway through
        
        Object.assign(leaf.style, {
            width: `${size}px`,
            height: `${size}px`,
            left: `${left}vw`,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`, // Negative delay for immediate spread
            animationName: animationName
        });
        
        container.appendChild(leaf);
    }
}

// Render day selector buttons
function renderDaySelector() {
    const selector = document.getElementById('day-selector');
    selector.innerHTML = '';
    
    TRIP_DATA.days.forEach((day, index) => {
        const button = document.createElement('button');
        button.className = 'day-button';
        button.textContent = `Day ${index + 1}`;
        button.onclick = () => {
            currentDayIndex = index;
            renderDay(index);
            updateDaySelector();
            // Scroll to top when day is selected
            window.scrollTo({ top: 0, behavior: 'smooth' });
        };
        selector.appendChild(button);
    });
    
    updateDaySelector();
}

// Update active state of day selector buttons
function updateDaySelector() {
    const buttons = document.querySelectorAll('.day-button');
    buttons.forEach((button, index) => {
        if (index === currentDayIndex) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });
}

// Render a specific day's content
function renderDay(dayIndex) {
    const day = TRIP_DATA.days[dayIndex];
    const container = document.getElementById('card-container');
    
    // Clear existing maps
    Object.values(maps).forEach(map => {
        if (map && map.remove) {
            map.remove();
        }
    });
    maps = {};
    
    // Build card HTML
    container.innerHTML = `
        <div class="day-card" style="padding: 1.5rem;">
            <div style="margin-bottom: 0.75rem;">
                <h2 style="font-size: 1.1rem; font-weight: 600; color: var(--text-color); margin-bottom: 0.25rem;">
                    ${day.title}
                </h2>
                <h3 style="font-size: 1.8rem; font-weight: bold; color: var(--text-color); margin-bottom: 0.5rem;">
                    ${day.subtitle}
                </h3>
            </div>
            
            <div style="display: flex; flex-wrap: wrap; margin-bottom: 1rem;">
                ${day.drive ? `<span class="badge">${day.drive}</span>` : ''}
                ${day.distance > 0 ? `<span class="badge">${day.distance} km</span>` : ''}
                ${day.accommodation ? `<span class="badge">${day.accommodation}</span>` : ''}
            </div>
            
            <ul style="list-style: disc; margin-left: 1.25rem; margin-bottom: 1rem; font-size: 0.95rem; line-height: 1.6;">
                ${day.activities.map(activity => `<li style="margin-bottom: 0.25rem;">${activity}</li>`).join('')}
            </ul>
            
            <div class="carousel-container">
                <div class="image-carousel" id="carousel-${dayIndex}">
                    ${day.images.map((img, idx) => `
                        <img src="${img}" alt="Day ${dayIndex + 1} Image ${idx + 1}" 
                             class="carousel-image" 
                             onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'400\\' height=\\'300\\' viewBox=\\'0 0 400 300\\'%3E%3Crect fill=\\'%23ddd\\' width=\\'400\\' height=\\'300\\'/%3E%3Ctext x=\\'50%25\\' y=\\'50%25\\' text-anchor=\\'middle\\' dy=\\'.3em\\' fill=\\'%23999\\' font-family=\\'sans-serif\\' font-size=\\'20\\'%3EImage Loading...%3C/text%3E%3C/svg%3E'">
                    `).join('')}
                </div>
            </div>
            
            <div class="carousel-dots" id="dots-${dayIndex}">
                ${day.images.map((_, idx) => `
                    <span class="carousel-dot ${idx === 0 ? 'active' : ''}" data-index="${idx}"></span>
                `).join('')}
            </div>
            
            <div class="map-container" id="map-${dayIndex}"></div>
        </div>
    `;
    
    // Update day counter
    document.getElementById('day-counter').textContent = `Day ${dayIndex + 1} of ${TRIP_DATA.days.length}`;
    
    // Setup carousel functionality
    setupCarousel(dayIndex);
    
    // Initialise map after a short delay
    setTimeout(() => {
        initMap(dayIndex);
    }, 100);
    
    updateDaySelector();
}

// Setup carousel scroll and dot functionality
function setupCarousel(dayIndex) {
    const carousel = document.getElementById(`carousel-${dayIndex}`);
    const dots = document.getElementById(`dots-${dayIndex}`);
    
    if (!carousel || !dots) return;
    
    // Update dots on scroll
    carousel.addEventListener('scroll', () => {
        const scrollLeft = carousel.scrollLeft;
        const width = carousel.clientWidth;
        const index = Math.round(scrollLeft / width);
        
        dots.querySelectorAll('.carousel-dot').forEach((dot, idx) => {
            if (idx === index) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    });
    
    // Handle dot clicks
    dots.querySelectorAll('.carousel-dot').forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            const width = carousel.clientWidth;
            carousel.scrollTo({
                left: width * idx,
                behavior: 'smooth'
            });
        });
    });
}

// Initialise Leaflet map with route (read-only but zoomable)
function initMap(dayIndex) {
    const day = TRIP_DATA.days[dayIndex];
    const mapEl = document.getElementById(`map-${dayIndex}`);
    
    if (!mapEl) return;
    
    // Create Leaflet map instance with restricted interactions
    const map = L.map(mapEl, {
        zoomControl: true,
        attributionControl: false,
        dragging: false,  // Disable dragging to prevent interference with swipe
        tap: false,       // Disable tap events
        touchZoom: true,  // Keep zoom enabled
        scrollWheelZoom: true,  // Allow scroll zoom on desktop
        doubleClickZoom: true,  // Allow double click zoom
        boxZoom: false,
        keyboard: false
    });
    
    // Add OpenStreetMap tiles (free, no API key needed)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    
    // Collect all points for the route
    const points = [];
    const markers = [];
    
    // Add starting point if it exists
    if (day.prevCoords) {
        points.push(day.prevCoords);
        const startMarker = L.marker(day.prevCoords).addTo(map);
        startMarker.bindPopup('<b>Start</b>');
        markers.push(startMarker);
    }
    
    // Add waypoints if they exist
    if (day.waypoints && Array.isArray(day.waypoints)) {
        day.waypoints.forEach((waypoint, idx) => {
            points.push(waypoint);
            const waypointMarker = L.marker(waypoint).addTo(map);
            waypointMarker.bindPopup(`<b>Stop ${idx + 1}</b>`);
            markers.push(waypointMarker);
        });
    }
    
    // Add destination point
    if (day.coords) {
        points.push(day.coords);
        const endMarker = L.marker(day.coords).addTo(map);
        endMarker.bindPopup(`<b>${day.subtitle}</b>`).openPopup();
        markers.push(endMarker);
    }
    
    // Draw route line if there are multiple points
    if (points.length > 1) {
        const routeLine = L.polyline(points, {
            color: getComputedStyle(document.body).getPropertyValue('--accent-color').trim() || '#66bb6a',
            weight: 4,
            opacity: 0.8,
            smoothFactor: 1
        }).addTo(map);
        
        // Fit map bounds to show all points
        const bounds = L.latLngBounds(points);
        map.fitBounds(bounds, { padding: [30, 30] });
    } else if (day.coords) {
        // Centre on single point if no route
        map.setView(day.coords, 13);
    }
    
    // Store map reference for cleanup
    maps[dayIndex] = map;
    
    // Invalidate size to ensure proper rendering
    setTimeout(() => {
        map.invalidateSize();
    }, 250);
}

// Setup all event listeners
function setupEventListeners() {
    // Theme change button
    document.getElementById('theme-button').addEventListener('click', () => {
        currentThemeIndex = (currentThemeIndex + 1) % THEMES.length;
        document.body.className = THEMES[currentThemeIndex];
        
        // Regenerate leaves with new theme colours and better distribution
        generateLeaves();
        
        // Refresh current map to update route colours
        if (maps[currentDayIndex]) {
            setTimeout(() => {
                initMap(currentDayIndex);
            }, 100);
        }
    });
    
    // Music toggle button
    const musicButton = document.getElementById('music-button');
    const audio = document.getElementById('nature-music');
    
    // Set audio volume
    audio.volume = 0.3;
    
    musicButton.addEventListener('click', () => {
        if (musicPlaying) {
            audio.pause();
            musicButton.innerHTML = '<i class="fas fa-music"></i>';
            musicPlaying = false;
        } else {
            audio.play().catch(err => {
                console.log('Audio playback failed:', err);
                alert('Unable to play audio. Please check if the music.mp3 file exists in the images folder.');
            });
            musicButton.innerHTML = '<i class="fas fa-pause"></i>';
            musicPlaying = true;
        }
    });
    
    // Desktop navigation arrows
    document.getElementById('prev-day').addEventListener('click', () => {
        if (!isTransitioning) {
            currentDayIndex = currentDayIndex > 0 ? currentDayIndex - 1 : TRIP_DATA.days.length - 1;
            renderDay(currentDayIndex);
        }
    });
    
    document.getElementById('next-day').addEventListener('click', () => {
        if (!isTransitioning) {
            currentDayIndex = (currentDayIndex + 1) % TRIP_DATA.days.length;
            renderDay(currentDayIndex);
        }
    });
}

// Setup mobile swipe gestures with fix for skipping days
function setupMobileSwipe() {
    const container = document.getElementById('card-container');
    
    // Only setup swipe on mobile devices
    if (window.innerWidth > 767) return;
    
    let startX = 0;
    let startY = 0;
    let deltaX = 0;
    let deltaY = 0;
    let card = null;
    let isSwiping = false;
    
    // Touch start handler
    container.addEventListener('touchstart', (e) => {
        // Don't interfere with carousel, map, or image interactions
        if (e.target.closest('.image-carousel') || 
            e.target.closest('.carousel-container') ||
            e.target.closest('.carousel-image') ||
            e.target.closest('.map-container') || 
            e.target.closest('.carousel-dots')) {
            return;
        }
        
        // Prevent swipe if already transitioning
        if (isTransitioning) return;
        
        card = e.target.closest('.day-card');
        if (!card) return;
        
        isSwiping = true;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        deltaX = 0;
        deltaY = 0;
        card.style.transition = 'none';
    }, { passive: true });
    
    // Touch move handler
    container.addEventListener('touchmove', (e) => {
        if (!isSwiping || !card || isTransitioning) return;
        if (e.target.closest('.image-carousel') || 
            e.target.closest('.carousel-container') ||
            e.target.closest('.carousel-image') ||
            e.target.closest('.map-container') || 
            e.target.closest('.carousel-dots')) {
            isSwiping = false;
            return;
        }
        
        deltaX = e.touches[0].clientX - startX;
        deltaY = e.touches[0].clientY - startY;
        
        // Only move horizontally if horizontal swipe is dominant
        if (Math.abs(deltaX) > Math.abs(deltaY) * 1.5) {
            e.preventDefault();
            card.style.transform = `translateX(${deltaX}px) rotate(${deltaX / 20}deg)`;
            card.style.opacity = Math.max(0.3, 1 - Math.abs(deltaX) / 300);
        }
    }, { passive: false });
    
    // Touch end handler
    container.addEventListener('touchend', (e) => {
        if (!isSwiping || !card || isTransitioning) return;
        
        isSwiping = false;
        card.style.transition = 'all 0.3s ease';
        
        // If swiped far enough (increased threshold), change day
        if (Math.abs(deltaX) > 120) { // Increased from 100 to 120
            isTransitioning = true; // Set flag to prevent multiple swipes
            
            if (deltaX > 0) {
                // Swipe right - go to previous day
                currentDayIndex = currentDayIndex > 0 ? currentDayIndex - 1 : TRIP_DATA.days.length - 1;
            } else {
                // Swipe left - go to next day
                currentDayIndex = (currentDayIndex + 1) % TRIP_DATA.days.length;
            }
            
            // Animate card off screen
            card.style.transform = `translateX(${deltaX > 0 ? '100%' : '-100%'}) rotate(${deltaX / 10}deg)`;
            card.style.opacity = '0';
            
            // Render new day after animation completes
            setTimeout(() => {
                renderDay(currentDayIndex);
                isTransitioning = false; // Reset flag after transition
            }, 300);
        } else {
            // Snap back to centre
            card.style.transform = 'translateX(0) rotate(0)';
            card.style.opacity = '1';
        }
        
        // Reset variables
        card = null;
        deltaX = 0;
        deltaY = 0;
    }, { passive: true });
    
    // Touch cancel handler (in case touch is interrupted)
    container.addEventListener('touchcancel', () => {
        if (card) {
            card.style.transition = 'all 0.3s ease';
            card.style.transform = 'translateX(0) rotate(0)';
            card.style.opacity = '1';
        }
        isSwiping = false;
        card = null;
        deltaX = 0;
        deltaY = 0;
    });
}

// Handle window resize events
window.addEventListener('resize', () => {
    // Invalidate all maps to ensure proper sizing
    Object.values(maps).forEach(map => {
        if (map && map.invalidateSize) {
            map.invalidateSize();
        }
    });
    
    // Re-setup mobile swipe if window size changes
    setupMobileSwipe();
});

// Initialise application when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}