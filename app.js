const { useState, useEffect, useRef } = React;

// Trip Data with your actual images
const TRIP_DATA = {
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
        "Evening bush walk"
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
        "⛽ Approx Daily fuel: ~$8 (local driving)"
      ]
    },
    {
      title: "Day 6",
      subtitle: "Taupō → Napier",
      accommodation: "TBD - Seeing Friends",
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

// Theme list
const themes = ['default', 'theme-lavender', 'theme-peach', 'theme-sky'];

// Main App Component
function App() {
  const [currentDay, setCurrentDay] = useState(0);
  const [currentTheme, setCurrentTheme] = useState(0);
  const [removedCards, setRemovedCards] = useState([]);

  const handleCardRemove = (direction) => {
    setRemovedCards([...removedCards, currentDay]);

    // Move to next day after animation
    setTimeout(() => {
      if (currentDay < TRIP_DATA.days.length - 1) {
        setCurrentDay(currentDay + 1);
        setRemovedCards([]);
      } else {
        // Reset to beginning if at end
        setCurrentDay(0);
        setRemovedCards([]);
      }
    }, 600);
  };

  const changeTheme = () => {
    const nextTheme = (currentTheme + 1) % themes.length;
    setCurrentTheme(nextTheme);
    document.body.className = themes[nextTheme];
  };

  useEffect(() => {
    document.body.className = themes[currentTheme];
  }, []);

  return (
    <div className="app-container">
      <header className="header">
        <div className="header-content">
          <h1 className="brand">North Island Figure 8 Trip</h1>
          <button className="theme-switcher" onClick={changeTheme} aria-label="Change theme">
            <img src="images/leaves.png" alt="Change theme" />
          </button>
        </div>
      </header>

      <div className="card-container">
        <div className="card-stack">
          {TRIP_DATA.days.slice(currentDay, Math.min(currentDay + 3, TRIP_DATA.days.length)).map((day, index) => (
            <TinderCard
              key={`${currentDay}-${index}`}
              day={day}
              dayIndex={currentDay + index}
              onRemove={handleCardRemove}
              isTop={index === 0}
              position={index}
            />
          ))}
        </div>
      </div>

      <div className="day-counter">
        Day {currentDay + 1} of {TRIP_DATA.days.length}
      </div>
    </div>
  );
}

// Tinder Card Component
function TinderCard({ day, dayIndex, onRemove, isTop, position }) {
  const [isDragging, setIsDragging] = useState(false);
  const [dragDelta, setDragDelta] = useState({ x: 0, y: 0 });
  const [isRemoving, setIsRemoving] = useState(false);
  const [swipeDirection, setSwipeDirection] = useState(null);
  const cardRef = useRef(null);
  const hammerRef = useRef(null);

  useEffect(() => {
    if (!isTop || !cardRef.current) return;

    // Initialize Hammer.js for touch gestures with improved settings
    const hammer = new Hammer(cardRef.current);
    hammer.get('pan').set({ 
      direction: Hammer.DIRECTION_ALL,
      threshold: 10,
      pointers: 1
    });
    
    hammer.on('panstart', (e) => {
      // Block card pan if starting from specific interactive areas
      if (e.target.closest('.image-carousel') || 
          e.target.closest('.map-section') || 
          e.target.closest('.carousel-dots') ||
          e.target.closest('.card-info-section')) {
        return;
      }
      
      setIsDragging(true);
      document.body.classList.add('no-select', 'prevent-scroll');
    });

    hammer.on('panmove', (e) => {
      if (!isDragging) return;
      
      // Only allow horizontal movement for card swiping
      const deltaX = e.deltaX;
      const deltaY = Math.min(Math.abs(e.deltaY) * 0.3, 50); // Limit vertical movement
      
      setDragDelta({ x: deltaX, y: deltaY * Math.sign(e.deltaY) });
      
      // Show swipe indicators
      if (deltaX > 50) {
        setSwipeDirection('right');
      } else if (deltaX < -50) {
        setSwipeDirection('left');
      } else {
        setSwipeDirection(null);
      }
    });

    hammer.on('panend', (e) => {
      if (!isDragging) return;
      setIsDragging(false);
      document.body.classList.remove('no-select', 'prevent-scroll');
      
      const threshold = window.innerWidth * 0.25;
      
      if (Math.abs(e.deltaX) > threshold) {
        // Trigger swipe animation
        setIsRemoving(true);
        const direction = e.deltaX > 0 ? 'right' : 'left';
        onRemove(direction);
      } else {
        // Snap back
        setDragDelta({ x: 0, y: 0 });
        setSwipeDirection(null);
      }
    });

    hammerRef.current = hammer;

    return () => {
      hammer.destroy();
    };
  }, [isTop, onRemove, isDragging]);

  // Mouse dragging support (desktop) with improved detection
  useEffect(() => {
    if (!isTop || !cardRef.current) return;
    const el = cardRef.current;
    let startX = 0;
    let startY = 0;
    let mouseDown = false;

    const onMouseDown = (e) => {
      // Don't start card drag if interacting with specific areas
      if (e.target.closest('.image-carousel') || 
          e.target.closest('.map-section') || 
          e.target.closest('.carousel-dots') ||
          e.target.closest('.card-info-section')) {
        return;
      }
      
      mouseDown = true;
      startX = e.clientX;
      startY = e.clientY;
      setIsDragging(true);
      document.body.classList.add('no-select');
      e.preventDefault();
    };

    const onMouseMove = (e) => {
      if (!mouseDown) return;
      const dx = e.clientX - startX;
      const dy = Math.min(Math.abs(e.clientY - startY) * 0.3, 50);
      setDragDelta({ x: dx, y: dy * Math.sign(e.clientY - startY) });
      
      if (dx > 50) setSwipeDirection('right');
      else if (dx < -50) setSwipeDirection('left');
      else setSwipeDirection(null);
    };

    const onMouseUp = (e) => {
      if (!mouseDown) return;
      mouseDown = false;
      setIsDragging(false);
      document.body.classList.remove('no-select');
      
      const threshold = window.innerWidth * 0.25;
      if (Math.abs(dragDelta.x) > threshold) {
        setIsRemoving(true);
        const direction = dragDelta.x > 0 ? 'right' : 'left';
        onRemove(direction);
      } else {
        setDragDelta({ x: 0, y: 0 });
        setSwipeDirection(null);
      }
    };

    el.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      el.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [isTop, dragDelta, onRemove]);

  const cardStyle = isTop && !isRemoving ? {
    transform: `translateX(${dragDelta.x}px) translateY(${dragDelta.y}px) rotate(${dragDelta.x * 0.05}deg)`,
    transition: isDragging ? 'none' : 'transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
  } : {};

  return (
    <div
      ref={cardRef}
      className={`tinder-card ${isRemoving ? `going-${swipeDirection || 'left'}` : ''} ${isDragging ? 'dragging' : ''}`}
      style={{
        ...cardStyle,
        zIndex: 3 - position
      }}
    >
      <CardContent day={day} />
      
      {isTop && (
        <>
          <div className={`swipe-indicator like ${swipeDirection === 'right' ? 'visible' : ''}`}>
            👍
          </div>
          <div className={`swipe-indicator nope ${swipeDirection === 'left' ? 'visible' : ''}`}>
            👎
          </div>
        </>
      )}
    </div>
  );
}

// Card Content Component
function CardContent({ day }) {
  const [currentImage, setCurrentImage] = useState(0);
  const carouselRef = useRef(null);
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const isDraggingCarousel = useRef(false);

  // Handle image carousel touch/swipe with improved touch detection
  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    let startX = 0;
    let currentX = 0;
    let isDragging = false;
    let startTime = 0;

    const handleTouchStart = (e) => {
      startX = e.touches[0].clientX;
      touchStartX.current = e.touches[0].clientX;
      touchStartY.current = e.touches[0].clientY;
      startTime = Date.now();
      isDragging = true;
      isDraggingCarousel.current = true;
      carousel.classList.remove('smooth');
      e.stopPropagation();
    };

    const handleTouchMove = (e) => {
      if (!isDragging) return;
      
      const deltaX = e.touches[0].clientX - touchStartX.current;
      const deltaY = e.touches[0].clientY - touchStartY.current;
      
      // Only handle horizontal swipes with sufficient movement
      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 10) {
        e.preventDefault();
        e.stopPropagation();
        currentX = e.touches[0].clientX;
        const diff = currentX - startX;
        carousel.style.transform = `translateX(calc(-${currentImage * 100}% + ${diff}px))`;
      }
    };

    const handleTouchEnd = (e) => {
      if (!isDragging) return;
      isDragging = false;
      isDraggingCarousel.current = false;
      carousel.classList.add('smooth');
      
      const diff = currentX - startX;
      const timeDiff = Date.now() - startTime;
      const velocity = Math.abs(diff) / timeDiff;
      
      // Use velocity and distance for better swipe detection
      const threshold = velocity > 0.5 ? carousel.offsetWidth * 0.15 : carousel.offsetWidth * 0.25;
      
      if (Math.abs(diff) > threshold) {
        if (diff > 0 && currentImage > 0) {
          setCurrentImage(currentImage - 1);
        } else if (diff < 0 && currentImage < day.images.length - 1) {
          setCurrentImage(currentImage + 1);
        } else {
          carousel.style.transform = `translateX(-${currentImage * 100}%)`;
        }
      } else {
        carousel.style.transform = `translateX(-${currentImage * 100}%)`;
      }
      
      // Small delay to prevent card interaction
      setTimeout(() => {
        isDraggingCarousel.current = false;
      }, 100);
    };

    // Mouse events for desktop carousel
    let mouseDown = false;
    let mouseStartX = 0;
    let mouseCurrentX = 0;
    let mouseStartTime = 0;

    const handleMouseDown = (e) => {
      mouseDown = true;
      mouseStartX = e.clientX;
      mouseStartTime = Date.now();
      isDraggingCarousel.current = true;
      carousel.classList.remove('smooth');
      e.preventDefault();
      e.stopPropagation();
    };

    const handleMouseMove = (e) => {
      if (!mouseDown) return;
      e.preventDefault();
      mouseCurrentX = e.clientX;
      const diff = mouseCurrentX - mouseStartX;
      carousel.style.transform = `translateX(calc(-${currentImage * 100}% + ${diff}px))`;
    };

    const handleMouseUp = (e) => {
      if (!mouseDown) return;
      mouseDown = false;
      isDraggingCarousel.current = false;
      carousel.classList.add('smooth');
      
      const diff = mouseCurrentX - mouseStartX;
      const timeDiff = Date.now() - mouseStartTime;
      const velocity = Math.abs(diff) / timeDiff;
      const threshold = velocity > 0.5 ? carousel.offsetWidth * 0.15 : carousel.offsetWidth * 0.25;
      
      if (Math.abs(diff) > threshold) {
        if (diff > 0 && currentImage > 0) setCurrentImage(currentImage - 1);
        else if (diff < 0 && currentImage < day.images.length - 1) setCurrentImage(currentImage + 1);
      }
      carousel.style.transform = `translateX(-${currentImage * 100}%)`;
      
      setTimeout(() => {
        isDraggingCarousel.current = false;
      }, 100);
    };

    carousel.addEventListener('touchstart', handleTouchStart, { passive: false });
    carousel.addEventListener('touchmove', handleTouchMove, { passive: false });
    carousel.addEventListener('touchend', handleTouchEnd);
    carousel.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      carousel.removeEventListener('touchstart', handleTouchStart);
      carousel.removeEventListener('touchmove', handleTouchMove);
      carousel.removeEventListener('touchend', handleTouchEnd);
      carousel.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [currentImage, day.images.length]);

  // Update carousel position when image changes
  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.style.transform = `translateX(-${currentImage * 100}%)`;
    }
  }, [currentImage]);

  // Initialize map when component mounts (always visible)
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current, {
      zoomControl: true,
      attributionControl: false,
      scrollWheelZoom: true,
      doubleClickZoom: true,
      touchZoom: true,
      dragging: true
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      maxZoom: 19
    }).addTo(map);

    if (day.coords) {
      const bounds = [day.coords];
      
      if (day.prevCoords) {
        bounds.push(day.prevCoords);
        const route = [day.prevCoords];
        if (day.waypoints) {
          route.push(...day.waypoints);
        }
        route.push(day.coords);
        
        L.polyline(route, {
          color: '#7fb99a',
          weight: 3,
          opacity: 0.8
        }).addTo(map);
        
        L.circleMarker(day.prevCoords, {
          radius: 6,
          color: '#fff',
          fillColor: '#a8d4bf',
          fillOpacity: 1,
          weight: 2
        }).addTo(map);
      }
      
      const icon = L.divIcon({
        className: 'custom-marker',
        html: '<div style="background: #7fb99a; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.2);"></div>',
        iconSize: [16, 16],
        iconAnchor: [8, 8]
      });
      
      L.marker(day.coords, { icon }).addTo(map);
      
      if (bounds.length > 1) {
        map.fitBounds(bounds, { padding: [20, 20] });
      } else {
        map.setView(day.coords, 10);
      }
      
      mapInstanceRef.current = map;
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [day]);

  return (
    <div className="card-content">
      <div className="image-carousel">
        <div 
          ref={carouselRef}
          className="carousel-track smooth"
          style={{ transform: `translateX(-${currentImage * 100}%)` }}
        >
          {day.images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`${day.title} - Image ${index + 1}`}
              className="carousel-image"
              draggable="false"
              onError={(e) => {
                e.target.src = `https://via.placeholder.com/400x300/7fb99a/ffffff?text=${day.subtitle}`;
              }}
            />
          ))}
        </div>
        
        <div className="carousel-dots">
          {day.images.map((_, index) => (
            <div
              key={index}
              className={`carousel-dot ${index === currentImage ? 'active' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentImage(index);
              }}
            />
          ))}
        </div>
      </div>

      <div className="card-info-section">
        <h2 className="day-header">{day.title} – {day.subtitle}</h2>
        
        <div className="info-badges">
          {day.drive && (
            <div className="info-badge">
              <svg viewBox="0 0 20 20">
                <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/>
                <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z"/>
              </svg>
              {day.drive}
            </div>
          )}
          <div className="info-badge">
            <svg viewBox="0 0 20 20">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
            </svg>
            {day.accommodation}
          </div>
        </div>

        <div className="activities-section">
          <div className="activities-label">Activities</div>
          {day.activities.map((activity, index) => (
            <div 
              key={index} 
              className={`activity-item ${activity.includes('⛽') || activity.includes('💰') ? 'fuel-item' : ''}`}
            >
              <div className="activity-bullet"></div>
              <span>{activity}</span>
            </div>
          ))}
        </div>

        <div className="map-section">
          <div className="map-container">
            <div ref={mapRef} style={{ width: '100%', height: '100%' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Render the app
ReactDOM.render(<App />, document.getElementById('root'));