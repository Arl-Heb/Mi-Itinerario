/* ===== Fuel assumptions ===== */
const L_PER_100KM = 5.8;    // 1.3L Yaris typical
const FUEL_PRICE_NZ = 2.80; // NZD per litre

/* ===== Helpers ===== */
function el(tag, cls, html){ const e=document.createElement(tag); if(cls) e.className=cls; if(html!==undefined) e.innerHTML=html; return e; }
function costText(km){
  if(!km) return "";
  const litres = km * L_PER_100KM / 100;
  const cost = litres * FUEL_PRICE_NZ;
  return `🛢️ Rough fuel: ~NZ$${cost.toFixed(0)} (${km} km · ${litres.toFixed(1)} L)`;
}

/* ===== Waypoint coordinates (approx) for routes ===== */
const C = {
  Marton:[-40.069,175.379], NewPlymouth:[-39.055,174.075], Raglan:[-37.800,174.883],
  WaitomoCaves:[-38.261,175.110], Rotorua:[-38.136,176.249], OrakeiKorako:[-38.486,176.143],
  Taupo:[-38.686,176.070], Napier:[-39.492,176.912], Hobbiton:[-37.871,175.682],
  MtMaunganui:[-37.636,176.186], LakeRotoiti:[-38.002,176.333], Levin:[-40.623,175.277],
  WellyFerry:[-41.276,174.785]
};

/* ===== TRIP data (Rotorua images fixed, Day 7 camping) ===== */
const TRIP = { days: [
  {
    title:"Day 1 – Marton",
    accommodation:"Stay: Yellow Submarine (Airbnb)",
    drive:"", kms:null, route:"", waypoints:[],
    images:["images/Day1.webp","images/Day1-2.avif","images/Day1-3.avif","images/Day1-4.avif","images/day1smores.jpg","images/day1walk.webp"],
    activities:[
      {t:"Yellow Submarine vibe", n:"Quirky, tucked-away pod with private bush outlook — a fun, cosy arrival."},
      {t:"Dinner in Marton", n:"Local pub or takeaway — easy and close."},
      {t:"Evening bush walk", n:"Gentle wander among the trees; torch handy after dusk."}
    ]
  },
  {
    title:"Day 2 – New Plymouth",
    accommodation:"Stay: Outdoor camping – Fitzroy Beach Holiday Park",
    drive:"Marton → New Plymouth (~3h30)", kms:230,
    route:"https://www.google.com/maps/dir/Marton/New+Plymouth/",
    waypoints:[C.Marton,C.NewPlymouth],
    images:["images/day2camp.jpg","images/day2dinner.webp","images/day2falls.avif","images/day2park.jpg","images/day2sunset.jpg","images/day2zoo.jpg"],
    activities:[
      {t:"Catch up with brother & Mum Lisa", n:"Family time first — then head out for a drink in town."},
      {t:"Brooklands Zoo", n:"Free, compact city zoo; ~45–60 min if you linger."},
      {t:"Coastal Walkway + Te Rewa Rewa Bridge", n:"Oceanfront path & sculptural bridge — stroll or roll as long as you like."},
      {t:"Dawson Falls (Mt Taranaki)", n:"Easy 10–20 min return from car park; Goblin Forest boardwalk bonus."},
      {t:"Pukekura Park", n:"Lakes, bridges and redwoods — mellow amble."},
      {t:"Fitzroy Beach sunset", n:"Golden light and surf views to finish."}
    ]
  },
  {
    title:"Day 3 – Raglan",
    accommodation:"Stay: Akatea Hill Hideaway (Airbnb)",
    drive:"New Plymouth → Raglan (~3h45)", kms:245,
    route:"https://www.google.com/maps/dir/New+Plymouth/Raglan/",
    waypoints:[C.NewPlymouth,C.Raglan],
    images:["images/day3airbnb.avif","images/day3bed.avif","images/day3coffee.avif","images/day3falls.jpg","images/day3forestairbnb.avif","images/day3inside.avif","images/day3steak.jpg","images/day3towns.webp"],
    activities:[
      {t:"Akatea Hill Hideaway glow", n:"Secluded, timber-clad cabin with bird song and forest views — long, steamy showers with privacy vibes."},
      {t:"Bridal Veil Falls walk", n:"30–45 min return to lookouts; ~260 steps to base for spray."},
      {t:"Raglan cafés & surf shops", n:"Bow St & Wainui Rd mooch — coffee, galleries, surf culture."},
      {t:"Ngarunui Beach sunset", n:"Wide west-coast sands; epic colours on clear evenings."}
    ]
  },
  {
    title:"Day 4 – Waitomo → Rotorua",
    accommodation:"Stay: Outdoor camping – Rotorua Thermal Holiday Park (hot pools)",
    drive:"Raglan → Waitomo (~1h30) → Rotorua (~2h30)", kms:230,
    route:"https://www.google.com/maps/dir/Raglan/Waitomo+Glowworm+Caves/Rotorua/",
    waypoints:[C.Raglan,C.WaitomoCaves,C.Rotorua],
    images:["images/day4camp.jpg","images/day4eatstreet.jpg","images/day4glowworms.jpg","images/day4stroll.jpg"],
    activities:[
      {t:"Waitomo Glowworm Caves tour", n:"Guided underground walk + silent boat; ~45 min of magic."},
      {t:"Eat Street dinner", n:"Colourful laneway of restaurants — easy choice night."},
      {t:"Rotorua lakefront stroll", n:"Boardwalks and wharf views at your pace."},
      {t:"Soak at campground", n:"On-site hot pools for a post-drive reset."}
    ]
  },
  {
    title:"Day 5 – Rotorua",
    accommodation:"Stay: Rotorua budget hotel (refresh & laundry)",
    drive:"", kms:null, route:"", waypoints:[],
    images:[
      "images/day5rotorua.avif",
      "images/day5rotoruawater.jpg",
      "images/day5zoo.webp",
      "images/rotoruahotpools.webp",
      "images/rotoruakarts.webp"
    ],
    activities:[
      {t:"Wai-O-Tapu Thermal Wonderland", n:"Boardwalks 1.5–2 hrs — Champagne Pool & Artist’s Palette."},
      {t:"Kuirau Park geothermal walk", n:"Free bubbling pools + foot-soak area."},
      {t:"Paradise Valley Springs (wildlife)", n:"NZ birds & big cats — allow 1.5–2 hrs if keen."},
      {t:"Zorb Rotorua", n:"Choose a 30–60 min session (bookable)."},
      {t:"Skyline Luge / Go-karts", n:"Gravity fun with views; as many laps as you like."},
      {t:"Polynesian Spa hot pools", n:"Lake-edge mineral soak — bliss."}
    ]
  },
  {
    title:"Day 6 – Taupō (via Orakei Korako) → Napier",
    accommodation:"Stay: With friend in Napier/Hastings",
    drive:"Rotorua → Orakei Korako (~45m) → Taupō (~40m) → Napier (~2h)", kms:270,
    route:"https://www.google.com/maps/dir/Rotorua/Orakei+Korako/Taup%C5%8D/Napier/",
    waypoints:[C.Rotorua,C.OrakeiKorako,C.Taupo,C.Napier],
    images:["images/day6taupo.jpg","images/day6walk.jpg","images/day6water.jpg","images/day6waterfall.jpg","images/day6napier.jpg"],
    activities:[
      {t:"Orakei Korako Geothermal Park & Cave", n:"Boat over + boardwalks; 1.5–2 hrs — dazzling terraces."},
      {t:"Huka Falls", n:"Short viewpoints walk to the roaring blue chute."},
      {t:"Tupapakurua Falls Track (optional)", n:"3–4 hrs return to the falls (2–3 hrs to lookout)."},
      {t:"Spa Thermal Park hot stream", n:"Free warm creek at river confluence."},
      {t:"Aratiatia Rapids (dam release)", n:"Spectacular surges a few times daily — quick stop."},
      {t:"Taupō lakefront walk", n:"Easy promenade and browse."}
    ]
  },
  {
    title:"Day 7 – Hobbiton → Mount Maunganui",
    accommodation:"Stay: Camping – Mount Maunganui",
    drive:"Napier → Hobbiton (~3h30) → Mount Maunganui (~1h30)", kms:295,
    route:"https://www.google.com/maps/dir/Napier/Hobbiton+Movie+Set/Mount+Maunganui/",
    waypoints:[C.Napier,C.Hobbiton,C.MtMaunganui],
    images:["images/day7hobbiton.jpg","images/day7lunch.jpg","images/day7mount.jpg","images/day7swim.jpg","images/day7camp.jpg"],
    activities:[
      {t:"Hobbiton Movie Set Tour", n:"Guided ~2 hrs incl. Green Dragon; pre-book slots."},
      {t:"Mount Maunganui beach swim", n:"Classic white-sand bay; choose a calm cove or the surf."},
      {t:"Mount Hot Pools", n:"Seaside soak to wrap the day."},
      {t:"Mauao Summit Track", n:"45–90 min return; 232 m climb to panoramic views."}
    ]
  },
  {
    title:"Day 8 – Lake Rotoiti",
    accommodation:"Stay: Kotare Lakeside Studio (Airbnb)",
    drive:"Mount Maunganui → Lake Rotoiti (~2h)", kms:70,
    route:"https://www.google.com/maps/dir/Mount+Maunganui/Lake+Rotoiti,+Bay+of+Plenty/",
    waypoints:[C.MtMaunganui,C.LakeRotoiti],
    images:["images/day8airbnb.avif","images/day8lake.jpg","images/day8water.avif","images/day8water2.avif","images/day8waterworms.jpg"],
    activities:[
      {t:"Kotare Lakeside Studio", n:"Glass-framed lake outlook; quiet, birdsong, and a few steps to the water."},
      {t:"Lake Rotoiti swim/kayak", n:"Sheltered coves — bring the togs or hire a kayak."},
      {t:"Sunset by the lake", n:"Mirror-calm evenings when the wind plays nice."}
    ]
  },
  {
    title:"Day 9 – Levin stop → Wellington Ferry",
    accommodation:"Travel day: ferry to South Island",
    drive:"Lake Rotoiti → Levin (~3h30) → Wellington Ferry (~1h30)", kms:455,
    route:"https://www.google.com/maps/dir/Lake+Rotoiti,+Bay+of+Plenty/Levin/Wellington+Ferry+Terminal/",
    waypoints:[C.LakeRotoiti,C.Levin,C.WellyFerry],
    images:["images/day9leaving.jpg","images/day9walk.jpg","images/walk9falcon.jpg","images/walkrotorua.jpg"],
    activities:[
      {t:"Levin lunch stop", n:"Handy bakery/café options along SH1."},
      {t:"Papaitonga Scenic Reserve walk", n:"Boardwalk through wetlands to lakes — peaceful birdlife."},
      {t:"Wellington ferry check-in", n:"Aim 45–60 min before departure."}
    ]
  }
]};

/* ===== App ===== */
const app = document.getElementById('app');

// Always start on Day 1 and don't restore old index
let index = 0;

function render(i){
  const d = TRIP.days[(i+TRIP.days.length)%TRIP.days.length];
  index = (i+TRIP.days.length)%TRIP.days.length;

  const card = el('section','card');
  const inner = el('div','slide-inner');

  inner.appendChild(el('div','day-pill', d.title));
  if(d.drive) inner.appendChild(el('div','drive-time', d.drive));
  if(d.accommodation) inner.appendChild(el('div','accom', d.accommodation));

  // activities with subtle notes
  const ul = el('ul','activities');
  (d.activities||[]).forEach(a=>{
    const li = el('li','', a.t || a);
    if(a.n) li.appendChild(el('span','note', a.n));
    ul.appendChild(li);
  });
  inner.appendChild(ul);

  // fuel line for travel days
  if(d.kms){
    inner.appendChild(el('div','fuel', costText(d.kms)));
  }

  // Map (with simple fallback text if tiles blocked)
  if(d.waypoints && d.waypoints.length>=2){
    const wrap = el('div','mapwrap');
    const mapDiv = el('div'); mapDiv.id = 'map-' + index; mapDiv.style.width='100%'; mapDiv.style.height='260px';
    wrap.appendChild(mapDiv);
    const cap = el('div','mapcap');
    cap.appendChild(el('strong','', 'Route Map'));
    if(d.route){ const a=el('a','route-btn','Open Live Route'); a.href=d.route; a.target='_blank'; a.rel='noopener'; cap.appendChild(a); }
    wrap.appendChild(cap);
    inner.appendChild(wrap);

    try{
      const map = L.map(mapDiv.id, { zoomControl:false, attributionControl:false });
      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', { maxZoom: 19 }).addTo(map);
      const pts = d.waypoints.map(([lat,lng]) => L.latLng(lat,lng));
      L.polyline(pts, { color:'#88C9A1', weight:6, opacity:0.92 }).addTo(map);
      L.polyline(pts, { color:'#EAF6EF', weight:2, opacity:1 }).addTo(map);
      L.circleMarker(pts[0], { radius:6, color:'#4A8B6E', fillColor:'#9AD0B4', fillOpacity:1, weight:2 }).addTo(map);
      L.circleMarker(pts[pts.length-1], { radius:6, color:'#4A8B6E', fillColor:'#9AD0B4', fillOpacity:1, weight:2 }).addTo(map);
      pts.slice(1,-1).forEach(p => L.circleMarker(p, { radius:5, color:'#7FB99A', fillColor:'#CDE9DB', fillOpacity:1, weight:2 }).addTo(map));
      map.fitBounds(L.latLngBounds(pts), { padding:[20,20] });
    }catch(err){
      mapDiv.style.display='grid'; mapDiv.style.placeItems='center'; mapDiv.style.background='#f7faf8';
      mapDiv.innerHTML = '<em style="color:#2E4B3C">Map tiles blocked — use “Open Live Route”.</em>';
    }
  }

  // gallery
  const gal = el('div','gallery');
  (d.images||[]).forEach(src=>{
    const img = new Image(); img.src=src; img.alt=d.title;
    img.addEventListener('click',()=>openLightbox(src));
    gal.appendChild(img);
  });

  card.appendChild(inner);
  card.appendChild(gal);

  // nav + dots
  const nav = el('div','nav');
  const prev = el('button','btn prev','❮');
  const next = el('button','btn next','❯');
  prev.addEventListener('click',()=>render(index-1));
  next.addEventListener('click',()=>render(index+1));
  nav.appendChild(prev); nav.appendChild(next);

  const dots = el('div','dots');
  TRIP.days.forEach((_,di)=>{ const dot=el('div','dot'); if(di===index) dot.setAttribute('aria-current','true'); dot.addEventListener('click',()=>render(di)); dots.appendChild(dot); });

  card.appendChild(nav); card.appendChild(dots);
  app.innerHTML=''; app.appendChild(card);
}

// swipe + keys
let startX=0, drag=false;
app.addEventListener('pointerdown',e=>{drag=true;startX=e.clientX;});
app.addEventListener('pointerup',e=>{ if(!drag) return; drag=false; const dx=e.clientX-startX; if(dx>60) render(index-1); else if(dx<-60) render(index+1); });
window.addEventListener('keydown',e=>{ if(e.key==='ArrowRight') render(index+1); if(e.key==='ArrowLeft') render(index-1); });

// lightbox
const lb=document.getElementById('lightbox'), lbImg=document.getElementById('lbImg');
document.getElementById('lbClose').onclick=()=>lb.setAttribute('aria-hidden','true');
function openLightbox(src){ lbImg.src=src; lb.setAttribute('aria-hidden','false'); }

// theme toggle
document.getElementById('themeToggle')?.addEventListener('click', ()=>{
  const r=document.documentElement.style;
  const flip=document.body.dataset.theme==='b';
  if(flip){
    document.body.dataset.theme='a';
    r.setProperty('--bg1','#F3FBF6'); r.setProperty('--bg2','#E3F3EA');
    r.setProperty('--accent','#7FB99A'); r.setProperty('--accent-2','#C7E4D6');
  }else{
    document.body.dataset.theme='b';
    r.setProperty('--bg1','#F1F7FF'); r.setProperty('--bg2','#E8F0FF');
    r.setProperty('--accent','#A9C7FF'); r.setProperty('--accent-2','#D9E7FF');
  }
});

// boot
render(0);
