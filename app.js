/*
 * North Island Figure‑8 Trip interactive itinerary
 *
 * This script implements a mobile‑friendly interface for browsing a multi‑day
 * road trip itinerary. Cards can be swiped left or right (like a Tinder
 * interface) to move between days, each card contains an image carousel
 * with scroll snapping, an activities list, and an embedded Leaflet map
 * showing the route for that day. Floating leaf emojis drift down the
 * screen as a decorative background layer. A theme toggle cycles through
 * three colour schemes defined in styles.css. This implementation avoids
 * React and Babel so it works reliably when served from the local file
 * system.
 */

(() => {
  // ---------------------------------------------------------------------------
  // Trip itinerary data. Do not modify image paths – they reference files
  // already present in the project. Each day includes optional waypoints that
  // appear between the previous location and the destination.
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
          'images/Day1walk.webp',
        ],
        activities: [
          'Relax in Yellow Submarine pod',
          'Dinner in Marton',
          'Evening bush walk',
        ],
      },
      {
        title: 'Day 2',
        subtitle: 'New Plymouth',
        accommodation: 'Fitzroy Beach Holiday Park',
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
          'images/day2zoo.jpg',
        ],
        activities: [
          'Catch up with brother and Lisa',
          'Brooklands Zoo',
          'Coastal Walkway + Te Rewa Rewa Bridge',
          'Dawson Falls (Mt Taranaki)',
          'Pukekura Park walk',
          'Fitzroy Beach sunset',
          '⛽ Approx Daily fuel: ~$43 (280km)',
        ],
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
          'images/day3towns.webp',
        ],
        activities: [
          'Bridal Veil Falls walk',
          'Explore Raglan cafés & surf shops',
          'Ngarunui Beach sunset',
          '⛽ Approx Daily fuel: ~$37 (240km)',
        ],
      },
      {
        title: 'Day 4',
        subtitle: 'Waitomo → Rotorua',
        accommodation: 'Rotorua Thermal Holiday Park',
        drive: '4h total driving',
        distance: 300,
        coords: [-38.1368, 176.2497],
        prevCoords: [-37.8011, 174.8718],
        waypoints: [[-38.2614, 175.1037]],
        images: [
          'images/day4camp.jpg',
          'images/day4eatstreet.jpg',
          'images/day4glowworms.jpg',
          'images/day4stroll.jpg',
        ],
        activities: [
          'Waitomo Glowworm Caves tour',
          'Dinner at Eat Street',
          'Rotorua lakefront stroll',
          'Campground hot pools',
          '⛽ Approx Daily fuel: ~$46 (300km)',
        ],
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
          'images/roturuakarts.webp',
        ],
        activities: [
          'Zorb Rotorua',
          'Go-Karts or Skyline Luge',
          'Wai-O-Tapu Thermal Wonderland',
          'Paradise Valley Springs Zoo',
          'Kuirau Park geothermal walk',
          'Polynesian Spa Hot Pools',
          '⛽ Approx Daily fuel: ~$8 (local driving)',
        ],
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
          'images/day6napier.jpg',
        ],
        activities: [
          'Orakei Korako Geothermal Park',
          'Huka Falls',
          'Tupapakurua Falls Track',
          'Spa Thermal Park hot stream',
          'Aratiatia Rapids',
          'Evening in Napier/Hastings with friends',
          '⛽ Approx Daily fuel: ~$43 (280km)',
        ],
      },
      {
        title: 'Day 7',
        subtitle: 'Hobbiton → Mt Maunganui',
        accommodation: 'Beachside Holiday Park',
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
          'images/day7camp.jpg',
        ],
        activities: [
          'Hobbiton Movie Set Tour',
          'Mount Maunganui beach swim',
          'Mount Hot Pools',
          'Summit Hike (1h climb)',
          '⛽ Approx Daily fuel: ~$62 (400km)',
        ],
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
          'images/day8waterworms.jpg',
        ],
        activities: [
          'Lake Rotoiti swim/kayak',
          'Sunset by the lake',
          'Secluded lakeside retreat',
          '⛽ Approx Daily fuel: ~$25 (160km)',
        ],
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
          'images/walkroturua.jpg',
        ],
        activities: [
          'Levin lunch stop/stroll?',
          'Lake Horowhenua walk',
          'Wellington ferry check‑in',
          'Journey closer to Hanzo begins!',
          '⛽ Approx Daily fuel: ~$69 (450km)',
          '💰 Total trip fuel: ~$333',
        ],
      },
    ],
  };

  // CSS theme names that correspond to variables defined in styles.css. Cycling
  // through this array applies different colour schemes to the entire page.
  const THEMES = ['theme-peach', 'theme-lavender', 'theme-sky'];

  // State variables controlling the current day and theme.
  let currentDayIndex = 0;
  let currentThemeIndex = 0;

  // Cached DOM references for efficiency.
  const appRoot = document.getElementById('app');
  const leavesContainer = document.getElementById('leaves-container');

  // Containers created during initialisation. They persist across renders.
  let cardContainer;
  let dayCounter;
  let themeButton;

  /**
   * Apply the current theme by updating the body's class list. Only one theme
   * class should be present at a time.
   */
  function applyTheme() {
    const body = document.body;
    // Remove all theme classes
    THEMES.forEach((theme) => body.classList.remove(theme));
    // Add the current theme
    body.classList.add(THEMES[currentThemeIndex]);
  }

  /**
   * Generate floating leaf elements with random positions, sizes and
   * animation timings. The leaves are appended to the global leaves container
   * and rely on the CSS `fall` keyframes defined in styles.css.
   */
  function generateLeaves() {
    // Clear any existing leaves
    while (leavesContainer.firstChild) {
      leavesContainer.removeChild(leavesContainer.firstChild);
    }
    const count = 20;
    for (let i = 0; i < count; i++) {
      // Create an image element for each leaf
      const leaf = document.createElement('img');
      leaf.className = 'leaf';
      leaf.src = 'images/mainleaf.png';
      // Random horizontal starting position (0–100% viewport width)
      const left = Math.random() * 100;
      // Size between 24px and 60px for better visibility of the image
      const size = 24 + Math.random() * 36;
      // Animation duration between 12s and 28s
      const duration = 12 + Math.random() * 16;
      // Delay to stagger the leaves
      const delay = Math.random() * 20;
      // Slightly varied opacity for depth
      const opacity = 0.4 + Math.random() * 0.6;
      Object.assign(leaf.style, {
        left: `${left}vw`,
        width: `${size}px`,
        height: `${size}px`,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
        opacity: opacity.toString(),
      });
      leavesContainer.appendChild(leaf);
    }
  }

  /**
   * Initialise a Leaflet map in the given container. It draws a route from
   * `prevCoords` through any intermediate `waypoints` to `coords`, adding
   * markers at each point. If only a single coordinate is provided, the map
   * centres on that point.
   *
   * @param {HTMLElement} mapEl The DOM element to mount the map in.
   * @param {Array<number>|null} prevCoords Coordinates of the start point.
   * @param {Array<number>|null} coords Coordinates of the end point.
   * @param {Array<Array<number>>|undefined} waypoints Optional waypoints.
   */
  function initMap(mapEl, prevCoords, coords, waypoints) {
    const map = L.map(mapEl, {
      zoomControl: false,
      attributionControl: false,
      dragging: true,
      tap: false,
    });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
    }).addTo(map);
    const points = [];
    if (prevCoords) {
      points.push(prevCoords);
      L.marker(prevCoords).addTo(map);
    }
    if (Array.isArray(waypoints)) {
      waypoints.forEach((wp) => {
        points.push(wp);
        L.marker(wp).addTo(map);
      });
    }
    if (coords) {
      points.push(coords);
      L.marker(coords).addTo(map);
    }
    if (points.length > 1) {
      // Determine the accent colour from CSS variables
      const accent = getComputedStyle(document.body).getPropertyValue('--accent-color') || '#3b82f6';
      L.polyline(points, { color: accent.trim(), weight: 4 }).addTo(map);
      map.fitBounds(points, { padding: [20, 20] });
    } else if (coords) {
      map.setView(coords, 13);
    }
    // Adjust map sizing after a brief delay to ensure proper layout
    setTimeout(() => {
      map.invalidateSize();
    }, 200);
    return map;
  }

  /**
   * Build a card DOM element for the given day. Cards are positioned in a
   * stacked layout: the first card is fully visible, and the next two are
   * partially scaled and offset to hint at additional content. Each card
   * receives swipe handlers attached via Hammer.js to detect horizontal
   * drags. Interactive regions (image carousel, map, dot indicators or the
   * activity list) will not initiate a drag gesture.
   *
   * @param {Object} day The data object representing a single itinerary day.
   * @param {number} position The card's position in the stack (0 is top).
   * @returns {HTMLElement} The constructed card element.
   */
  function buildCard(day, position) {
    // Outer card container
    const card = document.createElement('div');
    card.classList.add('day-card', 'absolute', 'w-11/12', 'max-w-md', 'p-5');
    card.style.left = '0';
    card.style.right = '0';
    card.style.marginLeft = 'auto';
    card.style.marginRight = 'auto';
    // Vertical offset and scaling for stacked effect
    const scale = 1 - position * 0.05;
    card.style.top = `${position * 15}px`;
    card.style.transform = `scale(${scale})`;
    card.style.zIndex = 100 - position;

    // Day title
    const titleWrapper = document.createElement('div');
    titleWrapper.className = 'mb-2';
    const title = document.createElement('h1');
    title.className = 'text-lg font-semibold';
    title.textContent = day.title;
    titleWrapper.appendChild(title);
    card.appendChild(titleWrapper);

    // Subtitle (location)
    const subtitle = document.createElement('h2');
    subtitle.className = 'text-2xl font-bold mb-1';
    subtitle.textContent = day.subtitle;
    card.appendChild(subtitle);

    // Badges for drive, distance and accommodation
    const badges = document.createElement('div');
    badges.className = 'flex flex-wrap mb-3';
    if (day.drive && day.drive.trim() !== '') {
      badges.appendChild(createBadge(day.drive));
    }
    if (day.distance && day.distance > 0) {
      badges.appendChild(createBadge(`${day.distance} km`));
    }
    if (day.accommodation && day.accommodation.trim() !== '') {
      badges.appendChild(createBadge(day.accommodation));
    }
    card.appendChild(badges);

    // Activities list
    const activityList = document.createElement('ul');
    activityList.className = 'list-disc ml-5 text-sm space-y-1';
    day.activities.forEach((act) => {
      const li = document.createElement('li');
      li.textContent = act;
      activityList.appendChild(li);
    });
    card.appendChild(activityList);

    // Image carousel container
    const carousel = document.createElement('div');
    carousel.className = 'image-carousel mt-4 overflow-x-auto flex snap-x snap-mandatory space-x-3';
    // Each image
    day.images.forEach((imgSrc) => {
      const img = document.createElement('img');
      img.src = imgSrc;
      img.alt = 'Day image';
      img.className = 'snap-center w-full h-56 object-cover rounded-lg flex-shrink-0 select-none';
      img.draggable = false;
      carousel.appendChild(img);
    });
    card.appendChild(carousel);

    // Dot indicators
    const dots = document.createElement('div');
    dots.className = 'carousel-dots flex justify-center mt-2';
    day.images.forEach((_, idx) => {
      const dot = document.createElement('span');
      dot.className = 'carousel-dot' + (idx === 0 ? ' active' : '');
      dots.appendChild(dot);
    });
    card.appendChild(dots);

    // Update dot indicators on carousel scroll
    carousel.addEventListener('scroll', () => {
      const width = carousel.clientWidth;
      const index = Math.round(carousel.scrollLeft / (width));
      dots.childNodes.forEach((dot, idx) => {
        if (idx === index) dot.classList.add('active');
        else dot.classList.remove('active');
      });
    });

    // Map container
    const mapWrapper = document.createElement('div');
    mapWrapper.className = 'map-container mt-4';
    card.appendChild(mapWrapper);
    // Delay map initialisation until after the card is appended to the DOM
    setTimeout(() => {
      initMap(mapWrapper, day.prevCoords, day.coords, day.waypoints);
    }, 0);

    // Attach swipe handlers only on the topmost card
    if (position === 0) {
      attachSwipeHandlers(card);
    }

    return card;
  }

  /**
   * Create a pill‑shaped badge used to display drive time, distance or
   * accommodation. It inherits its colours from the current theme via
   * CSS custom properties.
   *
   * @param {string} text The text to display inside the badge.
   * @returns {HTMLElement} The badge element.
   */
  function createBadge(text) {
    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = text;
    return badge;
  }

  /**
   * Attach pan gestures to a card. When dragged horizontally beyond a
   * threshold, the card will animate off screen and then trigger removal.
   * Vertical drag is dampened. Interactions starting on certain elements
   * (carousel, map, dots or list) do not initiate a swipe.
   *
   * @param {HTMLElement} card The topmost card to add gestures to.
   */
  function attachSwipeHandlers(card) {
    // Variables to track dragging state and deltas
    let startX = 0;
    let startY = 0;
    let deltaX = 0;
    let deltaY = 0;
    let isDragging = false;

    /**
     * Determine whether the drag should start based on the event target.
     * Interactive regions such as carousels, maps and dot indicators return
     * true to prevent dragging.
     *
     * @param {HTMLElement} target The element that triggered the event.
     * @returns {boolean} True if the target is in an interactive area.
     */
    function isInteractive(target) {
      return (
        target.closest('.image-carousel') ||
        target.closest('.map-container') ||
        target.closest('.carousel-dots')
      );
    }

    /**
     * Handle the start of a touch or mouse interaction. Records the
     * initial pointer coordinates and sets up the dragging state. If the
     * interaction originates from an interactive child, it exits early.
     */
    function onPointerDown(e) {
      const target = e.target;
      if (isInteractive(target)) return;
      // Normalise coordinates for touch and mouse events
      if (e.type === 'mousedown') {
        startX = e.clientX;
        startY = e.clientY;
      } else if (e.type === 'touchstart') {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }
      deltaX = 0;
      deltaY = 0;
      isDragging = true;
      // Disable text selection and scrolling while dragging
      document.body.classList.add('no-select', 'prevent-scroll');
      // Disable transitions so the card follows the pointer exactly
      card.style.transition = 'none';
    }

    /**
     * Handle pointer movements. Calculates deltas and applies a transform
     * to the card, including a gentle rotation proportional to horizontal
     * displacement. Vertical movement is dampened for a smoother feel.
     */
    function onPointerMove(e) {
      if (!isDragging) return;
      let clientX, clientY;
      if (e.type === 'mousemove') {
        clientX = e.clientX;
        clientY = e.clientY;
      } else if (e.type === 'touchmove') {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else {
        return;
      }
      deltaX = clientX - startX;
      const rawDeltaY = clientY - startY;
      deltaY = Math.min(Math.abs(rawDeltaY) * 0.3, 50) * Math.sign(rawDeltaY);
      const rotation = deltaX / 20;
      card.style.transform = `translate(${deltaX}px, ${deltaY}px) rotate(${rotation}deg)`;
    }

    /**
     * Handle the end of a pointer interaction. Determines whether the
     * displacement crosses a threshold to remove the card or snaps it back.
     */
    function onPointerUp(e) {
      if (!isDragging) return;
      isDragging = false;
      // If no movement event fired, compute deltas from the final pointer location
      if (deltaX === 0 && deltaY === 0) {
        let endX, endY;
        if (e instanceof MouseEvent) {
          endX = e.clientX;
          endY = e.clientY;
        } else if (e instanceof TouchEvent && e.changedTouches && e.changedTouches[0]) {
          endX = e.changedTouches[0].clientX;
          endY = e.changedTouches[0].clientY;
        } else {
          endX = startX;
          endY = startY;
        }
        deltaX = endX - startX;
        const rawDeltaY = endY - startY;
        deltaY = Math.min(Math.abs(rawDeltaY) * 0.3, 50) * Math.sign(rawDeltaY);
      }
      document.body.classList.remove('no-select', 'prevent-scroll');
      // The swipe distance threshold required to dismiss a card. Set to 20% of
      // the viewport width for responsiveness on small screens.
      const threshold = window.innerWidth * 0.2;
      if (Math.abs(deltaX) > threshold) {
        // Animate card off screen in the direction of the swipe
        card.style.transition = 'transform 0.6s ease-out, opacity 0.6s ease-out';
        const direction = deltaX > 0 ? 1 : -1;
        const rotation = deltaX / 20;
        card.style.transform = `translate(${direction * window.innerWidth * 1.2}px, ${deltaY}px) rotate(${rotation}deg)`;
        card.style.opacity = '0';
        setTimeout(() => {
          advanceDay();
        }, 600);
      } else {
        // Snap card back to its original position
        card.style.transition = 'transform 0.3s ease-out';
        card.style.transform = 'translate(0px, 0px) scale(1)';
      }
    }

    // Mouse events for desktop
    card.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);
    // Touch events for mobile
    card.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: false });
    window.addEventListener('touchend', onPointerUp);
  }

  /**
   * Advance to the next day in the itinerary. If at the end, wrap back to
   * the beginning. Re-render the cards and update the day counter.
   */
  function advanceDay() {
    currentDayIndex = (currentDayIndex + 1) % TRIP_DATA.days.length;
    render();
  }

  /**
   * Cycle to the next theme and reapply it.
   */
  function changeTheme() {
    currentThemeIndex = (currentThemeIndex + 1) % THEMES.length;
    applyTheme();
  }

  /**
   * Render the visible portion of the UI: theme button, stacked cards and
   * day counter. The top three cards (current day and the next two) are
   * displayed. Each time this is called it clears existing cards and
   * rebuilds them from scratch.
   */
  function render() {
    // Clear existing cards
    cardContainer.innerHTML = '';
    // Build up to three cards: current and next two
    for (let i = 0; i < 3; i++) {
      const dayIndex = (currentDayIndex + i) % TRIP_DATA.days.length;
      const dayData = TRIP_DATA.days[dayIndex];
      const card = buildCard(dayData, i);
      cardContainer.appendChild(card);
    }
    // Update day counter
    dayCounter.textContent = `Day ${currentDayIndex + 1} of ${TRIP_DATA.days.length}`;
  }

  /**
   * Set up the static structure of the page: theme button, card container
   * and day counter. These elements persist across renders.
   */
  function setupStaticLayout() {
    // Page title showing the name of the trip
    const titleEl = document.createElement('h1');
    titleEl.textContent = 'Figure 8 North Island Trip';
    titleEl.className = 'script-title';
    appRoot.appendChild(titleEl);

    // Theme switcher button
    themeButton = document.createElement('button');
    themeButton.textContent = 'Change Theme';
    themeButton.className = 'mb-4 px-4 py-2 rounded-full shadow-md text-sm focus:outline-none';
    themeButton.style.backgroundColor = 'var(--accent-color)';
    themeButton.style.color = '#fff';
    themeButton.addEventListener('click', changeTheme);
    appRoot.appendChild(themeButton);

    // Container to hold the stacked cards
    cardContainer = document.createElement('div');
    cardContainer.className = 'flex-1 w-full relative flex justify-center items-start mt-2';
    appRoot.appendChild(cardContainer);

    // Day counter displayed below cards
    dayCounter = document.createElement('div');
    dayCounter.className = 'mt-2 text-sm';
    appRoot.appendChild(dayCounter);
  }

  /**
   * Initialise the application: apply theme, generate leaves, set up static
   * layout and render the first set of cards.
   */
  function init() {
    applyTheme();
    generateLeaves();
    setupStaticLayout();
    render();
  }

  // Kick off the application once the DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();