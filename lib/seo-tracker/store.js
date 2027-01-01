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
