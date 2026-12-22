const get = id => document.getElementById(id);
const menu = document.querySelector('.menu');
const authors = get('authors');
document.querySelector('.author-link').addEventListener('click', () => {
  authors.showModal();
  authors.scrollTop = 0;
});
authors.addEventListener('click', event => {
  if (event.target === authors) authors.close();
});

const setMenu = open => menu.setAttribute('aria-expanded', String(open));
menu.hidden = false;
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

const links = [...get('sections').querySelectorAll('a[href^="#"]')];
function updateSection() {
  const top = document.querySelector('.site-header').offsetHeight + 32;
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const current = atEnd ? links.at(-1) : links.findLast(link =>
    get(link.hash.slice(1)).getBoundingClientRect().top <= top);
  for (const link of links) {
    if (link === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', updateSection, { passive: true });
window.addEventListener('resize', updateSection);
updateSection();

get('watch').addEventListener('click', () => {
  const demo = get('gallery-video');
  // Native controls remain available if playback requires a second gesture.
  demo.play().catch(() => demo.focus({ preventScroll: true }));
});

// Single-sequence BF16 self-attention cache, 36 layers and two KV heads.
const minutes = get('minutes');
function updateCache() {
  const frames = Number(minutes.value) * 60;
  const bytesPerPosition = 36 * 2 * 128 * 2 * 2;
  const cache = positions => frames * positions * bytesPerPosition / 1e9;
  get('duration').value = minutes.value + ' min · ' + frames.toLocaleString('en-US') + ' frames';
  minutes.setAttribute('aria-valuetext', get('duration').value);
  for (const [name, positions] of [['direct', 180], ['compact', 19]]) {
    get(name).textContent = cache(positions).toFixed(2) + ' GB';
    get(name).parentNode.querySelector('i').style.width = (frames * positions / (3600 * 180) * 100) + '%';
  }
}
minutes.addEventListener('input', updateCache);
updateCache();

// Each dataset occupies a consecutive group of columns in results.js.
// Group starts follow the supervision regimes in the manuscript tables.
const probe = 'Attention probes on frozen features';
const adapted = 'Task-specific fine-tuning';
const zero = 'Zero-shot evaluation';
const scores = ['Accuracy (%)', 'Macro-F1 (%)'];
const phaseSets = ['Cholec80', 'M2CAI16', 'AutoLaparo', 'PmLR50', 'BernBypass70',
  'StrasBypass70', 'Renji-CR', 'Renji-ES', 'Renji-GA', 'PitVis'];
const tasks = {
  phase: {
    title: 'Surgical phase recognition',
    datasets: [...phaseSets, 'Ten-dataset mean'], initial: 10,
    columns: scores, groups: { 0: probe, 8: zero, 17: adapted },
    note: 'Tables 2–4. The mean weights ten validation datasets equally across 47 recordings. The calibrated model scores 82.09% macro-F1 (81.92% without calibration). The V1 probe here uses one frame. A separate 64-frame V1 configuration scored 74.37%.'
  },
  triplet: {
    title: 'Action triplets · CholecT45',
    columns: ['Instrument', 'Verb', 'Target', 'IVT47', 'IVT40'],
    groups: { 0: probe, 8: zero, 20: adapted },
    note: 'Table 5. Mean average precision (%) on five validation videos with 11,687 frames. IVT47 includes 47 instrument–verb–target combinations. IVT40 keeps classes with at least 20 positive examples. This split differs from the official challenge test set.'
  },
  bleeding: {
    title: 'Bleeding recognition',
    datasets: ['LC-HemSeg', 'UIH-Bleeding-1k', 'SPH'], columns: scores,
    note: 'Table 12. The model and supervised probes trained on LC-HemSeg. Its test set has 3,912 frames. UIH-Bleeding-1k (4,801 frames) and SPH (20,753 frames) test transfer without training on the target cohort.'
  },
  commentary: {
    title: 'Streaming captioning',
    datasets: ['SurgLaVi', 'Atlas'], columns: ['Composite', 'Judge', 'V2 vote (%)'],
    note: 'Table 6. SurgLaVi has 10,845 test clips and Atlas has 446. Composite averages faithfulness, coverage and style. Judge is an independent overall rating. Both use a 1–5 scale. V2 vote is the share of automated comparisons favoring V2 over the model in that row, using machine-generated references and both presentation orders.'
  },
  streaming: {
    title: 'Streaming QA · MSQA',
    columns: ['Correct (%)', 'Timely (%)', 'Silent (%)', 'Score'],
    note: 'Table 7. We evaluated 726 query steps across 66 held-out cases. The score combines correctness, timely responses and appropriate silence on a 100-point scale. This is the study split of MedStreamBench.'
  },
  vqa: {
    title: 'Offline video QA · HeiCo-FOCUS',
    columns: ['Frame', 'Segment', 'Procedure', 'Overall'],
    note: 'Table 9. Accuracy (%) on 10,000 public test questions. V2 scored 51.06% on HeiCo and 53.67% on LapChole. Its strongest category was event recognition (71.01%). Temporal questions (27.54%) and aggregation (27.82%) were harder.'
  },
  skill: {
    title: 'Surgical skill assessment',
    datasets: ['AIxSuture', 'LASANA', 'JIGSAWS'], columns: ['Macro-F1 (%)', 'Spearman ρ'],
    groups: { 0: zero, 12: 'Non-visual control', 13: probe, 21: adapted },
    note: 'Table 8. We compare ratings across rubric dimensions on 62 AIxSuture, 90 LASANA and 23 JIGSAWS validation recordings. Spearman ρ measures rank correlation with expert ratings.'
  },
  clinical: {
    title: 'Hospital cohorts · Phase recognition',
    datasets: ['PUMCH-TS-30', 'HKU-TS-30', 'PWH-TS-30', 'GD999-TS', 'SYSU-Bronch', 'GD999-AN', 'GD999-ATL', 'GD999-MVD'],
    columns: scores, groups: { 0: zero, 11: probe, 20: adapted },
    note: 'Tables 10–11. Eight hospital cohorts cover endoscopic pituitary surgery, bronchoscopy and microsurgical neurosurgery. The first group uses no target labels. Supervised models use training data from the study cohorts. Scores refer to held-out validation recordings.'
  }
};

const picker = get('task-picker');
const dataset = get('dataset');
const table = get('scores');
let task = 'all';
// Painted bars start at the bottom of each metric's own scale.
function barShare(column, value) {
  const number = parseFloat(value);
  // This vote favors V2 over the row's model, so a longer bar would mislead.
  if (column === 'V2 vote (%)' || Number.isNaN(number)) return null;
  const [low, high] = ['Composite', 'Judge'].includes(column) ? [1, 5]
    : column === 'Spearman ρ' ? [0, 1] : [0, 100];
  return Math.min(1, Math.max(0, (number - low) / (high - low))).toFixed(4);
}
function renderScores() {
  const { columns, datasets, groups, title } = tasks[task];
  const offset = datasets ? dataset.selectedIndex * columns.length + 1 : 1;
  table.replaceChildren();
  table.setAttribute('aria-label', datasets ? title + ' · ' + dataset.value : title);
  const header = table.createTHead().insertRow();
  for (const name of ['Model', ...columns]) {
    const cell = document.createElement('th');
    cell.scope = 'col';
    cell.textContent = name;
    // Equal metric columns keep bar lengths comparable across the table.
    if (header.cells.length) cell.style.width = 72 / columns.length + '%';
    header.append(cell);
  }
  let body;
  results[task].forEach((row, i) => {
    if (!i || groups?.[i]) body = table.createTBody();
    if (groups?.[i]) {
      const group = body.insertRow();
      group.className = 'group';
      const label = document.createElement('th');
      label.scope = 'rowgroup';
      label.colSpan = columns.length + 1;
      label.textContent = groups[i];
      group.append(label);
    }
    const tr = body.insertRow();
    if (row[0] === 'SurgMotion V2') tr.className = 'ours';
    const name = document.createElement('th');
    name.scope = 'row';
    name.textContent = row[0];
    tr.append(name);
    row.slice(offset, offset + columns.length).forEach((value, column) => {
      const cell = tr.insertCell();
      cell.textContent = value;
      const share = barShare(columns[column], value);
      if (share === null) return;
      cell.className = 'bar';
      cell.style.setProperty('--share', share);
    });
  });
  // V2 appears once per evaluation regime in the hospital tables.
  for (const row of table.querySelectorAll('tr.ours')) {
    const group = row.parentNode;
    if (task === 'clinical') group.rows[0].after(row);
    else if (groups) table.tHead.after(group);
    else group.prepend(row);
  }
  table.parentNode.scrollLeft = 0;
  showScrollHint();
}
function showScrollHint() {
  const viewport = table.parentNode;
  get('scroll-hint').hidden = viewport.scrollWidth <= viewport.clientWidth;
}
window.addEventListener('resize', showScrollHint);

function selectTask(key, index) {
  task = key;
  for (const button of picker.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.task === task));
  }
  get('summary').hidden = task !== 'all';
  get('comparison').hidden = task === 'all';
  if (task === 'all') return;
  const { title, note, datasets = [], initial = 0 } = tasks[task];
  get('table-title').textContent = title;
  get('protocol').textContent = note;
  dataset.parentNode.hidden = !datasets.length;
  dataset.replaceChildren(...datasets.map(name => new Option(name, name)));
  dataset.selectedIndex = index ?? initial;
  get('example-link').href = '#' + task;
  get('example-link').hidden = task === 'clinical';
  renderScores();
}
dataset.addEventListener('change', renderScores);
for (const button of picker.querySelectorAll('button')) {
  button.addEventListener('click', () => selectTask(button.dataset.task));
}
for (const link of document.querySelectorAll('[data-compare]')) {
  link.addEventListener('click', () => {
    const key = link.dataset.compare;
    selectTask(key, key === 'phase' ? get('recording').selectedIndex : undefined);
  });
}
picker.hidden = false;
selectTask('all');

const timeline = document.querySelector('.timeline img');
const recording = get('recording');
const caseNotes = [
  get('phase-case').textContent,
  'Of 1,176 sampled frames, 1,113 are scored. V2 reaches 83.6% accuracy, compared with 64.1% for the V1 probe.',
  'V1 reaches 85.9% and V2 reaches 84.9%. V2 first predicts washing 17 seconds after the reference changes, then briefly returns to suturing.',
  'This is the shortest recording in the figure, at 9.4 minutes. V2 reaches 91.7% accuracy on 493 scored frames.',
  'This bypass recording spans 98.5 minutes. V2 reaches 90.2% accuracy on 5,848 scored frames.',
  'This gastric bypass lasts over two hours. The V1 probe scores 86.7%, and V2 scores 97.0% across 7,747 frames.',
  'On this colorectal recording, V2 matches 79.7% of the scored labels. The V1 probe matches 67.1%.',
  'This 159.7-minute recording exceeds a single context window. V2 matches 91.6% of the 9,460 scored frames.',
  'On this gastric surgery recording, V2 reaches 92.8% accuracy and the V1 probe reaches 74.6%.',
  'This pituitary procedure contains twelve phases. The V1 probe scores 71.6% and V2 scores 78.1% on 5,376 frames.'
];
function displayCase() {
  const i = recording.selectedIndex;
  timeline.style.setProperty('--x', i % 2 ? '-50%' : '0%');
  timeline.style.setProperty('--y', -(Math.floor(i / 2) * 603 / 3075 * 100) + '%');
  timeline.alt = recording.value + ' phase timeline for one validation case, comparing the reference with seven models.';
  get('phase-case').textContent = caseNotes[i];
}
recording.addEventListener('change', displayCase);
recording.parentNode.hidden = false;
displayCase();

const viewer = get('viewer');
const canvas = viewer.querySelector('.canvas');
const image = canvas.querySelector('img');
function zoom(enlarged) {
  canvas.classList.toggle('large', enlarged);
  get('size').textContent = enlarged ? 'Fit to screen' : 'Zoom in';
  canvas.scrollTo(0, 0);
}
for (const link of document.querySelectorAll('.zoom')) {
  link.addEventListener('click', event => {
    if (!viewer.showModal || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    image.src = link.href;
    image.alt = link.dataset.alt || link.querySelector('img').alt;
    viewer.showModal();
    zoom(false);
  });
}
get('close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
  if (event.target === image || event.target === get('size')) zoom(!canvas.classList.contains('large'));
});

get('copy').hidden = false;
get('copy').addEventListener('click', async () => {
  const bib = get('bibtex');
  try {
    await navigator.clipboard.writeText(bib.textContent);
    get('copy-status').textContent = 'BibTeX copied.';
  } catch {
    bib.parentNode.open = true;
    window.getSelection().selectAllChildren(bib);
    get('copy-status').textContent = 'BibTeX selected. Use your device’s Copy command.';
  }
});
