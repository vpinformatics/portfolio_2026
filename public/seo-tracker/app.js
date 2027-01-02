// The SEO tracker page. Its data comes from /api/seo-tracker (see lib/seo-tracker).

const API = '/api/seo-tracker';
const AREAS = {
  Technical: 'Technical base',
  SEO: 'SEO: search engines',
  AEO: 'AEO: direct answers',
  GEO: 'GEO: AI tools',
};

const $ = (id) => document.getElementById(id);
let plan = null;
let selected = 1;
let area = 'All';

// ---------- small helpers ----------

// Builds an element. Text is always set as text, never as HTML.
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else if (key in node && key !== 'list') node[key] = value;
    else node.setAttribute(key, value);
  }
  node.append(...children.filter((c) => c !== null && c !== undefined && c !== false));
  return node;
}

// The day in India, the same as on the server.
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const show = (date, options) => new Date(`${date}T12:00:00`).toLocaleDateString('en-GB', options);
const shortDate = (date) => show(date, { weekday: 'short', day: 'numeric', month: 'short' });
const longDate = (date) => show(date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

const getDay = (number) => plan.days.find((d) => d.day === number);
const doneCount = (day) => day.steps.filter((s) => s.done).length;
const isLate = (day) => !day.completedOn && day.date < today();

function stateOf(day) {
  if (day.completedOn) return ['done', 'Done'];
  if (isLate(day)) return ['late', 'Late'];
  if (day.date === today()) return ['today', 'Today'];
  const count = doneCount(day);
  return count ? ['started', `${count} of ${day.steps.length}`] : ['todo', ''];
}

// ---------- saving ----------

let statusTimer;
function say(text, isError = false) {
  clearTimeout(statusTimer);
  $('status').textContent = text;
  $('status').className = `status show${isError ? ' error' : ''}`;
  if (!isError) statusTimer = setTimeout(() => $('status').classList.remove('show'), 2200);
}

// Changes go one at a time, so an older answer can never replace a newer one.
let queue = Promise.resolve();
function change(url, body, message = 'Saved', method = 'PATCH') {
  const job = queue.then(async () => {
    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        keepalive: method === 'PATCH', // keepalive cannot send a whole plan (64 KB limit)
      });
      const answer = await res.json();
      if (res.status === 401) showSignIn('You were signed out. Sign in again to save your change.');
      if (!res.ok) throw new Error(answer.error);
      plan = answer;
      say(typeof message === 'function' ? message() : message);
      return true;
    } catch (err) {
      say(err instanceof TypeError ? 'Not saved. Check your internet connection.' : `Not saved. ${err.message}`, true);
      return false;
    }
  });
  queue = job;
  return job;
}
const changeDay = (number, body, message) => change(`${API}/days/${number}`, body, message);

// Notes save shortly after you stop typing, and at once when you leave the box, the day, or the page.
let pendingNotes = null;
let notesTimer;
function flushNotes() {
  clearTimeout(notesTimer);
  if (!pendingNotes) return;
  const { number, text } = pendingNotes;
  pendingNotes = null;
  getDay(number).notes = text; // keep the text on screen even if saving fails
  changeDay(number, { notes: text }).then((ok) => {
    if (!ok && !pendingNotes) pendingNotes = { number, text };
  });
}

// ---------- drawing ----------

function drawOverview() {
  const finished = plan.days.filter((d) => d.completedOn).length;
  const steps = plan.days.flatMap((d) => d.steps);
  $('title').textContent = `${plan.days.length} days of SEO, AEO and GEO`;
  $('summary').textContent = `${finished} of ${plan.days.length} days finished. ${steps.filter((s) => s.done).length} of ${steps.length} steps done.`;
  $('start-date').value = plan.startDate;

  const late = plan.days.filter(isLate);
  $('late').hidden = late.length === 0;
  $('late-text').textContent = `${plural(late.length, 'day')} behind, starting with day ${late[0]?.day}.`;

  drawStrip();
  drawList();
}

// The bars stay in place between updates, so their height can move smoothly.
function drawStrip() {
  const strip = $('strip');
  if (strip.children.length !== plan.days.length) { // first time, or an uploaded plan of another length
    strip.replaceChildren(...plan.days.map((d) => el('button', { type: 'button', onclick: () => select(d.day) },
      el('span', { className: 'bar' }, el('span', { className: 'fill' })),
      el('span', { className: 'num' }, String(d.day)))));
  }
  plan.days.forEach((d, i) => {
    const button = strip.children[i];
    const [state, label] = stateOf(d);
    button.className = `tick ${state}${i && d.week !== plan.days[i - 1].week ? ' new-week' : ''}`;
    button.querySelector('.fill').style.height = `${(doneCount(d) / d.steps.length) * 100}%`;
    button.title = `Day ${d.day}, ${shortDate(d.date)}: ${d.title}`;
    button.setAttribute('aria-label', `${button.title}${label ? `. ${label}` : ''}`);
    button.setAttribute('aria-current', d.day === selected);
  });
}

function drawList() {
  const focusedDay = document.activeElement?.closest?.('.row')?.dataset.day;
  const visible = (d) => (area === 'All' || d.area === area) && !($('hide-done').checked && d.completedOn);

  $('weeks').replaceChildren(...plan.weeks.map((w) => {
    const days = plan.days.filter((d) => d.week === w.week && visible(d));
    if (!days.length) return '';
    return el('section', { className: 'week' },
      el('h2', {}, `Week ${w.week}: ${w.title}`),
      el('p', {}, w.goal),
      el('ol', {}, ...days.map((d) => {
        const [state, label] = stateOf(d);
        const row = el('button', { type: 'button', className: `row ${state}`, onclick: () => select(d.day, true), 'aria-current': d.day === selected },
          el('span', { className: 'when' }, shortDate(d.date)),
          el('span', { className: 'name' }, d.title),
          el('span', { className: 'state' }, label));
        row.dataset.day = d.day;
        return el('li', {}, row);
      })));
  }));
  if (!$('weeks').textContent) $('weeks').append(el('p', { className: 'empty' }, 'No days match. Choose All, or show finished days.'));
  if (focusedDay) document.querySelector(`.row[data-day="${focusedDay}"]`)?.focus({ preventScroll: true });
}

function drawDetail() {
  const d = getDay(selected);
  const section = (title, ...children) => el('section', {}, el('h3', {}, title), ...children);

  const notes = el('textarea', {
    id: 'notes', rows: 5, maxLength: 20000, value: d.notes,
    placeholder: 'Numbers, links, questions, what you learned',
    oninput: (e) => {
      pendingNotes = { number: d.day, text: e.target.value };
      clearTimeout(notesTimer);
      notesTimer = setTimeout(flushNotes, 600);
    },
    onblur: flushNotes,
  });

  $('detail').replaceChildren(
    el('div', { className: 'detail-top' },
      el('p', {}, `Day ${d.day} · ${AREAS[d.area] || d.area}`),
      el('div', { className: 'pager' },
        el('button', { type: 'button', disabled: d.day === 1, 'aria-label': 'Previous day', onclick: () => select(d.day - 1) }, '←'),
        el('button', { type: 'button', disabled: d.day === plan.days.length, 'aria-label': 'Next day', onclick: () => select(d.day + 1) }, '→'))),
    el('h2', {}, d.title),
    el('div', { className: 'date-line' },
      el('span', { id: 'long-date' }, longDate(d.date)),
      el('label', {}, 'Move to ', el('input', {
        type: 'date', value: d.date,
        onchange: async (e) => {
          if (!e.target.value) { e.target.value = getDay(d.day).date; return; }
          await changeDay(d.day, { date: e.target.value }, () => `Day ${d.day} moved to ${shortDate(getDay(d.day).date)}`);
          redraw();
        },
      }))),
    section('Why it matters', el('p', {}, d.why)),
    section('On your site', el('p', { className: 'site' }, d.onYourSite)),
    section('Steps', el('div', { id: 'steps' })),
    section('Finished when', el('p', {}, d.doneWhen)),
    section('Learn', el('ul', { className: 'links' }, ...d.links.map((l) => el('li', {}, el('a', { href: l.url, target: '_blank', rel: 'noopener' }, l.label))))),
    section('Your notes', notes));
  notes.setAttribute('aria-label', 'Your notes');
  drawSteps();
}

function drawSteps() {
  const d = getDay(selected);
  const finished = Boolean(d.completedOn);

  const update = async (body, focus) => {
    const before = plan.days.filter((x) => x.completedOn).length;
    const ok = await changeDay(d.day, body, () => {
      const after = plan.days.filter((x) => x.completedOn).length;
      return after > before ? `Day ${d.day} finished. ${after} of ${plan.days.length} days done.` : 'Saved';
    });
    drawOverview();
    if (selected !== d.day) return ok;
    drawSteps();
    $('steps').querySelector(focus)?.focus({ preventScroll: true });
    return ok;
  };

  const input = el('input', { type: 'text', id: 'new-step', maxLength: 300, placeholder: 'Add your own step', 'aria-label': 'Add your own step' });

  $('steps').replaceChildren(
    el('p', { className: 'step-count' }, finished
      ? `All ${d.steps.length} done. Finished on ${shortDate(d.completedOn)}.`
      : `${doneCount(d)} of ${d.steps.length} done`),
    el('ul', { className: 'steps' }, ...d.steps.map((s) => el('li', { className: s.done ? 'is-done' : '' },
      el('label', {},
        el('input', { type: 'checkbox', checked: s.done, id: `step-${s.id}`, onchange: (e) => update({ step: s.id, done: e.target.checked }, `#step-${s.id}`) }),
        el('span', {}, s.text, s.doneOn && el('small', {}, ` ${shortDate(s.doneOn)}`))),
      s.addedByYou && el('button', { type: 'button', className: 'remove', 'aria-label': `Remove step: ${s.text}`, onclick: () => update({ removeStep: s.id }, '#new-step') }, 'Remove')))),
    el('form', {
      className: 'add',
      onsubmit: async (e) => {
        e.preventDefault();
        if (input.value.trim()) await update({ addStep: input.value }, '#new-step');
      },
    }, input, el('button', { type: 'submit' }, 'Add step')),
    el('button', { type: 'button', id: 'finish', className: finished ? '' : 'primary', onclick: () => update({ allDone: !finished }, '#finish') },
      finished ? 'Untick all steps' : 'Finish this day'));
}

function redraw() {
  flushNotes();
  if (!getDay(selected)) selected = 1; // an uploaded plan can be shorter
  drawOverview();
  drawDetail();
}

// ---------- moving around ----------

async function select(number, moveFocus = false) {
  if (!plan || !getDay(number)) return;
  flushNotes();
  await queue; // so the day opens with its newest notes
  selected = number;
  history.replaceState(null, '', `#day-${number}`);
  drawOverview();
  drawDetail();
  $('detail').scrollTop = 0;
  if (moveFocus && matchMedia('(max-width: 860px)').matches) {
    $('detail').focus({ preventScroll: true });
    $('detail').scrollIntoView();
  }
}

document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'ArrowLeft') select(selected - 1);
  if (e.key === 'ArrowRight') select(selected + 1);
});
window.addEventListener('pagehide', flushNotes);
window.addEventListener('hashchange', () => select(Number(location.hash.replace('#day-', ''))));

$('hide-done').addEventListener('change', drawList);
$('start-date').addEventListener('change', async (e) => {
  if (!e.target.value) { e.target.value = plan.startDate; return; }
  await change(API, { startDate: e.target.value }, () => `All days moved. Day 1 is ${shortDate(plan.startDate)}.`);
  redraw();
});
$('catch-up').addEventListener('click', async () => {
  await change(API, { catchUp: true }, 'Unfinished days now start today');
  redraw();
});

$('areas').append(...['All', ...Object.keys(AREAS)].map((name) => el('button', {
  type: 'button',
  'aria-pressed': name === area,
  onclick: (e) => {
    area = name;
    for (const b of $('areas').children) b.setAttribute('aria-pressed', b === e.currentTarget);
    drawList();
  },
}, name)));

$('download').addEventListener('click', async () => {
  flushNotes();
  await queue;
  const url = URL.createObjectURL(new Blob([JSON.stringify(plan, null, 2)], { type: 'application/json' }));
  el('a', { href: url, download: `seo-tracker-${today()}.json` }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

$('upload').addEventListener('click', () => $('plan-file').click());
$('plan-file').addEventListener('change', async (e) => {
  const [file] = e.target.files;
  e.target.value = ''; // so the same file can be chosen again
  if (!file) return;
  let next;
  try {
    next = JSON.parse(await file.text());
  } catch {
    say('That file is not valid JSON.', true);
    return;
  }
  if (!confirm(`Replace the whole plan with "${file.name}"? Ticks and notes come from the file. The server keeps a copy of the old plan.`)) return;
  flushNotes();
  await queue;
  if (await change(API, next, 'The new plan is saved', 'PUT')) redraw();
});

// ---------- signing in and out ----------

function showSignIn(message = '') {
  $('tracker').hidden = true;
  $('sign-in').hidden = false;
  $('sign-in-error').textContent = message;
  $('password').focus();
}

$('sign-in').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('sign-in-error').textContent = '';
  try {
    const res = await fetch(`${API}/session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: $('password').value }),
    });
    if (!res.ok) throw new Error((await res.json()).error);
    $('password').value = '';
    await open();
  } catch (err) {
    $('sign-in-error').textContent = err instanceof TypeError ? 'Could not connect. Check your internet connection.' : err.message;
    $('password').select();
  }
});

$('sign-out').addEventListener('click', async () => {
  flushNotes();
  await queue;
  if (pendingNotes) return; // the notes were not saved, and the message says so
  try {
    await fetch(`${API}/session`, { method: 'DELETE' });
    location.reload();
  } catch {
    say('Not signed out. Check your internet connection.', true);
  }
});

// ---------- start ----------

async function open() {
  const res = await fetch(API);
  if (res.status === 401) {
    showSignIn();
    return;
  }
  const answer = await res.json();
  if (!res.ok) throw new Error(answer.error);
  const firstTime = !plan;
  plan = answer;
  if (firstTime) {
    const fromLink = getDay(Number(location.hash.replace('#day-', '')));
    const next = plan.days.filter((d) => !d.completedOn).sort((a, b) => a.date.localeCompare(b.date) || a.day - b.day)[0];
    selected = (fromLink || plan.days.find((d) => d.date === today() && !d.completedOn) || next || plan.days[0]).day;
  }
  $('sign-in').hidden = true;
  $('tracker').hidden = false;
  redraw(); // also saves notes that were waiting for you to sign in again
}

open().catch((err) => showSignIn(err instanceof TypeError ? 'Could not connect. Check your internet connection.' : err.message));
