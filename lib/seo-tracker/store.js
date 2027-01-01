// Keeps the SEO tracker in one JSON file. In Docker, /app/data must be a volume, or each deploy loses it.
// Reading, changing and saving happen in one go (no await in between), so two changes cannot overwrite each other.

import fs from 'node:fs';
import path from 'node:path';
import * as plan from './plan';

export class BadRequest extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

const dataFile = () => process.env.SEO_TRACKER_DATA_FILE || path.join(process.cwd(), 'data', 'seo-tracker.json');

// ---------- dates: plain YYYY-MM-DD text, and "today" is the day in India, wherever the server is ----------

const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());

const addDays = (date, count) => {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + count);
  return d.toISOString().slice(0, 10);
};

const checkDate = (value) => {
  const ok = typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
    && !Number.isNaN(Date.parse(`${value}T00:00:00Z`)) && addDays(value, 0) === value;
  if (!ok) throw new BadRequest('That is not a real date.');
  return value;
};

const checkText = (value, max) => {
  if (typeof value !== 'string' || value.length > max) throw new BadRequest(`Text must be ${max} characters or less.`);
  return value;
};

// ---------- the JSON file ----------

function createData() {
  return {
    startDate: plan.startDate,
    weeks: plan.weeks,
    days: plan.days.map((d, i) => {
      const steps = d.steps.map((s, n) => ({
        id: n + 1,
        text: s.text || s,
        done: Boolean(s.done),
        doneOn: s.doneOn || null,
      }));
      return {
        day: i + 1,
        week: Math.min(4, Math.floor(i / 7) + 1),
        date: addDays(plan.startDate, i),
        title: d.title,
        area: d.area,
        why: d.why,
        onYourSite: d.site,
        steps,
        doneWhen: d.doneWhen,
        links: d.links.map(([label, url]) => ({ label, url })),
        notes: '',
        completedOn: steps.every((s) => s.done) ? steps[0].doneOn : null,
      };
    }),
  };
}

function save(data) {
  // Write a second file and swap it in, so a crash cannot leave half a file.
  const file = dataFile();
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(`${file}.tmp`, `${JSON.stringify(data, null, 2)}\n`);
  fs.renameSync(`${file}.tmp`, file);
  return data;
}

export function load() {
  let text;
  try {
    text = fs.readFileSync(dataFile(), 'utf8');
  } catch (err) {
    if (err.code === 'ENOENT') return save(createData());
    throw err;
  }
  return JSON.parse(text.replace(/^\uFEFF/, '')); // a damaged file stops here and is never overwritten
}

// ---------- replacing the whole plan with an uploaded file ----------

const AREAS = ['Technical', 'SEO', 'AEO', 'GEO'];

// Builds a clean copy with only the known fields, and stops at the first thing that is wrong.
function checkPlan(input) {
  const list = (value, max, what) => {
    if (!Array.isArray(value) || !value.length || value.length > max) throw new BadRequest(`The file needs 1 to ${max} ${what}.`);
    return value.map((item) => {
      if (!item || typeof item !== 'object') throw new BadRequest(`One of the ${what} is not right.`);
      return item;
    });
  };
  const dateOrNull = (value) => (value === null || value === undefined ? null : checkDate(value));

  const weeks = list(input.weeks, 10, 'weeks').map((w, i) => {
    if (w.week !== i + 1) throw new BadRequest('Weeks must be numbered 1, 2, 3 and so on.');
    return { week: w.week, title: checkText(w.title, 100), goal: checkText(w.goal, 500) };
  });

  const days = list(input.days, 60, 'days').map((d, i) => {
    if (d.day !== i + 1) throw new BadRequest('Days must be numbered 1, 2, 3 and so on.');
    if (!weeks.some((w) => w.week === d.week)) throw new BadRequest(`Day ${d.day} is in a week that does not exist.`);
    if (!AREAS.includes(d.area)) throw new BadRequest(`Day ${d.day} has an unknown area.`);
    const ids = new Set();
    const steps = list(d.steps, 50, 'steps').map((s) => {
      if (!Number.isInteger(s.id) || s.id < 1 || ids.has(s.id) || typeof s.done !== 'boolean') throw new BadRequest(`A step of day ${d.day} is not right.`);
      ids.add(s.id);
      return { id: s.id, text: checkText(s.text, 300), done: s.done, doneOn: dateOrNull(s.doneOn), ...(s.addedByYou ? { addedByYou: true } : {}) };
    });
    if (!Array.isArray(d.links) || d.links.length > 20) throw new BadRequest(`The links of day ${d.day} are not right.`);
    const links = d.links.map((l) => {
      // Only web addresses, because the page turns them into links.
      if (!l || !/^https?:\/\//.test(l.url)) throw new BadRequest(`A link of day ${d.day} is not a web address.`);
      return { label: checkText(l.label, 200), url: checkText(l.url, 500) };
    });
    return {
      day: d.day,
      week: d.week,
      date: checkDate(d.date),
      title: checkText(d.title, 200),
      area: d.area,
      why: checkText(d.why, 2000),
      onYourSite: checkText(d.onYourSite, 2000),
      steps,
      doneWhen: checkText(d.doneWhen, 1000),
      links,
      notes: checkText(d.notes, 20000),
      completedOn: steps.every((s) => s.done) ? dateOrNull(d.completedOn) || today() : null,
    };
  });

  return { startDate: checkDate(input.startDate), weeks, days };
}

export function replacePlan(input) {
  const data = checkPlan(input); // a wrong file stops here, before anything changes
  load();
  const file = dataFile();
  // Keep the old plan next to the new one.
  fs.copyFileSync(file, `${file}.backup-${new Date().toISOString().replace(/[:.]/g, '-')}`);
  return save(data);
}

// ---------- changes ----------

export function updateDay(number, change) {
  const data = load();
  const day = data.days.find((d) => d.day === number);
  if (!day) throw new BadRequest('There is no such day.', 404);

  const findStep = (id) => {
    const step = day.steps.find((s) => s.id === id);
    if (!step) throw new BadRequest('There is no such step.', 404);
    return step;
  };
  const tick = (step, value) => {
    if (step.done === value) return;
    step.done = value;
    step.doneOn = value ? today() : null;
  };

  if ('step' in change) tick(findStep(change.step), Boolean(change.done));
  else if ('allDone' in change) day.steps.forEach((s) => tick(s, Boolean(change.allDone)));
  else if ('addStep' in change) {
    const text = checkText(change.addStep, 300).trim();
    if (!text) throw new BadRequest('Write the step first.');
    if (day.steps.length >= 50) throw new BadRequest('A day can have 50 steps at most.');
    day.steps.push({ id: Math.max(0, ...day.steps.map((s) => s.id)) + 1, text, done: false, doneOn: null, addedByYou: true });
  } else if ('removeStep' in change) {
    if (!findStep(change.removeStep).addedByYou) throw new BadRequest('Only steps you added can be removed.');
    day.steps = day.steps.filter((s) => s.id !== change.removeStep);
  } else if ('notes' in change) day.notes = checkText(change.notes, 20000);
  else if ('date' in change) day.date = checkDate(change.date);
  else throw new BadRequest('Nothing to change.');

  day.completedOn = day.steps.every((s) => s.done) ? day.completedOn || today() : null;
  return save(data);
}

export function updatePlan(change) {
  const data = load();
  if ('startDate' in change) {
    data.startDate = checkDate(change.startDate);
    data.days.forEach((d, i) => { d.date = addDays(data.startDate, i); });
  } else if (change.catchUp === true) {
    data.days.filter((d) => !d.completedOn).forEach((d, i) => { d.date = addDays(today(), i); });
  } else throw new BadRequest('Nothing to change.');
  return save(data);
}
