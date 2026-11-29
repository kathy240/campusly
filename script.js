'use strict';
/* ---------- Demo data ---------- */
const TODAY = new Date(2026, 8, 7);               // Mon, Sep 7 2026
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const COLORS = {
  purple: ['#6d3fc9', '#ede7fa'], blue: ['#2f62d8', '#e6eefc'], orange: ['#c4741a', '#fdeedb'],
  green: ['#2a8a63', '#def3ea'], pink: ['#b8426a', '#fbe4ec']
};
const classes = [
  { code: 'IT 211', name: 'Human–Computer Interaction', room: 'CL 2', day: 0, start: 9, dur: 1.5, color: 'purple', ref: 'IT 211' },
  { code: 'PATH FIT 3', name: 'Physical Activity Towards Health and Fitness 1', room: 'CL 1', day: 0, start: 13, dur: 1.5, color: 'blue', ref: 'PATH FIT 3' },
  { code: 'IT 213', name: 'Platform Technologies', room: 'R 203', day: 1, start: 8, dur: 1.5, color: 'orange', ref: 'IT 213' },
  { code: 'IT 214', name: 'Object Oriented Programming', room: 'CL 3', day: 1, start: 10, dur: 1.5, color: 'green', ref: 'IT 214' },
  { code: 'IT 212', name: 'Fundamentals of Database Systems', room: 'CL 2', day: 2, start: 9, dur: 1.5, color: 'purple', ref: 'IT 212' },
  { code: 'IT 215', name: 'Accounting Principles', room: 'CL 1', day: 3, start: 9, dur: 1.5, color: 'blue', ref: 'IT 215' },
  { code: 'EnviSci', name: 'Environmental Science', room: 'CL 3', day: 4, start: 8, dur: 1.5, color: 'pink', ref: 'EnviSci' }
];
const rooms = [
  { name: 'Human-Computer Interaction', code: 'CL 1', building: 'IT Building', floor: '1st floor', seats: 40, type: 'Computer lab' },
  { name: 'Platform Technologies', code: 'CL 2', building: 'IT Building', floor: '1st floor', seats: 40, type: 'Computer lab' },
  { name: 'Environmental Science', code: 'CL 3', building: 'IT Building', floor: '1st floor', seats: 35, type: 'Room 2' },
  { name: 'Accounting Principles', code: 'R 203', building: 'IT Building', floor: '1st floor', seats: 45, type: 'Room 4' }
];
const START_HOUR = 7, END_HOUR = 15, HOUR_PX = 92;

/* ---------- Helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const hh = h => String(Math.floor(h)).padStart(2, '0') + ':' + (h % 1 ? '30' : '00');
const todayIdx = 0; // Monday

const PAGES = {
  overview: ['Overview', 'A good day starts with a plan.', "Hey Kathleen, here's what your week looks like. Let's make it a great one."],
  schedule: ['My Schedule', 'Your week, at a glance.', 'Less time looking. More time learning.'],
  rooms: ['Find a Room', 'The right room. Right here.', 'Less time looking. More time learning.'],
  map: ['Campus Map', 'Get to know your campus.', 'Less time looking. More time learning.']
};

/* ---------- Navigation ---------- */
function go(page) {
  $$('.page').forEach(p => p.classList.toggle('active', p.id === page));
  $$('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.page === page));
  const [crumb, title, sub] = PAGES[page];
  $('#crumb').textContent = crumb; $('#title').textContent = title; $('#subtitle').textContent = sub;
  window.scrollTo(0, 0);
}
$$('.nav-item').forEach(b => b.addEventListener('click', () => go(b.dataset.page)));
document.addEventListener('click', e => {
  const t = e.target.closest('[data-go]'); if (t) go(t.dataset.go);
  const b = e.target.closest('[data-building]');
  if (b) { go('rooms'); $('#search').value = b.dataset.building; renderRooms(); }
});

/* ---------- Calendar ---------- */
function renderCalendars() {
  $$('[data-calendar]').forEach(el => {
    const head = DAYS.map((d, i) =>
      `<div class="cal-day ${i === todayIdx ? 'today' : ''}">${d}<span>${7 + i}</span></div>`).join('');
    const times = Array.from({ length: END_HOUR - START_HOUR + 1 }, (_, i) => `<div>${hh(START_HOUR + i)}</div>`).join('');
    const cols = DAYS.map((_, d) => {
      const evs = classes.filter(c => c.day === d).map(c => {
        const [col, bg] = COLORS[c.color];
        return `<div class="event" style="--c:${col};--bg-c:${bg};top:${(c.start - START_HOUR) * HOUR_PX}px;height:${c.dur * HOUR_PX - 4}px" data-class="${c.code}">
          <b>${c.code}</b><span>${c.name}</span><small>&#9679; ${c.room}</small></div>`;
      }).join('');
      return `<div class="col" style="height:${(END_HOUR - START_HOUR + 1) * HOUR_PX}px">${evs}</div>`;
    }).join('');
    const legend = [...new Map(classes.map(c => [c.ref, c.color])).entries()]
      .map(([r, c]) => `<span><i style="--c:${COLORS[c][0]}"></i>${r}</span>`).join('');
    el.innerHTML = `<div class="cal-head"><div></div>${head}</div>
      <div class="cal-body"><div class="times">${times}</div>${cols}</div><div class="legend">${legend}</div>`;
  });
}

/* ---------- Overview widgets ---------- */
function renderOverview() {
  const todays = classes.filter(c => c.day === todayIdx).sort((a, b) => a.start - b.start);
  $('#statToday').textContent = String(todays.length).padStart(2, '0');
  $('#statRooms').textContent = String(rooms.length).padStart(2, '0');
  $('#todayCount').textContent = todays.length + ' classes';
  $('#today').innerHTML = '&#128197; ' + TODAY.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

  const next = todays[0];
  $('#upNext').innerHTML = next ? `
    <div class="row">UP NEXT <span>Today · ${hh(next.start)}</span></div>
    <h3>${next.name}</h3>
    <div class="code">${next.ref} · BSIT 2A</div>
    <p>&#9719; ${hh(next.start)} · ${next.dur === 1.5 ? '1 hr 30 min' : next.dur + ' hr'}</p>
    <p>&#128205; ${next.room} · ${roomOf(next.room).building}</p>
    <button class="btn-primary" data-find="${next.room}">Find this room &rarr;</button>` : '<h3>No more classes today</h3>';

  $('#todayList').innerHTML = todays.map((c, i) =>
    `<li style="--dot:${i ? '#2f62d8' : '#6d3fc9'}"><small>${hh(c.start)} · ${c.room}</small><b>${c.name}</b><small>${c.ref}</small></li>`).join('');
}
const roomOf = code => rooms.find(r => r.code === code) || {};
document.addEventListener('click', e => {
  const f = e.target.closest('[data-find]');
  if (f) { go('rooms'); $('#search').value = f.dataset.find; renderRooms(); }
});

/* ---------- Rooms ---------- */
function renderRooms() {
  const q = $('#search').value.trim().toLowerCase(), t = $('#type').value;
  const list = rooms.filter(r => (t === 'all' || r.type === t) &&
    [r.name, r.code, r.building, r.floor].join(' ').toLowerCase().includes(q));
  $('#roomGrid').innerHTML = list.length ? list.map(r => `
    <article class="room">
      <div class="top"><span class="pin">&#128205;</span><span>${r.type}</span></div>
      <h3>${r.name}</h3>
      <p>${r.code} · ${r.building} · ${r.floor}</p>
      <p>${r.seats} seats</p>
      <button class="btn-dir" data-dir="${r.code}">View directions &rarr;</button>
    </article>`).join('') : '<p class="empty">No rooms match your search. Try a room number or building name.</p>';
}
$('#search').addEventListener('input', renderRooms);
$('#type').addEventListener('change', renderRooms);

/* ---------- Dialog (directions / class details / add class) ---------- */
const dlg = $('#dlg'), body = $('#dlgBody');
const close = '<div class="dlg-actions"><button value="cancel">Close</button></div>';
document.addEventListener('click', e => {
  const d = e.target.closest('[data-dir]');
  if (d) {
    const r = roomOf(d.dataset.dir);
    body.innerHTML = `<h3>${r.name}</h3><p>Head to the <b>${r.building}</b>, go to the <b>${r.floor}</b>, and look for <b>${r.code}</b>.</p>${close}`;
    dlg.showModal();
  }
  const c = e.target.closest('[data-class]');
  if (c) {
    const k = classes.find(x => x.code === c.dataset.class);
    body.innerHTML = `<h3>${k.code} · ${k.name}</h3><p>${DAYS[k.day]} · ${hh(k.start)}–${hh(k.start + k.dur)}<br>${k.room} · ${roomOf(k.room).building}</p>${close}`;
    dlg.showModal();
  }
  if (e.target.closest('.js-add')) openAdd();
});
function openAdd() {
  body.innerHTML = `<h3>Add class</h3>
    <label>Course code</label><input id="fCode" placeholder="IT 211" required>
    <label>Course name</label><input id="fName" placeholder="Course title" required>
    <label>Day</label><select id="fDay">${DAYS.map((d, i) => `<option value="${i}">${d}</option>`).join('')}</select>
    <label>Start time</label><select id="fStart">${Array.from({ length: 8 }, (_, i) => `<option value="${7 + i}">${hh(7 + i)}</option>`).join('')}</select>
    <label>Room</label><select id="fRoom">${rooms.map(r => `<option>${r.code}</option>`).join('')}</select>
    <div class="dlg-actions"><button value="cancel" formnovalidate>Cancel</button><button class="btn-primary" value="save">Save class</button></div>`;
  dlg.showModal();
}
dlg.addEventListener('close', () => {
  if (dlg.returnValue !== 'save') return;
  classes.push({ code: $('#fCode').value, name: $('#fName').value, room: $('#fRoom').value,
    day: +$('#fDay').value, start: +$('#fStart').value, dur: 1.5, color: 'green', ref: $('#fCode').value });
  renderCalendars(); renderOverview();
  dlg.returnValue = '';
});

/* ---------- Init ---------- */
renderCalendars(); renderOverview(); renderRooms();
