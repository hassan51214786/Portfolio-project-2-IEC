'use strict';

// This stand-alone portfolio demo stores its data separately from the Lovable app.
const $ = id => document.getElementById(id);
const storeKey = 'iec.studypilot.demo.v1';
const dayKey = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()]
  .map((v, i) => i ? String(v).padStart(2, '0') : v).join('-');
const today = () => dayKey(new Date());
const asDate = key => new Date(key + 'T12:00:00');
function shift(key, n) {
  const d = asDate(key);
  d.setDate(d.getDate() + n);
  return dayKey(d);
}
const dateLabel = key => asDate(key).toLocaleDateString('en-GB', { month: 'short', day: 'numeric' });
const byDate = (a, b) => a.day.localeCompare(b.day);

function sampleData() {
  return {
    tasks: [
      {what: 'Literary analysis', course: 'English Literature', day: shift(today(), 1), priority: 'High', done: false},
      {what: 'Problem set on integrals', course: 'Calculus II', day: shift(today(), 3), priority: 'Medium', done: false},
      {what: 'Studio critique notes', course: 'Design', day: today(), priority: 'Low', done: true}
    ],
    sessions: [{what: 'Review lecture notes', day: today(), start: '17:00', duration: 25}],
    minutes: {}
  };
}
function temporary() {
  $('storage').textContent = 'Storage is unavailable. Changes will last only in this tab until you reload.';
}
function load() {
  try {
    const previous = JSON.parse(localStorage.getItem(storeKey));
    if (Array.isArray(previous?.tasks) && Array.isArray(previous?.sessions) && previous.minutes) return previous;
  } catch { temporary(); }
  return sampleData();
}
const data = load();
function save() {
  try { localStorage.setItem(storeKey, JSON.stringify(data)); }
  catch { temporary(); }
}
let view = 'tasks';
let selected = today();
let editing;
const form = $('edit-form');
const editor = $('editor');

// Keep typed values as text, including when displaying them after a reload.
function make(tag, content = '', cls = '') {
  const node = document.createElement(tag);
  node.textContent = content;
  node.className = cls;
  return node;
}

function entry(item, task) {
  const row = make('div', '', 'entry');
  if (task) {
    const check = make('input');
    check.type = 'checkbox';
    check.checked = item.done;
    check.setAttribute('aria-label', 'Complete ' + item.what);
    check.onchange = () => {
      item.done = check.checked;
      save();
      showTasks();
      const next = [...$('task-list').querySelectorAll('input')].find(n => n.getAttribute('aria-label') === check.getAttribute('aria-label'));
      (next || $('filter')).focus({preventScroll: true});
    };
    row.append(check);
  }
  const info = make('div');
  const due = !item.done && item.day < today() ? 'Overdue · ' : '';
  const detail = task
    ? [item.course, due + dateLabel(item.day), item.priority + ' priority'].join(' · ')
    : item.start + ' · ' + item.duration + ' min';
  info.append(make('strong', item.what), make('small', detail));
  const edit = make('button', 'Edit');
  edit.setAttribute('aria-label', 'Edit ' + item.what);
  edit.onclick = () => openForm(item);
  row.append(info, edit);
  return row;
}

function showTasks() {
  const term = $('find').value.trim().toLowerCase();
  const mode = $('filter').value;
  const tasks = data.tasks.filter(t => {
    const inScope = mode === 'all' || (mode === 'done' && t.done) ||
      (mode === 'open' && !t.done) || (mode === 'high' && t.priority === 'High');
    return inScope && (t.what + ' ' + t.course).toLowerCase().includes(term);
  }).sort((a, b) => Number(a.done) - Number(b.done) || byDate(a, b));
  $('task-list').replaceChildren(...tasks.map(t => entry(t, true)));
  if (!tasks.length) {
    const reason = data.tasks.length ? 'No assignments match these filters.' : 'Add your first assignment to get started.';
    $('task-list').append(make('p', reason, 'empty'));
  }
  const completed = data.tasks.filter(t => t.done).length;
  $('total').textContent = completed + ' of ' + data.tasks.length + ' assignments completed';
}

function showPlan() {
  const monday = shift(selected, -((asDate(selected).getDay() + 6) % 7));
  const sunday = shift(monday, 6);
  $('range').textContent = dateLabel(monday) + ' – ' + dateLabel(sunday) + ' ' + sunday.slice(0, 4);
  const days = [];
  for (let i = 0; i < 7; i++) {
    const day = shift(monday, i);
    const d = asDate(day);
    const hasSession = data.sessions.some(s => s.day === day);
    const button = make('button', d.toLocaleDateString('en-GB', {weekday: 'short'}), hasSession ? 'populated' : '');
    button.append(make('strong', String(d.getDate())));
    button.setAttribute('aria-label', dateLabel(day) + (hasSession ? ', has sessions' : ''));
    button.setAttribute('aria-pressed', String(day === selected));
    button.onclick = () => {
      selected = day;
      showPlan();
      $('days').children[i].focus({preventScroll: true});
    };
    days.push(button);
  }
  $('days').replaceChildren(...days);
  const list = data.sessions.filter(s => s.day === selected).sort((a, b) => a.start.localeCompare(b.start));
  $('session-list').replaceChildren(...list.map(s => entry(s, false)));
  if (!list.length) $('session-list').append(make('p', 'No sessions planned for ' + dateLabel(selected) + '.', 'empty'));
  const sum = list.reduce((total, s) => total + s.duration, 0);
  $('session-total').textContent = sum + ' minutes planned for ' + dateLabel(selected);
}

function changeView(next) {
  view = next;
  for (const name of ['tasks','plan']) {
    $(name).hidden = name !== next;
    $(name + '-view').setAttribute('aria-pressed', String(next === name));
  }
  $('add').querySelector('span').textContent = next === 'tasks' ? 'Add task' : 'Plan session';
  if (next === 'tasks') showTasks();
  else showPlan();
}
$('tasks-view').onclick = () => changeView('tasks');
$('plan-view').onclick = () => changeView('plan');
$('prev').onclick = () => { selected = shift(selected, -7); showPlan(); };
$('next').onclick = () => { selected = shift(selected, 7); showPlan(); };
$('find').oninput = $('filter').onchange = showTasks;

// One editor handles assignments and planned sessions.
function openForm(item = null) {
  editing = item;
  form.reset();
  const task = view === 'tasks';
  $('edit-label').textContent = (item ? 'Edit ' : 'New ') + (task ? 'assignment' : 'session');
  $('what-label').textContent = task ? 'Assignment' : 'Subject';
  $('date-label').textContent = task ? 'Due date' : 'Session date';
  for (const key of ['course','priority','start','length']) {
    const block = $(key + '-field');
    block.hidden = task !== ['course','priority'].includes(key);
    block.querySelector('input,select').disabled = block.hidden;
  }
  form.elements.day.value = task ? today() : selected;
  if (item) {
    for (const [k,v] of Object.entries(item)) {
      if (form.elements.namedItem(k)) form.elements.namedItem(k).value = v;
    }
  }
  $('remove').hidden = !item;
  $('remove').textContent = 'Delete';
  editor.showModal();
  form.elements.what.focus();
}
$('add').onclick = () => openForm();
editor.querySelector('.close').onclick = () => editor.close();
form.onsubmit = event => {
  event.preventDefault();
  const item = Object.fromEntries(new FormData(form));
  item.what = item.what.trim();
  const task = view === 'tasks';
  if (task) {
    item.course = item.course.trim();
    item.done = editing?.done ?? false;
    $('find').value = '';
    $('filter').value = 'all';
  } else {
    item.duration = Number(item.duration);
    selected = item.day;
  }
  if (editing) Object.assign(editing, item);
  else (task ? data.tasks : data.sessions).push(item);
  save();
  editor.close();
  changeView(view);
};
$('remove').onclick = () => {
  if (!editing) return;
  if ($('remove').textContent === 'Delete') {
    $('remove').textContent = 'Confirm delete';
    return;
  }
  const list = view === 'tasks' ? data.tasks : data.sessions;
  const index = list.indexOf(editing);
  if (index >= 0) list.splice(index, 1);
  save();
  editor.close();
  changeView(view);
};
changeView('tasks');

// Use an absolute end time so a background tab does not stretch a focus block.
const block = 25 * 60;
let remaining = block;
let until = null;
let interval;
function drawTime() {
  const two = n => String(n).padStart(2, '0');
  $('time').textContent = two(Math.floor(remaining / 60)) + ':' + two(remaining % 60);
  $('ring').style.setProperty('--progress', (remaining / block) * 100 + '%');
  $('toggle').textContent = until ? 'Pause' : remaining === block ? 'Start' : remaining ? 'Resume' : 'Start again';
  $('timer-state').textContent = until ? 'Focus in progress' : !remaining ? 'Take a short break' : remaining === block ? 'Ready to start' : 'Paused';
  $('minutes').textContent = (data.minutes[today()] || 0) + ' min focused today';
}
function stopClock() {
  clearInterval(interval);
  until = null;
}
function tick() {
  if (until === null) return;
  remaining = Math.max(0, Math.ceil((until - Date.now()) / 1000));
  if (remaining === 0) {
    const finished = dayKey(new Date(until));
    stopClock();
    data.minutes[finished] = (data.minutes[finished] || 0) + 25;
    save();
  }
  drawTime();
}
$('toggle').onclick = () => {
  if (until) { tick(); stopClock(); }
  else {
    if (!remaining) remaining = block;
    until = Date.now() + remaining * 1000;
    interval = setInterval(tick, 500);
  }
  drawTime();
};
$('reset').onclick = () => { stopClock(); remaining = block; drawTime(); };
document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });
drawTime();

// Rank the ten visible guide sections locally. No network requests or model calls.
const records = [...document.querySelectorAll('.record')];
const stopWords = new Set('a an and are as at about can do does for from how i in is it me my of on or the this to use using what when where with work you your'.split(' '));
function words(text) {
  return (text.toLowerCase().match(/[a-z0-9]+/g) || [])
    .filter(t => !stopWords.has(t)).map(t => t.replace(/s$/, ''));
}
const index = records.map(el => ({
  el, title: words(el.querySelector('summary').textContent),
  body: words(el.textContent), number: Number(el.dataset.topic)
}));
function findPassages() {
  const query = $('lookup').value.trim();
  const terms = [...new Set(words(query))];
  const matches = index.map(rec => {
    const score = terms.reduce((points, t) =>
      points + (rec.title.includes(t) ? 5 : rec.body.includes(t) ? 1 : 0), 0);
    return {...rec, score};
  }).filter(r => !query || r.score > 0).sort((a,b) => b.score - a.score || a.number - b.number);
  matches.forEach(({el}, i) => { el.open = Boolean(query) && i === 0; });
  $('results').replaceChildren(...matches.map(m => m.el));
  const label = matches.length === 1 ? ' section' : ' sections';
  $('matches').textContent = !query ? 'Browse all 10 sections or try a question.' : matches.length + label + ' found';
  if (!matches.length) {
    $('results').append(make('p','No matching passage. Try a different keyword. Check course-specific questions with your instructor.', 'empty'));
  }
}
$('lookup').oninput = findPassages;
document.querySelectorAll('.suggest button').forEach(button => {
  button.onclick = () => {
    $('lookup').value = button.textContent;
    findPassages();
    if (window.innerWidth < 831) $('results').scrollIntoView({block: 'start'});
  };
});
findPassages();
