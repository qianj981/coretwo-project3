/* ═══════════════════════════════════════════════
   NightEcho · app.js
   ═══════════════════════════════════════════════ */

/* ─── Seed data ─── */

const SEED_POSTS = [
  {
    id: 1, name: 'quietnebula', av: 0, avColor: '#253d4e',
    time: '11:47 PM', dateLabel: 'April 8', dateISO: '2026-04-08',
    tags: ['Anxiety'], audience: 'public',
    body: "Three exams tomorrow and I've been staring at my notes for two hours without absorbing a single word. My heart's going fast and I feel like I'm about to disappear into the ceiling. Does anyone else go completely blank when pressure spikes?",
    tip: '4-7-8 breathing: inhale 4 counts, hold 7, exhale 8. Did it four cycles and my heart rate actually came down.',
    hugs: 14, resonated: 23, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 2, name: 'lamplight', av: 1, avColor: '#3d9aa1',
    time: '1:12 AM', dateLabel: 'April 9', dateISO: '2026-04-09',
    tags: ['Loneliness'], audience: 'public',
    body: "My roommates all have their circles. Everyone's feed is highlight reels. I don't have a single person I can text right now — not because there's no one, but because I don't know how to begin. It's a weird specific kind of alone.",
    tip: '',
    hugs: 31, resonated: 18, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 3, name: 'unnamed_wind', av: 2, avColor: '#d9706e',
    time: '12:33 AM', dateLabel: 'April 9', dateISO: '2026-04-09',
    tags: ['Burnout'], audience: 'public',
    body: "First week at the internship. Spent every day performing competence I don't have. Got home and there was nothing left — not tired exactly, just hollow. Like the cord got pulled.",
    tip: "Spotify's Rainy Café playlist before sleep. I fall asleep 30 minutes faster when it's on.",
    hugs: 9, resonated: 27, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 4, name: '2amthought', av: 3, avColor: '#4a6878',
    time: '3:01 AM', dateLabel: 'April 9', dateISO: '2026-04-09',
    tags: ['Sadness'], audience: 'public',
    body: "My closest friend and I have been cold to each other for three weeks. I don't know how it started. I type a message every night and never send it. Tonight I wrote a full paragraph and then deleted it.",
    tip: "Write a letter you never plan to send. Say everything — no edits. I felt lighter the moment I closed the notebook.",
    hugs: 22, resonated: 15, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 5, name: 'sundaylost', av: 4, avColor: '#d4aa2c',
    time: '2:18 AM', dateLabel: 'April 8', dateISO: '2026-04-08',
    tags: ['Lost'], audience: 'public',
    body: "Senior year and I still don't know what I want. Everyone around me seems to have a vector — grad school, job offers, plans. I'm still standing at the entrance looking for the map.",
    tip: '',
    hugs: 17, resonated: 34, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 6, name: 'halfasleep', av: 0, avColor: '#2d7a82',
    time: '4:44 AM', dateLabel: 'April 7', dateISO: '2026-04-07',
    tags: ['Anxiety', 'Lost'], audience: 'diary',
    body: "Couldn't sleep again. Kept replaying the conversation from yesterday. I said the wrong thing and I can't stop thinking about the look on their face. It's 4:44 AM and I am wide awake with guilt.",
    tip: '',
    hugs: 0, resonated: 0, _hugged: false, _resonated: false, stickers: ['🌙', '😶']
  },
  {
    id: 7, name: 'rainywindow', av: 5, avColor: '#375a6e',
    time: '12:08 AM', dateLabel: 'April 9', dateISO: '2026-04-09',
    tags: ['Sadness'], audience: 'public',
    body: "My dog passed away three days ago and I keep turning to say something to her before I remember. The house feels wrong at a frequency I can't name. Grief is so physical.",
    tip: 'Let yourself cry with no timer on it. I kept cutting it short and it just kept coming back.',
    hugs: 88, resonated: 61, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 8, name: 'fogwalker', av: 6, avColor: '#b85c5a',
    time: '2:50 AM', dateLabel: 'April 9', dateISO: '2026-04-09',
    tags: ['Burnout'], audience: 'public',
    body: "Haven't had a real day off in six weeks. Not even weekends. Woke up this morning and stared at the ceiling for twenty minutes. Couldn't remember what the point of any of it was.",
    tip: 'I blocked Saturday on my calendar and told everyone I had "a thing". The thing is existing.',
    hugs: 52, resonated: 44, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 9, name: 'mirrorshard', av: 7, avColor: '#a88820',
    time: '1:39 AM', dateLabel: 'April 8', dateISO: '2026-04-08',
    tags: ['Anger'], audience: 'public',
    body: "My manager took credit for my project in front of the whole team today. Smiled the whole time. I had to sit there and say nothing. I'm still shaking three hours later.",
    tip: 'Vented into a notes app. Didn\'t send it to anyone. Just getting it out of my body helped more than I expected.',
    hugs: 41, resonated: 57, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 10, name: 'insomniabird', av: 8, avColor: '#5d8a92',
    time: '3:22 AM', dateLabel: 'April 8', dateISO: '2026-04-08',
    tags: ['Loneliness'], audience: 'public',
    body: "Moved to a new city five months ago. Still eating dinner alone every night. I tell myself it'll get better. Some nights I believe it. Tonight is not one of those nights.",
    tip: 'Started going to the same coffee shop every morning. The barista remembered my order today. Tiny but it meant something.',
    hugs: 76, resonated: 49, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 11, name: 'thinicewalker', av: 9, avColor: '#4a6878',
    time: '11:55 PM', dateLabel: 'April 7', dateISO: '2026-04-07',
    tags: ['Anxiety'], audience: 'public',
    body: "Got an unknown number text and my heart jumped to 140 instantly. It was a pizza coupon. I hate that my body does this. I hate that something that small can derail my whole evening.",
    tip: 'Cold water on my wrists and the back of my neck. It actually slows the heart rate down. Took about 90 seconds.',
    hugs: 29, resonated: 38, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 12, name: 'drifting_leaf', av: 2, avColor: '#3d7a60',
    time: '4:11 AM', dateLabel: 'April 7', dateISO: '2026-04-07',
    tags: ['Lost'], audience: 'public',
    body: "I'm 27 and I genuinely do not know what I'm doing. I quit a job I hated and now I'm terrified I made a mistake. The certainty I felt in that moment is completely gone.",
    tip: 'Wrote a list of every reason I left. Read it again tonight. The reasons are still valid even when fear is loud.',
    hugs: 63, resonated: 72, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 13, name: 'softstarstruck', av: 1, avColor: '#6b5fa0',
    time: '2:05 AM', dateLabel: 'April 6', dateISO: '2026-04-06',
    tags: ['Sadness'], audience: 'public',
    body: "Found an old birthday card from my dad tonight. He's still alive — we just don't talk anymore. That kind of loss is different. A door locked from the inside.",
    tip: '',
    hugs: 55, resonated: 43, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 14, name: 'echomaker', av: 3, avColor: '#d4845a',
    time: '1:17 AM', dateLabel: 'April 6', dateISO: '2026-04-06',
    tags: ['Burnout', 'Anxiety'], audience: 'public',
    body: "I open my laptop and just stare at it now. My hands just won't start. It's not laziness — it feels more like a circuit breaker tripped somewhere.",
    tip: 'Set a timer for 10 minutes. Tell yourself you only have to do it until it rings. I almost always keep going after.',
    hugs: 38, resonated: 51, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 15, name: 'quietnebula', av: 0, avColor: '#253d4e',
    time: '10:44 PM', dateLabel: 'April 5', dateISO: '2026-04-05',
    tags: ['Loneliness'], audience: 'public',
    body: "At a party tonight. Surrounded by people. Came home and felt completely empty. Being around people I don't really know is more lonely than being alone.",
    tip: '',
    hugs: 94, resonated: 88, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 16, name: 'lamplight', av: 1, avColor: '#3d9aa1',
    time: '3:40 AM', dateLabel: 'April 5', dateISO: '2026-04-05',
    tags: ['Anxiety'], audience: 'public',
    body: "Woke up at 3am with my heart racing and no reason I could name.",
    tip: 'The 5-4-3-2-1 method: name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste. Gets you out of your head.',
    hugs: 33, resonated: 29, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 17, name: 'fogwalker', av: 6, avColor: '#b85c5a',
    time: '11:20 PM', dateLabel: 'April 4', dateISO: '2026-04-04',
    tags: ['Burnout'], audience: 'public',
    body: "Third week of feeling like I'm running on fumes.",
    tip: 'Close every single tab. Digital clutter is cognitive weight.',
    hugs: 47, resonated: 38, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 18, name: 'mirrorshard', av: 7, avColor: '#a88820',
    time: '2:15 AM', dateLabel: 'April 4', dateISO: '2026-04-04',
    tags: ['Loneliness'], audience: 'public',
    body: "Another night where I wanted to reach out to someone and couldn't.",
    tip: 'Text one person something you genuinely liked about them recently. Connection always starts tiny.',
    hugs: 61, resonated: 55, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 19, name: 'drifting_leaf', av: 2, avColor: '#3d7a60',
    time: '1:05 AM', dateLabel: 'April 3', dateISO: '2026-04-03',
    tags: ['Sadness'], audience: 'public',
    body: "Some nights the sadness just sits on your chest and you don't even know why.",
    tip: 'Put on a playlist from a year you were happy. Let yourself travel back for a few songs.',
    hugs: 72, resonated: 66, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 20, name: 'unnamed_wind', av: 2, avColor: '#d9706e',
    time: '12:50 AM', dateLabel: 'April 3', dateISO: '2026-04-03',
    tags: ['Anger'], audience: 'public',
    body: "Can't stop replaying the argument in my head on loop.",
    tip: 'Go for a walk around the block. No destination, no phone. Twenty minutes resets something.',
    hugs: 28, resonated: 31, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 21, name: 'thinicewalker', av: 9, avColor: '#4a6878',
    time: '4:02 AM', dateLabel: 'April 2', dateISO: '2026-04-02',
    tags: ['Lost'], audience: 'public',
    body: "Lying awake asking myself what I'm even doing with my life.",
    tip: "Write down three things you're certain about. Even 'I like the smell of rain' counts.",
    hugs: 44, resonated: 58, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 22, name: 'insomniabird', av: 8, avColor: '#5d8a92',
    time: '2:33 AM', dateLabel: 'April 2', dateISO: '2026-04-02',
    tags: ['Anxiety'], audience: 'public',
    body: "My brain keeps manufacturing worst case scenarios at 2am.",
    tip: 'Write the worry down, then write the realistic version next to it. Seeing it on paper makes it smaller.',
    hugs: 39, resonated: 44, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 23, name: 'softstarstruck', av: 1, avColor: '#6b5fa0',
    time: '11:48 PM', dateLabel: 'April 1', dateISO: '2026-04-01',
    tags: ['Burnout'], audience: 'public',
    body: "I keep saying yes to things I don't have capacity for.",
    tip: "Before saying yes, ask: 'Do I want this, or am I just afraid of disappointing someone?'",
    hugs: 53, resonated: 61, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 24, name: 'echomaker', av: 3, avColor: '#d4845a',
    time: '1:22 AM', dateLabel: 'April 1', dateISO: '2026-04-01',
    tags: ['Sadness'], audience: 'public',
    body: "Missing someone who isn't gone, just distant now.",
    tip: "Grieve the version of the relationship that existed. It's real loss even if they're alive.",
    hugs: 81, resonated: 74, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 25, name: 'rainywindow', av: 5, avColor: '#375a6e',
    time: '3:11 AM', dateLabel: 'March 31', dateISO: '2026-03-31',
    tags: ['Anxiety'], audience: 'public',
    body: "Health anxiety spiral again. I know it's irrational. I can't stop.",
    tip: 'Call a friend and describe the spiral out loud. It sounds less apocalyptic when spoken.',
    hugs: 19, resonated: 27, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 26, name: '2amthought', av: 3, avColor: '#4a6878',
    time: '2:44 AM', dateLabel: 'March 30', dateISO: '2026-03-30',
    tags: ['Lost'], audience: 'public',
    body: "Everyone seems to have figured something out that I'm still searching for.",
    tip: "Ask: what would I do if I knew I couldn't fail? Just to hear your own answer.",
    hugs: 67, resonated: 79, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 27, name: 'halfasleep', av: 0, avColor: '#2d7a82',
    time: '2:15 AM', dateLabel: 'April 10', dateISO: '2026-04-10',
    tags: ['Anxiety'], audience: 'public',
    body: "I've checked my work email fourteen times in the last hour. Waiting for a disaster to announce itself.",
    tip: "20-minute Permission Window: phone in another room, set a timer. The world won't end in 20 mins.",
    hugs: 45, resonated: 32, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 28, name: 'sundaylost', av: 4, avColor: '#d4aa2c',
    time: '3:40 AM', dateLabel: 'April 10', dateISO: '2026-04-10',
    tags: ['Lost'], audience: 'public',
    body: "Everyone wrote 'you'll do great things' in my yearbooks. I feel like I've let that version of me down.",
    tip: "Life has seasons. This one might just be for surviving the winter. Ground works even when bare.",
    hugs: 67, resonated: 84, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 29, name: 'fogwalker', av: 6, avColor: '#b85c5a',
    time: '1:55 AM', dateLabel: 'April 11', dateISO: '2026-04-11',
    tags: ['Burnout'], audience: 'public',
    body: "My brain feels like a browser with 50 tabs open and 4 are playing music I can't find.",
    tip: "Brain Dump: write every task and stray thought onto paper until your head feels 'empty'. Then rip it.",
    hugs: 28, resonated: 56, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 30, name: 'mirrorshard', av: 7, avColor: '#a88820',
    time: '4:10 AM', dateLabel: 'April 12', dateISO: '2026-04-12',
    tags: ['Anger'], audience: 'public',
    body: "Tired of being the 'strong one'. Who do I go to when I'm breaking? I feel like a structural beam cracking.",
    tip: "Practice saying 'I don't have capacity for this' to one small thing. The sky won't fall.",
    hugs: 54, resonated: 68, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 31, name: 'softstarstruck', av: 1, avColor: '#6b5fa0',
    time: '2:22 AM', dateLabel: 'April 12', dateISO: '2026-04-12',
    tags: ['Loneliness'], audience: 'public',
    body: "I go to the store just to hear the cashier say 'have a nice day'. It's the only eye contact I get.",
    tip: "Volunteering at a shelter. Cats don't need you to be social, they just need you there. It helps.",
    hugs: 112, resonated: 45, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 32, name: 'quietnebula', av: 0, avColor: '#253d4e',
    time: '11:15 PM', dateLabel: 'April 12', dateISO: '2026-04-12',
    tags: ['Anxiety'], audience: 'public',
    body: "Constant fear that everyone is just pretending to like me and there's a group chat I'm not in.",
    tip: "Fact-check: Do I have evidence, or is this projection? Most are too worried about their own lives.",
    hugs: 39, resonated: 82, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 33, name: 'insomniabird', av: 8, avColor: '#5d8a92',
    time: '3:50 AM', dateLabel: 'April 13', dateISO: '2026-04-13',
    tags: ['Loneliness'], audience: 'public',
    body: "The silence in this apartment is so loud tonight it has a humming sound.",
    tip: "Leave a low-fi radio stream on in the background. It mimics the presence of life without being intrusive.",
    hugs: 42, resonated: 51, _hugged: false, _resonated: false, stickers: []
  },
  {
    id: 34, name: 'the3amcat', av: 2, avColor: '#6b5fa0',
    time: '1:05 AM', dateLabel: 'April 13', dateISO: '2026-04-13',
    tags: ['Sadness'], audience: 'public',
    body: "Cleaning out my room and found a sweater that still smells like the person I lost. Instant breakdown.",
    tip: "Put those items in a 'memory box' rather than a drawer. Choosing when to interact with them helps.",
    hugs: 89, resonated: 77, _hugged: false, _resonated: false, stickers: []
  }
];
/* ─── Avatar palette ─── */
const AVATAR_COLORS = [
  '#253d4e', '#3d9aa1', '#d9706e',
  '#d4aa2c', '#4a6878', '#2d7a82',
  '#b85c5a', '#a88820', '#375a6e',
  '#5d8a92'
];

const AVATAR_SHAPES = ['circle', 'squircle', 'square'];

const ANON_NAMES = [
  'the3amcat','quietnebula','drifting_leaf','lamplight','unnamed_wind',
  'halfasleep','rainywindow','softstarstruck','sundaylost','2amthought',
  'fogwalker','mirrorshard','insomniabird','thinicewalker','echomaker'
];

const STICKERS = [
  '🌙','🌧','✨','🍃','🌫','😶','💤','🌑','🫧','🦋',
  '🌊','🕯','🌿','🥀','☁️','🌒','🐚','🍂','🌌','🩶'
];

/* ─── State ─── */
let posts = (() => {
  try { return JSON.parse(localStorage.getItem('ne2_posts')) || null; } catch(e) { return null; }
})() || SEED_POSTS.map(p => ({...p, stickers: [...(p.stickers||[])]}));

let nextId = posts.reduce((m, p) => Math.max(m, p.id), 0) + 1;

let profile = (() => {
  try { return JSON.parse(localStorage.getItem('ne2_profile')) || null; } catch(e) { return null; }
})() || { name: 'the3amcat', color: '#6b5fa0', shape: 'circle' };

let currentPage = 'feed';
let feedFilterTag = 'all';
let browseFilterTag = 'all';
let selectedMoodTag = 'Anxiety';

// Diary book state
let bookPage = 0; // pair index (0 = pages 1-2, 1 = pages 3-4, …)
let selectedSticker = null;

/* ─── Persistence ─── */
function save() {
  try {
    localStorage.setItem('ne2_posts', JSON.stringify(posts));
    localStorage.setItem('ne2_profile', JSON.stringify(profile));
  } catch(e) {}
}

/* ════════════════════ NAVIGATION ════════════════════ */
function goTo(page, linkEl) {
  if (linkEl) {
    document.querySelectorAll('.nav-item').forEach(a => a.classList.remove('active'));
    linkEl.classList.add('active');
  }
  document.querySelectorAll('.page').forEach(p => p.classList.remove('visible'));
  document.getElementById('page-' + page).classList.add('visible');

  document.getElementById('topbar-title').textContent = '';
  currentPage = page;
  closeSidebar();

  // Render on demand
  if (page === 'feed')    renderFeed();
  if (page === 'browse')  renderBrowse();
  if (page === 'profile') renderProfile();
  if (page === 'kit')     renderKit();
  if (page === 'compose') initComposeSections();
  if (page === 'diary')   renderDiary();
}

function toggleSidebar() {
  const sb = document.getElementById('sidebar');
  const ov = document.getElementById('overlay');
  const star = document.getElementById('star-toggle');
  const open = sb.classList.toggle('open');
  ov.classList.toggle('hidden', !open);
  if (star) star.classList.toggle('open', open);
  document.body.classList.toggle('sidebar-open', open);
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('overlay').classList.add('hidden');
  const star = document.getElementById('star-toggle');
  if (star) star.classList.remove('open');
  document.body.classList.remove('sidebar-open');
}

/* ════════════════════ FEED ════════════════════ */
function feedFilter(tag, btn) {
  feedFilterTag = tag;
  document.querySelectorAll('#feed-chips .chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  renderFeed();
}

function renderFeed() {
  let list = posts.filter(p => p.audience === 'public');
  if (feedFilterTag !== 'all') list = list.filter(p => p.tags.includes(feedFilterTag));
  // Inject online badge above the stream
  const badge = document.getElementById('feed-online-badge');
  if (badge) {
    badge.innerHTML = `<span class="blink-dot"></span><span id="feed-online-count">${baseOnline} drifting tonight</span>`;
  }
  renderStream('feed-stream', [...list].reverse());
}

/* ════════════════════ BROWSE ════════════════════ */
function browseFilter() {
  renderBrowse();
}

function renderBrowse() {
  // Build tag cloud
  const tagCount = {};
  posts.filter(p => p.audience === 'public').forEach(p =>
    p.tags.forEach(t => { tagCount[t] = (tagCount[t] || 0) + 1; })
  );
  const cloud = document.getElementById('tag-cloud');
  cloud.innerHTML = Object.entries(tagCount).map(([t, c]) =>
    `<button class="tcloud-tag ${browseFilterTag===t?'active':''}" onclick="setBrowseTag('${t}',this)">#${t} <span style="opacity:0.5">${c}</span></button>`
  ).join('');

  const q = (document.getElementById('browse-search').value || '').toLowerCase();
  let list = posts.filter(p => p.audience === 'public');
  if (browseFilterTag !== 'all') list = list.filter(p => p.tags.includes(browseFilterTag));
  if (q) list = list.filter(p =>
    p.body.toLowerCase().includes(q) ||
    p.tags.some(t => t.toLowerCase().includes(q)) ||
    (p.tip && p.tip.toLowerCase().includes(q))
  );
  renderStream('browse-stream', [...list].reverse());
}

function setBrowseTag(tag, btn) {
  browseFilterTag = browseFilterTag === tag ? 'all' : tag;
  renderBrowse();
}

/* ════════════════════ POST CARD RENDERER ════════════════════ */
function renderStream(elId, list) {
  const el = document.getElementById(elId);
  if (!list.length) {
    el.innerHTML = `<div class="empty-state"><span class="empty-glyph">◌</span><p>Nothing here yet.</p></div>`;
    return;
  }
  el.innerHTML = list.map(p => postCardHtml(p)).join('');
}

function avatarHtml(p, size = 48) {
  const color = p.avColor || AVATAR_COLORS[p.av % AVATAR_COLORS.length];
  const initials = p.name.slice(0, 2);
  return `<div class="p-avatar" style="background:${color};width:${size}px;height:${size}px;"></div>`;
}

function postCardHtml(p) {
  const tags = p.tags.map(t => `<span class="ptag tag-${t}">#${t}</span>`).join('');
  const imgHtml = p.image
    ? `<button class="see-more-btn" onclick="openKitImg(event,'${p.image}')">📷 See photo</button>`
    : '';
  const tipBlock = p.tip
    ? `<div class="tip-box"><div class="tip-box-label">Kit</div><div class="tip-box-text">${esc(p.tip)}</div>${imgHtml}</div>`
    : '';
  const hCls = p._hugged    ? 'pact hugged'    : 'pact';
  const rCls = p._resonated ? 'pact resonated' : 'pact';
  const color = p.avColor || AVATAR_COLORS[p.av % AVATAR_COLORS.length];

  return `<div class="post-card" id="pc-${p.id}">
    <div class="p-avatar" style="background:${color}"></div>
    <div class="post-content">
      <div class="post-meta">
        <span class="p-author">@${esc(p.name)}</span>
        <span class="p-time">${esc(p.dateLabel)} · ${esc(p.time)}</span>
      </div>
      <div class="post-body">${esc(p.body)}</div>
      ${tags ? `<div class="post-tags">${tags}</div>` : ''}
      ${tipBlock}
      <div class="post-actions">
        <button class="${hCls}" onclick="hug(${p.id})">🫂 Hug ${p.hugs}</button>
        <button class="${rCls}" onclick="resonate(${p.id})">✦ Me too ${p.resonated}</button>
      </div>
    </div>
  </div>`;
}

function hug(id) {
  const p = posts.find(x => x.id === id);
  if (!p) return;
  if (p._hugged) { toast('Already sent a hug 🫂'); return; }
  p._hugged = true; p.hugs++; save();
  refreshCurrentPage();
  toast('Hug sent 🫂');
}
function resonate(id) {
  const p = posts.find(x => x.id === id);
  if (!p) return;
  if (p._resonated) { toast('Already resonated ✦'); return; }
  p._resonated = true; p.resonated++; save();
  refreshCurrentPage();
  toast('✦ You are not alone');
}

function refreshCurrentPage() {
  if (currentPage === 'feed')    renderFeed();
  if (currentPage === 'browse')  renderBrowse();
  if (currentPage === 'profile') renderProfile();
}

/* ════════════════════ COMPOSE ════════════════════ */
function pickTag(btn) {
  document.querySelectorAll('#compose-etags .etag').forEach(e => e.classList.remove('selected'));
  btn.classList.add('selected');
  selectedMoodTag = btn.dataset.v;
}

function submitPost() {
  const body = document.getElementById('c-body').value.trim();
  const tip  = document.getElementById('c-tip').value.trim();
  const audience = document.querySelector('input[name=audience]:checked')?.value || 'public';

  if (!body && !tip) { toast('Write something — even one line.'); return; }

  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  const dateLabel = now.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
  const dateISO = now.toISOString().slice(0, 10);

  const newPost = {
    id: nextId++,
    name: profile.name,
    av: 0,
    avColor: profile.color,
    time: timeStr,
    dateLabel,
    dateISO,
    tags: [selectedMoodTag],
    audience,
    body, tip,
    image: tipImageData || null,
    hugs: 0, resonated: 0,
    _hugged: false, _resonated: false,
    stickers: []
  };

  posts.push(newPost);
  save();

  document.getElementById('c-body').value = '';
  document.getElementById('c-tip').value  = '';
  tipImageData = null;
  const preview = document.getElementById('tip-img-preview');
  if (preview) preview.innerHTML = '';

  toast('🕊 Released into the night.');

  // Navigate to feed or diary
  if (audience === 'diary') {
    goTo('diary', document.querySelector('[data-page=diary]'));
  } else {
    goTo('feed', document.querySelector('[data-page=feed]'));
  }
}

/* ════════════════════ DIARY ════════════════════ */
let diaryView = 'timeline';

function setDiaryView(v) {
  diaryView = v;
  document.getElementById('dvt-timeline').classList.toggle('active', v === 'timeline');
  document.getElementById('dvt-book').classList.toggle('active', v === 'book');
  document.getElementById('diary-timeline').classList.toggle('hidden', v !== 'timeline');
  document.getElementById('diary-book').classList.toggle('hidden', v !== 'book');
  renderDiary();
}

function renderDiary() {
  if (diaryView === 'timeline') renderDiaryTimeline();
  else renderDiaryBook();
}

/* ── Timeline view ── */
function renderDiaryTimeline() {
  const myPosts = posts.filter(p => p.name === profile.name || p.audience === 'diary');
  const empty = document.getElementById('diary-tl-empty');
  const stream = document.getElementById('diary-tl-stream');

  if (!myPosts.length) {
    empty.classList.remove('hidden');
    stream.innerHTML = '';
    return;
  }
  empty.classList.add('hidden');

  // Group by date
  const groups = {};
  [...myPosts].sort((a, b) => a.dateISO < b.dateISO ? 1 : -1).forEach(p => {
    if (!groups[p.dateLabel]) groups[p.dateLabel] = [];
    groups[p.dateLabel].push(p);
  });

  stream.innerHTML = Object.entries(groups).map(([date, entries]) => `
    <div class="tl-group">
      <div class="tl-date-label">${date}</div>
      ${entries.map(p => `
        <div class="tl-entry-wrap">
          <div class="tl-entry">
            <div class="tl-entry-time">
              <span class="tl-dot"></span>${p.time}
            </div>
            <div class="tl-entry-body">${esc(p.body)}</div>
            ${p.stickers.length ? `<div class="tl-entry-stickers">${p.stickers.join('')}</div>` : ''}
            ${p.tip ? `<div class="tip-box" style="margin-top:12px"><div class="tip-box-label">Kit</div><div class="tip-box-text">${esc(p.tip)}</div></div>` : ''}
          </div>
          ${p.tags.length ? `<div class="tl-entry-tags">${p.tags.map(t=>`<span class="tl-tag tag-${t}">#${t}</span>`).join('')}</div>` : ''}
        </div>
      `).join('')}
    </div>
  `).join('');
}

/* ── Book view ── */
let bookEntries = [];

function renderDiaryBook() {
  const myPosts = posts.filter(p => p.name === profile.name || p.audience === 'diary');
  bookEntries = [...myPosts].sort((a, b) => a.dateISO > b.dateISO ? 1 : -1);

  // Build sticker shelf
  const shelf = document.getElementById('sticker-shelf');
  shelf.innerHTML = STICKERS.map(s =>
    `<button class="sticker-btn ${selectedSticker===s?'selected':''}" onclick="pickSticker('${s}',this)">${s}</button>`
  ).join('');

  renderBookSpread();
}

function renderBookSpread() {
  const total = bookEntries.length;
  const totalPairs = Math.max(1, Math.ceil(total / 2));
  bookPage = Math.max(0, Math.min(bookPage, totalPairs - 1));

  const leftIdx  = bookPage * 2;
  const rightIdx = bookPage * 2 + 1;
  const leftEntry  = bookEntries[leftIdx]  || null;
  const rightEntry = bookEntries[rightIdx] || null;

  function entryHtml(entry) {
    if (!entry) return '';
    const tags = entry.tags.map(t => `<span class="diary-entry-tag tag-${t}">#${t}</span>`).join('');
    const tip = entry.tip ? `<div class="diary-entry-tip">↳ ${esc(entry.tip)}</div>` : '';
    return `<div class="diary-page-entry">
      <div style="margin-bottom:6px">${tags}</div>
      <div class="diary-entry-body">${esc(entry.body)}</div>
      ${tip}
    </div>`;
  }

  // Left page
  document.getElementById('left-date').textContent = leftEntry ? leftEntry.dateLabel : '';
  document.getElementById('left-content').innerHTML = leftEntry ? entryHtml(leftEntry) : '';

  // Right page
  document.getElementById('right-date').textContent = rightEntry ? rightEntry.dateLabel : '';
  document.getElementById('right-content').innerHTML = rightEntry ? entryHtml(rightEntry) : '';

  // Place stickers from data
  renderPageStickers('left-stickers',  leftEntry);
  renderPageStickers('right-stickers', rightEntry);

  // Counter
  document.getElementById('book-counter').textContent = `${bookPage + 1} / ${totalPairs}`;
  document.getElementById('bnav-prev').disabled = bookPage === 0;
  document.getElementById('bnav-next').disabled = bookPage >= totalPairs - 1;

  // Click to place sticker
  attachStickerClick('book-page-left',  leftIdx);
  attachStickerClick('book-page-right', rightIdx);
}

function renderPageStickers(layerId, entry) {
  const layer = document.getElementById(layerId);
  if (!layer) return;
  layer.innerHTML = '';
  if (!entry || !entry.placedStickers || !entry.placedStickers.length) return;

  // work on a live reference so mutations stick
  entry.placedStickers.forEach((s, idx) => {
    const el = document.createElement('span');
    el.className = 'placed-sticker';
    el.textContent = s.emoji;
    el.style.left = s.x + 'px';
    el.style.top  = s.y + 'px';
    el.title = 'Drag · Double-tap to delete';

    // ── drag to move ──
    el.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      e.stopPropagation();
      e.preventDefault();
      const layerRect = layer.getBoundingClientRect();
      const startX = e.clientX - layerRect.left - s.x;
      const startY = e.clientY - layerRect.top  - s.y;
      el.style.cursor = 'grabbing';
      el.style.zIndex = 10;

      const onMove = (ev) => {
        const nx = ev.clientX - layerRect.left - startX;
        const ny = ev.clientY - layerRect.top  - startY;
        el.style.left = nx + 'px';
        el.style.top  = ny + 'px';
        s.x = nx; s.y = ny;
      };
      const onUp = () => {
        el.style.cursor = 'grab';
        el.style.zIndex = '';
        save();
        document.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseup', onUp);
      };
      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup', onUp);
    });

    // ── double-click to delete ──
    el.addEventListener('dblclick', (e) => {
      e.stopPropagation();
      e.preventDefault();
      // find current index (may have shifted)
      const i = entry.placedStickers.indexOf(s);
      if (i !== -1) entry.placedStickers.splice(i, 1);
      save();
      renderPageStickers(layerId, entry);
    });

    layer.appendChild(el);
  });
}

function attachStickerClick(pageId, entryIdx) {
  const page = document.getElementById(pageId);
  if (!page) return;
  // Use a data attribute to avoid duplicate listeners
  if (page._stickerHandler) {
    page.removeEventListener('click', page._stickerHandler);
  }
  page._stickerHandler = (e) => {
    // ignore clicks on the sticker itself
    if (e.target.classList.contains('placed-sticker')) return;
    if (!selectedSticker) return;
    const entry = bookEntries[entryIdx];
    if (!entry) return;
    const rect = page.getBoundingClientRect();
    const x = e.clientX - rect.left - 16;
    const y = e.clientY - rect.top  - 16;
    if (!entry.placedStickers) entry.placedStickers = [];
    entry.placedStickers.push({ emoji: selectedSticker, x, y });
    if (!entry.stickers.includes(selectedSticker)) entry.stickers.push(selectedSticker);
    save();
    renderPageStickers('left-stickers',  bookEntries[bookPage * 2]);
    renderPageStickers('right-stickers', bookEntries[bookPage * 2 + 1]);
  };
  page.addEventListener('click', page._stickerHandler);
}

function pickSticker(s, btn) {
  selectedSticker = selectedSticker === s ? null : s;
  document.querySelectorAll('.sticker-btn').forEach(b => b.classList.remove('selected'));
  if (selectedSticker) btn.classList.add('selected');
  if (selectedSticker) toast('Click anywhere on a page to place it ✦');
}

function bookPrev() { bookPage--; renderBookSpread(); }
function bookNext() { bookPage++; renderBookSpread(); }

/* ════════════════════ PROFILE ════════════════════ */
function renderProfile() {
  applyProfileAvatar();

  document.getElementById('profile-name').textContent   = profile.name;
  document.getElementById('profile-handle').textContent = '@' + profile.name;

  // Stats
  const myPosts = posts.filter(p => p.name === profile.name);
  const postedKits = myPosts.filter(p => p.tip);
  document.getElementById('ps-echoes').textContent = myPosts.length;
  document.getElementById('ps-hugs').textContent   = posts.reduce((s, p) => s + (p._hugged ? 1 : 0), 0);
  document.getElementById('ps-kits').textContent   = postedKits.length;

  // Color swatches
  const row = document.getElementById('color-swatches');
  if (row) {
    row.innerHTML = AVATAR_COLORS.map(c =>
      `<div class="color-swatch ${profile.color===c?'active':''}" style="background:${c}" onclick="pickColor('${c}',this)"></div>`
    ).join('');
  }

  // Saved kits list
  renderSavedKits();
}

function renderSavedKits() {
  const el = document.getElementById('saved-kits-list');
  if (!el) return;
  const saved = posts.filter(p => p._saved && p.tip);
  if (!saved.length) {
    el.innerHTML = `<div class="empty-state"><span class="empty-glyph">🔖</span><p>No saved kits yet.<br/>Bookmark tips from the Kit page.</p></div>`;
    return;
  }

  // Group by date
  const groups = {};
  [...saved].sort((a,b) => a.dateISO < b.dateISO ? 1 : -1).forEach(p => {
    if (!groups[p.dateLabel]) groups[p.dateLabel] = [];
    groups[p.dateLabel].push(p);
  });

  const tagColor = {
    Anxiety:'#9a8fd0', Loneliness:'#4aadaf', Burnout:'#c9a86c',
    Sadness:'#d9706e', Anger:'#d4845a', Lost:'#7a9ab0'
  };

  el.innerHTML = `<div class="saved-kits-card">` +
    Object.entries(groups).map(([date, entries]) =>
      entries.map(p => {
        const imgHtml = p.image
          ? `<button class="see-more-btn" onclick="openKitImg(event,'${p.image}')">📷 See photo</button>`
          : '';
        return `<div class="saved-kit-entry">
          <div class="saved-kit-header">
            <span class="saved-kit-date">${date}</span>
            <span class="saved-kit-tag tag-${p.tags[0]||'Loneliness'}">#${esc(p.tags[0]||'General')}</span>
          </div>
          <div class="saved-kit-tip">${esc(p.tip)}</div>
          ${imgHtml}
        </div>`;
      }).join('')
    ).join('') +
  `</div>`;
}

function applyProfileAvatar() {
  document.querySelectorAll('.profile-avatar, #mini-avatar').forEach(el => {
    el.style.background = profile.color;
    el.style.borderRadius = '50%';
  });
}

// openAvatarPicker removed — color swatches always visible in profile card

function pickColor(color, el) {
  profile.color = color;
  document.querySelectorAll('.color-swatch').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  save(); applyProfileAvatar();
}

// pickShape removed

function editName() {
  const n = prompt('Choose your name:', profile.name);
  if (n && n.trim()) {
    profile.name = n.trim().replace(/\s+/g, '_').toLowerCase();
    save(); renderProfile();
    document.getElementById('sb-online') // no-op, just refresh
    toast('Name updated ✦');
  }
}

/* ════════════════════ IMAGE OVERLAY ════════════════════ */
function openKitImg(e, src) {
  e.stopPropagation();
  const overlay = document.createElement('div');
  overlay.className = 'kit-img-overlay';
  overlay.innerHTML = `
    <button class="kit-img-close" onclick="this.parentNode.remove()">✕</button>
    <img src="${src}" alt="Kit photo"/>
  `;
  overlay.addEventListener('click', (ev) => { if (ev.target === overlay) overlay.remove(); });
  document.body.appendChild(overlay);
}

/* ════════════════════ SURVIVAL KIT ════════════════════ */
function kitSearchFilter() {
  renderKit();
}

function renderKit() {
  const q = ((document.getElementById('kit-search') || {}).value || '').toLowerCase();
  let tips = posts.filter(p => p.tip && p.audience === 'public');
  if (q) tips = tips.filter(p =>
    p.tip.toLowerCase().includes(q) ||
    p.tags.some(t => t.toLowerCase().includes(q)) ||
    p.name.toLowerCase().includes(q)
  );
  const el = document.getElementById('kit-grid');
  if (!tips.length) {
    el.innerHTML = `<div class="empty-state kit-empty"><span class="empty-glyph">❋</span><p>No tips yet. Share one when you post.</p></div>`;
    return;
  }
  el.innerHTML = [...tips].reverse().map(p => {
    const saved = p._saved || false;
    const imgHtml = p.image
      ? `<button class="see-more-btn" onclick="openKitImg(event,'${p.image}')">📷 See photo</button>`
      : '';
    return `<div class="kit-card" id="kc-${p.id}">
      <div class="kit-card-header">
        <span class="kit-card-tag tag-${p.tags[0] || 'Loneliness'}">#${esc(p.tags[0] || 'General')}</span>
        <button class="kit-bookmark ${saved?'saved':''}" onclick="toggleKitSave(${p.id})" title="${saved?'Unsave':'Save'}">
          ${saved
            ? `<svg viewBox="0 0 16 20" fill="currentColor"><path d="M2 0h12a2 2 0 0 1 2 2v18l-8-4-8 4V2A2 2 0 0 1 2 0z"/></svg>`
            : `<svg viewBox="0 0 16 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 0h12a2 2 0 0 1 2 2v18l-8-4-8 4V2A2 2 0 0 1 2 0z"/></svg>`
          }
        </button>
      </div>
      <div class="kit-card-tip">${esc(p.tip)}</div>
      ${imgHtml}
      <div class="kit-card-author">—@${esc(p.name)}</div>
    </div>`;
  }).join('');
}

function toggleKitSave(id) {
  const p = posts.find(x => x.id === id);
  if (!p) return;
  p._saved = !p._saved;
  save();
  renderKit();
  toast(p._saved ? '🔖 Saved to Kit' : 'Removed from saved');
}

/* ════════════════════ TOAST ════════════════════ */
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2800);
}

/* ════════════════════ UTILS ════════════════════ */
function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ════════════════════ AMBIENT ════════════════════ */
let baseOnline = 247;
setInterval(() => {
  baseOnline += Math.floor(Math.random() * 5) - 2;
  baseOnline = Math.max(210, Math.min(340, baseOnline));
  const txt = baseOnline + ' drifting tonight';
  document.getElementById('sb-online').textContent = txt;
  const fc = document.getElementById('feed-online-count');
  if (fc) fc.textContent = txt;
}, 9000);


/* ════ COMPOSE UI ════ */
// Track which sections are open
let sectionOpen = { body: true, tip: false };
let tipImageData = null;

function handleTipImageUpload(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    tipImageData = e.target.result;
    const preview = document.getElementById('tip-img-preview');
    if (preview) {
      preview.innerHTML = `<img src="${tipImageData}" alt="preview"/>
        <button class="img-upload-remove" onclick="removeTipImage()">✕</button>
        <span style="font-size:12px;color:var(--muted)">Photo attached</span>`;
    }
  };
  reader.readAsDataURL(file);
}

function removeTipImage() {
  tipImageData = null;
  const preview = document.getElementById('tip-img-preview');
  if (preview) preview.innerHTML = '';
  const fileInput = document.getElementById('tip-img-input');
  if (fileInput) fileInput.value = '';
}

function toggleSection(key) {
  sectionOpen[key] = !sectionOpen[key];
  const sec = document.getElementById('section-' + key);
  const dot = document.getElementById('dot-' + key);
  if (sectionOpen[key]) {
    sec.classList.add('open');
    dot.classList.remove('dot-muted');
    dot.classList.add('dot-rose');
  } else {
    sec.classList.remove('open');
    dot.classList.remove('dot-rose');
    dot.classList.add('dot-muted');
  }
}

function updateCount(textareaId, countId, max) {
  const len = document.getElementById(textareaId).value.length;
  document.getElementById(countId).textContent = len + '/' + max;
}

function updatePostTo() {
  // visual feedback handled by CSS :checked selector
}

function initComposeSections() {
  // Open "What Happened" by default, keep "Coping Tip" collapsed
  const bodySection = document.getElementById('section-body');
  if (bodySection) bodySection.classList.add('open');
  sectionOpen = { body: true, tip: false };
}

/* ════════════════════ INIT ════════════════════ */
(function init() {
  applyProfileAvatar();
  renderFeed();
  renderKit();
  initComposeSections();

  // Pre-render sticker shelf for diary
  const shelf = document.getElementById('sticker-shelf');
  if (shelf) {
    shelf.innerHTML = STICKERS.map(s =>
      `<button class="sticker-btn" onclick="pickSticker('${s}',this)">${s}</button>`
    ).join('');
  }
})();
function feedSearchFilter() {
  const q = (document.getElementById('feed-search').value || '').toLowerCase();
  let list = posts.filter(p => p.audience === 'public');
  if (feedFilterTag !== 'all') list = list.filter(p => p.tags.includes(feedFilterTag));
  if (q) list = list.filter(p =>
    p.body.toLowerCase().includes(q) ||
    p.tags.some(t => t.toLowerCase().includes(q)) ||
    (p.tip && p.tip.toLowerCase().includes(q))
  );
  renderStream('feed-stream', [...list].reverse());
}