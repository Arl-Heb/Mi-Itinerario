const { useState, useEffect, useRef, useCallback } = React;

// Trip Data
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
        "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800",
        "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800",
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800"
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
        "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800",
        "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800",
        "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800"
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
        "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800",
        "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800",
        "https://images.unsplash.com/photo-1527004760902-e5e8b9e31f5f?w=800"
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
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        "https://images.unsplash.com/photo-1518602164578-cd0074062767?w=800",
        "https://images.unsplash.com/photo-1553913861-c0fddf2619ee?w=800"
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
        "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800",
        "https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=800",
        "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800"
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
        "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800",
        "https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=800",
        "https://images.unsplash.com/photo-1531512073830-ba890ca4eba2?w=800"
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
        "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
        "https://images.unsplash.com/photo-1519452575417-564c1401ecc0?w=800"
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
        "https://images.unsplash.com/photo-1511497584788-876760111969?w=800",
        "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800",
        "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800"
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
        "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
        "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800",
        "https://images.unsplash.com/photo-1496196614460-48988a57fccf?w=800"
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

// Theme configurations
const themes = ['default', 'theme-lavender', 'theme-peach', 'theme-sky'];

// Main App Component
function App() {
  const [currentDay, setCurrentDay] = useState(0);
  const [currentTheme, setCurrentTheme] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [dragDelta, setDragDelta] = useState({ x: 0, y: 0 });
  const [showHint, setShowHint] = useState(true);
  const cardRef = useRef(null);
  const isScrolling = useRef(false);

  useEffect(() => {
    document.body.className = themes[currentTheme];
  }, [currentTheme]);

  useEffect(() => {
    if (showHint) {
      const timer = setTimeout(() => setShowHint(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showHint]);

  const handleDragStart = (e) => {
    // Don't start drag if clicking on gallery, map, or scrollable content
    if (e.target.closest('.gallery, .map-wrapper, .scrollable-content')) {
      return;
    }
    
    const touch = e.touches ? e.touches[0] : e;
    setIsDragging(true);
    setDragStart({ x: touch.clientX, y: touch.clientY });
    setDragDelta({ x: 0, y: 0 });
    isScrolling.current = false;
    
    // Add no-select class to prevent text selection
    document.body.classList.add('no-select');
  };

  const handleDragMove = (e) => {
    if (!isDragging) return;
    
    const touch = e.touches ? e.touches[0] : e;
    const deltaX = touch.clientX - dragStart.x;
    const deltaY = touch.clientY - dragStart.y;
    
    // Check if user is trying to scroll vertically
    if (!isScrolling.current && Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > 10) {
      isScrolling.current = true;
      setIsDragging(false);
      document.body.classList.remove('no-select');
      return;
    }
    
    // Only allow horizontal dragging if not scrolling
    if (!isScrolling.current && Math.abs(deltaX) > 10) {
      e.preventDefault();
      setDragDelta({ x: deltaX, y: 0 });
    }
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    document.body.classList.remove('no-select');
    
    const threshold = window.innerWidth * 0.25;
    
    if (Math.abs(dragDelta.x) > threshold) {
      if (dragDelta.x > 0 && currentDay > 0) {
        setCurrentDay(currentDay - 1);
      } else if (dragDelta.x < 0 && currentDay < TRIP_DATA.days.length - 1) {
        setCurrentDay(currentDay + 1);
      }
    }
    
    setDragDelta({ x: 0, y: 0 });
  };

  const handleNext = () => {
    if (currentDay < TRIP_DATA.days.length - 1) {
      setCurrentDay(currentDay + 1);
      setShowHint(false);
    }
  };

  const handlePrev = () => {
    if (currentDay > 0) {
      setCurrentDay(currentDay - 1);
      setShowHint(false);
    }
  };

  const changeTheme = (index) => {
    setCurrentTheme(index);
  };

  return (
    <div className="app-container">
      <FloatingLeaves />
      
      <header className="header">
        <div className="header-content">
          <h1 className="brand">North Island Figure 8 Trip</h1>
          <div className="theme-switcher">
            {themes.map((_, index) => (
              <button
                key={index}
                className={`theme-btn ${currentTheme === index ? 'active' : ''}`}
                onClick={() => changeTheme(index)}
                aria-label={`Theme ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </header>

      <main className="content-area">
        <div className="card-stack">
          {TRIP_DATA.days.slice(currentDay, currentDay + 3).map((day, index) => (
            <div
              key={currentDay + index}
              className={`card ${isDragging && index === 0 ? 'dragging' : ''}`}
              style={{
                transform: index === 0 && isDragging 
                  ? `translateX(${dragDelta.x}px) rotate(${dragDelta.x * 0.05}deg)`
                  : undefined,
                zIndex: 3 - index
              }}
              onMouseDown={index === 0 ? handleDragStart : undefined}
              onMouseMove={index === 0 ? handleDragMove : undefined}
              onMouseUp={index === 0 ? handleDragEnd : undefined}
              onMouseLeave={index === 0 ? handleDragEnd : undefined}
              onTouchStart={index === 0 ? handleDragStart : undefined}
              onTouchMove={index === 0 ? handleDragMove : undefined}
              onTouchEnd={index === 0 ? handleDragEnd : undefined}
              ref={index === 0 ? cardRef : null}
            >
              {index === 0 && (
                <DayCard 
                  day={day} 
                  dayIndex={currentDay}
                  isDragging={isDragging}
                />
              )}
            </div>
          ))}
        </div>

        {showHint && (
          <div className="swipe-hint">
            ← Swipe to navigate →
          </div>
        )}
      </main>

      <nav className="nav-controls">
        <button 
          className="nav-btn" 
          onClick={handlePrev}
          disabled={currentDay === 0}
          aria-label="Previous day"
        >
          ←
        </button>
        <div className="day-indicator">
          Day {currentDay + 1} of {TRIP_DATA.days.length}
        </div>
        <button 
          className="nav-btn" 
          onClick={handleNext}
          disabled={currentDay === TRIP_DATA.days.length - 1}
          aria-label="Next day"
        >
          →
        </button>
      </nav>
    </div>
  );
}

// Day Card Component
function DayCard({ day, dayIndex, isDragging }) {
  const [currentImage, setCurrentImage] = useState(0);
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    // Initialize map
    if (mapRef.current && !mapInstanceRef.current) {
      const map = L.map(mapRef.current, {
        zoomControl: false,
        attributionControl: false,
        dragging: false,  // Disable map dragging on mobile
        touchZoom: false, // Disable pinch zoom
        scrollWheelZoom: false, // Disable scroll zoom
        doubleClickZoom: false, // Disable double click zoom
        boxZoom: false,
        keyboard: false,
        tap: false
      });

      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        maxZoom: 19
      }).addTo(map);

      // Add markers and route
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
        
        // Custom marker icon
        const icon = L.divIcon({
          className: 'custom-marker',
          html: '<div style="background: #7fb99a; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white;"></div>',
          iconSize: [16, 16],
          iconAnchor: [8, 8]
        });
        
        L.marker(day.coords, { icon }).addTo(map);
        
        if (bounds.length > 1) {
          map.fitBounds(bounds, { padding: [30, 30] });
        } else {
          map.setView(day.coords, 10);
        }
        
        mapInstanceRef.current = map;
      }
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [day]);

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImage((prev) => (prev + 1) % day.images.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImage((prev) => (prev - 1 + day.images.length) % day.images.length);
  };

  return (
    <div className="card-content">
      <div className="gallery">
        <div 
          className="gallery-container"
          style={{ transform: `translateX(-${currentImage * 100}%)` }}
        >
          {day.images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`${day.title} - Image ${index + 1}`}
              className="gallery-image"
              draggable="false"
            />
          ))}
        </div>
        
        {!isDragging && (
          <>
            <button className="gallery-nav prev" onClick={prevImage}>‹</button>
            <button className="gallery-nav next" onClick={nextImage}>›</button>
          </>
        )}
        
        <div className="gallery-dots">
          {day.images.map((_, index) => (
            <div
              key={index}
              className={`dot ${index === currentImage ? 'active' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentImage(index);
              }}
            />
          ))}
        </div>
      </div>

      <div className="scrollable-content">
        <div className="card-info">
          <h2 className="day-title">{day.title} – {day.subtitle}</h2>
          
          <div className="info-pills">
            {day.drive && (
              <div className="pill">
                <svg viewBox="0 0 20 20">
                  <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/>
                  <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z"/>
                </svg>
                {day.drive}
              </div>
            )}
            <div className="pill">
              <svg viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
              </svg>
              {day.accommodation}
            </div>
          </div>

          <div className="activities">
            <div className="activities-title">Activities</div>
            {day.activities.map((activity, index) => (
              <div 
                key={index} 
                className={`activity ${activity.includes('⛽') || activity.includes('💰') ? 'fuel-info' : ''}`}
              >
                <div className="activity-dot"></div>
                <span>{activity}</span>
              </div>
            ))}
          </div>

          <div className="map-wrapper">
            <div className="map-overlay"></div>
            <div className="map-container">
              <div ref={mapRef} style={{ width: '100%', height: '100%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Floating Leaves Background
function FloatingLeaves() {
  const leaves = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 15
  }));

  return (
    <div className="floating-leaves">
      {leaves.map(leaf => (
        <div
          key={leaf.id}
          className="leaf"
          style={{
            left: `${leaf.left}%`,
            animationDelay: `${leaf.delay}s`
          }}
        />
      ))}
    </div>
  );
}

// Render the app
ReactDOM.render(<App />, document.getElementById('root'));