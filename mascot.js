// Nook, the TopEdge mascot: lives by the dock, follows the pointer and reacts to what you do
{
const ART = `<svg viewBox="0 0 120 114"><g class="all">
  <g class="prop"><path d="M60 14V-6" stroke="#161214" stroke-width="4"/><g class="blade"><ellipse cx="60" cy="-8" rx="30" ry="5" fill="#3ddc68"/></g></g>
  <ellipse class="f" cx="42" cy="106" rx="13" ry="7"/><ellipse class="f" cx="78" cy="106" rx="13" ry="7"/>
  <g class="al"><path class="limb" d="M18 62q-13 6-12 21"/></g>
  <path class="b" d="M14 32Q14 12 34 12h52q20 0 20 20v40q0 33-46 33T14 72z"/>
  <path class="d" d="M106 40v32q0 33-46 33-31 0-41-15 14 6 34 6 41 0 53-56z"/>
  <path class="l" d="M20 40q0-21 18-22-10 6-12 24z"/>
  <path d="M41 12h38v5q0 11-11 11H52q-11 0-11-11z" fill="#161214"/><circle cx="60" cy="19.500" r="2.600" fill="#3ddc68"/>
  <ellipse cx="29" cy="69" rx="6.500" ry="4" fill="#ff6f61" opacity=".55"/><ellipse cx="91" cy="69" rx="6.500" ry="4" fill="#ff6f61" opacity=".55"/>
  <g class="eyes"><ellipse cx="42" cy="54" rx="10.500" ry="12" fill="#fff"/><ellipse cx="78" cy="54" rx="10.500" ry="12" fill="#fff"/>
    <g class="pup"><circle cx="42" cy="55" r="6.500" fill="#2a1417"/><circle cx="78" cy="55" r="6.500" fill="#2a1417"/><circle cx="44.500" cy="52.500" r="2.200" fill="#fff"/><circle cx="80.500" cy="52.500" r="2.200" fill="#fff"/></g></g>
  <g class="shut" fill="none" stroke="#2a1417" stroke-width="3.500" stroke-linecap="round"><path d="M33 55q9 7 18 0M69 55q9 7 18 0"/></g>
  <g class="dz" fill="none" stroke="#2a1417" stroke-width="3.500" stroke-linecap="round"><path d="m36 48 12 12m0-12L36 60M72 48l12 12m0-12L72 60"/></g>
  <path class="smile" d="M52 73q8 7 16 0" fill="none" stroke="#2a1417" stroke-width="3.500" stroke-linecap="round"/>
  <path class="open-mouth" d="M51 71h18q-1 13-9 13t-9-13z" fill="#7a1f24"/>
  <g class="specs" fill="none" stroke="#2a1417" stroke-width="3.500"><circle cx="42" cy="54" r="15"/><circle cx="78" cy="54" r="15"/><path d="M57 52q3-2 6 0"/></g>
  <g class="phones"><path d="M11 56V42Q11 3 60 3t49 39v14" fill="none" stroke="#2b3550" stroke-width="7"/><rect x="2" y="46" width="16" height="28" rx="8" fill="#3ddc68"/><rect x="102" y="46" width="16" height="28" rx="8" fill="#3ddc68"/></g>
  <g class="ar"><path class="limb" d="M102 62q13 6 12 21"/></g>
  <g class="glass"><g transform="translate(19 -2)"><path d="M88 24h22l-3 27H91z" fill="#e9f7ff" opacity=".75"/><path d="M89.200 33h19.600l-2 18H91.200z" fill="#41b4ee"/></g></g>
</g>
<g class="zz" fill="#fff4e6" stroke="#2a1417" stroke-width="3" paint-order="stroke" font-family="Figtree,sans-serif" font-weight="700"><text x="98" y="12" font-size="20">z</text><text x="112" y="-2" font-size="14">z</text></g>
<g class="hearts" fill="#ff4d63"><path d="M104 10q-10-7-10-13 0-5 5-5 4 0 5 4 1-4 5-4 5 0 5 5 0 6-10 13zM18 4Q11-1 11-5q0-4 4-4 2 0 3 3 1-3 3-3 4 0 4 4 0 4-7 9z"/></g>
<g class="stars" fill="#ffc53a"><path d="m30-6 3 6 6 1-4 5 1 6-6-3-6 3 1-6-4-5 6-1zM88-8l3 6 6 1-4 5 1 6-6-3-6 3 1-6-4-5 6-1z"/></g></svg><span class="say"></span>`;

const $ = q => document.querySelector(q);
const home = document.createElement('div'); home.className = 'nook-home'; $('.dock').append(home);
const el = document.createElement('div'); el.className = 'nook home'; el.setAttribute('aria-hidden', 'true'); el.innerHTML = ART; document.body.append(el);
const pup = el.querySelector('.pup'), bubble = el.querySelector('.say'), notch = $('#notch');
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const has = c => el.classList.contains(c), set = (c, on) => el.classList.toggle(c, on);

let quiet, calm, acting = '';
function say(text, ms = 3200) { bubble.textContent = text; el.classList.add('talk'); clearTimeout(quiet); quiet = setTimeout(() => el.classList.remove('talk'), ms); }
function act(name, ms) { if (acting) el.classList.remove(acting); void el.offsetWidth; acting = name; el.classList.add(name); clearTimeout(calm); calm = setTimeout(() => { el.classList.remove(name); acting = ''; }, ms); }
const said = {}, once = (key, text, every = Infinity) => { const now = Date.now(); if (now - (said[key] ?? -Infinity) < every || has('talk')) return; said[key] = now; say(text); };

// ---- Moving about
let stay = still; try { stay = stay || localStorage.nook === 'stay'; } catch {}
const p = { x: 0, y: 0, vx: 0, vy: 0 }, m = { x: 0, y: 0, mouse: false, seen: false, at: 0 };
let mode = 'home', landed = true, grab = null, bounces = 0, pauseUntil = 0, tapX = null, last = performance.now();
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const homeAt = () => { const r = home.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, seen: r.bottom > 40 && r.top < innerHeight }; };
const over = (x, y, pad = 0) => Math.abs(x - p.x) < el.offsetWidth / 2 + pad && Math.abs(y - p.y) < el.offsetHeight / 2 + pad;

function target(now) {
  const h = homeAt(), W = document.documentElement.clientWidth, H = innerHeight, floor = H - el.offsetHeight / 2 - 8;
  if (stay || !m.seen && !tapX && h.seen) return { ...h, home: true };
  if (!m.mouse) return h.seen ? { ...h, home: true } : { x: clamp(tapX ?? W, 44, W - 44), y: floor };
  if (now < pauseUntil) return { x: p.x, y: p.y };
  if (now - m.at > 5000) return { x: W - 62, y: floor };             // step aside while someone reads
  const n = notch.getBoundingClientRect();
  if (m.y < n.bottom && m.x > n.left && m.x < n.right && n.height > 100) { // sit beside the open notch
    const right = W - n.right > 96, left = n.left > 96;
    if (right || left) return { x: right && (p.x > W / 2 || !left) ? n.right + 52 : n.left - 52, y: clamp(m.y, 60, n.bottom - 40) };
    return { x: clamp(m.x, 44, W - 44), y: n.bottom + 46 };
  }
  const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy) || 1;   // trail behind, close enough to pet
  if (d < 118) return { x: p.x, y: p.y };
  return { x: clamp(m.x + dx / d * 92, 46, W - 46), y: clamp(m.y + dy / d * 92, 46, H - 46) };
}

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(.032, (now - last) / 1000); last = now;
  if (mode === 'fall') {
    const floor = innerHeight - el.offsetHeight / 2 - 4;
    p.vy += 2600 * dt; p.x = clamp(p.x + p.vx * dt, 44, document.documentElement.clientWidth - 44); p.y += p.vy * dt;
    if (p.y >= floor) {
      p.y = floor; p.vy *= -.45; p.vx *= .6;
      if (++bounces > 2) { mode = 'follow'; p.vx = p.vy = 0; pauseUntil = now + 1300; m.at = now; set('fall', false); act('hop', 1100); say(['Again!', 'I meant to do that.', 'Ten out of ten.'][Math.floor(Math.random() * 3)], 2200); }
    }
  } else {
    const t = grab ? { x: m.x, y: m.y + 26 } : target(now);
    if (t.home && landed) { p.x = t.x; p.y = t.y; p.vx = p.vy = 0; }
    else {
      const k = grab ? 420 : 46, c = grab ? 36 : 12.5;
      p.vx += ((t.x - p.x) * k - p.vx * c) * dt; p.vy += ((t.y - p.y) * k - p.vy * c) * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      landed = !!t.home && Math.hypot(t.x - p.x, t.y - p.y) < 6;
    }
    set('home', !!t.home && landed);
    set('fly', !grab && !landed && Math.hypot(p.vx, p.vy) > 70);
  }
  const W = document.documentElement.clientWidth, top = notch.classList.contains('open') && Math.abs(p.x - W / 2) < notch.offsetWidth / 2 ? notch.offsetHeight : 0;
  set('atl', p.x < 112); set('atr', p.x > W - 112); set('att', p.y - top < 128);
  el.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px)`;
  el.firstElementChild.style.transform = `rotate(${has('fly') ? clamp(p.vx / 45, -16, 16).toFixed(1) : 0}deg)`;
  const dx = m.x - p.x, dy = m.y - p.y, d = Math.hypot(dx, dy) || 1, e = m.at ? Math.min(1, d / 90) : 0;
  pup.style.transform = `translate(${(dx / d * 4 * e).toFixed(1)}px,${(dy / d * 5 * e).toFixed(1)}px)`;
}

// ---- Waking and sleeping
let idle;
function wake() {
  if (has('sleep')) { set('sleep', false); act('tap', 280); }
  clearTimeout(idle);
  idle = setTimeout(() => { if (!has('music') && !has('focus') && !grab) set('sleep', true); }, 40000);
}
for (const t of ['keydown', 'scroll']) addEventListener(t, wake, { passive: true });

// ---- Pointer: follow, pet, shake, pick up
let turns = [], dir = 0, runX = 0, stroked = 0;
addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  const now = performance.now(), mx = e.clientX - m.x, d = m.seen ? Math.hypot(mx, e.clientY - m.y) : 0;
  if (!m.seen && now > 1200) { m.seen = true; if (!stay) { landed = false; act('hop', 600); } }
  m.x = e.clientX; m.y = e.clientY; m.mouse = true; m.at = now; wake();
  if (grab) { grab.moved += d; return; }
  const s = Math.sign(mx);
  if (s && s !== dir) { if (Math.abs(runX) > 60) turns.push(now); dir = s; runX = 0; } runX += mx;
  turns = turns.filter(t => now - t < 900);
  if (over(m.x, m.y)) {
    if ((stroked += d) > 320) { stroked = 0; act('love', 2200); say(['Hehe, that tickles.', 'A bit to the left.', "I like you."][Math.floor(Math.random() * 3)], 2200); }
  } else {
    stroked = 0;
    if (turns.length >= 5 && !has('dizzy') && !stay) { turns = []; act('dizzy', 2600); say('Too fast...', 2600); pauseUntil = now + 2000; }
  }
}, { passive: true });
document.documentElement.addEventListener('mouseleave', () => { m.at = -1e4; });

const CONTROL = 'a,button,input,summary,label,.notch';
document.addEventListener('pointerdown', e => {
  wake();
  if (e.pointerType !== 'mouse') { m.x = e.clientX; m.y = e.clientY; m.at = performance.now(); }
  if (over(e.clientX, e.clientY) && !e.target.closest(CONTROL)) {
    if (e.pointerType === 'mouse' && e.button === 0) { e.preventDefault(); grab = { moved: 0 }; if (!stay) setTimeout(() => { if (grab) { set('held', true); if (grab.moved > 8) say('Whoa!', 1500); } }, 140); }
    else if (e.pointerType !== 'mouse') poke();
    return;
  }
  if (e.pointerType !== 'mouse') { m.mouse = false; tapX = e.clientX; }
  if (!acting) act('tap', 280);
});
addEventListener('pointerup', () => {
  if (!grab) return;
  const moved = grab.moved; grab = null; set('held', false);
  if (moved < 8 || stay) return poke();
  mode = 'fall'; bounces = 0; landed = false; set('fall', true); set('fly', false);
});
addEventListener('pointercancel', () => { grab = null; set('held', false); });
document.addEventListener('dblclick', e => {
  if (still || !over(e.clientX, e.clientY) || e.target.closest(CONTROL)) return;
  stay = !stay; landed = false; try { stay ? localStorage.nook = 'stay' : localStorage.removeItem('nook'); } catch {}
  say(stay ? "OK, I'll wait by the dock." : 'Coming with you!');
});
const TIPS = ["I'm Nook. I live on the edge.", 'Pick me up and drop me. I bounce.', 'Play a song in the notch. I dance.', 'Pick a theme and I change colour.', 'Pour a glass of water up there. Thirsty.', "Double-click me and I'll stay by the dock."];
let tip = 0;
function poke() { act('hop', 1100); say(TIPS[tip++ % TIPS.length], 3600); }

// ---- What you do on the page
const LOOKS = { glass: ['#a9b4ff', '#7f8ae0', '#e6eaff', '#5a63b4'], ember: ['#e8593a', '#b93c22', '#ff9d80', '#8e2c18'], aurora: ['#5fd9b5', '#36a98a', '#b5f5e0', '#25806a'], deepsea: ['#5cb2ee', '#358ac6', '#b4deff', '#2468a0'], orchid: ['#d98be0', '#b061b8', '#f5c6f8', '#874492'], forest: ['#8cc56a', '#639c45', '#c9ecad', '#49772f'], midnight: ['#7a82d6', '#545cb0', '#bcc1fa', '#3d448a'], graphite: ['#b3a58d', '#8c7e67', '#ddd2be', '#6a5e4b'], paper: ['#f6c4a4', '#dc9c78', '#ffe6d6', '#b97a58'], frost: ['#a9cdf7', '#7da8dc', '#e4f1ff', '#5c86b8'] };
document.addEventListener('click', e => {
  const s = e.target.closest('#sw button'), look = s && LOOKS[s.dataset.i.slice(6)];
  if (look) { ['--b', '--d', '--l', '--f'].forEach((v, i) => el.style.setProperty(v, look[i])); act('hop', 1100); once('look', 'Do I look good in this?', 15000); }
  if (e.target.closest('.dl')) { act('love', 3000); say('See you on your desktop!', 4000); }
});
document.addEventListener('pointerover', e => {
  if (e.pointerType !== 'mouse' || acting) return;
  if (e.target.closest('.dl')) { act('hop', 1100); once('dl', 'Ooh, press it.', 20000); }
  else if (e.target.closest('#player button')) once('player', 'I like the record best.');
});
document.addEventListener('toggle', e => { if (e.target.open && m.at) { act('read', 4500); once('read', 'Let me read that with you.', 20000); } }, true);
document.addEventListener('focusin', e => { if (e.target.matches('input[type=text]')) set('read', true); });
document.addEventListener('focusout', e => { if (e.target.matches('input[type=text]')) set('read', false); });

const PLACES = { music: 'This is my favourite part.', day: 'Twelve pages. I counted.', themes: "Pick one. I'll match.", install: 'Blue warning? More info, then Run anyway.' };
const places = new IntersectionObserver(list => { for (const { isIntersecting, target: t } of list) if (isIntersecting && !stay) setTimeout(() => { const r = t.getBoundingClientRect(); if (r.top < innerHeight / 2 && r.bottom > innerHeight / 2) once(t.id, PLACES[t.id]); }, 900); }, { rootMargin: '-45% 0px' });
Object.keys(PLACES).forEach(id => places.observe(document.getElementById(id)));

// ---- What happens in the notch
const REACT = {
  drink: () => { act('drink', 2600); say('Ahh. Thank you.', 2600); },
  tick: () => { act('hop', 1100); say('One less thing.', 2600); },
  task: () => { act('hop', 1100); say('Got it. I believe in you.', 2600); },
  money: () => say("I'll remember that.", 2600),
  event: () => { act('hi', 2000); say("It's on the calendar.", 2600); },
  rem: () => { act('hi', 2000); say("I'll nudge you.", 2600); },
  file: () => { act('hop', 1100); say("I'll hold on to it.", 2600); },
};
document.addEventListener('topedge', e => { wake(); REACT[e.detail]?.(); });
new MutationObserver(() => { wake(); set('music', notch.dataset.mood === 'music'); set('focus', notch.dataset.mood === 'focus'); }).observe(notch, { attributes: true, attributeFilter: ['data-mood'] });

wake();
requestAnimationFrame(frame);
setTimeout(() => { act('hi', 3000); say(stay ? "Hi, I'm Nook." : "Hi, I'm Nook. I'll come with you.", 3600); }, 1000);
}
