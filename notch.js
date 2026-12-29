{
const $ = id => document.getElementById(id);
const all = (q, el = document) => [...el.querySelectorAll(q)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const two = n => String(n).padStart(2, '0');
const hm = d => `${two(d.getHours())}:${two(d.getMinutes())}`;
const mmss = s => `${s >= 3600 ? two(Math.floor(s / 3600)) + ':' : ''}${two(Math.floor(s / 60) % 60)}:${two(Math.floor(s) % 60)}`;
const day = d => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
const plus = n => { const d = new Date(); d.setDate(d.getDate() + n); return d; };
const rs = n => 'Rs ' + Math.abs(n).toLocaleString('en');
const svg = p => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const ring = (pct, inner) => `<div class="ring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45"/><circle cx="50" cy="50" r="45" pathLength="100" stroke-dasharray="${Math.max(0, Math.min(100, pct))} 200"${pct <= 0 ? ' stroke-opacity="0"' : ''}/></svg><div>${inner}</div></div>`;

const PAGES = [
  ['home', 'Today', 'Time, next event, battery and prayer at a glance', '<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>'],
  ['media', 'Music', 'Controls and lyrics for whatever is playing', '<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>'],
  ['calendar', 'Calendar', 'Type “Dentist 3pm”, or link Google or Outlook', '<rect x="4" y="5" width="16" height="15" rx="2.500"/><path d="M4 10h16M8 3v4M16 3v4"/>'],
  ['tasks', 'Tasks', 'A short list you can tick off', '<path d="m4 7 1.500 1.500L8 6M4 16l1.500 1.500L8 15M12 7h8M12 16h8"/>'],
  ['shelf', 'Shelf', 'Park files here, or send them to your phone', '<rect x="3.500" y="4" width="17" height="5" rx="1.500"/><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"/>'],
  ['water', 'Water', 'Log a glass, get a nudge every two hours', '<path d="M12 3.500c3.500 4 6 7 6 10.200a6 6 0 0 1-12 0C6 10.500 8.500 7.500 12 3.500z"/>'],
  ['focus', 'Focus', 'Pomodoro, timer and stopwatch', '<circle cx="12" cy="13.500" r="7"/><path d="M12 10v3.500M10 3h4"/>'],
  ['reminders', 'Reminders', 'Type “Call home in 10 min”', '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20.500h4"/>'],
  ['money', 'Money', 'Write “Lunch 450” and see the month add up', '<rect x="3.500" y="6" width="17" height="12.500" rx="2.500"/><path d="M3.500 10h17M14 14.500h3"/>'],
  ['prayer', 'Prayer times', 'Countdown to the next one, with optional adhan', '<path d="M19 14.500A7.500 7.500 0 1 1 10.500 5a6 6 0 0 0 8.500 9.500z"/>'],
  ['weather', 'Weather', 'Now and the next few days', '<path d="M7 18.500a4 4 0 0 1-.300-8 5.500 5.500 0 0 1 10.500 1A3.500 3.500 0 0 1 17 18.500z"/>'],
  ['ask', 'Ask', 'Type a command instead of looking for it', '<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4 4"/>'],
  ['controls', 'Control Center', '', '<path d="M4 8h9M17 8h3M4 16h3M11 16h9"/><circle cx="15" cy="8" r="2"/><circle cx="9" cy="16" r="2"/>'],
];
// name, site colour, notch background, surface, raised, text, muted, accent, text on accent
const D = ['#ffffff14', '#ffffff26', '#fff'], L = ['#ffffffb8', '#00000014', '#1a1a1a'];
const THEMES = {
  Midnight: ['#ffc53a', '#10122a,#000 42%,#0b0b0c', ...D, '#a3a3a8', '#34d15b', '#04210c'],
  Glass: ['#e8dcff', '#2a2d44b8,#3a2420b0', ...D, '#dadce2', '#ff8a50', '#1a0c05'],
  Aurora: ['#a9ecd6', '#3b2c91,#10132f 48%,#045a55', ...D, '#b3b5cf', '#5ff0c4', '#06281f'],
  Ember: ['#ffab8c', '#8a2c1c,#2a0f09 50%,#573a0c', ...D, '#d0ada3', '#ff7d4d', '#2b0d03'],
  'Deep Sea': ['#a4d6f7', '#05479a,#061c3a 50%,#045a62', ...D, '#a9bcd4', '#58c1ff', '#03203a'],
  Orchid: ['#f2bdec', '#6a2190,#200a2e 50%,#6a2145', ...D, '#c9afd2', '#ff7de0', '#33062a'],
  Forest: ['#cbe29c', '#12572f,#0a2115 50%,#3c4f1f', ...D, '#aac2b0', '#7fe08f', '#06240d'],
  Graphite: ['#d9d3c5', '#4c3f27,#22211e 50%,#1c1c1a', ...D, '#b8b2a6', '#f0b35a', '#2a1a02'],
  Paper: ['#ff7f5c', '#ffd0ba,#f8ecdc 50%,#f5e6b4', ...L, '#6d5f57', '#c8481f', '#fff'],
  Frost: ['#6f9dee', '#aed6ff,#eef3fc 50%,#dccfff', ...L, '#57607a', '#2560e0', '#fff'],
};
const SONGS = [
  ['Paper Lanterns', 'The Night Orchard', 213, '#ff8a5c', ['Counting every window that was still alight', 'You said the river keeps the shape of the sky', 'So we followed it home through the quiet night']],
  ['Slow Ferry', 'Harbour Lines', 187, '#5cb8ff', ['Rope on the railing, salt on the glass', 'We let the slow boats all go past', 'Nobody asks what time we land']],
  ['Second Floor', 'Mina Vale', 164, '#ffd35c', ['Your radio comes through the floor', 'I know the words to every song', 'I never learned your name']],
];
const PRAYERS = [['Fajr', '06:01'], ['Dhuhr', '12:12'], ['Asr', '14:50'], ['Maghrib', '17:08'], ['Isha', '18:22']];

const S = {
  page: 'home', theme: 'Midnight', battery: 80, charging: true,
  song: 0, at: 41, playing: false,
  month: new Date(new Date().getFullYear(), new Date().getMonth(), 1), sel: day(new Date()),
  events: [{ d: day(new Date()), t: '19:00', n: 'Design review' }, { d: day(plus(1)), t: '15:00', n: 'Dentist' }, { d: day(plus(3)), t: '11:30', n: 'Lunch with Sara' }],
  tasks: [{ n: 'Send the invoice' }, { n: 'Plan the trip' }, { n: 'Reply to Sara', done: true }],
  files: [{ n: 'invoice.pdf', s: 184000 }, { n: 'trip-notes.txt', s: 2100 }],
  water: [250, 250, 250, 250, 250], goal: 2000,
  mode: 'pomodoro', mins: 25, left: 1500, end: 0, sw: 0, swFrom: 0,
  rem: [{ n: 'Call home', at: Date.now() + 5400000 }],
  money: [{ n: 'Lunch', a: -1200 }, { n: 'Electric bill', a: -7300 }, { n: 'Uber', a: -450 }, { n: 'Salary', a: 85000 }],
  chat: [], set: { 'Wi-Fi': true, Bluetooth: false, Airplane: false, Quiet: false }, bright: 100, sound: 65,
};

const notch = $('notch'), body = $('page');
const field = (kind, hint) => `<form data-form="${kind}"><input type="text" id="in-${kind}" aria-label="${esc(hint)}" placeholder="${esc(hint)}" autocomplete="off" maxlength="120"></form>`;
const swNow = () => S.sw + (S.swFrom ? (Date.now() - S.swFrom) / 1000 : 0);
const running = () => S.mode === 'pomodoro' ? S.end > 0 : S.swFrom > 0;
const focusTime = () => mmss(S.mode === 'pomodoro' ? Math.ceil(S.left) : swNow());
const nextEvent = () => { const k = day(new Date()) + hm(new Date()); return S.events.filter(e => e.d + e.t >= k).sort((a, b) => (a.d + a.t).localeCompare(b.d + b.t))[0]; };
const nextPrayer = () => {
  const now = new Date(), p = PRAYERS.find(x => x[1] > hm(now)) || PRAYERS[0], d = new Date();
  const [h, m] = p[1].split(':'); d.setHours(h, m, 0, 0); if (d <= now) d.setDate(d.getDate() + 1);
  return { n: p[0], t: p[1], s: (d - now) / 1000 };
};
const dayName = d => d === day(new Date()) ? 'Today' : d === day(plus(1)) ? 'Tomorrow' : new Date(d + 'T00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
const size = b => b > 1e6 ? (b / 1e6).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1000)) + ' KB';
const lyric = () => Math.min(2, Math.floor(S.at / SONGS[S.song][2] * 3));

const VIEW = {
  home() {
    const e = nextEvent(), p = nextPrayer();
    return ['Good ' + (new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening'), 'home', `
      <div class="card a"><span class="clock num" data-t="time"></span><span class="mu">${new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</span><span style="margin-top:auto">7° <b>Overcast</b></span></div>
      <button class="card e" data-go="calendar"><span class="mu">${e ? `${dayName(e.d)}, ${e.t}` : 'Calendar'}</span><br><b>${e ? esc(e.n) : 'Nothing coming up'}</b></button>
      <button class="card" data-go="controls"><span class="big num">${S.battery}%</span><br><span class="mu">${S.charging ? 'Charging' : 'Battery'}</span></button>
      <button class="card" data-go="prayer"><span class="big num">${p.t}</span><br><span class="mu">${p.n}</span></button>`];
  },
  media() {
    const [n, a, len, c, ly] = SONGS[S.song];
    return ['Silent in this demo', 'media' + (S.playing ? ' play' : ''), `
      <div class="disc" style="--c:${c}"></div>
      <div><b style="font-size:18px">${n}</b><br><span class="mu">${a}</span>
        <button class="seek" data-do="seek" aria-label="Move through the song"><i data-w="song"></i></button>
        <div class="mu num" style="display:flex;justify-content:space-between;font-size:12px"><span data-t="at"></span><span>${mmss(len)}</span></div>
        <div class="keys"><button data-do="prev" aria-label="Previous song"><svg viewBox="0 0 24 24"><path d="M6 5h2.500v14H6zM20 5v14L9.500 12z"/></svg></button><button class="go" data-do="play" aria-label="${S.playing ? 'Pause' : 'Play'}"><svg viewBox="0 0 24 24"><path d="${S.playing ? 'M7 5h3.500v14H7zM13.500 5H17v14h-3.500z' : 'M8 4.500v15L20 12z'}"/></svg></button><button data-do="next" aria-label="Next song"><svg viewBox="0 0 24 24"><path d="M15.500 5H18v14h-2.500zM4 5v14l10.500-7z"/></svg></button></div></div>
      <div class="card ly">${ly.map((l, i) => `<p class="${i === lyric() ? 'on' : ''}">${l}</p>`).join('')}</div>`];
  },
  calendar() {
    const y = S.month.getFullYear(), m = S.month.getMonth(), lead = S.month.getDay(), n = new Date(y, m + 1, 0).getDate();
    const ev = S.events.map((e, i) => ({ ...e, i })).filter(e => e.d === S.sel).sort((a, b) => a.t.localeCompare(b.t));
    return ['', 'cal', `<div><div class="mh"><b>${S.month.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</b><button class="x" data-do="mon" data-i="-1" aria-label="Previous month">‹</button><button class="x" data-do="mon" data-i="1" aria-label="Next month">›</button></div>
      <div class="month">${'SMTWTFS'.split('').map(c => `<span class="mu">${c}</span>`).join('')}${'<span></span>'.repeat(lead)}${Array.from({ length: n }, (_, i) => { const k = day(new Date(y, m, i + 1)); return `<button data-do="day" data-i="${k}" class="${k === day(new Date()) ? 'tod ' : ''}${k === S.sel ? 'sel ' : ''}${S.events.some(e => e.d === k) ? 'has' : ''}">${i + 1}</button>`; }).join('')}</div></div>
      <div class="col">${field('event', `Add to ${dayName(S.sel).toLowerCase()}, e.g. Dentist 3pm`)}<div class="list">${ev.map(e => `<div class="row"><b class="num">${e.t}</b><span>${esc(e.n)}</span><button class="x" data-do="delEvent" data-i="${e.i}" aria-label="Remove ${esc(e.n)}">×</button></div>`).join('') || `<p class="mu" style="padding:8px 2px">Nothing on ${dayName(S.sel).toLowerCase()}.</p>`}</div></div>`];
  },
  tasks() {
    const d = S.tasks.filter(t => t.done).length, n = S.tasks.length;
    return [`${n - d} to do`, 'two r|170px 1fr', `${ring(n ? d / n * 100 : 0, `<span class="big num">${d}/${n}</span><br><span class="mu">done</span>`)}
      <div class="col">${field('task', 'Add a task and press Enter')}<div class="list">${S.tasks.map((t, i) => `<div class="row ${t.done ? 'done' : ''}"><button class="ck" data-do="tick" data-i="${i}" aria-label="${t.done ? 'Untick' : 'Tick'} ${esc(t.n)}"></button><span>${esc(t.n)}</span><button class="x" data-do="delTask" data-i="${i}" aria-label="Remove ${esc(t.n)}">×</button></div>`).join('')}</div>${d ? '<button class="b" data-do="clear" style="align-self:flex-start">Clear done</button>' : ''}</div>`];
  },
  shelf: () => [`${S.files.length} item${S.files.length === 1 ? '' : 's'}`, '', `<div class="shelf">${S.files.map((f, i) => `<div class="file"><button class="x" style="float:right;margin:-6px" data-do="delFile" data-i="${i}" aria-label="Remove ${esc(f.n)}">×</button>${svg('<path d="M6 3h8l4 4v14H6zM14 3v4h4"/>')}<b title="${esc(f.n)}">${esc(f.n)}</b><span class="mu">${size(f.s)}</span></div>`).join('')}<button class="add" data-do="pick">Drop files here<br>or choose some</button></div>`],
  water() {
    const w = S.water.reduce((a, b) => a + b, 0), p = Math.round(w / S.goal * 100);
    return ['Today', 'two r|180px 1fr', `<div style="--ac:#5ac8fa;display:grid">${ring(p, `<span class="big num">${(w / 1000).toFixed(2).replace(/0$/, '')} L</span><br><span class="mu">of ${S.goal / 1000} L</span>`)}</div>
      <div class="col" style="justify-content:center;gap:14px"><div><span style="font-size:32px;font-weight:600;color:${light() ? '#0873b5' : '#5ac8fa'}" class="num">${p}%</span> <span class="mu">of today's goal</span><br><span class="mu">${w >= S.goal ? 'Goal reached' : `${S.goal - w} ml to go`}</span></div>
      <div class="try"><button class="b" style="background:#5ac8fa;color:#04263a" data-do="drink">Add 250 ml</button><button class="b" data-do="undrink">Undo</button><button class="b" data-do="goal">Goal ${S.goal / 1000} L</button></div></div>`];
  },
  focus: () => ['', 'col', `<div class="seg"><button data-do="mode" data-i="pomodoro" aria-pressed="${S.mode === 'pomodoro'}">Pomodoro</button><button data-do="mode" data-i="stopwatch" aria-pressed="${S.mode === 'stopwatch'}">Stopwatch</button></div>
      ${S.mode === 'pomodoro' ? `<div class="bars">${Array.from({ length: 12 }, (_, i) => `<button data-do="mins" data-i="${(i + 1) * 5}" class="${S.mins >= (i + 1) * 5 ? 'on' : ''}" aria-label="${(i + 1) * 5} minutes"></button>`).join('')}</div><span class="mu" style="font-size:13px">${S.mins} minutes. Choose a bar to change it.</span>` : '<div style="flex:1"></div>'}
      <div class="row" style="margin-top:auto"><span class="ft num" data-t="focus"></span><span></span><button class="b" data-do="reset">Reset</button><button class="b o" data-do="start">${running() ? 'Pause' : 'Start'}</button></div>`],
  reminders: () => [`${S.rem.length} waiting`, 'col', `${field('rem', 'Call home in 10 min, or Pay rent 5pm')}<div class="list">${S.rem.map((r, i) => `<div class="row"><b class="num">${hm(new Date(r.at))}</b><span>${esc(r.n)}</span><button class="x" data-do="delRem" data-i="${i}" aria-label="Remove ${esc(r.n)}">×</button></div>`).join('') || '<p class="mu" style="padding:8px 2px">Nothing waiting.</p>'}</div>`],
  money() {
    const inc = S.money.filter(x => x.a > 0).reduce((a, x) => a + x.a, 0), out = -S.money.filter(x => x.a < 0).reduce((a, x) => a + x.a, 0);
    return ['This month', 'two|210px 1fr', `<div class="col" style="justify-content:center;gap:5px"><span class="mu">Balance</span><span class="num" style="font-size:27px;font-weight:600">${inc < out ? '−' : ''}${rs(inc - out)}</span><span class="row num" style="min-height:0"><span class="mu">Income</span><span></span>${rs(inc)}</span><span class="row num" style="min-height:0"><span class="mu">Spent</span><span></span>${rs(out)}</span></div>
      <div class="col">${field('money', 'Lunch 450, or +50000 salary')}<div class="list">${S.money.map((x, i) => `<div class="row"><b class="num" style="width:92px;color:${x.a > 0 ? 'var(--ac)' : 'inherit'}">${x.a > 0 ? '+' : '−'}${rs(x.a)}</b><span>${esc(x.n)}</span><button class="x" data-do="delMoney" data-i="${i}" aria-label="Remove ${esc(x.n)}">×</button></div>`).join('')}</div></div>`];
  },
  prayer() {
    const p = nextPrayer();
    return ['Sample times', 'col', `<div style="margin:auto 0"><span class="mu">${p.n} at ${p.t}, in</span><br><span class="num" data-t="prayer" style="font-size:56px;font-weight:300;line-height:1.1"></span></div><div class="pr num">${PRAYERS.map(x => `<div class="${x[0] === p.n ? 'on' : ''}"><span class="mu">${x[0]}</span><b>${x[1]}</b></div>`).join('')}</div>`];
  },
  weather: () => ['Sample forecast', 'two r|190px 1fr', `<div style="align-self:center"><span style="font-size:80px;font-weight:200;line-height:1">7°</span><br><b>Overcast</b><br><span class="mu">Feels 5°, wind 4 km/h</span></div><div class="col" style="justify-content:center;gap:2px">${[[7, 16], [6, 15], [5, 14], [5, 14], [8, 17]].map(([a, b], i) => `<div class="row num"><b style="width:52px">${i ? plus(i).toLocaleDateString('en-GB', { weekday: 'short' }) : 'Today'}</b><span class="mu" style="flex:none;width:26px">${a}°</span><span class="rng"><i style="left:${(a - 3) / 16 * 100}%;right:${(19 - b) / 16 * 100}%"></i></span><span>${b}°</span></div>`).join('')}</div>`],
  ask: () => ['', 'col', `<div class="list chat" id="chat" style="flex:1">${S.chat.map(c => `<p class="${c[0]}">${esc(c[1])}</p>`).join('') || '<span class="mu">Type a command, or try one of these.</span>'}</div>${S.chat.length ? '' : `<div class="try">${['timer 10', 'task buy milk', 'theme paper', '18% of 2400', 'drink water'].map(t => `<button class="b" data-do="say" data-i="${t}">${t}</button>`).join('')}</div>`}${field('ask', 'What should TopEdge do?')}`],
  controls: () => ['', 'col', `<div class="tg">${Object.entries(S.set).map(([k, v]) => `<button data-do="set" data-i="${k}" aria-pressed="${v}"><b>${k}</b><br><span class="mu">${v ? 'On' : 'Off'}</span></button>`).join('')}</div><div style="margin:auto 0" class="col">${[['bright', 'Display'], ['sound', 'Sound']].map(([k, n]) => `<label class="sl"><b>${n}</b><input type="range" min="${k === 'bright' ? 30 : 0}" max="100" value="${S[k]}" data-range="${k}"><span class="mu num">${S[k]}%</span></label>`).join('')}</div>`],
};

const light = () => S.theme === 'Paper' || S.theme === 'Frost';

function render(focusId) {
  const old = body.querySelector('.list'), keep = old && body.dataset.p === S.page ? old.scrollTop : 0;
  const typed = !focusId && body.dataset.p === S.page && body.querySelector('input[type=text]'), text = typed ? typed.value : '', had = typed === document.activeElement;
  const [sub, cls, html] = VIEW[S.page](), [names, cols] = cls.split('|');
  $('title').textContent = PAGES.find(p => p[0] === S.page)[1];
  if (!$('sub').classList.contains('hot')) $('sub').textContent = sub;
  body.className = 'page ' + names;
  body.style.gridTemplateColumns = cols || '';
  body.innerHTML = html;
  body.dataset.p = S.page;
  const list = body.querySelector('.list');
  if (list) list.scrollTop = S.page === 'ask' ? 1e6 : keep;
  for (const b of all('#icons button')) b.dataset.go === S.page ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current');
  if (text) { const i = body.querySelector('input[type=text]'); i.value = text; if (had) i.focus({ preventScroll: true }); }
  if (focusId) $(focusId)?.focus({ preventScroll: true });
  paint();
}

// Everything that changes with time, without redrawing the page
function paint() {
  const now = new Date(), T = {
    time: hm(now), date: now.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }),
    at: mmss(S.at), focus: focusTime(), prayer: mmss(nextPrayer().s),
  };
  for (const el of all('[data-t]')) if (el.textContent !== T[el.dataset.t]) el.textContent = T[el.dataset.t];
  const mood = S.playing ? 'music' : running() ? 'focus' : ''; // the mascot watches this
  if (notch.dataset.mood !== mood) notch.dataset.mood = mood;
  const bar = body.querySelector('[data-w=song]'); if (bar) bar.style.width = S.at / SONGS[S.song][2] * 100 + '%';
  all('.ly p', body).forEach((p, i) => p.classList.toggle('on', i === lyric()));
  const pill = notice ? `<span style="margin:auto;overflow:hidden;text-overflow:ellipsis">${esc(notice)}</span>`
    : `<span>${running() ? `<span style="color:#ff9f0a">${focusTime()}</span>` : S.playing ? esc(SONGS[S.song][0]) : '7°'}</span><span>${T.time}</span><span>${S.battery}%</span>`;
  if ($('pill').innerHTML !== pill) $('pill').innerHTML = pill;
}

let notice = '', noticeTimer;
function alertUser(text) {
  notice = text; notch.classList.add('alert');
  $('sub').textContent = text; $('sub').classList.add('hot');
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { notice = ''; notch.classList.remove('alert'); $('sub').classList.remove('hot'); $('sub').textContent = VIEW[S.page]()[0]; paint(); }, 5000);
  paint();
}

function go(p) { S.page = p; render(); const b = $('icons').querySelector('[aria-current]'), s = $('icons'); s.scrollLeft = b.offsetLeft - s.offsetLeft - s.clientWidth / 2 + 23; }
function song(step) { S.song = (S.song + step + SONGS.length) % SONGS.length; S.at = 0; }

// "Dentist tomorrow 3pm" gives a name, a day offset and a time
function when(text) {
  const tomorrow = /\btomorrow\b/i.test(text), t = text.replace(/\btomorrow\b/i, ' ').replace(/\s+/g, ' ').trim();
  const m = t.match(/^(.*?)\s*(?:\bat\s+)?\b(\d{1,2})(?::([0-5]\d))?\s*(am|pm)?$/i);
  if (!m || !m[1] || (!m[3] && !m[4]) || +m[2] > 23 || (m[4] && (+m[2] > 12 || +m[2] < 1))) return { n: t, tomorrow };
  let h = +m[2]; if (m[4]) h = h % 12 + (/pm/i.test(m[4]) ? 12 : 0);
  return { n: m[1], tomorrow, h, m: +(m[3] || 0) };
}
function addReminder(v) {
  const rel = v.match(/^(.*?)\s+in\s+(\d{1,4})\s*(m|min|mins|minutes?|h|hours?)$/i);
  if (rel) { S.rem.push({ n: rel[1], at: Date.now() + rel[2] * (/^h/i.test(rel[3]) ? 3600000 : 60000) }); return S.rem.at(-1); }
  const w = when(v); if (w.h == null) return null;
  const d = plus(w.tomorrow ? 1 : 0); d.setHours(w.h, w.m, 0, 0); if (d < new Date()) d.setDate(d.getDate() + 1);
  S.rem.push({ n: w.n, at: +d }); return S.rem.at(-1);
}
function addMoney(v) {
  const m = v.match(/([+-]?)\s*(\d[\d,]*(?:\.\d+)?)/), n = m && v.replace(m[0], ' ').replace(/\s+/g, ' ').trim(), a = m && +m[2].replace(/,/g, '');
  if (!a) return false;
  S.money.unshift({ n: n || 'Other', a: m[1] === '+' || /\b(salary|income|refund)\b/i.test(n) ? a : -a }); return true;
}
function startFocus() { if (S.left <= 0) S.left = S.mins * 60; S.end = Date.now() + S.left * 1000; }

function command(q) {
  let m;
  if ((m = q.match(/^(?:timer|focus)\s+(\d{1,2})/i)) && +m[1]) { S.mode = 'pomodoro'; S.mins = +m[1]; S.left = S.mins * 60; startFocus(); return `Timer started for ${S.mins} minutes.`; }
  if ((m = q.match(/^(?:add )?task\s+(.+)/i))) { S.tasks.unshift({ n: m[1] }); return `Added “${m[1]}” to your tasks.`; }
  if ((m = q.match(/^theme\s+(.+)/i))) { const t = Object.keys(THEMES).find(k => k.toLowerCase().replace(' ', '') === m[1].toLowerCase().replace(/\s/g, '')); if (t) { theme(t); return `${t} it is.`; } return `Themes: ${Object.keys(THEMES).join(', ')}.`; }
  if ((m = q.match(/^remind me to\s+(.+)/i))) { const r = addReminder(m[1]); return r ? `I'll remind you at ${hm(new Date(r.at))}.` : 'When? Try “remind me to call home in 10 min”.'; }
  if ((m = q.match(/^volume\s+(\d{1,3})/i))) { S.sound = Math.min(100, +m[1]); return `Volume is at ${S.sound}%.`; }
  if (/\bwater\b/i.test(q)) { S.water.push(250); tell('drink'); return `Logged 250 ml. ${S.water.reduce((a, b) => a + b, 0)} ml so far today.`; }
  if (/^(play|pause)\b/i.test(q)) { S.playing = /^play/i.test(q); return S.playing ? `Playing ${SONGS[S.song][0]}.` : 'Paused.'; }
  if ((m = q.match(/^([\d.]+)\s*%\s*of\s*([\d.,]+)$/i))) return String(+(m[1] * m[2].replace(/,/g, '') / 100).toFixed(4));
  if ((m = q.match(/^(-?[\d.]+)\s*([-+*x×/÷])\s*(-?[\d.]+)$/i))) { const a = +m[1], b = +m[3], r = { '+': a + b, '-': a - b, '*': a * b, x: a * b, X: a * b, '×': a * b, '/': a / b, '÷': a / b }[m[2]]; return Number.isFinite(r) ? String(+r.toFixed(6)) : "That doesn't work out to a number."; }
  const pg = PAGES.find(p => q.toLowerCase().replace(/^(open|show|go to)\s+/, '') === p[1].toLowerCase());
  if (pg) { S.page = pg[0]; return ''; }
  return 'This demo knows timer, task, theme, remind me to, volume, water, play, pause and sums. The app can also pass questions to Claude.';
}
function say(q) { S.chat.push(['me', q]); const a = command(q); if (a) S.chat.push(['', a]); render(S.page === 'ask' ? 'in-ask' : ''); }

const FORM = {
  task: v => S.tasks.unshift({ n: v }),
  event(v) {
    const w = when(v), d = w.tomorrow ? day(plus(1)) : S.sel;
    if (w.h == null) { alertUser('Add a time, like 3pm'); return false; }
    S.events.push({ d, t: `${two(w.h)}:${two(w.m)}`, n: w.n }); S.sel = d;
  },
  rem(v) { if (!addReminder(v)) { alertUser('Add a time, like in 10 min'); return false; } },
  money(v) { if (!addMoney(v)) { alertUser('Add an amount, like Lunch 450'); return false; } },
};
const DO = {
  play: () => S.playing = !S.playing, next: () => song(1), prev: () => S.at > 5 ? S.at = 0 : song(-1),
  seek: (_, e, b) => { const r = b.getBoundingClientRect(); if (e.detail) S.at = (e.clientX - r.left) / r.width * SONGS[S.song][2]; },
  mon: i => S.month = new Date(S.month.getFullYear(), S.month.getMonth() + +i, 1), day: i => S.sel = i,
  delEvent: i => S.events.splice(i, 1), tick: i => S.tasks[i].done = !S.tasks[i].done, delTask: i => S.tasks.splice(i, 1), clear: () => S.tasks = S.tasks.filter(t => !t.done),
  delFile: i => S.files.splice(i, 1), pick: () => { const f = document.createElement('input'); f.type = 'file'; f.multiple = true; f.onchange = () => addFiles(f.files); f.click(); },
  drink: () => { const was = sum(S.water); S.water.push(250); if (was < S.goal && was + 250 >= S.goal) alertUser('Goal reached for today'); }, undrink: () => S.water.pop(), goal: () => S.goal = S.goal >= 3000 ? 1500 : S.goal + 500,
  mode: i => { if (i !== S.mode) { pause(); S.mode = i; } }, mins: i => { S.mins = +i; S.left = i * 60; if (S.end) startFocus(); },
  start: () => running() ? pause() : S.mode === 'pomodoro' ? startFocus() : S.swFrom = Date.now(),
  reset: () => { pause(); S.mode === 'pomodoro' ? S.left = S.mins * 60 : S.sw = 0; },
  delRem: i => S.rem.splice(i, 1), delMoney: i => S.money.splice(i, 1), set: i => S.set[i] = !S.set[i],
};
const sum = a => a.reduce((x, y) => x + y, 0);
function pause() { if (S.end) { S.left = Math.max(0, (S.end - Date.now()) / 1000); S.end = 0; } if (S.swFrom) { S.sw = swNow(); S.swFrom = 0; } }
const tell = what => document.dispatchEvent(new CustomEvent('topedge', { detail: what }));
function addFiles(list) { if (list.length) tell('file'); S.files.push(...[...list].map(f => ({ n: f.name, s: f.size }))); S.page = 'shelf'; render(); }

function theme(name) {
  S.theme = name;
  const [, bg, sf, hi, tx, mu, ac, on] = THEMES[name];
  for (const [k, v] of Object.entries({ bg: `linear-gradient(135deg,${bg})`, sf, hi, tx, mu, ac, on, inv: light() ? '#fff' : '#000' })) notch.style.setProperty('--' + k, v);
  notch.style.backdropFilter = name === 'Glass' ? 'blur(22px) saturate(1.8)' : '';
}

// Opening and closing: open at the top of the page, a small pill further down
let from = 0, closing;
const atTop = () => scrollY < 140;
// const, not function: a function here would replace the browser's own window.open
const open = () => { clearTimeout(closing); if (!notch.classList.contains('open')) { from = scrollY; notch.classList.add('open'); } $('full').inert = false; };
const close = () => { if (atTop() || notch.contains(document.activeElement) && document.activeElement.matches('input')) return; notch.classList.remove('open'); $('full').inert = true; };
addEventListener('scroll', () => { if (atTop()) open(); else if (Math.abs(scrollY - from) > 90) close(); if (atTop()) from = scrollY; }, { passive: true });
notch.addEventListener('pointerenter', e => e.pointerType === 'mouse' && open());
notch.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { clearTimeout(closing); closing = setTimeout(close, 450); } });
$('pill').addEventListener('click', () => { open(); $('icons').querySelector('[aria-current]').focus({ preventScroll: true }); });
document.addEventListener('pointerdown', e => { if (!notch.contains(e.target)) { if (notch.contains(document.activeElement)) document.activeElement.blur(); close(); } });
addEventListener('keydown', e => { if (e.key === 'Escape') { document.activeElement.blur(); close(); } });

notch.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.go) return go(b.dataset.go);
  if (b.dataset.step) { const i = PAGES.findIndex(p => p[0] === S.page); return go(PAGES[(i + +b.dataset.step + PAGES.length) % PAGES.length][0]); }
  const a = b.dataset.do; if (!a) return;
  if (a === 'say') return say(b.dataset.i);
  DO[a](b.dataset.i, e, b);
  if (a === 'drink' || a === 'tick' && S.tasks[b.dataset.i].done) tell(a);
  const again = `[data-do="${a}"]` + (b.dataset.i ? `[data-i="${CSS.escape(b.dataset.i)}"]` : '');
  render(); body.querySelector(again)?.focus({ preventScroll: true });
});
notch.addEventListener('submit', e => {
  e.preventDefault();
  const k = e.target.dataset.form, inp = e.target.querySelector('input'), v = inp.value.trim(); if (!v) return;
  if (k === 'ask') return say(v);
  if (FORM[k](v) !== false) { render('in-' + k); tell(k); }
});
notch.addEventListener('input', e => {
  const k = e.target.dataset.range; if (!k) return;
  S[k] = +e.target.value; e.target.nextElementSibling.textContent = S[k] + '%';
  $('dim').style.opacity = (100 - S.bright) / 100;
});
for (const t of ['dragenter', 'dragover']) notch.addEventListener(t, e => { if (![...e.dataTransfer.types].includes('Files')) return; e.preventDefault(); open(); notch.classList.add('over'); if (S.page !== 'shelf') go('shelf'); });
notch.addEventListener('dragleave', e => { if (!notch.contains(e.relatedTarget)) notch.classList.remove('over'); });
notch.addEventListener('drop', e => { e.preventDefault(); notch.classList.remove('over'); addFiles(e.dataTransfer.files); });

$('icons').innerHTML = PAGES.map(([k, n, , p]) => `<button data-go="${k}" aria-label="${n}" title="${n}">${svg(p)}</button>`).join('');
// The theme swatches further down recolour this notch too
$('sw').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { theme(Object.keys(THEMES).find(n => 'theme-' + n.toLowerCase().replace(' ', '') === b.dataset.i)); render(); } });

navigator.getBattery?.().then(b => { const f = () => { S.battery = Math.round(b.level * 100); S.charging = b.charging; if (S.page === 'home') render(); }; f(); b.onlevelchange = b.onchargingchange = f; }).catch(() => {});

let last = Date.now();
setInterval(() => {
  const now = Date.now(), dt = (now - last) / 1000; last = now;
  if (S.playing && (S.at += dt) >= SONGS[S.song][2]) { song(1); if (S.page === 'media') render(); }
  if (S.end) { S.left = (S.end - now) / 1000; if (S.left <= 0) { S.end = 0; S.left = S.mins * 60; alertUser('Focus done. Take a break.'); if (S.page === 'focus') render(); } }
  const due = S.rem.filter(r => r.at <= now);
  if (due.length) { S.rem = S.rem.filter(r => r.at > now); alertUser(due.map(r => r.n).join(', ')); if (S.page === 'reminders') render(); }
  paint();
}, 500);

theme('Midnight'); render();
if (!atTop()) close();
}
