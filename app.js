/* ---------- Utilities ---------- */
function el(tag, cls, html){
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  return e;
}
function safe(fn){
  try { fn(); }
  catch (err){
    console.error(err);
    const app = document.getElementById('app');
    if (app){
      const box = el('section','card');
      const inner = el('div','slide-inner');
      inner.appendChild(el('div','day-pill','Oops!'));
      inner.appendChild(el('p','accom', 'Something went wrong. See browser console for details.'));
      box.appendChild(inner);
      app.innerHTML = '';
      app.appendChild(box);
    }
  }
}

/* ---------- Data (activities, accommodation, driving, maps) ---------- */
const DATA = {
  days: [
    {
      title: "Day 1 – Marton",
      accommodation: "Stay: Yellow Submarine (Airbnb)",
      drive: "",
      map: "",
      images: [
        "images/Day1.webp","images/Day1-2.avif","images/Day1-3.avif",
        "images/Day1-4.avif","images/day1smores.jpg","images/day1walk.webp"
      ],
      activities: [
        "Relax in Yellow Submarine pod",
        "Dinner in Marton",
        "Evening bush walk"
      ]
    },
    {
      title: "Day 2 – New Plymouth",
      accommodation: "Stay: Camping – Fitzroy Beach Holiday Park",
      drive: "Marton → New Plymouth (~3h30)",
      map: "https://www.google.com/maps/dir/Marton/New+Plymouth/",
      images: [
        "images/day2camp.jpg","images/day2dinner.webp","images/day2falls.avif",
        "images/day2park.jpg","images/day2sunset.jpg","images/day2zoo.jpg"
      ],
      activities: [
        "Catch up with brother and his Mum Lisa, go out for a drink",
        "Brooklands Zoo",
        "New Plymouth Coastal Walkway + Te Rewa Rewa Bridge",
        "Dawson Falls (Mt Taranaki)",
        "Pukekura Park walk",
        "Fitzroy Beach sunset"
      ]
    },
    {
      title: "Day 3 – Raglan",
      accommodation: "Stay: Akatea Hill Hideaway (Airbnb)",
      drive: "New Plymouth → Raglan (~3h45)",
      map: "https://www.google.com/maps/dir/New+Plymouth/Raglan/",
      images: [
        "images/day3airbnb.avif","images/day3bed.avif","images/day3coffee.avif",
        "images/day3falls.jpg","images/day3forestairbnb.avif","images/day3inside.avif",
        "images/day3steak.jpg","images/day3towns.webp"
      ],
      activities: [
        "Bridal Veil Falls walk – short but spectacular waterfall track",
        "Explore Raglan cafés & surf shops",
        "Ngarunui Beach sunset"
      ]
    },
    {
      title: "Day 4 – Waitomo → Rotorua",
      accommodation: "Stay: Outdoor Camping – Rotorua Thermal Holiday Park (hot pools)",
      drive: "Raglan → Waitomo (~1h30) → Rotorua (~2h30)",
      map: "https://www.google.com/maps/dir/Raglan/Waitomo+Glowworm+Caves/Rotorua/",
      images: [
        "images/day4camp.jpg","images/day4eatstreet.jpg",
        "images/day4glowworms.jpg","images/day4stroll.jpg"
      ],
      activities: [
        "Waitomo Glowworm Caves tour",
        "Dinner at Eat Street",
        "Rotorua lakefront stroll",
        "Campground hot pools"
      ]
    },
    {
      title: "Day 5 – Rotorua",
      accommodation: "Stay: Rotorua budget hotel (refresh & laundry)",
      drive: "",
      map: "",
      images: [
        "images/day5roturua.avif","images/day5roturuawater.jpg",
        "images/day5zoo.webp","images/roturuahotpools.webp","images/roturuakarts.webp"
      ],
      activities: [
        "Zorb Rotorua",
        "Rotorua Go-Karts or Skyline Luge",
        "Wai-O-Tapu Thermal Wonderland – 3h round loop, colourful geothermal features",
        "Paradise Valley Springs Zoo",
        "Kuirau Park geothermal walk – free short walk with bubbling mud pools",
        "Polynesian Spa Hot Pools"
      ]
    },
    {
      title: "Day 6 – Taupō (via Orakei Korako) → Napier",
      accommodation: "Stay: With friend in Napier/Hastings",
      drive: "Rotorua → Orakei Korako (~45m) → Taupō (~40m) → Napier (~2h)",
      map: "https://www.google.com/maps/dir/Rotorua/Orakei+Korako/Taup%C5%8D/Napier/",
      images: [
        "images/day6taupo.jpg","images/day6walk.jpg",
        "images/fay6water.jpg","images/day6napier.jpg"
      ],
      activities: [
        "Orakei Korako Geothermal Park & Cave – hidden thermal valley with silica terraces",
        "Huka Falls – powerful falls, short lookout walk",
        "Tupapakurua Falls Track (optional 3h walk)",
        "Spa Thermal Park hot stream soak",
        "Aratiatia Rapids (hydro dam release)",
        "Taupō lakefront walk",
        "Evening catch-up in Napier/Hastings"
      ]
    },
    {
      title: "Day 7 – Hobbiton → Mount Maunganui",
      accommodation: "Stay: Outdoor Camping – Beachside Holiday Park",
      drive: "Napier → Hobbiton (~3h30) → Mount Maunganui (~1h30)",
      map: "https://www.google.com/maps/dir/Napier/Hobbiton+Movie+Set/Mount+Maunganui/",
      images: [
        "images/day7hobbiton.jpg","images/day7lunch.jpg",
        "images/day7mount.jpg","images/day7swim.jpg","images/day7camp.jpg"
      ],
      activities: [
        "Hobbiton Movie Set Tour",
        "Mount Maunganui beach swim",
        "Mount Hot Pools",
        "Mount Maunganui Summit Hike – ~1h climb, panoramic views"
      ]
    },
    {
      title: "Day 8 – Lake Rotoiti",
      accommodation: "Stay: Kotare Lakeside Studio (Airbnb) – secluded, lakeside retreat with outdoor shower",
      drive: "Mount Maunganui → Lake Rotoiti (~2h)",
      map: "https://www.google.com/maps/dir/Mount+Maunganui/Lake+Rotoiti,+Bay+of+Plenty/",
      images: [
        "images/day8airbnb.avif","images/day8lake.jpg",
        "images/day8water.avif","images/day8water2.avif","images/day8waterworms.jpg"
      ],
      activities: [
        "Lake Rotoiti swim/kayak",
        "Sunset by the lake"
      ]
    },
    {
      title: "Day 9 – Levin stop → Wellington Ferry",
      accommodation: "Travel day: ferry to South Island",
      drive: "Lake Rotoiti → Levin (~3h30) → Wellington Ferry (~1h30)",
      map: "https://www.google.com/maps/dir/Lake+Rotoiti,+Bay+of+Plenty/Levin/Wellington+Ferry+Terminal/",
      images: [
        "images/day9leaving.jpg","images/day9walk.jpg",
        "images/walk9falcon.jpg","images/walkroturua.jpg"
      ],
      activities: [
        "Levin lunch stop",
        "Papaitonga / Lake Horowhenua short walk",
        "Wellington ferry check-in"
      ]
    }
  ],
  fuel: "⛽ Rough fuel cost for 1.3L Toyota Yaris (whole trip): ~$180–220 NZD"
};

/* ---------- App ---------- */
let index = 0;

function renderSlide(i){
  const app = document.getElementById('app');
  const d = DATA.days[i];

  const card = el('section', 'card fade-enter');
  const inner = el('div', 'slide-inner');
  inner.appendChild(el('div','day-pill', d.title));

  if(d.drive) inner.appendChild(el('div','drive-time', d.drive));
  if(d.accommodation) inner.appendChild(el('div','accom', d.accommodation));

  const ul = el('ul', 'activities');
  d.activities.forEach(a => { const li = el('li','', a); ul.appendChild(li); });
  inner.appendChild(ul);

  if(d.map){
    const mapFrame = document.createElement('iframe');
    mapFrame.className = 'mapframe';
    mapFrame.src = d.map + (d.map.includes('?') ? '&' : '?') + "output=embed";
    mapFrame.loading = "lazy";
    inner.appendChild(mapFrame);
  }

  // fuel cost on last day
  if(i === DATA.days.length - 1){
    const fuelNote = el('p','accom', DATA.fuel);
    inner.appendChild(fuelNote);
  }

  const gal = el('div', 'gallery');
  d.images.forEach(src => {
    const img = new Image();
    img.src = src; img.alt = d.title;
    img.onerror = () => console.warn("Missing image:", src);
    img.addEventListener('click', () => openLightbox(src));
    gal.appendChild(img);
  });

  card.appendChild(inner);
  card.appendChild(gal);

  const nav = el('div','nav');
  const prev = el('button','btn prev','❮');
  const next = el('button','btn next','❯');
  prev.addEventListener('click',()=>go(-1));
  next.addEventListener('click',()=>go(1));
  nav.appendChild(prev); nav.appendChild(next);

  const dots = el('div','dots');
  DATA.days.forEach((_,di)=>{
    const dot = el('div','dot');
    if(di===i) dot.setAttribute('aria-current','true');
    dot.addEventListener('click',()=>set(di));
    dots.appendChild(dot);
  });

  card.appendChild(nav);
  card.appendChild(dots);
  app.innerHTML='';
  app.appendChild(card);

  localStorage.setItem('nz-trip-index', String(i));
}

function set(i){ index=(i+DATA.days.length)%DATA.days.length; renderSlide(index); }
function go(dir){ set(index+dir); }

function openLightbox(src){
  const lb=document.getElementById('lightbox');
  const lbImg=document.getElementById('lbImg');
  lbImg.src=src;
  lb.setAttribute('aria-hidden','false');
}

/* ---------- Startup (wait for DOM) ---------- */
window.addEventListener('DOMContentLoaded', ()=> safe(()=>{
  // reset to first slide on load (fix jumping to Day 5)
  index = 0;

  // close lightbox
  const lb=document.getElementById('lightbox');
  const lbClose=document.getElementById('lbClose');
  lbClose?.addEventListener('click',()=>lb.setAttribute('aria-hidden','true'));
  lb?.addEventListener('click',e=>{ if(e.target===lb) lb.setAttribute('aria-hidden','true'); });

  // theme toggle
  const themeBtn=document.getElementById('themeToggle');
  themeBtn?.addEventListener('click', ()=>{
    const r=document.documentElement.style;
    const flip=document.body.dataset.theme==='b';
    if(flip){
      document.body.dataset.theme='a';
      r.setProperty('--bg1','#F3FBF6'); r.setProperty('--bg2','#E3F3EA');
      r.setProperty('--accent','#7FB99A'); r.setProperty('--accent-2','#C7E4D6');
    } else {
      document.body.dataset.theme='b';
      r.setProperty('--bg1','#F1F7FF'); r.setProperty('--bg2','#E8F0FF');
      r.setProperty('--accent','#A9C7FF'); r.setProperty('--accent-2','#D9E7FF');
    }
  });

  // keyboard + swipe
  window.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight') go(1);
    if(e.key==='ArrowLeft') go(-1);
  });
  let startX=0,drag=false;
  const app=document.getElementById('app');
  app.addEventListener('pointerdown',e=>{drag=true;startX=e.clientX;});
  app.addEventListener('pointerup',e=>{
    if(!drag) return; drag=false;
    const dx=e.clientX-startX;
    if(dx>60) go(-1); else if(dx<-60) go(1);
  });

  renderSlide(index);
}));
