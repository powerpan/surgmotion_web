// Resolve from the page's own media path, including when hosted in a subdirectory.
const overview = document.getElementById('overview-video');
const assets = new URL('.', overview.src);
const start = document.querySelector('.play-demo');
const gallery = document.getElementById('gallery-video');
const playlist = document.querySelector('.playlist');
const clips = document.getElementById('clips');
const galleryCaption = document.getElementById('gallery-caption');

const videos = [...document.querySelectorAll('video')];
for (const video of videos) {
  video.addEventListener('play', () => {
    for (const other of videos) {
      if (other !== video && !other.paused) other.pause();
    }
  });
}
start.hidden = false;
start.addEventListener('click', () => overview.play().catch(() => overview.focus()));
overview.addEventListener('play', () => { start.hidden = true; });
overview.addEventListener('ended', () => { start.hidden = false; });

function choose(group, active) {
  for (const button of group.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === active));
  }
}

// The two QA recordings share a timeline, so switching language preserves the frame.
function loadClip(player, name, title, language = 'en', play = false) {
  const translated = language === 'zh';
  const next = new URL(name + (translated ? '-zh' : '') + '.mp4', assets).href;
  if (player.src !== next) {
    const time = player.dataset.clip === name ? player.currentTime : 0;
    const resume = time > 0 && !player.paused;
    player.pause();
    player.poster = new URL(name + (translated ? '-thumb' : '') + '.webp', assets).href;
    player.src = next;
    player.dataset.clip = name;
    player.setAttribute('aria-label', title + (translated ? ' (中文)' : ''));
    if (time) player.currentTime = time;
    play ||= resume;
  }
  if (play) player.play().catch(() => player.focus({ preventScroll: true }));
}

function languagePicker(group, update) {
  const languages = group.querySelector('.languages');
  if (!languages) return;
  languages.hidden = false;
  for (const button of languages.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      choose(languages, button);
      update(button.dataset.language);
    });
  }
}

// The gallery uses the same questions and model answers as the detailed cases.
const library = {
  caption: [
    { id: 'v2-caption-baselines', title: 'Baseline comparison', duration: '1:10',
      subject: 'Gallbladder surgery · excerpt', detail: galleryCaption.textContent },
    { id: 'v2-caption-demo', thumb: 'v2-caption-preview', title: 'Three procedures', duration: '0:39',
      subject: 'Synchronized captions', detail: 'Gallbladder, pancreatic and lung surgery. Red text marks potential captioning errors flagged in the recording.' }
  ],
  vqa: []
};
for (const showcase of document.querySelectorAll('[data-showcase]')) {
  const picker = showcase.querySelector('[data-picker]');
  const player = showcase.querySelector('video');
  const detail = showcase.querySelector('[data-detail]:not(button)');
  const answer = showcase.querySelector('[data-answer]:not(button)');
  const category = answer ? 'vqa' : 'caption';
  let active = picker.querySelector('[aria-pressed=true]');
  let language = 'en';
  player.dataset.clip = active.dataset.clip;
  function updateCase() {
    loadClip(player, active.dataset.clip, active.textContent, language);
    const data = active.dataset;
    const chinese = language === 'zh';
    detail.lang = language;
    detail.textContent = chinese ? data.questionZh : data.detail;
    if (answer) {
      answer.parentElement.lang = language;
      document.getElementById('answer-label').textContent = chinese ? 'V2 回答' : 'V2 answer';
      answer.textContent = chinese ? data.answerZh : data.answer;
    }
  }
  languagePicker(showcase, value => {
    language = value;
    updateCase();
  });
  picker.querySelectorAll('button').forEach(button => {
    const data = button.dataset;
    library[category].push({
      id: data.clip, title: button.textContent, duration: data.duration, subject: data.subject,
      detailZh: data.questionZh && data.questionZh + ' V2 回答为' + data.answerZh + '。',
      detail: data.answer ? data.detail + ' V2 answer: ' + data.answer + '.' : data.detail
    });
    button.addEventListener('click', () => {
      choose(picker, button);
      active = button;
      updateCase();
    });
  });
  picker.hidden = false;
}

let category = 'caption';
let galleryLanguage = 'en';
const selected = { caption: 0, vqa: 0 };
gallery.dataset.clip = library.caption[0].id;
function showClip(play) {
  const item = library[category][selected[category]];
  choose(clips, clips.children[selected[category]]);
  const language = category === 'vqa' ? galleryLanguage : 'en';
  loadClip(gallery, item.id, item.title, language, play);
  galleryCaption.lang = language;
  const lead = document.createElement('b');
  lead.textContent = item.title;
  if (language === 'zh') galleryCaption.textContent = item.detailZh;
  else galleryCaption.replaceChildren(lead, ' | ' + item.detail);
}
function showPlaylist() {
  playlist.querySelector('.languages').hidden = category !== 'vqa';
  clips.replaceChildren();
  library[category].forEach((item, i) => {
    const button = document.createElement('button');
    button.setAttribute('aria-controls', 'gallery-video');
    const thumb = document.createElement('span');
    const img = document.createElement('img');
    img.alt = '';
    img.loading = 'lazy';
    img.src = new URL((item.thumb || item.id + '-thumb') + '.webp', assets).href;
    const duration = document.createElement('small');
    duration.textContent = item.duration;
    thumb.append(img, duration);
    const info = document.createElement('span');
    const title = document.createElement('strong');
    title.textContent = item.title;
    info.append(title, item.subject);
    button.append(thumb, info);
    button.addEventListener('click', () => {
      selected[category] = i;
      showClip(true);
    });
    clips.append(button);
  });
  showClip(false);
}
for (const button of playlist.querySelectorAll('[data-category]')) {
  button.addEventListener('click', () => {
    choose(button.parentElement, button);
    category = button.dataset.category;
    showPlaylist();
  });
}
languagePicker(playlist, value => {
  galleryLanguage = value;
  showClip(false);
});
showPlaylist();
playlist.hidden = false;
