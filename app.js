// Data (Your original data is preserved)
const DATA = {
  days: [
    {
      title: "Day 1",
      subtitle: "Marton",
      accommodation: "Yellow Submarine (Airbnb)",
      drive: "",
      distance: 0,
      coords: [-40.0696, 175.3807],
      prevCoords: null,
      images: [
        "images/Day1.webp",
        "images/Day1-2.avif",
        "images/Day1-3.avif",
        "images/Day1-4.avif",
        "images/day1smores.jpg",
        "images/Day1walk.webp"
      ],
      activities: [
        "Relax in Yellow Submarine pod",
        "Dinner in Marton",
        "Evening bush walk",
      ]
    },
    {
      title: "Day 2",
      subtitle: "New Plymouth",
      accommodation: "Fitzroy Beach Holiday Park",
      drive: "3h 30min from Marton",
      distance: 280,
      coords: [-39.0558, 174.0645],
      prevCoords: [-40.0696, 175.3807],
      images: [
        "images/day2camp.jpg",
        "images/day2dinner.webp",
        "images/day2falls.avif",
        "images/day2park.jpg",
        "images/day2sunset.jpg",
        "images/day2zoo.jpg"
      ],
      activities: [
        "Catch up with brother and Lisa",
        "Brooklands Zoo",
        "Coastal Walkway + Te Rewa Rewa Bridge",
        "Dawson Falls (Mt Taranaki)",
        "Pukekura Park walk",
        "Fitzroy Beach sunset",
        "⛽ Approx Daily fuel: ~$43 (280km)"
      ]
    },
    {
      title: "Day 3",
      subtitle: "Raglan",
      accommodation: "Akatea Hill Hideaway",
      drive: "3h 45min from New Plymouth",
      distance: 240,
      coords: [-37.8011, 174.8718],
      prevCoords: [-39.0558, 174.0645],
      images: [
        "images/day3airbnb.avif",
        "images/day3bed.avif",
        "images/day3coffee.avif",
        "images/day3falls.jpg",
        "images/day3forestairbnb.avif",
        "images/day3inside.avif",
        "images/day3steak.jpg",
        "images/day3towns.webp"
      ],
      activities: [
        "Bridal Veil Falls walk",
        "Explore Raglan cafés & surf shops",
        "Ngarunui Beach sunset",
        "⛽ Approx Daily fuel: ~$37 (240km)"
      ]
    },
    {
      title: "Day 4",
      subtitle: "Waitomo → Rotorua",
      accommodation: "Rotorua Thermal Holiday Park",
      drive: "4h total driving",
      distance: 300,
      coords: [-38.1368, 176.2497],
      prevCoords: [-37.8011, 174.8718],
      waypoints: [[-38.2614, 175.1037]],
      images: [
        "images/day4camp.jpg",
        "images/day4eatstreet.jpg",
        "images/day4glowworms.jpg",
        "images/day4stroll.jpg"
      ],
      activities: [
        "Waitomo Glowworm Caves tour",
        "Dinner at Eat Street",
        "Rotorua lakefront stroll",
        "Campground hot pools",
        "⛽ Approx Daily fuel: ~$46 (300km)"
      ]
    },
    {
      title: "Day 5",
      subtitle: "Rotorua",
      accommodation: "Budget hotel (refresh & laundry)",
      drive: "",
      distance: 50,
      coords: [-38.1368, 176.2497],
      prevCoords: null,
      images: [
        "images/day5roturua.avif",
        "images/day5roturuawater.jpg",
        "images/day5zoo.webp",
        "images/roturuahotpools.webp",
        "images/roturuakarts.webp"
      ],
      activities: [
        "Zorb Rotorua",
        "Go-Karts or Skyline Luge",
        "Wai-O-Tapu Thermal Wonderland",
        "Paradise Valley Springs Zoo",
        "Kuirau Park geothermal walk",
        "Polynesian Spa Hot Pools",
        "⛽Approx Daily fuel: ~$8 (local driving)"
      ]
    },
    {
      title: "Day 6",
      subtitle: "Taupō → Napier",
      accommodation: "TBD- Seeing Friends ",
      drive: "3h 30min total",
      distance: 280,
      coords: [-39.4928, 176.9120],
      prevCoords: [-38.1368, 176.2497],
      waypoints: [[-38.6857, 176.0702]],
      images: [
        "images/day6taupo.jpg",
        "images/day6walk.jpg",
        "images/fay6water.jpg",
        "images/day6napier.jpg"
      ],
      activities: [
        "Orakei Korako Geothermal Park",
        "Huka Falls",
        "Tupapakurua Falls Track",
        "Spa Thermal Park hot stream",
        "Aratiatia Rapids",
        "Evening in Napier/Hastings with friends",
        "⛽ Approx Daily fuel: ~$43 (280km)"
      ]
    },
    {
      title: "Day 7",
      subtitle: "Hobbiton → Mt Maunganui",
      accommodation: "Beachside Holiday Park",
      drive: "5h total driving",
      distance: 400,
      coords: [-37.6878, 176.1651],
      prevCoords: [-39.4928, 176.9120],
      waypoints: [[-37.8723, 175.6837]],
      images: [
        "images/day7hobbiton.jpg",
        "images/day7lunch.jpg",
        "images/day7mount.jpg",
        "images/day7swim.jpg",
        "images/day7camp.jpg"
      ],
      activities: [
        "Hobbiton Movie Set Tour",
        "Mount Maunganui beach swim",
        "Mount Hot Pools",
        "Summit Hike (1h climb)",
        "⛽ Approx Daily fuel: ~$62 (400km)"
      ]
    },
    {
      title: "Day 8",
      subtitle: "Lake Rotoiti",
      accommodation: "Kotare Lakeside Studio",
      drive: "2h from Mt Maunganui",
      distance: 160,
      coords: [-37.8376, 176.4171],
      prevCoords: [-37.6878, 176.1651],
      images: [
        "images/day8airbnb.avif",
        "images/day8kayaklake.jpg",
        "images/day8water.avif",
        "images/day8water2.avif",
        "images/day8waterworms.jpg"
      ],
      activities: [
        "Lake Rotoiti swim/kayak",
        "Sunset by the lake",
        "Secluded lakeside retreat",
        "⛽ Approx Daily fuel: ~$25 (160km)"
      ]
    },
    {
      title: "Day 9",
      subtitle: "Wellington Ferry",
      accommodation: "Ferry to South Island",
      drive: "5h to Wellington",
      distance: 450,
      coords: [-41.2865, 174.7762],
      prevCoords: [-37.8376, 176.4171],
      waypoints: [[-40.4734, 175.2808]],
      images: [
        "images/day9leaving.jpg",
        "images/day9walk.jpg",
        "images/walk9falcon.jpg",
        "images/walkroturua.jpg"
      ],
      activities: [
        "Levin lunch stop/stroll?",
        "Lake Horowhenua walk",
        "Wellington ferry check-in",
        "Journey closer to Hanzo begins!",
        "⛽ Approx Daily fuel: ~$69 (450km)",
        "💰 Total trip fuel: ~$333"
      ]
    }
  ]
};

// State
let currentIndex = 0;
let maps = {};
let isAnimating = false; // Prevents swipe bugs

// Initialize
function init() {
  setupDaySelector();
  renderCards();
  setupEventListeners();
}

// Render cards
function renderCards() {
  const stack = document.getElementById('cardStack');
  stack.innerHTML = '';
  
  const cardsToRender = Math.min(3, DATA.days.length - currentIndex);
  for (let i = 0; i < cardsToRender; i++) {
    const dayIndex = currentIndex + i;
    const card = createCard(DATA.days[dayIndex], dayIndex);
    stack.appendChild(card);
  }
  
  const topCard = stack.querySelector('.card');
  if (topCard) {
    setupSwipeGestures(topCard);
    // Use a small delay to ensure the DOM is ready for the map
    setTimeout(() => {
      initializeMap(topCard, DATA.days[currentIndex]);
    }, 50);
  }
  
  updateHeader();
}

// Create card element
function createCard(day, index) {
  const card = document.createElement('div');
  card.className = 'card';
  card.dataset.index = index;
  
  const fallbackImage = `https://placehold.co/800x600/a8d4bf/2c4a3b?text=${encodeURIComponent(day.subtitle)}`;
  
  card.innerHTML = `
    <div class="card-content">
      <div class="image-gallery">
        <div class="gallery-scroll" id="gallery-${index}">
          ${day.images.map(img => `<img src="${img}" alt="${day.title}" class="gallery-image" loading="lazy" onerror="this.src='${fallbackImage}'">`).join('')}
        </div>
        <div class="image-indicators">
          ${day.images.map((_, i) => `<div class="indicator ${i === 0 ? 'active' : ''}" data-index="${i}"></div>`).join('')}
        </div>
      </div>
      <div class="card-info">
        <div>
          <h2 class="day-title">${day.title} – ${day.subtitle}</h2>
          <div class="info-pills">
            ${day.drive ? `<span class="info-pill"><svg fill="currentColor" viewBox="0 0 20 20"><path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/><path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z"/></svg>${day.drive}</span>` : ''}
            <span class="info-pill"><svg fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/></svg>${day.accommodation}</span>
          </div>
        </div>
        <div class="activities">
          <div class="activities-title">Activities</div>
          ${day.activities.map(activity => `<div class="activity-item ${activity.includes('⛽') || activity.includes('💰') ? 'fuel-item' : ''}"><div class="activity-bullet"></div><span>${activity}</span></div>`).join('')}
        </div>
        <div class="map-container" id="map-container-${index}"><div id="map-${index}" style="width: 100%; height: 100%;"></div></div>
      </div>
    </div>`;
  
  const gallery = card.querySelector(`#gallery-${index}`);
  if (gallery) {
    gallery.addEventListener('scroll', () => updateGalleryIndicators(gallery, card), { passive: true });
  }
  
  return card;
}

// FIX: Initialize map robustly
function initializeMap(card, day) {
  const index = card.dataset.index;
  const mapId = `map-${index}`;
  const mapContainer = document.getElementById(mapId);

  // Abort if the container doesn't exist in the DOM
  if (!mapContainer) return;

  // Clean up previous map instance if it exists to prevent errors
  if (maps[mapId]) {
    maps[mapId].remove();
    maps[mapId] = null;
  }
  // Also check if Leaflet has already attached itself to this DOM element
  if (mapContainer._leaflet_id) {
    return;
  }

  try {
    const map = L.map(mapId, { zoomControl: false, attributionControl: true });
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', { maxZoom: 19 }).addTo(map);

    let bounds = [day.coords];
    if (day.prevCoords) bounds.push(day.prevCoords);
    if (day.waypoints) day.waypoints.forEach(wp => bounds.push(wp));

    if (day.prevCoords) {
      let routePoints = [day.prevCoords, ...(day.waypoints || []), day.coords];
      L.polyline(routePoints, { color: '#7fb99a', weight: 4, opacity: 0.8 }).addTo(map);
      L.circleMarker(day.prevCoords, { radius: 6, color: 'white', fillColor: '#a8d4bf', fillOpacity: 1, weight: 2 }).addTo(map);
    }
    L.marker(day.coords).addTo(map);

    if (bounds.length > 1) map.fitBounds(bounds, { padding: [30, 30] });
    else map.setView(day.coords, 10);
    
    maps[mapId] = map; // Cache the new map instance
  } catch (error) {
    console.error(`Error initializing map:`, error);
  }
}

// Update gallery indicators
function updateGalleryIndicators(gallery, card) {
  const activeIndex = Math.round(gallery.scrollLeft / gallery.offsetWidth);
  const indicators = card.querySelectorAll('.indicator');
  indicators.forEach((ind, i) => ind.classList.toggle('active', i === activeIndex));
}

// Setup swipe gestures
function setupSwipeGestures(card) {
  let startX = 0, currentX = 0, isDragging = false, isScrolling = false;
  let startY = 0;
  const swipeThreshold = card.offsetWidth * 0.25;

  function onDragStart(e) {
      if (e.target.closest('.gallery-scroll, .map-container')) return;
      isDragging = true;
      isScrolling = false;
      const touch = e.touches ? e.touches[0] : e;
      startX = currentX = touch.pageX;
      startY = touch.pageY;
      card.classList.add('dragging');
  }

  function onDragMove(e) {
      if (!isDragging) return;
      const touch = e.touches ? e.touches[0] : e;
      currentX = touch.pageX;
      const currentY = touch.pageY;
      const diffX = currentX - startX;
      const diffY = currentY - startY;

      if (!isScrolling && Math.abs(diffX) < 10 && Math.abs(diffY) > 10) {
          isScrolling = true;
      }
      if (isScrolling) return;
      
      e.preventDefault();
      const rotation = diffX * 0.05;
      card.style.transform = `translateX(${diffX}px) rotate(${rotation}deg)`;
  }

  function onDragEnd() {
      if (!isDragging || isScrolling) {
          isDragging = false;
          isScrolling = false;
          return;
      }
      isDragging = false;
      card.classList.remove('dragging');
      const diff = currentX - startX;

      if (Math.abs(diff) > swipeThreshold) {
          swipeCard(diff < 0 ? 'next' : 'prev');
      } else {
          card.style.transform = '';
      }
  }

  card.addEventListener('mousedown', onDragStart);
  document.addEventListener('mousemove', onDragMove);
  document.addEventListener('mouseup', onDragEnd);
  card.addEventListener('touchstart', onDragStart, { passive: true });
  card.addEventListener('touchmove', onDragMove, { passive: false });
  card.addEventListener('touchend', onDragEnd);
}

// Animate card swipe
function swipeCard(direction) {
  if (isAnimating) return; // FIX: Prevent swipe bug
  isAnimating = true;

  const card = document.querySelector('#cardStack .card:first-child');
  if (!card) {
      isAnimating = false;
      return;
  }
  
  card.classList.add(direction === 'next' ? 'swiped-left' : 'swiped-right');
  
  setTimeout(() => {
    if (direction === 'next') nextCard();
    else prevCard();
    isAnimating = false;
  }, 300);
}

// Go to next card
function nextCard() {
  if (currentIndex < DATA.days.length - 1) {
    currentIndex++;
    renderCards();
    updateDaySelector();
  } else {
    renderCards(); // Snap back
  }
}

// Go to previous card
function prevCard() {
  if (currentIndex > 0) {
    currentIndex--;
    renderCards();
    updateDaySelector();
  } else {
    renderCards(); // Snap back
  }
}

// Jump to a specific day
function jumpToDay(index) {
  if (index === currentIndex) return;
  currentIndex = index;
  renderCards();
  updateDaySelector();
}

// NEW: Setup the day selector dropdown
function setupDaySelector() {
    const selector = document.getElementById('daySelector');
    selector.innerHTML = DATA.days.map((day, index) => 
        `<option value="${index}">Day ${index + 1}: ${day.subtitle}</option>`
    ).join('');
    selector.value = currentIndex;
    selector.onchange = (e) => jumpToDay(parseInt(e.target.value, 10));
}

// NEW: Update selector value when swiping
function updateDaySelector() {
    const selector = document.getElementById('daySelector');
    selector.value = currentIndex;
}

// Update header text
function updateHeader() {
  document.getElementById('currentDay').textContent = `Day ${currentIndex + 1}`;
}

// Setup global event listeners
function setupEventListeners() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') swipeCard('prev');
    if (e.key === 'ArrowRight') swipeCard('next');
  });

  window.addEventListener('resize', () => {
    Object.values(maps).forEach(map => {
      if (map) try { map.invalidateSize() } catch(e) {}
    });
  });
}

// Initialize on DOM load
window.addEventListener('DOMContentLoaded', init);

