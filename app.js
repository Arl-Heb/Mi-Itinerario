// Data 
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

// Initialize
function init() {
  renderCards();
  renderMiniCards();
  setupEventListeners();
}

// Render cards
function renderCards() {
  const stack = document.getElementById('cardStack');
  stack.innerHTML = '';
  
  // Show current and next 2 cards
  for (let i = 0; i < Math.min(3, DATA.days.length - currentIndex); i++) {
    const dayIndex = currentIndex + i;
    if (dayIndex < DATA.days.length) {
      const card = createCard(DATA.days[dayIndex], dayIndex);
      stack.appendChild(card);
    }
  }
  
  // Initialize map for current card
  setTimeout(() => {
    const currentCard = stack.children[0];
    if (currentCard) {
      initializeMap(currentCard, DATA.days[currentIndex]);
    }
  }, 100);
  
  updateHeader();
}

// Create card element
function createCard(day, index) {
  const card = document.createElement('div');
  card.className = 'card';
  card.dataset.index = index;
  
  // Create placeholder image if images fail
  const fallbackImage = `https://via.placeholder.com/800x600/a8d4bf/2c4a3b?text=${encodeURIComponent(day.subtitle)}`;
  
  card.innerHTML = `
    <div class="card-content">
      <div class="image-gallery">
        <div class="gallery-scroll" id="gallery-${index}">
          ${day.images.map(img => `
            <img src="${img}" alt="${day.title}" class="gallery-image" loading="lazy" 
                 onerror="this.src='${fallbackImage}'">
          `).join('')}
        </div>
        <div class="image-indicators">
          ${day.images.map((_, i) => `
            <div class="indicator ${i === 0 ? 'active' : ''}" data-index="${i}"></div>
          `).join('')}
        </div>
      </div>
      
      <div class="card-info">
        <div>
          <h2 class="day-title">${day.title} – ${day.subtitle}</h2>
          
          <div class="info-pills">
            ${day.drive ? `
              <span class="info-pill">
                <svg fill="currentColor" viewBox="0 0 20 20">
                  <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/>
                  <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z"/>
                </svg>
                ${day.drive}
              </span>
            ` : ''}
            
            <span class="info-pill">
              <svg fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
              </svg>
              ${day.accommodation}
            </span>
          </div>
        </div>
        
        <div class="activities">
          <div class="activities-title">Activities</div>
          ${day.activities.map(activity => `
            <div class="activity-item ${activity.includes('⛽') || activity.includes('💰') ? 'fuel-item' : ''}">
              <div class="activity-bullet"></div>
              <span>${activity}</span>
            </div>
          `).join('')}
        </div>
        
        <div class="map-container">
          <div id="map-${index}" style="width: 100%; height: 100%;"></div>
        </div>
      </div>
    </div>
  `;
  
  // Setup gallery scroll listener
  setTimeout(() => {
    const gallery = card.querySelector(`#gallery-${index}`);
    if (gallery) {
      gallery.addEventListener('scroll', () => {
        updateGalleryIndicators(gallery, card);
      });
    }
  }, 0);
  
  // Setup swipe gestures for the top card only
  if (index === 0) {
    setupSwipeGestures(card);
  }
  
  return card;
}

// Initialize map
function initializeMap(card, day) {
  const index = card.dataset.index;
  const mapId = `map-${index}`;
  const mapElement = document.getElementById(mapId);
  
  if (!mapElement || maps[mapId]) return;
  
  try {
    let bounds = [[day.coords[0], day.coords[1]]];
    if (day.prevCoords) bounds.push([day.prevCoords[0], day.prevCoords[1]]);
    if (day.waypoints) day.waypoints.forEach(wp => bounds.push(wp));
    
    const map = L.map(mapId, {
      zoomControl: false,
      attributionControl: false,
      dragging: false,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      touchZoom: false
    });
    
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 19
    }).addTo(map);
    
    if (day.prevCoords) {
      let routePoints = [day.prevCoords];
      if (day.waypoints) day.waypoints.forEach(wp => routePoints.push(wp));
      routePoints.push(day.coords);
      
      L.polyline(routePoints, {
        color: '#7fb99a',
        weight: 3,
        opacity: 0.7,
        dashArray: '10, 10',
        lineJoin: 'round'
      }).addTo(map);
      
      const startIcon = L.divIcon({
        className: 'start-marker',
        html: `<div style="
          background: #a8d4bf;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          border: 2px solid white;
          box-shadow: 0 2px 6px rgba(0,0,0,0.15);
        "></div>`,
        iconSize: [16, 16],
        iconAnchor: [8, 8]
      });
      L.marker(day.prevCoords, { icon: startIcon }).addTo(map);
    }
    
    const destIcon = L.divIcon({
      className: 'custom-marker',
      html: `<div style="
        background: #7fb99a;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 3px 8px rgba(0,0,0,0.2);
        position: relative;
      ">
        <div style="
          position: absolute;
          bottom: -8px;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 0;
          border-left: 6px solid transparent;
          border-right: 6px solid transparent;
          border-top: 8px solid #7fb99a;
        "></div>
      </div>`,
      iconSize: [24, 32],
      iconAnchor: [12, 32]
    });
    L.marker(day.coords, { icon: destIcon }).addTo(map);
    
    if (bounds.length > 1) map.fitBounds(bounds, { padding: [30, 30] });
    else map.setView(day.coords, 10);
    
    maps[mapId] = map;
  } catch (error) {
    console.error('Error initializing map:', error);
  }
}

// Update gallery indicators
function updateGalleryIndicators(gallery, card) {
  const scrollLeft = gallery.scrollLeft;
  const itemWidth = gallery.offsetWidth;
  const activeIndex = Math.round(scrollLeft / itemWidth);
  const indicators = card.querySelectorAll('.indicator');
  indicators.forEach((ind, i) => ind.classList.toggle('active', i === activeIndex));
}

/* ---------- Robust swipe gestures (no accidental swipes) ---------- */
function setupSwipeGestures(card) {
  let startX = 0, startY = 0, currentX = 0, currentY = 0;
  let isDragging = false, startTime = 0, allowSwipe = false;
  const contentEl = card.querySelector('.card-content');

  function inCarousel(target) {
    return !!target.closest('.gallery-scroll');
  }

  function handleStart(e) {
    const touch = e.touches ? e.touches[0] : e;
    startX = currentX = touch.clientX;
    startY = currentY = touch.clientY;
    startTime = Date.now();

    // Only allow swipe when:
    // - Not inside the image carousel
    // - The card content is scrolled to the very top (so vertical scroll takes precedence)
    allowSwipe = !inCarousel(e.target) && (contentEl ? contentEl.scrollTop <= 1 : true);

    isDragging = allowSwipe;
    if (isDragging) card.classList.add('dragging');
  }

  function handleMove(e) {
    if (!isDragging) return;

    const touch = e.touches ? e.touches[0] : e;
    currentX = touch.clientX;
    currentY = touch.clientY;

    const dx = currentX - startX;
    const dy = currentY - startY;

    // Require horizontal dominance during move to apply transform
    if (dx > 0 && Math.abs(dx) > Math.abs(dy) * 1.5 && Math.abs(dy) < 60) {
      e.preventDefault(); // we are controlling this gesture
      const rotation = dx * 0.1;
      const scale = 1 + (dx * 0.0005);
      card.style.transform = `translateX(${dx}px) translateY(${dy * 0.25}px) rotate(${rotation}deg) scale(${scale})`;
      card.style.opacity = 1 - (dx / 520);
    } else {
      // if user begins vertical scroll, cancel the swipe interaction
      if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) {
        isDragging = false;
        card.classList.remove('dragging');
        card.style.transform = '';
        card.style.opacity = '';
      }
    }
  }

  function handleEnd() {
    if (!isDragging) return;
    isDragging = false;
    card.classList.remove('dragging');

    const dx = currentX - startX;
    const dy = currentY - startY;
    const dt = Date.now() - startTime;
    const velocity = Math.abs(dx) / Math.max(dt, 1);

    // More deliberate swipe:
    // large distance + horizontal dominance OR a fast flick
    const passedDistance = (dx > 140 && Math.abs(dx) >= Math.abs(dy) * 2 && Math.abs(dy) < 60);
    const passedVelocity = (dx > 40 && velocity >= 0.6 && Math.abs(dy) < 60);

    if (passedDistance || passedVelocity) {
      swipeCard();
    } else {
      card.style.transform = '';
      card.style.opacity = '';
    }
  }

  // Touch events
  card.addEventListener('touchstart', handleStart, { passive: true });
  card.addEventListener('touchmove', handleMove, { passive: false });
  card.addEventListener('touchend', handleEnd);
  card.addEventListener('touchcancel', handleEnd);

  // Mouse events (desktop)
  card.addEventListener('mousedown', (e) => { handleStart(e); });
  document.addEventListener('mousemove', handleMove);
  document.addEventListener('mouseup', handleEnd);
}

// Swipe card animation
function swipeCard() {
  const stack = document.getElementById('cardStack');
  const card = stack.children[0];
  if (!card) return;
  card.classList.add('swiped');
  setTimeout(() => { nextCard(); }, 300);
}

// Go to next card
function nextCard() {
  currentIndex++;
  if (currentIndex >= DATA.days.length) currentIndex = 0;
  renderCards();
  renderMiniCards();
}

// Go to previous card
function prevCard() {
  if (currentIndex > 0) {
    currentIndex--;
    renderCards();
    renderMiniCards();
  }
}

// Jump to specific day
function jumpToDay(index) {
  currentIndex = index;
  renderCards();
  renderMiniCards();
}

// Render mini cards (day navigation)
function renderMiniCards() {
  const container = document.getElementById('miniCards');
  container.innerHTML = '';
  DATA.days.forEach((_, index) => {
    const mini = document.createElement('div');
    mini.className = `mini-card ${index === currentIndex ? 'active' : ''}`;
    mini.innerHTML = `D${index + 1}`;
    mini.onclick = () => jumpToDay(index);
    container.appendChild(mini);
  });
}

// Update header
function updateHeader() {
  document.getElementById('currentDay').textContent = `Day ${currentIndex + 1}`;
}

// Setup event listeners
function setupEventListeners() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prevCard();
    if (e.key === 'ArrowRight' && currentIndex < DATA.days.length - 1) swipeCard();
  });
}

// Initialize on DOM load
window.addEventListener('DOMContentLoaded', init);

// Handle resize (invalidate Leaflet)
window.addEventListener('resize', () => {
  Object.keys(maps).forEach(mapId => {
    const map = maps[mapId];
    if (map) {
      try { map.invalidateSize(); } catch (error) { console.error('Error resizing map:', error); }
    }
  });
});
