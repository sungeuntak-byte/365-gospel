'use strict';
/* 365 복음 묵상 — 2차 앱 (개인용·배포용 공통 코드, 데이터만 다름) */
const VERSION = '0.9.52';
const APPNAME = '365 복음 묵상';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const icon = (id, cls = 'i') => `<svg class="${cls}"><use href="#i-${id}"/></svg>`;
const WD = ['일', '월', '화', '수', '목', '금', '토'];
const HL = ['#fbeaa5', '#dcedc8', '#f8d7dc', '#e4dcf3', '#fbe0c8', '#d6e6f5'];
const HL_NAME = ['노랑', '연두', '분홍', '연보라', '연주황', '연파랑'];
const UL = ['#c0504d', '#3f6fb0', '#4f8a4a', '#7d5ba6'];
const AI = {
  claude: { name: 'Claude', url: 'https://claude.ai/new?q=' },
  chatgpt: { name: 'ChatGPT', url: 'https://chatgpt.com/?q=' },
  gemini: { name: 'Gemini', url: 'https://gemini.google.com/app' },
};
const TRIG_TC = '위 구절을 번역 비교 작업 지침대로 검토한 결과를 알려줘';
const TRIG_TC_PART = q => `위 구절에서 “${q}” 부분을 번역 비교 작업 지침대로 검토한 결과를 알려줘`;
const TRIG_BCS = '위 본문의 배경과 문맥을 배경·문맥 파악 작업 지침대로 알아본 결과를 알려줘';
const NEWYEAR = '새해에도 말씀 안에서 믿음과 소망과 사랑으로 살아내기를!';
const TRIG_QA = '아래 질문에 말씀 Q&A 작업 지침대로 답해줘.';
const TRIG_QA_PART = q => `위 구절 중 “${q}”에 대한 아래 질문에 말씀 Q&A 작업 지침대로 답해줘.`;
const CATS0 = ['신학·교리', '영적 성장', '성도의 교제', '양육·교육', '전도·선교'];
const NOTIFY_TITLE = '오늘의 복음 묵상';
// 바깥 성경 사이트 (영어 책 이름은 USFM 코드 기준)
const EN = { GEN: 'Genesis', EXO: 'Exodus', LEV: 'Leviticus', NUM: 'Numbers', DEU: 'Deuteronomy', JOS: 'Joshua', JDG: 'Judges', RUT: 'Ruth', '1SA': '1 Samuel', '2SA': '2 Samuel', '1KI': '1 Kings', '2KI': '2 Kings', '1CH': '1 Chronicles', '2CH': '2 Chronicles', EZR: 'Ezra', NEH: 'Nehemiah', EST: 'Esther', JOB: 'Job', PSA: 'Psalms', PRO: 'Proverbs', ECC: 'Ecclesiastes', SNG: 'Song of Songs', ISA: 'Isaiah', JER: 'Jeremiah', LAM: 'Lamentations', EZK: 'Ezekiel', DAN: 'Daniel', HOS: 'Hosea', JOL: 'Joel', AMO: 'Amos', OBA: 'Obadiah', JON: 'Jonah', MIC: 'Micah', NAM: 'Nahum', HAB: 'Habakkuk', ZEP: 'Zephaniah', HAG: 'Haggai', ZEC: 'Zechariah', MAL: 'Malachi', MAT: 'Matthew', MRK: 'Mark', LUK: 'Luke', JHN: 'John', ACT: 'Acts', ROM: 'Romans', '1CO': '1 Corinthians', '2CO': '2 Corinthians', GAL: 'Galatians', EPH: 'Ephesians', PHP: 'Philippians', COL: 'Colossians', '1TH': '1 Thessalonians', '2TH': '2 Thessalonians', '1TI': '1 Timothy', '2TI': '2 Timothy', TIT: 'Titus', PHM: 'Philemon', HEB: 'Hebrews', JAS: 'James', '1PE': '1 Peter', '2PE': '2 Peter', '1JN': '1 John', '2JN': '2 John', '3JN': '3 John', JUD: 'Jude', REV: 'Revelation' };
const enRef = p => `${EN[p.code] || p.code} ${p.ch}:${p.vs}-${p.ve}`;
const yv = (id, ab) => (p, v1, v2) => { const a = v1 || p.vs, b = v2 || (v1 ? v1 : p.ve); return `https://www.bible.com/bible/${id}/${p.code}.${p.ch}${p.whole && !v1 ? '' : '.' + a + (b !== a ? '-' + b : '')}.${ab}`; };
const EXT = { krv: { name: '개역한글', url: yv(88, 'KRV') }, esv: { name: 'ESV', url: yv(59, 'ESV') }, saenew: { name: '새번역', url: yv(142, 'RNKSV') }, amp: { name: 'AMP', url: yv(1588, 'AMP') } };
const BOOKS = Object.keys(EN);
// 주제·소주제 줄바꿈 (사용자 확정 2026-11-27): 한 줄에 들어가면 그대로, 넘치면 나눈 자리에서
const TBR = {"t3": ["지혜를 얻어 생명을 얻고", "명철의 길로 행하라"], "t1-s1": ["사랑하는 것으로도 만족함 없이", "해 아래서 하는 모든 수고가", "무엇이 유익한지 묻는 인생"], "t1-s3": ["심령을 감찰하시는 창조주를", "기억하고 경외하라"], "t1-s4": ["누구든지 목마르거든", "여호와께 나아가 귀를 기울이고 들으라"], "t2-s2": ["하나님을 버린 채 스스로를 지혜롭게 여기지만", "우준할 뿐인 인생"], "t2-s5": ["마음이 교만하고 목이 곧으며", "악을 도모하는 인생"], "t2-s7": ["한번 죽는 것은 사람에게 정하신 것이요", "그 후에는 심판이 있으리니"], "t3-s1": ["평생에 옆에 두고 주야로 묵상하며 즐거이 연구해야 할", "살았고 운동력이 있으며 정미한 하나님의 말씀"], "t3-s2": ["생명의 경계를 듣는 귀가 있는 지혜로운 자", "vs. 자기 의사를 드러내기만 기뻐하는 미련한 자"], "t3-s3": ["입술을 제어하는 지혜로운 사람", "vs. 언어에 조급한 미련한 사람"], "t3-s5": ["게으른 자는", "마음으로 원하여도 얻지 못하나니"], "t3-s6": ["남편은 아내를", "자기 몸과 같이 사랑하며 귀하게 여기고", "아내는 머리가 된 남편에게 순복해야"], "t3-s7": ["부모에 대한 자녀의 순종도,", "부모의 자녀 양육도 모두 주 안에서"], "t4-s2": ["악을 미워하고 선을 사랑하며", "공의를 세우는 삶을 기뻐하시는 하나님"], "t4-s4": ["목마르고 주린 영혼의 부르짖음에", "귀 기울이시는 하나님"], "t4-s5": ["질투로도 분노하시고 공의로도 분노하시며", "인애를 크게 품기도 하시는 하나님"], "t5-s1": ["말씀이 육신이 되어 빛으로 이 세상에 오셔서", "고난을 받고 자기의 영광에 들어가신", "예수 그리스도"], "t5-s2": ["큰 무리를 보시고 불쌍히 여기셔서", "다 배불리 먹이신 생명의 떡 그리스도 예수"], "t5-s3": ["죄를 사하는 권세를 갖고 계신", "그리스도 예수"], "t5-s4": ["시몬 베드로의 믿음이 떨어지지 않기를", "기도하신 그리스도 예수"], "t6-s2": ["잃어진 자들에게 구원의 옷을 입혀주시는", "삼위 하나님"], "t6-s3": ["친히 나무에 달려 그 몸으로 우리 죄를 담당하신", "예수 그리스도"], "t6-s4": ["자기 피로 영원한 속죄를 이루신", "그리스도 예수"], "t6-s6": ["그 이름을 믿는 자들에게는", "자녀가 되는 권세를 주시는 하나님"], "t6-s7": ["아무 피조물이라도", "우리를 우리 주 그리스도 예수 안에 있는", "하나님의 사랑에서 끊을 수 없으리라"], "t7-s1": ["복음에 합당하게 생활하는 가운데", "복음을 위하여 수고하며", "복음과 함께 고난을 받으라"], "t7-s2": ["그리스도를 주로 삼아", "대답할 말을 온유와 두려움으로 항상 예비하며", "담대히 하나님 나라를 전파하는 삶을 살라"], "t7-s3": ["진리의 말씀을 옳게 분변하면서", "하나님이 기뻐하시는 선하고 온전한 뜻을", "분별하며 살라"], "t7-s4": ["하늘에 영원한 집이 예비되어 있으니", "너희를 위하여 보물을 하늘에 쌓아두라"], "t7-s6": ["옛 사람을 벗고 새 사람을 입어", "빛의 자녀로서 그리스도의 형상을 이루라"], "t7-s7": ["서로 인자하게 불쌍히 여기고 용서하며", "마음으로 뜨겁게 사랑하라"], "t7-s8": ["하나님의 날이 임하기를 바라보고", "간절히 사모하라"]};
const brkT = (id, t) => TBR[id] ? TBR[id].map(x => `<span class="tseg">${esc(x)}</span>`).join(' ') : esc(t);
const RNG = s => String(s).replace(/[–-](?=\d)/g, '~');
const INTRO = ['나의 복음과 예수 그리스도를 전파함은', '영세 전부터 감추어졌다가 이제는 나타내신 바 되었으며', '영원하신 하나님의 명을 따라 선지자들의 글로 말미암아', '모든 민족이 믿어 순종하게 하시려고 알게 하신 바', '그 신비의 계시를 따라 된 것이니', '이 복음으로', '너희를 능히 견고하게 하실 지혜로우신 하나님께', '예수 그리스도로 말미암아', '영광이 세세무궁하도록 있을지어다', '아멘'];
const FONTS = [['serif', '명조'], ['serif-light', '가는 명조'], ['sans-kr', '고딕'], ['sans-light', '가는 고딕'], ['sys', '기본 글꼴']];
const THEMES = [['calm', '진중하게'], ['clear', '싱그럽게'], ['bright', '차분하게']];
const THEME_COLOR = { calm: '#192c46', clear: '#2c6f6b', bright: '#f3ece1' };
const UI_STEPS = [['xs', '아주 작게', .86], ['small', '작게', .93], ['normal', '보통', 1], ['large', '크게', 1.14], ['xlarge', '아주 크게', 1.3]];
const FS_STEPS = [16, 18, 20, 22, 25];
const LH_STEPS = [['좁게', 1.7], ['보통', 1.9], ['넓게', 2.15]];
const PADS = [['narrow', '좁게', 12], ['normal', '보통', 18], ['wide', '넓게', 26]];

let D = { st: null, days: {}, order: {}, topics: {}, subs: {}, text: {}, memos: [], memoAt: {}, guides: {}, edition: 'public', books: {}, krv: null, krvOK: false };
let ST;            // 저장되는 상태 (진도·표시·설정)
let UM = [];       // 사용자가 쓴 메모
let MO = {};       // 기본 메모에 사용자가 입힌 서식 (id → html)
let KEY;           // 저장소 키 (판별)

/* ---------- 저장 (IndexedDB, 안 되면 localStorage) ---------- */
let DB = null;
function idbOpen() {
  return new Promise(res => {
    if (!window.indexedDB) return res(null);
    const r = indexedDB.open(KEY, 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => res(r.result); r.onerror = () => res(null);
  });
}
function idbGet(k) { return new Promise(res => { if (!DB) return res(undefined); const t = DB.transaction('kv').objectStore('kv').get(k); t.onsuccess = () => res(t.result); t.onerror = () => res(undefined); }); }
function idbSet(k, v) { return new Promise(res => { if (!DB) return res(false); const tx = DB.transaction('kv', 'readwrite'); tx.objectStore('kv').put(v, k); tx.oncomplete = () => res(true); tx.onerror = () => res(false); }); }
function defaults() {
  return {
    v: 1,
    set: { vol: 1, ai: 'claude', fs: 18, lh: 1.9, mode: 'page', mmode: 'scroll', font: 'serif', newYear: true, setupDone: false, year: new Date().getFullYear(), home: 'date', notifyTime: '06:00', intro: true, theme: 'calm', ui: 2, uiv: 2, pad: 1 },
    prog: { 1: { read: {}, hist: [] }, 2: { read: {}, hist: [] }, 3: { read: {}, hist: [] } },
    cnt: {}, recent: null, marks: [], bm: [], leap: null, lastBackup: null, tips: {},
    dy: {}, dyv: 2, cats: [], mcat: {}, guideSaved: {}, seenVer: '', fread: {}, mind: {}, foldPick: 'det', pm: null,
    ux: {}, // 사용자가 직접 넣는 「더 깊고 넓게 읽기」(3-2단계): { 날id: [{ k: 'u1', code, ch, vs, ve, text }] } — 내장 번호(0,1,2…)와 겹치지 않게 'u' 이름표
  };
}
function normalize(s) {
  ST = s && s.v === 1 ? Object.assign(defaults(), s) : defaults(); ST.set = Object.assign(defaults().set, ST.set); if (ST.set.font === 'sans') ST.set.font = 'sys'; delete ST.set.esvKey;
  if (ST.set.uiv !== 2) { ST.set.ui = Math.min(4, (ST.set.ui || 0) + 1); ST.set.uiv = 2; } // 화면 글자 5단계로 바뀜
  if (ST.dyv !== 2) { ST.dy = {}; ST.dyv = 2; } // 대역: 날짜별 → 단락별
  if (!ST.recentD && ST.recent) ST.recentD = ST.recent; // 최근 읽은 곳: 일자별·주제별 따로
  if (!ST.firstUse) ST.firstUse = Date.now();
  ST.set.home = 'today'; // 들어올 때는 늘 오늘의 말씀
}
async function load() {
  DB = await idbOpen();
  let s = await idbGet('st'), um = await idbGet('um');
  if (!s) { try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { s = null; } if (s && DB) idbSet('st', s); }
  normalize(s); UM = Array.isArray(um) ? um : []; MO = (await idbGet('mo')) || {};
}
let saveT;
function save() {
  clearTimeout(saveT);
  saveT = setTimeout(async () => {
    const ok = DB ? await idbSet('st', ST) : false;
    if (!ok) { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) { toast('기록을 저장하지 못했습니다. 저장 공간을 확인해 주세요.'); } }
  }, 120);
}
async function saveUM() { const ok = DB ? await idbSet('um', UM) : false; if (!ok) toast('메모를 저장하지 못했습니다. 저장 공간을 확인해 주세요.', 4000); indexMemos(); }

/* ---------- 데이터 ---------- */
/* ---------- 내가 넣은 「더 깊고 넓게 읽기」 (이 휴대폰에만, 백업에 포함) ---------- */
let UX_DUP = {}; // 날id → 앱에 이미 들어 있게 된 내 구절
function mergeUX(boot) {
  D.extra = {}; for (const id in D.extraB) D.extra[id] = D.extraB[id].slice();
  for (const id in D.days) { const d = D.days[id]; d.x = D.extra[id] || []; d.pp = d.p.concat(d.x); }
  D.vidx = null; const ix = vIndex(); UX_DUP = {};
  for (const id in ST.ux || {}) { const d = D.days[id]; if (!d) continue;
    for (const u of ST.ux[id]) { let all = true; for (let v = u.vs; v <= u.ve; v++) if (!ix[`${u.code}:${u.ch}:${v}`]) { all = false; break; }
      if (all) { (UX_DUP[id] = UX_DUP[id] || []).push(u); continue; }
      (D.extra[id] = D.extra[id] || []).push(u); ABBR_CODE[u.abbr] = u.code; }
    d.x = D.extra[id] || []; d.pp = d.p.concat(d.x);
    if (D.text[d.vol]) d.x.forEach((x, k) => { D.text[d.vol][`${id}-p${d.p.length + k + 1}`] = x.text; });
  }
  D.vidx = null;
}
function fixUX() { // 내 구절에 건 메모 연결을 지금 순서에 맞추기 (앱에 이미 들어오면 그쪽으로, 지웠으면 외부 참조로)
  const fix = m => { if (!m || !m.anchors || !m.anchors.some(a => a.ux)) return false; const keep = [];
    for (const a of m.anchors) { if (!a.ux) { keep.push(a); continue; }
      const k = (D.extra[a.day] || []).findIndex(x => x.u === a.ux);
      if (k >= 0) { a.x = k; keep.push(a); continue; }
      const r = parseRef(a.ref), code = r ? r.code : null; if (!code) continue;
      const res = vResolve({ code, abbr: (KBOOKS.find(b => b.code === code) || {}).abbr, ch: r.ch, a: a.v, b: a.v });
      if (res.out.length) keep.push(res.out[0]); else { m.ext = m.ext || []; if (!m.ext.some(e => e.code === code && e.ch === r.ch && a.v >= e.a && a.v <= e.b)) m.ext.push({ code, ch: r.ch, a: a.v, b: a.v }); } }
    m.anchors = keep; m._k = null; return true; };
  let u = false, o = false; UM.forEach(m => { if (fix(m)) u = true; }); for (const id in ST.mo || {}) if (fix(ST.mo[id])) o = true;
  if (u) saveUM(); if (o) save();
}
function uxSheet(dayId, u0) { // 「＋ 구절 추가」·수정
  const sh = $('#sheet'), d = D.days[dayId];
  sh.innerHTML = `<div class="what cent">「더 깊고 넓게 읽기」 ${u0 ? '내 구절 수정' : '구절 추가'}</div>
    <div class="uxf"><label>구절 위치</label><input class="field" id="uxr" placeholder="예: 룻 1:16~18" value="${u0 ? esc(u0.short) : ''}" autocomplete="off">
    <label>본문</label><textarea class="field" id="uxt" rows="7" placeholder="성경 앱 등에서 복사해 붙여 넣으세요. “16 … 17 …”처럼 절 번호가 있으면 절마다 나눕니다.">${u0 ? esc(u0.text.map(([v, t]) => (u0.text.length > 1 ? v + ' ' : '') + t).join('\n')) : ''}</textarea>
    <div class="vtip">${vlabel(d.vol)} ${dlabel(d)}의 「더 깊고 넓게 읽기」 끝에 붙습니다.<br>이 휴대폰에만 저장되고 백업 파일에 함께 들어갑니다.</div><div class="vmsg" id="uxm"></div></div>
    <div class="vact">${u0 ? '<button class="btn" id="uxdel">삭제</button>' : ''}<button class="btn" id="uxno">취소</button><button class="btn dark" id="uxok">저장</button></div>`;
  showSheet();
  $('#uxno').onclick = () => hideSheet();
  if (u0) $('#uxdel').onclick = () => { ST.ux[dayId] = (ST.ux[dayId] || []).filter(x => x !== u0); if (!ST.ux[dayId].length) delete ST.ux[dayId]; save(); hideSheet(); mergeUX(); fixUX(); allMemos(); indexMemos(); toast('내 구절을 삭제했습니다'); route(); };
  $('#uxok').onclick = () => {
    const r = vParse($('#uxr').value), raw = $('#uxt').value.trim(), msg = t => { $('#uxm').textContent = t; };
    if (!r) return msg('“룻 1:16~18”처럼 책 이름, 장:절 순서로 적어 주세요');
    if (r.err) return msg(`“${r.name}”은(는) 성경 책 이름으로 찾지 못했습니다`);
    if (!raw) return msg('본문을 붙여 넣어 주세요');
    const text = uxSplit(raw, r.a, r.b), b = KBOOKS.find(x => x.code === r.code), sh2 = vLab(r);
    const u = Object.assign(u0 || { u: 'u' + Date.now().toString(36) }, { code: r.code, abbr: r.abbr, book: b.name, ch: r.ch, vs: r.a, ve: r.b, ref: `${b.name} ${r.ch}:${r.a}${r.b > r.a ? '~' + r.b : ''}`, short: sh2, text, mine: true });
    ST.ux = ST.ux || {}; const arr = ST.ux[dayId] = ST.ux[dayId] || []; if (!u0) arr.push(u); save();
    hideSheet(); mergeUX(); fixUX(); allMemos(); indexMemos();
    toast(UX_DUP[dayId] && UX_DUP[dayId].includes(u) ? '앱에 이미 들어 있는 구절입니다' : '더 깊고 넓게 읽기에 넣었습니다'); route();
  };
}
function uxSplit(raw, a, b) { // 절 번호(a, a+1, …)가 차례로 나오면 절마다, 아니면 한 덩어리
  const t = raw.replace(/\r/g, '').replace(/[ \t]+/g, ' '), cuts = []; let exp = a; const re = /(^|\s)(\d{1,3})\s?(?=[^\d\s:~.,])/g; let m;
  while ((m = re.exec(t)) && exp <= b) if (+m[2] === exp) { cuts.push([exp, m.index + m[1].length, re.lastIndex]); exp++; }
  if (cuts.length < 2 || cuts[0][1] > 0) return [[a, t.replace(/\s*\n\s*/g, ' ').trim()]];
  return cuts.map((c, i) => [c[0], t.slice(c[2], i + 1 < cuts.length ? cuts[i + 1][1] : t.length).replace(/\s*\n\s*/g, ' ').trim()]);
}
document.addEventListener('click', e => {
  const a = e.target.closest('[data-uxadd]'); if (a) { e.stopPropagation(); return uxSheet(a.dataset.uxadd); }
  const b = e.target.closest('[data-uxed]'); if (b) { e.stopPropagation(); const [id, u] = b.dataset.uxed.split('|'); const x = (ST.ux[id] || []).find(y => y.u === u); if (x) uxSheet(id, x); }
}, true);

async function getJSON(u) { const r = await fetch(u); if (!r.ok) throw new Error(u); return r.json(); }
async function loadVol(n) {
  if (!D.text[n]) { D.text[n] = await getJSON(`data/text-v${n}.json`); for (const id in D.extra || {}) { const d = D.days[id]; if (d && d.vol === n) d.x.forEach((x, k) => { D.text[n][`${id}-p${d.p.length + k + 1}`] = x.text; }); } }
  return D.text[n];
}
async function loadAll() { await Promise.all([1, 2, 3].map(loadVol)); }
function vtext(pid, v) { const n = +pid[1]; const arr = D.text[n] && D.text[n][pid]; if (!arr) return ''; const x = arr.find(a => a[0] === v); return x ? x[1] : ''; }

async function boot() {
  try {
    D.edition = 'app'; KEY = 'm365-app';
    await load();
    applyView();
    const [st, guides] = await Promise.all([getJSON('data/structure.json'), getJSON('data/guides.json')]);
    D.st = st; D.guides = guides;
    let g = 0;
    for (const vol of st.volumes) vol.days.forEach((d, i) => { d.vol = vol.id; d.i = i; D.days[d.id] = d; D.order[d.id] = g++; d.p.forEach(p => { D.books[p.book] = p.abbr; p.ref = RNG(p.ref); }); d.x = []; d.pp = d.p; });
    D.extraB = await getJSON('data/extra.json').catch(() => ({}));
    mergeUX(true);
    st.topics.forEach((t, k) => { t.n = k + 1; D.topics[t.id] = t; t.subs.forEach((s, j) => { D.subs[s.id] = s; s.tp = t.id; s.j = j; }); });
    for (const vol of st.volumes) vol.days.forEach(d => { const s = D.subs[d.s]; (s.days = s.days || []).push(d.id); d.p.forEach(p => { ABBR_CODE[p.abbr] = p.code; }); });
    for (const id in D.extra) D.extra[id].forEach(x => { ABBR_CODE[x.abbr] = x.code; });
    D.memos = (await idbGet('pm')) || [];
    D.memos.forEach((m, k) => { m.no = k + 1; m.builtin = true; });
    fixUX(); indexMemos();
    await loadVol(ST.set.vol);
    D.tseq = []; D.tidx = {}; D.st.topics.forEach(tp => tp.subs.forEach(sb => sb.days.forEach(id => { D.tidx[id] = D.tseq.length; D.tseq.push(id); }))); // 주제별 읽기 순서
    D.krvOK = await fetch('data/krv-v1.json', { method: 'HEAD' }).then(r => r.ok).catch(() => false);
    window.addEventListener('hashchange', route);
    document.addEventListener('selectionchange', onSelChange);
    document.addEventListener('pointerdown', onDocDown, true);
    backGuard();
    let hiddenAt = 0; // 홈 화면 앱은 닫아도 뒤에 살아 있다가 다시 열리므로, 5분 넘게 떠나 있었으면 시작 화면을 다시 보여 줌
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { hiddenAt = Date.now(); return; }
      if (hiddenAt && Date.now() - hiddenAt > 5 * 60e3 && ST.set.setupDone && ST.set.intro && $('#introbox').hidden && !/[?&]n=1/.test(location.hash)) showIntro();
    });
    const fromNotify = /[?&]n=1/.test(location.hash);
    route();
    if ((!ST.set.setupDone || ST.set.intro) && !fromNotify && !updReload()) showIntro(); // 처음 열 때도 로마서 화면부터
    bootDone();
    packCheck(); setTimeout(backupNag, 2500);
    newYearCheck();
    if (ST.set.setupDone && ST.seenVer !== VERSION) { const n = Object.values(D.extra).reduce((a, x) => a + x.length, 0); if (ST.seenVer && n) setTimeout(() => toast(`새로 더해진 말씀이 있습니다 · 더 깊고 넓게 읽기 ${n}곳`, 4200), 1500); ST.seenVer = VERSION; save(); }
    if ('serviceWorker' in navigator && location.protocol === 'https:') { // 새 버전을 받으면 그 자리에서 한 번 새로 고침
      const had = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.addEventListener('controllerchange', () => { if (!had) return; try { const t = +sessionStorage.getItem('m365-updt') || 0; if (Date.now() - t < 15000) return; sessionStorage.setItem('m365-updt', Date.now()); sessionStorage.setItem('m365-upd', '1'); } catch (e) { return; } location.reload(); }); // 버전마다 한 번씩 새로 고침 (같은 창에서도, 0.9.36)
      navigator.serviceWorker.register('sw.js').then(r => r.update()).catch(() => {});
    }
  } catch (e) {
    bootDone();
    $('#app').innerHTML = `<div class="body"><div class="empty">앱 자료를 불러오지 못했습니다.<br>인터넷에 연결된 상태에서 한 번 다시 열어 주세요.<br><small>${esc(e.message)}</small></div></div>`;
  }
}

function applyView() {
  const r = document.documentElement.style;
  r.setProperty('--fs', ST.set.fs + 'px'); r.setProperty('--lh', ST.set.lh);
  r.setProperty('--ui', (UI_STEPS[ST.set.ui] || UI_STEPS[1])[2]); r.setProperty('--padx', (PADS[ST.set.pad] || PADS[1])[2] + 'px');
  document.body.dataset.font = ST.set.font; document.body.dataset.theme = ST.set.theme;
  const mt = $('meta[name=theme-color]'); if (mt) mt.content = THEME_COLOR[ST.set.theme] || THEME_COLOR.calm;
}

/* ---------- 날짜 ---------- */
const pad = n => String(n).padStart(2, '0');
function todayInfo() {
  const now = new Date();
  return { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate(), w: now.getDay(), key: `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}` };
}
function todayDayId(vol = ST.set.vol) {
  const t = todayInfo();
  if (t.m === 2 && t.d === 29) {
    if (!ST.leap || ST.leap.date !== t.key || ST.leap.vol !== vol) {
      const days = D.st.volumes[vol - 1].days;
      const c = id => ST.cnt[id] || 0;
      const min = Math.min(...days.map(d => c(d.id)));
      const pool = days.filter(d => c(d.id) === min);
      ST.leap = { date: t.key, vol, day: pool[Math.floor(Math.random() * pool.length)].id }; save();
    }
    return ST.leap.day;
  }
  return `v${vol}-${pad(t.m)}${pad(t.d)}`;
}
const dlabel = d => `${d.m}월 ${d.d}일`;
const vlabel = n => `제${n}권`;
// 안내문: 문장이 끝나는 곳에서 줄바꿈 (0.9.34) — 새로 그려지는 안내문마다 한 번씩
const SB_SEL = '.small,.sdesc,.gnote,.fnote,#sheet .vtip,.tcard p,.tipbox li,.modal .card>p,.empty';
function sbFix(root) { (root.matches && root.matches(SB_SEL) ? [root] : []).concat([...(root.querySelectorAll ? root.querySelectorAll(SB_SEL) : [])]).forEach(el => { if (el.dataset.sb) return; el.dataset.sb = 1; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), ns = []; while (w.nextNode()) ns.push(w.currentNode); ns.forEach(n => { const parts = n.nodeValue.split(/(?<=[가-힣)”"」』][.!?])\s+(?=\S)/); if (parts.length < 2) return; const f = document.createDocumentFragment(); parts.forEach((t, i) => { if (i) f.appendChild(document.createElement('br')); f.appendChild(document.createTextNode(t)); }); n.parentNode.replaceChild(f, n); }); }); }
new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) sbFix(n); }))).observe(document.documentElement, { childList: true, subtree: true });

/* ---------- 진도 ---------- */
function isRead(id) { const d = D.days[id]; return !!ST.prog[d.vol].read[id]; }
function setRead(id, on) {
  const d = D.days[id], P = ST.prog[d.vol];
  if (on && !P.read[id]) { P.read[id] = Date.now(); ST.cnt[id] = (ST.cnt[id] || 0) + 1; }
  if (!on && P.read[id]) { delete P.read[id]; ST.cnt[id] = Math.max(0, (ST.cnt[id] || 1) - 1); }
  if (Object.keys(P.read).length >= 365) {
    P.hist.push({ done: Date.now() }); P.read = {};
    toast(`${vlabel(d.vol)} ${P.hist.length}독을 마쳤습니다. 감사합니다.`);
  }
  save();
}
function roundLabel(n) {
  const P = ST.prog[n], c = Object.keys(P.read).length, h = P.hist.length;
  if (!h && !c) return '0독째 · 0%';
  return `${h + 1}독째 · ${Math.round(c / 365 * 100)}%`;
}

/* ---------- 공통 화면 조각 ---------- */
const LOGO = `<svg class="logo" viewBox="0 0 200 172" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"><path d="M100 64 Q92 48 72 48 H50 Q38 48 38 60 V128 Q38 140 50 140 H78 Q92 140 100 150"/><path d="M100 64 Q108 48 128 48 H150 Q162 48 162 60 V128 Q162 140 150 140 H122 Q108 140 100 150"/><path d="M100 64 V160"/><path d="M100 30 V14M83 34 L75 22M117 34 L125 22"/></g></svg>`;
// 위 막대: 왼쪽 ←(뒤로), 가운데 제목. 아래 메뉴가 없는 화면만 오른쪽에 가가·돋보기
function bar(title, left = 'back', opts = {}) {
  const l = left === 'back' ? `<button data-act="back" aria-label="뒤로">${icon('back')}</button>` : `<span class="sp"></span>`;
  const r = opts.save ? `<span class="tools"><button class="topsave" id="${opts.saveId || 'es'}" aria-label="저장">${icon('check')}</button></span>` : opts.findOnly ? `<span class="tools"><button data-go="#/find" aria-label="찾기">${icon('search')}</button></span>` : !opts.tools ? '<span class="sp"></span>' : `<span class="tools"><button data-act="ui" class="uib" aria-label="화면 글자 크기"><span class="a">가</span><span class="b">가</span></button>${opts.find === false ? '' : `<button data-go="#/find" aria-label="찾기">${icon('search')}</button>`}</span>`;
  const t = opts.logo ? `<b class="ttl">${LOGO}<span>${esc(title)}</span></b>` : opts.toc ? `<b class="ttl gt big"><span class="tgrp"><span class="gt">${opts.ic ? icon(opts.ic) : ''}<span>${esc(title)}</span></span><i class="tsep"></i><button class="ttoc" data-toc2="${opts.toc}">${icon('toc')}<span class="tt">목차</span></button></span></b>` : `<b class="ttl gt ${opts.big ? 'big' : ''}">${opts.ic ? icon(opts.ic) : ''}<span>${esc(title)}</span></b>`;
  return `<div class="bar">${l}${t}${r}</div>`;
}
// 아래 메뉴: 어느 화면에서나 다섯 칸 고정 — 홈 · 메모 · 되새김 · 찾기 · 사용법 및 설정 (지금 화면은 진하게)
// 가가(화면 글자 크기)는 설정의 「읽기·표시 설정」으로, 정렬은 메모·되새김 화면 오른쪽 위로 옮김 (0.9.28)
function nav(on, opts = {}) {
  const ctx = opts.ctx || (on === 'home' ? 'home' : 'other');
  const B = (k, ic, t, h) => `<button class="${k === on ? 'on' : ''}" data-nav="${h}" aria-label="${t}">${ic}</button>`;
  const set = `<button class="${on === 'set' ? 'on' : ''} ${backupDue() ? 'dot' : ''}" data-nav="#/set" aria-label="사용법 및 설정">${icon('gearbook')}</button>`;
  const it = [B('home', icon('home'), '홈', '#/'), B('memo', `<span class="mgo">›</span>${icon('memos')}`, '메모로', '#/memos'), B('col', icon('bmk'), '되새김', '#/col/hl'), B('find', icon('search'), '찾기', '#/find'), set];
  return `<nav class="nav ic n5 c-${ctx}">${it.join('')}</nav>`;
}
function navAbove(p, btn) { const nv = $('.nav'); p.style.bottom = nv ? (innerHeight - nv.getBoundingClientRect().top + 8) + 'px' : ''; if (btn) requestAnimationFrame(() => { const r = btn.getBoundingClientRect(), w = p.offsetWidth; p.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; p.style.right = 'auto'; }); }
const PX = '<button class="pclose" data-pclose aria-label="닫기">' + '×' + '</button>';
document.addEventListener('click', e => { if (e.target.closest('[data-pclose]')) closeOverlay(); });
function sortPicker(btn) { // 정렬 고르기 (메모: 구절·날짜 / 모아 보기: 본문·최근)
  const p = $('#uipop'), memo = /^#\/memos/.test(location.hash);
  if (!p.hidden) { closeOverlay(); return; }
  const cur = memo ? (ST.set.msort || 'verse') : colSort;
  const opts = memo ? [['verse', '구절 순서'], ['date', '최신 순']] : [['bible', '성경 순서'], ['text', '책 순서'], ['recent', '최신 순']];
  if (btn.closest('.nav')) { p.classList.add('fromnav'); navAbove(p, btn); } else { p.classList.remove('fromnav'); requestAnimationFrame(() => { const r = btn.getBoundingClientRect(), w = p.offsetWidth; p.style.bottom = 'auto'; p.style.top = (r.bottom + 6) + 'px'; p.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.right - w)) + 'px'; p.style.right = 'auto'; }); }
  p.innerHTML = `${PX}<div class="lab">정렬</div>${opts.map(([v, t]) => `<button class="srow ${v === cur ? 'on' : ''}" data-sv="${v}">${t}</button>`).join('')}`;
  openOverlay(p, () => { p.style.top = p.style.bottom = p.style.left = p.style.right = ''; });
  $$('[data-sv]', p).forEach(b => b.onclick = () => { if (memo) { ST.set.msort = b.dataset.sv; save(); } else colSort = b.dataset.sv; closeOverlay(); setTimeout(route, 30); });
}
function backupDue() {
  const has = ST.marks.length || ST.bm.length || UM.length || Object.values(ST.prog).some(p => Object.keys(p.read).length);
  return !!has && Date.now() - (ST.lastBackup || ST.firstUse || Date.now()) > 30 * 864e5;
}
function setVolClass(n) { document.body.classList.remove('v1', 'v2', 'v3'); document.body.classList.add('v' + n); }
let toastT, RETURN_AT = null, SLIDE = '';
function toast(msg, ms = 2600) { const t = $('#toast'); t.textContent = msg; t.hidden = false; t.onclick = null; t.classList.remove('go'); clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, ms); }
function toastGo(msg, href, ms = 4200) { toast(msg, ms); const t = $('#toast'); t.classList.add('go'); t.onclick = () => { t.hidden = true; go(href); }; }
function go(h, replace) {
  if (OV) { const o = OV; OV = null; o.el.hidden = true; if (o.onClose) o.onClose(); if (history.state && history.state.ov) { location.replace(h); return; } } // 판을 닫으며 이동: 뒤로 가기와 엉키지 않게
  if (replace) location.replace(h); else location.hash = h;
}
// 바깥 링크는 a 태그로 열어야 휴대폰에서 잘 열림
function openExt(url) { const a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove(); }
const NAV_VIEWS = /^#\/(memos|col|set|find)(\/|\?|$)/;

document.addEventListener('click', e => {
  const b = e.target.closest('[data-go],[data-act],[data-nav]');
  if (!b) return;
  if (b.dataset.nav) { if (location.hash === b.dataset.nav) return; go(b.dataset.nav, NAV_VIEWS.test(location.hash)); return; } // 아래 메뉴끼리는 바꿔 끼우기 → ←는 원래 자리로
  if (b.dataset.go) { go(b.dataset.go); return; }
  const a = b.dataset.act;
  if (a === 'back') goBack();
  if (a === 'ui') uiPicker(b);
  if (a === 'sort') sortPicker(b);
});
function goBack() { if (history.state && history.state.base) go(/^#\/memo\//.test(location.hash) ? '#/memos' : '#/', true); else history.back(); }
document.addEventListener('click', e => { const b = e.target.closest('[data-toc2]'); if (b) go(b.dataset.toc2, true); });
function uiPicker(btn) {
  const p = $('#uipop');
  if (!p.hidden) { closeOverlay(); return; }
  p.classList.toggle('fromnav', btn.classList.contains('navui')); if (btn.classList.contains('navui')) navAbove(p, btn); else { p.style.bottom = ''; p.style.left = ''; p.style.right = ''; }
  const draw = () => { p.innerHTML = `${PX}<div class="uih">화면 글자 크기</div><div class="ustep"><button data-us="-1" aria-label="작게" ${ST.set.ui <= 0 ? 'disabled' : ''}>−</button><b>${UI_STEPS[ST.set.ui][1]}</b><button data-us="1" aria-label="크게" ${ST.set.ui >= UI_STEPS.length - 1 ? 'disabled' : ''}>+</button></div>`;
    $$('[data-us]', p).forEach(x => x.onclick = () => { ST.set.ui = Math.max(0, Math.min(UI_STEPS.length - 1, ST.set.ui + +x.dataset.us)); save(); applyView(); draw(); }); };
  draw();
  openOverlay(p);
}

/* ---------- 뒤로 가기: 한 단계씩, 판은 먼저 닫고, 홈에서는 두 번 눌러야 닫힘 ---------- */
let lastBack = 0, OV = null, OV_SKIP = 0, LEAVE_GUARD = null;
document.addEventListener('pointerdown', e => { // 판 바깥을 누르면 닫힘 (여는 단추는 스스로 열고 닫음)
  if (!OV || OV.el.id !== 'uipop' || OV.el.contains(e.target) || e.target.closest('[data-act="ui"],[data-act="sort"],[data-cmd]')) return;
  closeOverlay();
}, true);
function openOverlay(el, onClose) { // 판(메뉴·선택 판)을 열 때 뒤로 가기 한 칸을 끼워 둠
  if (OV && OV.el !== el) closeOverlay(true);
  el.hidden = false; OV = { el, onClose };
  if (!(history.state && history.state.ov)) history.pushState({ ov: 1 }, '', location.href);
}
function closeOverlay(silent) {
  if (!OV) return; const o = OV; OV = null; ghostOut(o.el);
  o.el.hidden = true; if (o.onClose) o.onClose();
  if (history.state && history.state.ov) { OV_SKIP++; history.back(); }
}
function backGuard() {
  history.replaceState({ base: 1 }, '', location.href);
  history.pushState({ top: 1 }, '', location.href);
  window.addEventListener('popstate', e => {
    if (OV_SKIP) { OV_SKIP--; return; }
    if (OV) { const o = OV; OV = null; o.el.hidden = true; if (o.onClose) o.onClose(); return; }
    if (!$('#introbox').hidden) { hideIntro(); history.pushState({ top: 1 }, '', location.href); return; }
    if (!$('#modal').hidden) { $('#modal').hidden = true; history.pushState({ top: 1 }, '', location.href); return; }
    if (!e.state || !e.state.base) return;
    if (location.hash && !/^#\/?$/.test(location.hash) && !/^#\/\?/.test(location.hash)) { history.pushState({ top: 1 }, '', '#/'); route(); return; }
    if (Date.now() - lastBack < 2000) { history.back(); return; }
    lastBack = Date.now(); toast('뒤로 가기를 한 번 더 누르면 앱이 닫힙니다', 1900);
    history.pushState({ top: 1 }, '', location.href);
  });
}

function ghostOut(el) { // 닫히는 판: 복제본이 부드럽게 사라짐
  if (!el || el.hidden || !el.innerHTML) return;
  const g = el.cloneNode(true); g.removeAttribute('id'); g.classList.add('ghost'); g.style.pointerEvents = 'none';
  const r = el.getBoundingClientRect(); Object.assign(g.style, { position: 'fixed', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', right: 'auto', bottom: 'auto', margin: 0 });
  document.body.appendChild(g); setTimeout(() => g.remove(), 240);
}
/* ---------- 시작 화면 (인트로) ---------- */
function bootDone() { // 휴대폰 첫 화면(남색) → 앱: 다른 색이 끼지 않게, 남색 막을 부드럽게 걷음
  const bt = document.getElementById('boot'); if (!bt) return;
  const intro = !$('#introbox').hidden;
  document.documentElement.classList.add('booted');
  requestAnimationFrame(() => { bt.classList.add('out'); setTimeout(() => bt.remove(), intro ? 50 : 450); });
  if (intro) bt.style.transition = 'none';
}
function updReload() { try { if (sessionStorage.getItem('m365-upd') === '1') { sessionStorage.setItem('m365-upd', '2'); return true; } } catch (e) {} return false; }
function introRecent() { try { return Date.now() - (+sessionStorage.getItem('m365-intro') || 0) < 5 * 60e3; } catch (e) { return false; } }
function showIntro() {
  const b = $('#introbox');
  b.innerHTML = `<div class="in-wrap"><div class="in-logo" id="inlogo"><svg id="inbook"></svg><div class="in-365" id="in365">365</div><div class="in-name" id="inname">${'복음 묵상'.split('').map(c => `<span>${c === ' ' ? '&nbsp;' : c}</span>`).join('')}</div></div>
    <div class="in-verse" id="inv">${INTRO.map(l => `<span class="ln">${esc(l)}</span>`).join('<br>')}</div><div class="in-ref">로마서 16:25~27</div>
    <div class="in-act"><button class="in-go" id="ingo">들어가기</button><label class="in-chk"><input type="checkbox" id="inchk" ${ST.set.intro ? 'checked' : ''}> 시작 화면 항상 보기</label></div></div>`;
  b.classList.remove('go'); b.classList.add('from'); b.hidden = false; // 휴대폰 첫 화면(남색)에서 바로 이어짐: 바탕만 배경색으로, 글은 떠오름
  requestAnimationFrame(() => requestAnimationFrame(() => { b.classList.remove('from'); b.classList.add('go'); })); // 휴대폰 첫 화면(아이콘)과 똑같이 시작 → 아이콘이 스러지며 글이 떠오름
  const fit = () => {
    const v = $('#inv'); if (!v) return; const w = Math.min(b.clientWidth - 28, 560); let f = 18; v.style.fontSize = f + 'px'; while (f > 9 && v.scrollWidth > w) { f -= .5; v.style.fontSize = f + 'px'; }
    // 책 폭 = “예수 그리스도로 말미암아” 줄 폭, 365 폭 = “복”과 “상”의 가운데 사이
    const lw = $$('.ln', v)[7].getBoundingClientRect().width, cs = $$('#inname span'), c0 = cs[0].getBoundingClientRect(), c1 = cs[cs.length - 1].getBoundingClientRect();
    const span = (c1.left + c1.width / 2) - (c0.left + c0.width / 2), n = $('#in365');
    n.style.fontSize = '100px'; const r = span / n.getBoundingClientRect().width; n.style.fontSize = Math.max(24, 100 * r) + 'px';
    const W = Math.round(lw), lg = $('#inlogo'); lg.style.width = W + 'px';
    const H = lg.clientHeight - 30, m = W / 2, sv = $('#inbook');
    sv.setAttribute('viewBox', `0 0 ${W} ${H + 46}`); sv.setAttribute('width', W); sv.setAttribute('height', H + 46);
    const y0 = 28, y1 = 28 + H - 14;
    sv.innerHTML = `<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M${m} ${y0 + 12} Q${m - 9} ${y0} ${m - 34} ${y0} H10 Q2 ${y0} 2 ${y0 + 8} V${y1 - 8} Q2 ${y1} 10 ${y1} H${m - 30} Q${m - 10} ${y1} ${m} ${y1 + 12} Q${m + 10} ${y1} ${m + 30} ${y1} H${W - 10} Q${W - 2} ${y1} ${W - 2} ${y1 - 8} V${y0 + 8} Q${W - 2} ${y0} ${W - 10} ${y0} H${m + 34} Q${m + 9} ${y0} ${m} ${y0 + 12}"/></g><path class="ray" fill="none" stroke-width="1.8" stroke-linecap="round" d="M${m} ${y0 - 8} V${y0 - 22}M${m - 14} ${y0 - 6} L${m - 22} ${y0 - 18}M${m + 14} ${y0 - 6} L${m + 22} ${y0 - 18}"/>`;
  };
  document.fonts.ready.then(fit); fit();
  $('#ingo').onclick = hideIntro;
  $('#inchk').onchange = e => { ST.set.intro = e.target.checked; save(); };
}
function hideIntro() { const b = $('#introbox'); if (b.classList.contains('bye')) return; b.classList.add('bye'); setTimeout(() => { b.hidden = true; b.classList.remove('bye'); b.innerHTML = ''; }, 450); setTimeout(backupNag, 800); try { sessionStorage.setItem('m365-intro', Date.now()); } catch (e) {} }

/* ---------- 라우터 ---------- */
let pager = null;
function route() {
  if (LEAVE_GUARD && LEAVE_GUARD()) return; // 저장 안 한 메모가 있으면 묻기
  LEAVE_GUARD = null;
  if (OV) { const o = OV; OV = null; o.el.hidden = true; if (o.onClose) o.onClose(); }
  hideSheet();
  if (pager) { pager.destroy(); pager = null; }
  memoPagerOff(); document.documentElement.classList.remove('edlock'); tipHide();
  const h = location.hash.replace(/^#\/?/, '');
  const [path, qs] = h.split('?');
  const seg = path.split('/'), q0 = new URLSearchParams(qs || '');
  const prevHash = LAST_HASH; LAST_HASH = location.hash;
  if (seg[0] === 'read') { const m = q0.get('m'); BAND_BACK = m && (prevHash.startsWith(`#/memo/${m}`) || (BAND_BACK === m && prevHash.startsWith('#/read/'))) ? m : null; }
  if (seg[0] !== 'read' && !(seg[0] === 'edit' && seg[1] === 'new' && q0.get('at'))) { clearDual(); deepOpen.clear(); } // 홈·목차·메모로 나가면 대역 해제 (읽다가 메모 쓰러 갈 때는 유지)
  const q = new URLSearchParams(qs || '');
  window.scrollTo(0, 0);
  if (!ST.set.setupDone && seg[0] !== 'setup' && seg[0] !== 'help' && seg[0] !== 'tour') return go('#/setup', true);
  { const tk = { edit: 'g3', memo: 'g4', col: 'g5' }[seg[0]]; if (tk) { const at = location.hash; setTimeout(() => { if (location.hash === at) tipShow(tk); }, 900); } }
  switch (seg[0]) {
    case 'setup': return vSetup();
    case 'today': return go(`#/read/${todayDayId()}`, true);
    case 'read': return vRead(seg[1], q.get('at'), q.get('m'), q.get('x'), q.get('t') === '1');
    case 'vol': return vVol(+seg[1] || ST.set.vol);
    case 'toc': return vToc(seg[1] === 'topic' ? 'topic' : 'date', +q.get('v') || 0, true);
    case 'col': return seg[1] === 'memo' ? go('#/memos', true) : vCol(seg[1] || 'hl');
    case 'memos': return vMemoList();
    case 'memo': return vMemo(seg[1]);
    case 'edit': return vEdit(seg[1], q.get('at'));
    case 'find': return vFind(q.get('q') || '');
    case 'set': return vSet();
    case 'help': return vHelp();
    case 'tour': return vTour();
    default: return vHome();
  }
}

/* ---------- 홈: [일자별][주제별] / [오늘의 말씀] ---------- */
function versesOf(day) { // [pid, v, text] 목록 (그날 본문 전체)
  const vv = [];
  day.p.forEach((p, j) => { const pid = `${day.id}-p${j + 1}`; (D.text[day.vol][pid] || []).forEach(x => vv.push([pid, x[0], x[1]])); });
  return vv;
}
function snipHTML(vv) { return vv.map(x => `<span class="n">${x[1]}</span>${esc(x[2])}`).join(' '); }
function fullRef(vv, day) { // 줄임 없이: “마태복음 2:16~18” (본문이 두 곳 이상이면 “외 n”)
  if (!vv.length) return '';
  const pidOf = x => +x[0].split('-p')[1] - 1, a = vv[0], b = vv[vv.length - 1], pa = day.pp[pidOf(a)], pb = day.pp[pidOf(b)];
  if (pa === pb) return `${pa.book} ${pa.ch}:${a[1]}${b[1] !== a[1] ? '~' + b[1] : ''}`;
  return `${pa.book} ${pa.ch}:${a[1]}~${pa.ve} 외 ${pidOf(b) - pidOf(a)}`;
}
// 카드: 주제 — 선 — 단원 (고정) / 본문은 칸에 들어가는 만큼 / 오른쪽 아래 구절 표시 · 책 속으로
function cardHTML(day, vv, href, legend) {
  const tp = D.topics[day.t], sb = D.subs[day.s];
  return `<div class="hcard ${legend ? 'lg' : ''}">${legend ? `<span class="legend">${legend}</span>` : ''}
    <div class="hcbody"><div class="ctp">${esc(tp.title)}</div><div class="cln"></div><div class="csb">${esc(sb.title)}</div>
    <p class="snip big">${snipHTML(vv)}</p><div class="cfoot"><div class="refr">${esc(fullRef(vv, day))}</div><button class="more" data-go="${href}">펼쳐 읽기 <span class="ar">›</span></button></div></div></div>`;
}
async function vHome() {
  const t = todayInfo(), id = todayDayId(), day = D.days[id];
  await loadVol(day.vol);
  setVolClass(day.vol);
  const tab = ['date', 'topic'].includes(ST.set.home) ? ST.set.home : 'today';
  let main = '';
  if (tab === 'today') {
    main = `<div class="daterow"><span class="s">${t.y}년</span><span class="d">${t.m}월 ${t.d}일</span><span class="s">${WD[t.w]}요일</span></div>
      ${cardHTML(day, versesOf(day), `#/read/${id}`)}`;
  } else {
    const T = tab === 'topic', r = T ? ST.recentT : ST.recentD, ok = r && D.days[r.day];
    const d2 = ok ? D.days[r.day] : day; await loadVol(d2.vol);
    const all = versesOf(d2), k = ok ? Math.max(0, all.findIndex(x => x[0] === r.pid && x[1] === r.v)) : 0, vv = all.slice(k);
    main = cardHTML(d2, vv, `#/read/${d2.id}?at=${vv[0][0]}:${vv[0][1]}${T ? '&t=1' : ''}`, '최근 읽은 곳');
  }
  const vols = `<div class="vols">${[1, 2, 3].map(n => `<button class="volc" style="--c:var(--v${n})" data-go="#/vol/${n}"><b>${vlabel(n)}</b><div class="lab">${roundLabel(n)}</div></button>`).join('')}</div>`;
  $('#app').innerHTML = `<div class="screen homes">${bar(APPNAME, '', { logo: true })}
    <div class="body home">
      <div class="htabs" id="ht">${[['date', '일자별'], ['topic', '주제별']].map(([v, t]) => `<button data-v="${v}" class="${tab === v ? 'on' : ''}">${tab === v ? `<span class="tgrp"><span>${t}</span><i class="tsep"></i><span class="ttoc" data-toc="${v}">${icon('toc')}<span class="tt">목차</span></span></span>` : t}</button>`).join('')}<button data-v="today" class="wide ${tab === 'today' ? 'on' : ''}">오늘의 말씀</button></div>
      ${main}
    </div>
    <div class="hdrawer" id="hd"><button class="handle" id="hh" aria-label="진도와 메뉴 펼치기"><svg class="chev" viewBox="0 0 24 12"><path d="M5 9l7-6 7 6"/></svg><i></i></button><div class="hdin">${vols}</div></div>${nav('home', { ctx: 'home' })}</div>`;
  $('#ht').onclick = e => { const tc = e.target.closest('[data-toc]'); if (tc) { go(`#/toc/${tc.dataset.toc}`); return; } const b = e.target.closest('button'); if (!b || b.dataset.v === tab) return; ST.set.home = b.dataset.v; save(); vHome(); };
  { const nv = $('.homes > .nav'), h = nv ? nv.getBoundingClientRect().height : 0; $('#hd').style.bottom = h + 'px'; const bd = $('.homes .body.home'); if (bd) bd.style.paddingBottom = (h + 34) + 'px'; }
  const hd = $('#hd'), tog = open => { hd.classList.toggle('open', open); $('#hh').setAttribute('aria-label', open ? '접기' : '진도와 메뉴 펼치기'); };
  $('#hh').onclick = () => tog(!hd.classList.contains('open'));
  let sy = null; $('#hh').addEventListener('touchstart', e => { sy = e.touches[0].clientY; }, { passive: true });
  $('#hh').addEventListener('touchend', e => { if (sy == null) return; const dy = e.changedTouches[0].clientY - sy; sy = null; if (Math.abs(dy) > 25) { e.preventDefault(); tog(dy < 0); } });
}
function backupNag() { // 30일마다 한 번: 백업해 둘까요?
  if (!$('#introbox').hidden || !$('#modal').hidden) return;
  if (!ST.set.setupDone || !backupDue() || (ST.bkAsk && Date.now() - ST.bkAsk < 30 * 864e5)) return;
  ST.bkAsk = Date.now(); save();
  const m = $('#modal');
  m.innerHTML = `<div class="card"><b>기록을 백업해 둘까요?</b><div class="small">하이라이트·메모·진도는 이 휴대폰 안에만 있습니다. 마지막 백업 뒤 한 달이 지났습니다.</div><div class="row" style="justify-content:center"><button class="btn" id="bkl">나중에</button><button class="btn dark" id="bkn">지금 백업</button></div></div>`;
  m.hidden = false;
  $('#bkl').onclick = () => { m.hidden = true; };
  $('#bkn').onclick = () => { m.hidden = true; go('#/set?bk=1'); };
}

/* ---------- 목차: 권 탭 + 접힌 목록 (들어올 때마다 모두 접힘) ---------- */
let treeOpen = {}, monOpen = {};
const fx = open => `<span class="fx">${icon(open ? 'collapse' : 'expand')}</span>`;
function topicTreeHTML(vol) {
  const tps = D.st.topics.filter(t => t.vol === vol), allOpen = tps.every(t => treeOpen[t.id]);
  let h = `<div class="treehead"><span class="lab">${vlabel(vol)} · 주제 ${tps.length}</span><button class="xall" id="xall" aria-label="${allOpen ? '모두 접기' : '모두 펼치기'}">${icon(allOpen ? 'collapse' : 'expand')}</button></div><div class="card tree">`;
  for (const tp of tps) {
    h += `<button class="tnode tp ${treeOpen[tp.id] ? 'open' : ''}" data-tg="${tp.id}" style="--c:var(--v${tp.vol})"><span class="tx"><small>주제 ${tp.n}</small>${esc(tp.title)}</span><span class="cnt">${tp.subs.length}${fx(treeOpen[tp.id])}</span></button>`;
    if (!treeOpen[tp.id]) continue;
    for (const s of tp.subs) {
      h += `<button class="tnode sb ${treeOpen[s.id] ? 'open' : ''}" data-tg="${s.id}"><span class="tx">${esc(s.title)}</span><span class="cnt">${s.days.length}${fx(treeOpen[s.id])}</span></button>`;
      if (!treeOpen[s.id]) continue;
      h += `<div class="tdays">${s.days.map(id => { const d = D.days[id]; return `<button data-go="#/read/${id}?t=1"><span>${esc(d.p[0].ref)}${d.p.length > 1 ? ` 외 ${d.p.length - 1}` : ''}</span><small>${dlabel(d)}</small></button>`; }).join('')}</div>`;
    }
  }
  return h + '</div>';
}
function dateTocHTML(vol) {
  const days = D.st.volumes[vol - 1].days, tid = todayDayId(vol);
  const ms = []; days.forEach(d => { (ms[d.m] = ms[d.m] || []).push(d); });
  const allOpen = ms.every((a, m) => !a || monOpen[vol + ':' + m]);
  let h = `<div class="treehead"><span class="lab">${vlabel(vol)} · 365일</span><button class="xall" id="xall" aria-label="${allOpen ? '모두 접기' : '모두 펼치기'}">${icon(allOpen ? 'collapse' : 'expand')}</button></div><div class="card tree">`;
  ms.forEach((arr, m) => {
    if (!arr) return; const k = vol + ':' + m, open = monOpen[k];
    h += `<button class="tnode tp ${open ? 'open' : ''}" data-mo="${k}" style="--c:var(--v${vol})"><span class="tx">${m}월</span><span class="cnt">${arr.length}${fx(open)}</span></button>`;
    if (open) h += `<div class="tdays dd">${arr.map(d => `<button class="${d.id === tid ? 'today' : ''}" data-go="#/read/${d.id}"><b>${dlabel(d)}</b><span>${esc(d.p[0].ref)}${d.p.length > 1 ? ` 외 ${d.p.length - 1}` : ''}</span></button>`).join('')}</div>`;
  });
  return h + '</div>';
}
// 목차 맨 아래: 「더 깊고 넓게 읽기 (n)」 — 앱에 든 것 + 내가 더한 구절, 누르면 그 자리로 (0.9.31)
let DEEP_TOC = false;
function deepTocHTML() {
  const ids = Object.keys(D.extra || {}).filter(id => D.days[id] && D.extra[id].length).sort((a, b) => D.days[a].vol - D.days[b].vol || D.order[a] - D.order[b]);
  const items = []; ids.forEach(id => D.extra[id].forEach((x, k) => items.push({ id, k, x })));
  if (!items.length) return '';
  return `<div class="card dtoc"><button class="crow ${DEEP_TOC ? 'open' : ''}" id="dtoc"><span>더 깊고 넓게 읽기</span><span class="cnt">${items.length}${fx(DEEP_TOC)}</span></button>${DEEP_TOC ? `<div class="cbody">${items.map(({ id, k, x }) => `<button class="mit" data-go="#/read/${id}?x=${k}"><span class="mt">${esc(x.ref || x.short || '')}${x.mine ? ' <span class="tag mine">내가 넣은 구절</span>' : ''}</span><span class="mm2">${locLabel(id)}</span></button>`).join('')}</div>` : ''}</div>`;
}
async function vToc(kind, vol, fresh) {
  if (fresh) { treeOpen = {}; monOpen = {}; }
  vol = vol || ST.set.vol;
  await loadVol(vol);
  const y = fresh ? 0 : window.scrollY;
  $('#app').innerHTML = `<div class="screen">${bar(kind === 'date' ? '일자별 목차' : '주제별 목차', 'back', { ic: 'toc' })}<div class="body">
    <div class="seg" id="tv">${[1, 2, 3].map(n => `<button data-v="${n}" class="${n === vol ? 'on' : ''}">${vlabel(n)}</button>`).join('')}</div>
    ${kind === 'date' ? dateTocHTML(vol) : topicTreeHTML(vol)}${deepTocHTML()}</div>${nav('')}</div>`;
  window.scrollTo(0, y);
  if ($('#dtoc')) $('#dtoc').onclick = () => { DEEP_TOC = !DEEP_TOC; redraw(); };
  const redraw = () => vToc(kind, vol, false);
  $('#tv').onclick = e => { const b = e.target.closest('button'); if (b && +b.dataset.v !== vol) { treeOpen = {}; monOpen = {}; vToc(kind, +b.dataset.v, false).then(() => window.scrollTo(0, 0)); } };
  if (kind === 'topic') {
    $('#xall').onclick = () => { const tps = D.st.topics.filter(t => t.vol === vol), all = tps.every(t => treeOpen[t.id]); tps.forEach(t => { treeOpen[t.id] = !all; if (all) t.subs.forEach(s => { treeOpen[s.id] = false; }); }); redraw(); };
    $$('[data-tg]').forEach(b => b.onclick = () => { treeOpen[b.dataset.tg] = !treeOpen[b.dataset.tg]; redraw(); });
  } else {
    $('#xall').onclick = () => { const ms = [...new Set(D.st.volumes[vol - 1].days.map(d => d.m))], all = ms.every(m => monOpen[vol + ':' + m]); ms.forEach(m => { monOpen[vol + ':' + m] = !all; }); redraw(); };
    $$('[data-mo]').forEach(b => b.onclick = () => { monOpen[b.dataset.mo] = !monOpen[b.dataset.mo]; redraw(); });
  }
}

/* ---------- 처음 설정 · 지침 카드 ---------- */
const AI_CHOICES = [['claude', 'Claude'], ['chatgpt', 'ChatGPT'], ['gemini', 'Gemini'], ['ask', '매번 선택'], ['none', '활용 안 함']];
// 기본 AI가 정해져 있으면 바로, 「매번 선택」이면 고르는 창 (기본 AI 지정도 여기서)
function pickAI(then) {
  if (AI[ST.set.ai]) { then(ST.set.ai); return; }
  const m = $('#modal'), last = ST.lastAI;
  m.innerHTML = `<div class="card aipick"><b>어느 AI로 열까요?</b><div class="aipk">${['claude', 'chatgpt', 'gemini'].map(k => `<button class="btn ${k === last ? 'dark' : ''}" data-pk="${k}">${AI[k].name}</button>`).join('')}</div>
    <label class="chk"><input type="checkbox" id="pkdef"> 앞으로 이 AI로 바로 열기(기본 AI로 지정)</label><div class="lab">기본 AI는 사용법 및 설정 › AI 활용에서 바꾸거나 해제(매번 선택)할 수 있습니다.</div><button class="btn" id="pkx">취소</button></div>`;
  m.hidden = false;
  $('#pkx').onclick = () => { m.hidden = true; };
  $$('[data-pk]', m).forEach(b => b.onclick = () => { const k = b.dataset.pk; if ($('#pkdef').checked) { ST.set.ai = k; toast(`기본 AI를 ${AI[k].name}(으)로 정했습니다`); } ST.lastAI = k; save(); m.hidden = true; then(k); });
}
function ghash(k) { let h = 0; const s = guideText(k); for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h; } // 지침이 바뀌면 다시 저장하도록
// 지침 전문 보기: # 제목·> 인용·목록·**굵게**를 화면에서만 모양으로 (AI에 보내는 원문은 그대로)
function guideHTML(src) {
  const inl = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const out = []; let list = null, q = null;
  const flush = () => { if (list) { out.push(`<${list.t}>${list.a.join('')}</${list.t}>`); list = null; } if (q) { out.push(`<blockquote>${q.join('<br>')}</blockquote>`); q = null; } };
  for (const raw of String(src).split('\n')) {
    const l = raw.trimEnd(); let m;
    if (/^>\s?/.test(l)) { if (list) { const q0 = q; q = null; flush(); q = q0; } const t = l.replace(/^>\s?/, ''); q = q || []; if (t) q.push(inl(t)); else if (q.length) q.push(''); continue; }
    if (q) { const q0 = q; q = null; out.push(`<blockquote>${q0.filter((x, i, a) => x || (i && i < a.length - 1)).join('<br>')}</blockquote>`); }
    if (!l.trim()) { flush(); continue; }
    if ((m = l.match(/^(#{1,4})\s+(.*)$/))) { flush(); out.push(`<div class="gh${m[1].length}">${inl(m[2])}</div>`); continue; }
    if ((m = l.match(/^\*\*([^*]+)\*\*$/))) { flush(); out.push(`<div class="gh5">${esc(m[1])}</div>`); continue; }
    if ((m = l.match(/^(\s*)-\s+(.*)$/))) { if (!list || list.t !== 'ul') { flush(); list = { t: 'ul', a: [] }; } list.a.push(`<li>${inl(m[2])}</li>`); continue; }
    if ((m = l.match(/^\s+(\d+)\.\s+(.*)$/))) { if (list && list.t === 'ul' && list.a.length) { const last = list.a.pop(); list.a.push(last.replace(/<\/li>$/, '') + `<ol class="gnum"><li value="${m[1]}">${inl(m[2])}</li></ol></li>`); continue; } }
    flush(); out.push(`<p>${inl(l.trim())}</p>`);
  }
  if (q) out.push(`<blockquote>${q.join('<br>')}</blockquote>`), q = null; flush();
  return out.join('').replace(/<\/ol><\/li><li><ol class="gnum">/g, '');
}
const AI_HOME = { claude: 'https://claude.ai/new', chatgpt: 'https://chatgpt.com/', gemini: 'https://gemini.google.com/app' };
const GUIDE_ORDER = [['bcs', 'AI로 배경·문맥 살피기 지침'], ['qa', 'AI와 간단 Q&A 지침'], ['tc', 'AI로 번역 비교 지침']];
const GUIDE_PRE = '아래는 내가 성경 묵상을 위해 직접 정한 작업 지침이야. 기억해 두고, 내가 요청할 때 이대로 답해 줘.\n\n';
const PASTE_TIP = '복사했습니다. 열린 AI 창의 입력칸을 길게 눌러 붙여넣기 한 뒤 보내세요.';
function guideText(k) { return String((ST.guideEdit || {})[k] || D.guides[k] || '').replace(/\*\*/g, ''); }
function guideCards() {
  const ge = ST.guideEdit || {}, an = AI[ST.set.ai] ? AI[ST.set.ai].name : '';
  return GUIDE_ORDER.filter(([k]) => D.guides[k]).map(([k, t]) => {
    const prev = guideText(k).split('\n').map(x => x.replace(/^#+\s*/, '').trim()).filter(Boolean).slice(1, 4).join(' ');
    const sv = ST.guideSaved[k], same = !!sv && sv.h === ghash(k), ok = same && (!AI[ST.set.ai] || !sv.ai || sv.ai === ST.set.ai);
    return `<div class="gcard"><div class="gh"><b>${t}</b>${ge[k] ? '<span class="gbadge">수정본</span>' : ''}</div>
      <div class="gprev">${esc(prev)}</div>
      <div class="gbtns"><button class="gb" data-gv="${k}">전문 보기</button><button class="gb" data-ge="${k}">수정</button><button class="gb dark ${ok ? 'done' : ''}" data-gs="${k}">${ok ? '<span class="cb"></span>저장 완료' : 'AI에 저장'}</button></div>
      <div class="gfoot"><span>${sv ? (same ? `마지막 저장 ${fmtDate(typeof sv === 'number' ? sv : sv.t)}${sv.ai && AI[sv.ai] ? ' · ' + AI[sv.ai].name : ''}` : '지침이 바뀌었습니다 · 다시 저장해 주세요') : '아직 저장하지 않음'}</span>${ge[k] ? `<button data-gr="${k}">초기화</button>` : ''}</div></div>`;
  }).join('');
}
function bindGuideCards(redraw) {
  $$('[data-gs]').forEach(b => b.onclick = () => { if (b.classList.contains('done')) { toast('이미 저장했습니다'); return; } saveGuide(b.dataset.gs, redraw); });
  $$('[data-gv]').forEach(b => b.onclick = () => {
    const k = b.dataset.gv, m = $('#modal');
    m.innerHTML = `<div class="card gview"><b>${GUIDE_ORDER.find(x => x[0] === k)[1]}</b><div class="gfull md">${guideHTML((ST.guideEdit || {})[k] || D.guides[k] || '')}</div><button class="btn dark" id="gvc">닫기</button></div>`;
    m.hidden = false; $('#gvc').onclick = () => { m.hidden = true; };
  });
  $$('[data-ge]').forEach(b => b.onclick = () => {
    const k = b.dataset.ge, m = $('#modal');
    m.innerHTML = `<div class="card gview"><div class="ghead"><button id="gec" aria-label="닫기">${icon('x')}</button><b>${GUIDE_ORDER.find(x => x[0] === k)[1]} 수정</b><button id="ges" class="topsave" aria-label="저장">${icon('check')}</button></div><textarea class="field gedit" id="get">${esc(guideText(k))}</textarea><div class="lab gnote">고친 뒤에는 “AI에 저장”을 다시 눌러야 AI에 반영됩니다.</div></div>`;
    m.hidden = false;
    $('#gec').onclick = () => { m.hidden = true; };
    $('#ges').onclick = () => { const v = $('#get').value.trim(); ST.guideEdit = ST.guideEdit || {}; if (v && v !== String(D.guides[k]).replace(/\*\*/g, '').trim()) ST.guideEdit[k] = v; else delete ST.guideEdit[k]; if (ST.guideSaved) delete ST.guideSaved[k]; save(); m.hidden = true; toast('지침을 고쳤습니다'); redraw && redraw(); };
  });
  $$('[data-gr]').forEach(b => b.onclick = () => { if (!confirm('고친 지침을 지우고 원래 지침으로 되돌릴까요?')) return; delete ST.guideEdit[b.dataset.gr]; if (ST.guideSaved) delete ST.guideSaved[b.dataset.gr]; save(); redraw && redraw(); });
}
function saveGuide(k, redraw) {
  pickAI(a => {
    copy(GUIDE_PRE + guideText(k));
    ST.guideSaved[k] = { t: Date.now(), ai: a, h: ghash(k) }; save();
    aiGo(AI[a].name, AI_HOME[a], PASTE_TIP + ' 지침을 기억해 두라는 말이 함께 들어 있습니다.');
    redraw && setTimeout(redraw, 300);
  });
}
function aiGo(name, url, tip) { // 앱 화면을 살짝 흐리며 안내 → AI 창으로
  let f = $('#aifade'); if (!f) { f = document.createElement('div'); f.id = 'aifade'; f.className = 'aifade'; document.body.appendChild(f); }
  const paste = tip !== '보내기만 누르면 됩니다.';
  f.innerHTML = `<div><b>${paste ? '붙여넣으세요' : '보내기만 누르세요'}</b><small>${esc(name)}로 넘어갑니다</small></div>`; f.classList.remove('out'); f.hidden = false;
  setTimeout(() => openExt(url), 800);
  setTimeout(() => { f.classList.add('out'); setTimeout(() => { f.hidden = true; }, 400); }, 3200);
}
function vSetup() {
  const s = ST.set;
  const step = +(new URLSearchParams(location.hash.split('?')[1] || '').get('s') || 1);
  const segs = (k, arr) => `<div class="seg" data-k="${k}">${arr.map(([v, t]) => `<button data-v="${v}" class="${String(s[k]) === String(v) ? 'on' : ''}">${t}</button>`).join('')}</div>`;
  const dots = `<div class="stepdots">${[1, 2, 3].map(n => `<i class="${n <= step ? 'on' : ''}"></i>`).join('')}</div>`;
  let body = '';
  if (step === 1) body = `
    <p class="sdesc">처음 한 번만 정합니다. 나중에 설정에서 언제든 바꿀 수 있습니다.</p>
    <h3>올해 읽을 권</h3>${segs('vol', [[1, '제1권'], [2, '제2권'], [3, '제3권']])}
    <h3>연결할 AI</h3>${segs('ai', AI_CHOICES).replace('class="seg"', 'class="seg wrap ai5"')}<p class="sdesc">본문의 배경·문맥 살피기, 간단한 질문과 답, 번역 비교를 AI에게 요청할 때 연결할 AI를 골라 주세요. “매번 선택”을 고르면 AI를 쓸 때마다 고르고, 그때 기본 AI로 지정할 수도 있습니다. “활용 안 함”을 고르면 AI 활용 아이콘이 모두 숨겨집니다. 연결할 AI는 나중에 <span class="pathband">설정 › AI 활용</span>에서 언제든 바꿀 수 있습니다.</p>
    <h3>읽는 방식</h3>${segs('mode', [['page', '쪽 넘기기'], ['scroll', '스크롤']])}
    <h3>본문 글자 크기</h3><input type="range" min="15" max="28" step="1" value="${s.fs}" id="fs">
    <div class="preview">태초에 하나님이 천지를 창조하시니라 땅이 혼돈하고 공허하며 흑암이 깊음 위에 있고 하나님의 영은 수면 위에 운행하시니라</div>
    <p class="sdesc">글꼴, 여백, 배경색은 책 속에서 화면 가운데를 눌러 바꿀 수 있습니다.</p>`;
  if (step === 2) body = `
    <p class="sdesc">이 앱에는 AI를 다음 세 가지 용도로 활용할 수 있는 아이콘이 있습니다.</p>
    <div class="card intro"><div class="ih">${compassSVG()}<b>AI로 배경·문맥 살피기</b></div><p class="sdesc">본문을 관련 배경과 문맥을 고려해 읽고 싶을 때 눌러 보세요.</p></div>
    <div class="card intro"><div class="ih">${icon('ask')}<b>AI와 간단 Q&amp;A</b></div><p class="sdesc">본문 구절 전체나 일부에 대한 궁금증을 간단한 답으로 풀고 싶을 때 눌러 보세요.</p></div>
    <div class="card intro"><div class="ih">${icon('gem')}<b>AI로 번역 비교</b></div><p class="sdesc">본문 구절 전체나 특정 낱말의 뜻을 여러 번역본과 견주어 깊고 넓게 알고 싶을 때 눌러 보세요.</p></div>
    <p class="sdesc">최종 판단은 스스로 내리며 묵상하세요.</p>`;
  if (step === 3) body = `
    <p class="sdesc">앞서 소개한 세 가지 기능이 간편하면서도 목적에 맞게 수행되도록, 연결할 AI(${AI[s.ai] ? AI[s.ai].name : 'AI'})에 보낼 지침이 들어 있습니다. “AI에 저장”을 누르면 지침이 복사되고 AI 창이 열립니다. 입력칸을 길게 눌러 붙여넣기 한 뒤 보내세요.</p>
    <p class="sdesc sub">붙여 넣을 때 AI가 “외부에서 가져온 지시문일 수 있다”는 안내를 띄울 수 있습니다. 지침 앞에 직접 정한 지침이라는 문장을 붙여 두어 이런 안내가 줄어들 수 있습니다. 안내가 떠도 이 앱의 성경 읽기 지침이니 읽어 보고 보내시면 됩니다.</p>
    <div id="gcs">${guideCards()}</div>
    <p class="sdesc sub">AI의 기억 기능(메모리)이 켜져 있어야 다음 대화에서도 지침을 기억합니다. 나중에 <span class="pathband">설정 › AI 활용</span>에서 다시 저장하거나 고칠 수 있습니다.</p>`;
  const last = step >= 3 || (step === 1 && s.ai === 'none');
  $('#app').innerHTML = `<div class="screen">${bar('처음 설정', step > 1 ? 'back' : '', { tools: false })}
   <div class="body set setup">${dots}${body}
    <div class="row" style="justify-content:center;gap:12px;margin-top:10px">${step > 1 ? '<button class="btn" id="prev">이전</button>' : ''}<button class="btn dark" id="start">${last ? '시작하기' : '다음'}</button></div>
   </div></div>`;
  $$('.seg').forEach(g => g.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; s[g.dataset.k] = isNaN(+b.dataset.v) ? b.dataset.v : +b.dataset.v; save(); if (g.dataset.k === 'ai') return vSetup(); $$('button', g).forEach(x => x.classList.toggle('on', x === b)); }));
  if ($('#fs')) $('#fs').oninput = e => { s.fs = +e.target.value; applyView(); };
  const rg = () => { $('#gcs').innerHTML = guideCards(); bindGuideCards(rg); }; if ($('#gcs')) bindGuideCards(rg);
  if ($('#prev')) $('#prev').onclick = () => goBack();
  $('#start').onclick = async () => {
    if (!last) return go(`#/setup?s=${step + 1}`);
    s.setupDone = true; s.year = todayInfo().y; save(); await loadVol(s.vol); go('#/tour');
  };
}

/* ---------- 새해 안내 ---------- */
function newYearCheck() {
  const y = todayInfo().y;
  if (!ST.set.setupDone) return;
  if (y <= ST.set.year) return;
  ST.set.year = y; save();
  if (!ST.set.newYear) return;
  const next = ST.set.vol % 3 + 1, prev = ST.set.vol;
  const m = $('#modal');
  m.innerHTML = `<div class="card"><div class="serif" style="font-size:18px;font-weight:600;color:var(--navy);line-height:1.6">${NEWYEAR}</div>
    <div style="font-size:14px">올해 읽을 권을 골라 주세요</div>
    <div class="seg">${[1, 2, 3].map(n => `<button data-v="${n}" class="${n === next ? 'on' : ''}">${vlabel(n)}</button>`).join('')}</div>
    <div class="lab">지난해에는 ${vlabel(prev)}을 읽었습니다</div>
    <div><button class="btn dark" id="ny">확인</button></div></div>`;
  m.hidden = false;
  let pick = next;
  $('.seg', m).onclick = e => { const b = e.target.closest('button'); if (!b) return; pick = +b.dataset.v; $$('.seg button', m).forEach(x => x.classList.toggle('on', x === b)); };
  $('#ny').onclick = async () => { ST.set.vol = pick; save(); m.hidden = true; await loadVol(pick); route(); };
}

/* ---------- 본문 그리기 ---------- */
function marksOf(pid, v) { return ST.marks.filter(m => m.pid === pid && m.v === v); }
function verseInner(pid, v, text) {
  const ms = marksOf(pid, v);
  if (!ms.length) return esc(text);
  const cut = new Set([0, text.length]);
  ms.forEach(m => { cut.add(Math.max(0, Math.min(text.length, m.s))); cut.add(Math.max(0, Math.min(text.length, m.e))); });
  const pts = [...cut].sort((a, b) => a - b);
  let out = '';
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], seg = esc(text.slice(a, b));
    const on = ms.filter(m => m.s <= a && m.e >= b);
    if (!on.length) { out += seg; continue; }
    const hl = on.filter(m => m.k === 'hl').map(m => m.c), ul = on.find(m => m.k === 'ul'), bd = on.some(m => m.k === 'b');
    let st = '';
    if (hl.length === 1) st += `background:${hl[0]};`;
    else if (hl.length > 1) st += `background:linear-gradient(to bottom,${hl.map((c, k) => `${c} ${k * 100 / hl.length}% ${(k + 1) * 100 / hl.length}%`).join(',')});`;
    if (ul) st += `text-decoration:underline;text-decoration-color:${ul.c};text-decoration-thickness:2px;text-underline-offset:3px;`;
    if (bd) st += 'font-weight:700;';
    out += `<span style="${st}">${seg}</span>`;
  }
  return out;
}
function isBm(pid, v) { return ST.bm.some(b => b.pid === pid && b.v === v); }
function verseHTML(day, pid, v, text) {
  const ms = (D.memoMark && D.memoMark[pid + ':' + v]) || [];
  const mm = ms.length ? `<button class="mm" data-memo="${ms[0]}"${ms.length > 1 ? ` data-many="1"` : ''} aria-label="메모">${icon('note')}</button>` : ''; // 써 둔 메모 표시: 연필 없는 접힌 종이 (연필 아이콘은 쓰기 동작에만)
  const bm = '';
  return `<p class="v" data-pid="${pid}" data-v="${v}"><span class="n">${v}</span><span class="t">${verseInner(pid, v, text)}</span>${mm}${bm}</p>${parallelHTML(pid, v)}`;
}
/* 대역: 구절 아래 B 글상자 (개역한글·ESV 자료가 있을 때만) */
const PAR = {}; // pid → { krv: {v:text}, esv: {v:text} }
// 대역 상태는 구절마다 하나 (본문 전체 아이콘·드래그 메뉴 어느 쪽으로 켜고 꺼도 같음). 책 속을 벗어나면 모두 해제
const KRV_SHOW = new Set(); // 개역한글을 펼친 구절 (pid:v)
const DBAR = new Set();     // 번역 줄을 펼친 본문 (pid)
function versesOfPid(pid) { const n = +pid[1], arr = D.text[n] && D.text[n][pid]; return arr ? arr.map(x => x[0]) : []; }
function krvState(pid) { const vs = versesOfPid(pid), on = vs.filter(v => KRV_SHOW.has(pid + ':' + v)).length; return on === 0 ? 'off' : on === vs.length ? 'all' : 'some'; }
function dyOf(pid) { const st = krvState(pid); return { bar: DBAR.has(pid) || st !== 'off', krv: st === 'all', some: st === 'some' }; }
function parallelHTML(pid, v) {
  const P = PAR[pid] || {};
  return KRV_SHOW.has(pid + ':' + v) && P.krv && P.krv[v] ? `<div class="bx krv" data-par="krv" data-pid="${pid}" data-v="${v}">${esc(P.krv[v])}</div>` : '';
}
function clearDual() { KRV_SHOW.clear(); DBAR.clear(); }
function headTools(pid) {
  const shown = dyOf(pid).bar;
  return `<span class="htools">${ST.set.ai !== 'none' ? `<button class="hb cmp" data-bcs="${pid}" aria-label="AI로 배경·문맥 살피기">${compassSVG()}</button>` : ''}<button class="hb dual ${shown ? 'on' : ''}" data-dual="${pid}" aria-label="대역 보기">${icon('dual')}</button></span>`;
}
function compassSVG() { return `<svg class="i cps" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 4.6l2.3 7.4h-4.6z" fill="#c4473a"/><path d="M12 19.4l-2.3-7.4h4.6z" fill="#3f6fb0"/><circle cx="12" cy="12" r="1.1" fill="#fff" stroke="currentColor" stroke-width=".8"/></svg>`; }
function dualBarHTML(day, j) {
  const pid = `${day.id}-p${j + 1}`, on = dyOf(pid);
  if (!on.bar) return '';
  const inApp = k => k === 'krv' && D.krvOK;
  const b = k => inApp(k) ? `<button class="dv ${on[k] ? 'on' : on.some ? 'some' : ''}" data-dv="${k}" data-pid="${pid}">${EXT[k].name}<span class="car">${on[k] ? '⌃' : '⌄'}</span></button>` : `<button class="dv ext" data-ext="${k}" data-pid="${pid}">${EXT[k].name}<span class="car">↗</span></button>`;
  return `<div class="dvbar" data-pid="${pid}">${b('krv')}<span class="sep">·</span>${b('esv')}<span class="bar2"></span><button class="dv ext" data-ext="saenew" data-pid="${pid}">새번역<span class="car">↗</span></button><span class="sep">·</span><button class="dv ext" data-ext="amp" data-pid="${pid}">AMP<span class="car">↗</span></button></div>`;
}
const deepOpen = new Set();
// 다음·이전 날: 일자별은 달력 순서, 주제별은 주제 › 단원 순서
function stepDay(day, d, topic) { if (topic) { const id = D.tseq[D.tidx[day.id] + d]; return id ? D.days[id] : null; } const vs = D.st.volumes; let x = vs[day.vol - 1].days[day.i + d]; if (!x) { const nv = vs[day.vol - 1 + d]; if (nv) x = d > 0 ? nv.days[0] : nv.days[nv.days.length - 1]; } return x || null; } // 권 끝에서는 앞 권·다음 권으로 이어짐 (0.9.34)
const stepLabel = (x, topic) => topic ? `${esc(x.p[0].ref)}${x.p.length > 1 ? ' 외' : ''}` : dlabel(x);
function dayHTML(day, opts = {}) {
  const tp = D.topics[day.t], sb = D.subs[day.s], T = !!opts.topic;
  let h = '', h2 = '';
  if (!opts.noHead) h += `<div class="dayhead ${T ? 'topic' : ''}">${T ? '' : `<div class="vol">${vlabel(day.vol)}</div><h1>${dlabel(day)}</h1>`}<div class="tp">${brkT(tp.id, tp.title)}</div><div class="cln"></div><div class="st">${brkT(sb.id, sb.title)}</div></div>`;
  day.p.forEach((p, j) => {
    const pid = `${day.id}-p${j + 1}`;
    const bm = '';
    h += `<div class="phrow"><h2 class="ph" data-pid="${pid}">${esc(p.ref)}${bm}</h2>${headTools(pid)}</div>${dualBarHTML(day, j)}`;
    (D.text[day.vol][pid] || []).forEach(([v, t]) => { h += verseHTML(day, pid, v, t); });
  });
  let deepH = '';
  if (day.x.length && !opts.noDeep) day.x.forEach((x, k) => {
    const pid = `${day.id}-p${day.p.length + k + 1}`, open = deepOpen.has(pid), full = /:/.test(x.ref) ? x.ref : x.ref + '장';
    D.text[day.vol][pid] = x.text;
    deepH += `<div class="deep ${open ? 'open' : ''} ${x.u ? 'mine' : ''}" data-deep="${pid}"><button class="dh" data-dtg="${pid}"><span class="dl">더 깊고 넓게 읽기${x.u ? '<em>내가 넣은 구절</em>' : ''}</span><span class="car">${icon(open ? 'chu' : 'chd')}${open ? '접기' : '펼치기'}</span><span class="dt">${esc(full)}</span></button>`;
    if (open) { h2 = `<div class="phrow"><h2 class="ph" data-pid="${pid}">${esc(full)}</h2>${headTools(pid)}</div>${dualBarHTML(day, day.p.length + k)}`; x.text.forEach(([v, t]) => { h2 += verseHTML(day, pid, v, t); }); if (x.u) h2 += `<div class="uxrow"><button data-uxed="${day.id}|${x.u}">${icon('pen')}수정 · 삭제</button></div>`; deepH += `<div class="dbody" data-pid="${pid}">${h2}</div><button class="dend" data-dtg="${pid}" data-end="1" aria-label="접기">${icon('chu')}</button>`; }
    deepH += '</div>';
  });
  if (!opts.noDeep && !opts.noEnd) { const dup = UX_DUP[day.id] || []; deepH += `<div class="uxadd">${dup.length ? `<div class="uxdup">내가 넣은 구절 중 앱에 이미 들어 있는 것: ${dup.map(u => `<button data-uxed="${day.id}|${u.u}">${esc(u.short)}</button>`).join(' ')}</div>` : ''}<button data-uxadd="${day.id}">＋ 더 깊고 넓게 읽기에 구절 추가</button></div>`; }
  if (!opts.noEnd) {
    const nxt = stepDay(day, 1, T), prv = stepDay(day, -1, T);
    const sLab = (x, d) => T ? (d < 0 ? '이전 말씀' : '다음 말씀') : x ? dlabel(x) : (d < 0 ? '이전 날' : '다음 날');
    const sDays = sb.days, lastOfSub = sDays[sDays.length - 1] === day.id;
    const lastOfTp = lastOfSub && tp.subs[tp.subs.length - 1].id === sb.id;
    let end = `<div class="dayend"><div class="rdline"><button class="readbtn ${isRead(day.id) ? 'on' : ''}" data-read="${day.id}"><span class="cb"></span><span>${T ? '' : dlabel(day) + ' '}읽기 완료</span></button></div><div class="rdhint">누르면 표시 · 다시 누르면 취소</div></div><!--DEEP--><div class="dayend rest">
      <div class="toclinks navgrid"><button data-go="#/toc/date?v=${day.vol}">일자별 목차</button><span>|</span><button data-go="#/toc/topic?v=${day.vol}">주제별 목차</button><button class="prevbtn" ${prv ? `data-prevday="${prv.id}"` : 'disabled'}>‹ ${sLab(prv, -1)}</button><i></i><button class="nextbtn" ${nxt ? `data-nextday="${nxt.id}"` : 'disabled'}>${sLab(nxt, 1)} ›</button></div>`;
    if (lastOfSub) end += `<div class="unitend"><div class="ut">「${esc(sb.title)}」</div><div class="line">단원 끝</div></div>`;
    if (lastOfTp) end += `<div class="topicend"><div class="tt">「${esc(tp.title)}」</div><div class="line">주제 끝</div></div>`;
    end += '</div>';
    if (T) end = `<div class="datelink"><button data-go="#/read/${day.id}">일자별로 읽기</button></div>` + end;
    const li = h.lastIndexOf('<p class="v"'); // 마지막 구절과 읽기 완료를 같은 쪽에
    const [first, rest] = end.split('<!--DEEP-->'); // 읽기 완료 → 더 깊고 넓게 읽기 → 목차·다음 날
    h = li >= 0 ? h.slice(0, li) + '<div class="keep">' + h.slice(li) + first + '</div>' + deepH + rest : h + first + deepH + rest;
  } else h += deepH;
  return h;
}

/* ---------- 쪽 넘김 ---------- */
class Pager {
  constructor(box, flow, mode, cb = {}) {
    Object.assign(this, { box, flow, mode, cb, page: 0, count: 1 });
    this.onResize = () => { const a = this.anchor(); this.layout(); if (a) this.show(a); };
    window.addEventListener('resize', this.onResize);
    this.bindTouch();
    this.layout();
  }
  layout() {
    if (this.mode !== 'page') { this.flow.style.columnWidth = ''; this.flow.style.transform = ''; this.count = 1; return; }
    const W = this.W = this.box.clientWidth;
    this.flow.style.height = this.box.clientHeight + 'px';
    const px = parseFloat(getComputedStyle(this.flow).paddingLeft) || 18;
    this.flow.style.columnWidth = (W - 2 * px) + 'px'; this.flow.style.columnGap = (2 * px) + 'px';
    this.count = Math.max(1, Math.ceil((this.flow.scrollWidth - 4) / W));
    this.go(Math.min(this.page, this.count - 1), false);
  }
  go(p, anim = true) {
    if (this.mode !== 'page') return;
    p = Math.max(0, Math.min(this.count - 1, p)); this.page = p;
    this.flow.style.transition = anim ? 'transform .32s cubic-bezier(.22,.7,.25,1)' : 'none';
    this.flow.style.transform = `translateX(${-p * this.W}px)`;
    this.cb.page && this.cb.page(p, this.count);
  }
  next() { if (this.page < this.count - 1) this.go(this.page + 1); else this.cb.after && this.cb.after(); }
  prev() { if (this.page > 0) this.go(this.page - 1); else this.cb.before && this.cb.before(); }
  pageOf(el) {
    const fr = this.flow.getBoundingClientRect(), r = el.getBoundingClientRect();
    return Math.floor((r.left - fr.left + 2) / this.W);
  }
  show(el) {
    if (this.mode === 'page') this.go(this.pageOf(el), false);
    else { const top = el.getBoundingClientRect().top - this.box.getBoundingClientRect().top + this.box.scrollTop - 8; this.box.scrollTop = top; }
  }
  anchor() {
    const br = this.box.getBoundingClientRect();
    return $$('p.v', this.flow).find(p => { const r = p.getBoundingClientRect(); return this.mode === 'page' ? (r.right > br.left + 4 && r.left < br.right - 4) : r.bottom > br.top + 4; });
  }
  bindTouch() {
    let sx, sy, st, moved, drag = false;
    // 쪽 넘기기: 손가락 끌기를 앱이 끝까지 받음 (안드로이드 크롬이 끌기를 가로채 「취소」로 되돌리던 문제, 0.9.33)
    this.box.style.touchAction = this.mode === 'page' ? 'none' : '';
    this.down = e => { if (e.button > 0) return; sx = e.clientX; sy = e.clientY; st = Date.now(); moved = false; drag = false; };
    this.move = e => { // 쪽 넘기기: 손가락을 따라 화면이 움직임
      if (sx == null) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 10 || Math.abs(dy) > 10) moved = true;
      if (this.mode !== 'page' || hasSel() || sheetOpen() || OWNSEL) return;
      if (!drag && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.3) drag = true;
      if (drag) { const edge = (dx > 0 && this.page === 0) || (dx < 0 && this.page === this.count - 1) ? .35 : 1; this.flow.style.transition = 'none'; this.flow.style.transform = `translateX(${-this.page * this.W + dx * edge}px)`; }
    };
    this.up = e => {
      if (sx == null) return;
      const dx = e.clientX - sx, dy = e.clientY - sy, dt = Date.now() - st; sx = null;
      if (OWNSEL || hasSel() || sheetOpen() || Date.now() - ovJustClosed < 700 || Date.now() - lastSelAt < 900) { drag = false; return; }
      if (e.target.closest('button,a,.mm,h2.ph.sel,.bx')) return;
      if (drag) { drag = false; if (Math.abs(dx) > this.W * .12 || (Math.abs(dx) > 40 && dt < 300)) { dx < 0 ? this.next() : this.prev(); if ((dx < 0 && this.page === this.count - 1) || (dx > 0 && this.page === 0)) this.go(this.page); } else this.go(this.page); return; }
      if (!moved && dt < 350) { // 짧게 톡: 양옆은 쪽 넘기기, 가운데만 메뉴 (스크롤에서도 가운데만)
        const W = this.box.clientWidth, x = e.clientX - this.box.getBoundingClientRect().left;
        if (x < W * 0.2) { if (this.mode === 'page') this.prev(); }
        else if (x > W * 0.8) { if (this.mode === 'page') this.next(); }
        else this.cb.tap && this.cb.tap();
      }
    };
    this.box.addEventListener('pointerdown', this.down);
    this.box.addEventListener('pointermove', this.move);
    this.box.addEventListener('pointerup', this.up);
    this.box.addEventListener('pointercancel', () => { if (drag) { drag = false; this.go(this.page); } sx = null; });
    if (this.mode === 'scroll') { this.onScroll = () => this.cb.scroll && this.cb.scroll(); this.box.addEventListener('scroll', this.onScroll, { passive: true }); }
  }
  destroy() { window.removeEventListener('resize', this.onResize); }
}

/* ---------- 읽기 화면 ---------- */
// 위쪽 날짜·주제 양옆의 작은 ‹ › (0.9.34)
const harr = (day, d, topic) => `<button class="rar ${d < 0 ? 'l' : 'r'}" data-hstep="${d}" ${stepDay(day, d, !!topic) ? '' : 'disabled'} aria-label="${d < 0 ? '이전' : '다음'}">${d < 0 ? '‹' : '›'}</button>`;
let RD_RUN = null;
async function vRead(id, at, fromMemo, deepX, topic) {
  if (RETURN_AT && RETURN_AT.day === id && !at) at = RETURN_AT.at; RETURN_AT = null;
  const day = D.days[id];
  if (!day) return go('#/', true);
  if (pager) { pager.destroy(); pager = null; }
  await loadVol(day.vol); setVolClass(day.vol);
  if (deepX != null) deepOpen.add(`${id}-p${day.p.length + +deepX + 1}`);
  await restorePAR(day);
  const mode = ST.set.mode;
  const tpT = D.topics[day.t].title, sbT = D.subs[day.s].title;
  const sl = SLIDE; SLIDE = '';
  $('#app').innerHTML = `<div class="reader ${mode === 'scroll' ? 'scrollmode' : ''} ${sl ? 'sl-' + sl : ''}" id="rd">
    <div class="rhead ${topic ? 'tm' : ''} ${fromMemo ? 'frommemo' : ''}" id="rhd"><div class="rh1"><span class="rhl"><button class="rhome" data-go="#/" aria-label="홈">${icon('home')}</button><button class="rchip" data-rhome="${topic ? 'topic' : 'date'}"><span class="vn">${vlabel(day.vol)}</span>${topic ? '주제별 읽기' : '일자별 읽기'}</button></span><button class="rsr" data-go="#/find" aria-label="찾기">${icon('search')}</button></div>
      ${topic ? '' : `<div class="rdate">${harr(day, -1, 0)}<span>${dlabel(day)}</span>${harr(day, 1, 0)}</div>`}<div class="rtp">${topic ? harr(day, -1, 1) : ''}${brkT(day.t, tpT)}${topic ? harr(day, 1, 1) : ''}</div><div class="cln"></div><div class="rsb">${brkT(day.s, sbT)}</div></div>
    ${fromMemo ? memoBand(fromMemo, id, at, deepX) : ''}
    <div class="pages" id="pg"><div class="flow" id="fl">${dayHTML(day, { noDeep: !!fromMemo && deepX == null, topic, noHead: true })}</div></div>
    <div class="pnum" id="pn"></div></div>`;
  const box = $('#pg'), fl = $('#fl'), rhd = $('#rhd'), mb = $('#mband');
  const placeTop = () => { const h = rhd.offsetHeight; document.documentElement.style.setProperty('--rhh', h + 'px'); if (mb) mb.style.top = h + 'px'; box.style.top = (h + (mb ? mb.offsetHeight : 0) + 14) + 'px'; };
  placeTop();
  rhd.addEventListener('click', e => { const b = e.target.closest('[data-hstep]'); if (!b || b.disabled) return; e.stopPropagation(); const x = stepDay(day, +b.dataset.hstep, !!topic); if (!x) return; SLIDE = +b.dataset.hstep > 0 ? 'next' : 'prev'; go(`#/read/${x.id}${topic ? '?t=1' : ''}`, true); });
  if ($('.rchip', rhd)) $('.rchip', rhd).onclick = e => { e.stopPropagation(); ST.set.home = e.currentTarget.dataset.rhome; save(); go('#/'); };
  const T = topic ? '&t=1' : '', T1 = topic ? '?t=1' : '';
  // 최근 읽은 곳: 일자별·주제별에서 읽으면 그쪽만, 메모·검색·되새김 등 다른 경로에서 열면 쪽을 넘기거나 5초 이상 머물렀을 때 둘 다
  const other = !!fromMemo || new URLSearchParams(location.hash.split('?')[1] || '').get('o') === '1';
  let real = !other, first = null; const myRun = {}; RD_RUN = myRun;
  const saveRecent = () => { const a = pager && pager.anchor(); if (!a) return; const k = a.dataset.pid + ':' + a.dataset.v;
    if (!real) { if (first == null) { first = k; return; } if (k === first) return; real = true; }
    const r = { day: id, pid: a.dataset.pid, v: +a.dataset.v, ts: Date.now() }; if (other) { ST.recentT = r; ST.recentD = r; ST.recent = r; } else if (topic) ST.recentT = r; else { ST.recentD = r; ST.recent = r; } save(); };
  if (other) setTimeout(() => { if (RD_RUN !== myRun || !pager) return; real = true; saveRecent(); }, 5000);
  const hint = () => {};
  let sT;
  pager = new Pager(box, fl, mode, {
    page: (p, n) => { const pn = $('#pn'); if (!pn) return; pn.textContent = n > 1 ? `${p + 1} / ${n}` : ''; hint(); saveRecent(); },
    after: () => { const n = stepDay(day, 1, topic); if (n) { SLIDE = 'next'; go(`#/read/${n.id}${T1}`, true); } },
    before: () => { const n = stepDay(day, -1, topic); if (n) { SLIDE = 'prev'; go(`#/read/${n.id}?at=end${T}`, true); } },
    tap: () => readPanel(day, topic),
    scroll: () => { hint(); clearTimeout(sT); sT = setTimeout(saveRecent, 400); },
  });
  await document.fonts.ready; placeTop(); pager.layout();
  if (at === 'end') pager.go(pager.count - 1, false);
  else if (deepX != null && !at) { const el = $(`[data-deep="${id}-p${day.p.length + +deepX + 1}"]`, fl); if (el) pager.show(el); }
  else if (at) { const [pid, v] = at.split(':'); const el = $(`p.v[data-pid="${pid}"][data-v="${v}"]`, fl); if (el) pager.show(el); }
  else pager.go(0, false);
  hint(); saveRecent();
  fl._opts = { noDeep: !!fromMemo && deepX == null, topic, noHead: true };
  fl._t = T1;
  bindFlow(fl, day, () => { const a = pager && pager.anchor(); vRead(id, a ? `${a.dataset.pid}:${a.dataset.v}` : null, fromMemo, deepX, topic); });
  if ($('#mband')) bindBand();
  setTimeout(() => tipShow('g1'), 700);
}
/* 책 속 가운데를 누르면 뜨는 메뉴 (MRAe 모양): 아이콘 5개 · 누른 것만 펼침 */
let RP_TAB = '';
function readPanel(day, topic, memo) {
  const p = $('#rpanel'); if (p.hidden) RP_TAB = ''; // 다시 열 때는 늘 같은 모습(탭 줄만)
  let tabs = [['mode', `<span class="rpi">${icon('book')}</span>읽는 방식`], ['fs', '<span class="rpi gg"><span class="a">가</span><span class="b">가</span></span>글자 크기'], ['font', '<span class="rpi aa">Aa</span>글꼴'], ['gap', `<span class="rpi">${icon('lsp')}</span>간격`], ['theme', '<span class="rpi dotc"></span>배경색']];
  if (memo) { tabs = tabs.filter(t => t[0] !== 'font'); if (RP_TAB === 'font') RP_TAB = ''; }
  const sub = k => {
    const s = ST.set, seg = (key, arr) => `<div class="rseg">${arr.map(([v, t]) => `<button data-k="${key}" data-v="${v}" class="${String(s[key]) === String(v) ? 'on' : ''}"${key === 'font' ? ` data-f="${v}"` : ''}>${t}</button>`).join('')}</div>`;
    if (k === 'mode') return memo ? seg('mmode', [['scroll', '스크롤'], ['page', '쪽 넘기기']]) : seg('mode', [['scroll', '스크롤'], ['page', '쪽 넘기기']]);
    if (k === 'fs') return `<div class="rstep"><button data-fs="-1"><span style="font-size:13px">가</span>−</button><b>${s.fs}</b><button data-fs="1"><span style="font-size:19px">가</span>+</button></div>`;
    if (k === 'font') return seg('font', FONTS.slice(0, 4));
    if (k === 'gap') return `<div class="rrow"><span class="rlab">줄 간격</span><div class="rseg">${LH_STEPS.map(([t, v]) => `<button data-lh="${v}" class="${Math.abs(s.lh - v) < .06 ? 'on' : ''}">${t}</button>`).join('')}</div></div><div class="rrow"><span class="rlab">여백</span>${seg('pad', PADS.map((x, i) => [i, x[1]]))}</div>`;
    if (k === 'theme') return `<div class="rseg th">${THEMES.map(([v, t]) => `<button data-k="theme" data-v="${v}" class="${s.theme === v ? 'on' : ''}"><i class="sw ${v}"></i>${t}</button>`).join('')}</div>`;
    return '';
  };
  const draw = () => {
    p.innerHTML = `${memo ? `<div class="rpact ico"><button data-ma="edit" aria-label="수정">${icon('pen')}</button><button data-ma="copy" aria-label="복사">${icon('copy')}</button><button data-ma="share" aria-label="공유">${icon('share')}</button><button data-ma="dl" aria-label="다운로드">${icon('down')}</button></div>` : ''}<div class="rptabs">${tabs.map(([k, t]) => `<button data-tab="${k}" class="${RP_TAB === k ? 'on' : ''}">${t}</button>`).join('')}<button class="rpx" data-rp="close" aria-label="닫기">${icon('check')}</button></div>
      ${RP_TAB ? `<div class="rpsub">${sub(RP_TAB)}</div>` : ''}`;
  };
  draw(); openOverlay(p);
  const relayout = () => { if (pager) { const a = pager.anchor(); setTimeout(() => { pager.layout(); if (a) pager.show(a); }, 30); } };
  p.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    const s = ST.set;
    if (b.dataset.rp === 'close') { closeOverlay(); return; }
    if (b.dataset.ma) { const a = b.dataset.ma; closeOverlay(); setTimeout(() => { if (a === 'edit') { const x = $('[data-go^="#/edit/"]'); if (x) go(x.dataset.go); } else if (a === 'copy') $('#mcopy') && $('#mcopy').click(); else if (a === 'share') $('#mshare') && $('#mshare').click(); else if (a === 'dl') memoDownload(); }, 60); return; }
    if (b.dataset.tab) { RP_TAB = RP_TAB === b.dataset.tab ? '' : b.dataset.tab; draw(); return; }
    if (b.dataset.fs) { s.fs = Math.max(14, Math.min(30, s.fs + +b.dataset.fs)); }
    else if (b.dataset.lh) { s.lh = +b.dataset.lh; }
    else if (b.dataset.k) { s[b.dataset.k] = isNaN(+b.dataset.v) ? b.dataset.v : +b.dataset.v; }
    else return;
    save(); applyView(); draw();
    if (b.dataset.k === 'mmode') { closeOverlay(); setTimeout(memoPager, 60); return; }
    if (b.dataset.k === 'mode') { const fl = $('#fl'); closeOverlay(); setTimeout(() => fl && fl._rerender && fl._rerender(), 60); return; }
    if (memo) { if (document.documentElement.classList.contains('mpage')) setTimeout(memoPager, 60); return; } // 메모 쪽 넘기기도 새 간격으로 다시 나눔
    relayout();
  };
}

function bindFlow(fl, day, rerender) {
  fl.addEventListener('click', e => {
    const r = e.target.closest('[data-read]');
    if (r) { const on = !isRead(r.dataset.read); setRead(r.dataset.read, on); r.classList.toggle('on', on); r.classList.remove('pop'); void r.offsetWidth; r.classList.add('pop'); return; }
    const nd = e.target.closest('[data-nextday]'); if (nd) { SLIDE = 'next'; go(`#/read/${nd.dataset.nextday}${fl._t || ''}`, true); return; }
    const pd = e.target.closest('[data-prevday]'); if (pd) { SLIDE = 'prev'; go(`#/read/${pd.dataset.prevday}${fl._t || ''}`, true); return; }
    const mm = e.target.closest('.mm');
    if (mm) {
      e.stopPropagation(); const p = mm.closest('p.v'), ids = (D.memoMark && D.memoMark[p.dataset.pid + ':' + p.dataset.v]) || D.memoAt[day.id + ':' + p.dataset.v] || [];
      if (ids.length > 1) memoPick(ids); else go(`#/memo/${mm.dataset.memo}`);
      return;
    }
    const bc = e.target.closest('[data-bcs]'); if (bc) { const j = +bc.dataset.bcs.split('-p')[1] - 1; openAI(`${day.p[j].ref}\n\n${TRIG_BCS}`); return; }
    const du = e.target.closest('[data-dual]');
    if (du) { const pid = du.dataset.dual; if (dyOf(pid).bar) { DBAR.delete(pid); versesOfPid(pid).forEach(v => KRV_SHOW.delete(pid + ':' + v)); } else DBAR.add(pid); rerender(); return; }
    const ex = e.target.closest('[data-ext]');
    if (ex) { const pid = ex.dataset.pid, p = day.pp[+pid.split('-p')[1] - 1]; openExt(EXT[ex.dataset.ext].url(p)); return; }
    const dv = e.target.closest('[data-dv]');
    if (dv) { toggleParallel(day, dv.dataset.pid, dv.dataset.dv, rerender); return; }
    const dt = e.target.closest('[data-dtg]');
    if (dt) { const pid = dt.dataset.dtg; deepOpen.has(pid) ? deepOpen.delete(pid) : deepOpen.add(pid); const keep = pid; restorePAR(day).then(() => { fl.innerHTML = dayHTML(day, Object.assign({ noHead: true }, fl._opts || {})); if (pager) { pager.layout(); const el = $(`[data-deep="${keep}"]`, fl); if (el) pager.show(el); } }); return; }
    const bx = e.target.closest('[data-par]');
    if (bx) { parSheet(day, bx); return; }
  });
  // 단락 제목 길게 누르기
  let t, sx, sy;
  fl.addEventListener('pointerdown', e => {
    const h = e.target.closest('h2.ph'); if (!h) return;
    sx = e.clientX; sy = e.clientY;
    t = setTimeout(() => { h.classList.add('sel'); passageSheet(day, h.dataset.pid, h); }, 480);
  });
  const cancel = e => { if (t && (e.type !== 'pointermove' || Math.abs(e.clientX - sx) > 8 || Math.abs(e.clientY - sy) > 8)) { clearTimeout(t); t = null; } };
  fl.addEventListener('pointermove', cancel); fl.addEventListener('pointerup', cancel); fl.addEventListener('pointercancel', cancel);
  fl.addEventListener('contextmenu', e => { if (e.target.closest('h2.ph')) e.preventDefault(); });
  fl._rerender = rerender;
  ownSelect(fl, {
    accept: n => !!(n.nodeType === 3 ? n.parentElement : n).closest('p.v .t,.bx.krv'),
    skip: tg => !!tg.closest('button,.mm,h2.ph,.dvbar,.deep .dh'),
    start: () => { if (sheetOpen()) hideSheet(); },
    done: (rg, rect) => {
      const el = n => (n.nodeType === 1 ? n : n.parentElement), bx = el(rg.startContainer).closest('.bx.krv');
      if (bx) { const t = rg.toString().trim(); if (!t) return; krvSheet({ fl, pid: bx.dataset.pid, v: +bx.dataset.v, text: t, whole: t === bx.textContent.trim() }); keepVisible(rect); return; }
      const si = selFromRange(rg); if (!si) { try { CSS.highlights.delete('pick'); } catch (e) {} return; } selInfo = si; selHeld = true; verseSheet(); keepVisible(rect); },
  });
}

/* ---------- 선택과 메뉴 ---------- */
let touchFresh = false, selInfo = null, selT, holdT, touching = false, selHeld = false, lastSelAt = 0;
document.addEventListener('touchstart', e => { touching = true; if (!hasSel()) touchFresh = true; }, { passive: true });
document.addEventListener('touchend', () => { touching = false; }, { passive: true });
document.addEventListener('touchcancel', () => { touching = false; }, { passive: true });
function hasSel() { const s = getSelection(); return s && !s.isCollapsed && s.toString().trim().length > 0; }
function sheetOpen() { return !$('#sheet').hidden; }
function showSheet() { openOverlay($('#sheet'), sheetCleanup); $('#toast').hidden = true; setTimeout(() => tipShow('g2'), 250); }
function sheetCleanup() { ghostOut($('#sheet')); SH_POP = ''; const s = $('#sheet'); s.hidden = true; s.innerHTML = ''; s.classList.remove('dk', 'attop'); $$('h2.ph.sel').forEach(h => h.classList.remove('sel')); selInfo = null; selHeld = false; clearTimeout(holdT); try { CSS.highlights && CSS.highlights.delete('pick'); } catch (e) {} }
function hideSheet() { if (OV && OV.el === $('#sheet')) closeOverlay(); else sheetCleanup(); }
// 고른 뒤 잠시 그대로 두면 휴대폰 선택(과 휴대폰 메뉴)을 풀고 앱 색으로만 표시해 둠
function holdSel() {
  clearTimeout(holdT);
  holdT = setTimeout(() => {
    if (touching) return holdSel();
    if (!hasSel() || !selInfo) return;
    const rg = getSelection().getRangeAt(0).cloneRange(), rect = rg.getBoundingClientRect();
    if (window.CSS && CSS.highlights && typeof Highlight !== 'undefined') { CSS.highlights.set('pick', new Highlight(rg)); selHeld = true; getSelection().removeAllRanges(); }
    verseSheet(); keepVisible(rect);
  }, 900);
}
function keepVisible(rect) { // 고른 글이 메뉴에 가리지 않게: 위쪽 절반이면 메뉴는 아래, 아래쪽 절반이면 위
  const sh = $('#sheet'); if (sh.hidden) return;
  sh.classList.remove('attop', 'compact');
  if ((rect.top + rect.bottom) / 2 > innerHeight / 2) sh.classList.add('attop');
  const r = sh.getBoundingClientRect(), hit = !(rect.bottom < r.top - 6 || rect.top > r.bottom + 6);
  if (!hit) return;
  const box = $('#pg');
  if (box && ST.set.mode === 'scroll') { box.scrollTop += sh.classList.contains('attop') ? rect.top - r.bottom - 20 : rect.bottom - r.top + 24; return; }
  sh.classList.add('compact'); // 쪽 넘기기: 메뉴를 줄여 첫 줄은 꼭 보이게
}
let ovJustClosed = 0;
function onDocDown(e) {
  if (sheetOpen() && !e.target.closest('#sheet,#modal')) { const f = $('#sheet')._apply; $('#sheet')._apply = null; hideSheet(); ovJustClosed = Date.now(); f && f(); }
  if (OV && (OV.el.id === 'rpanel' || OV.el.id === 'uipop') && !OV.el.contains(e.target) && !e.target.closest('[data-act=ui],[data-act=sort],[data-cmd]')) { closeOverlay(); ovJustClosed = Date.now(); }
  if (MM_HELD && !e.target.closest('#mmenu')) hideMemoMenu();
}
function offsetIn(t, node, off) { const r = document.createRange(); r.setStart(t, 0); r.setEnd(node, off); return r.toString().length; }
function onSelChange() {
  clearTimeout(selT);
  selT = setTimeout(() => {
    const s = getSelection();
    if (!hasSel()) { if (selInfo && !selHeld) hideSheet(); return; }
    if (selHeld) { selHeld = false; try { CSS.highlights.delete('pick'); } catch (e) {} }
    const rg = s.getRangeAt(0);
    const fl = rg.commonAncestorContainer.nodeType === 1 ? rg.commonAncestorContainer.closest('.flow') : rg.commonAncestorContainer.parentElement.closest('.flow');
    if (!fl) return;
    const pa = (rg.startContainer.nodeType === 1 ? rg.startContainer : rg.startContainer.parentElement).closest('p.v');
    const pb = (rg.endContainer.nodeType === 1 ? rg.endContainer : rg.endContainer.parentElement).closest('p.v');
    if (!pa || !pb) return;
    const ta = $('.t', pa), tb = $('.t', pb);
    touchFresh = false; lastSelAt = Date.now(); // 고른 만큼만 (구절 전체로 저절로 넓히지 않음)
    const all = $$('p.v', fl);
    const ia = all.indexOf(pa), ib = all.indexOf(pb);
    const items = all.slice(ia, ib + 1).map((p, k) => {
      const t = $('.t', p), len = t.textContent.length;
      const s0 = k === 0 && ta.contains(rg.startContainer) ? offsetIn(ta, rg.startContainer, rg.startOffset) : 0;
      const e0 = p === pb && tb.contains(rg.endContainer) ? offsetIn(tb, rg.endContainer, rg.endOffset) : len;
      return { pid: p.dataset.pid, v: +p.dataset.v, s: s0, e: Math.max(s0, e0), len };
    }).filter(x => x.e > x.s);
    if (!items.length) return;
    const day = D.days[items[0].pid.split('-p')[0]];
    const whole = items.length === 1 && items[0].s === 0 && items[0].e === items[0].len;
    selInfo = { fl, day, items, mode: items.length > 1 ? 'multi' : whole ? 'verse' : 'part', text: s.toString().trim() };
    holdSel(); // 손을 떼고 잠시 멈추면 그때 앱 메뉴 (휴대폰 메뉴와 겹치지 않게)
  }, 220);
}
/* ---------- 앱이 직접 고르기: 길게 눌러 낱말 → 그대로 끌어 넓히기 → 손 떼면 메뉴 (휴대폰 메뉴 없음) ---------- */
let OWNSEL = false;
// 쪽 넘기기에서 고른 끝이 그 쪽 끝에 닿으면 「이어서 선택하기 ›」 → 다음 쪽에서 이어 고르기 (본문·메모)
function contHide() { const b = $('#contsel'); if (b) b.hidden = true; }
function contOffer(root, rng) {
  contHide(); if (!rng || rng.collapsed) return;
  const book = pager && pager.mode === 'page' && root.classList.contains('flow') && pager.page < pager.count - 1;
  const memo = MPG && MPG.hasNext && MPG.hasNext() && root.id === 'mb';
  if (!book && !memo) return;
  const rs = [...rng.getClientRects()].filter(q => q.width > 0); if (!rs.length) return;
  const endR = rs[rs.length - 1];
  if (book) { const br = pager.box.getBoundingClientRect(); if (endR.bottom < br.bottom - br.height * .3) return; } // 쪽 아래쪽에서 끝났을 때만
  else { const lim = MPG.bottom(); if (endR.bottom < lim - (lim * .3)) return; }
  let b = $('#contsel'); if (!b) { b = document.createElement('button'); b.id = 'contsel'; b.className = 'contsel'; b.textContent = '이어서 선택하기 ›'; document.body.append(b); }
  const bar = $('.bar'); b.style.top = ((bar ? bar.getBoundingClientRect().bottom : 0) + 8) + 'px'; b.hidden = false;
  b.onpointerdown = e => e.stopPropagation();
  b.onclick = e => {
    e.stopPropagation(); contHide();
    if (book) hideSheet(); else hideMemoMenu();
    if (!root._cont || !root._cont()) return;
    book ? pager.next() : MPG.next();
    toast('이어서 고를 끝을 누르거나, 누른 채 끌어 주세요', 3200);
  };
}
window.addEventListener('hashchange', contHide);
document.addEventListener('pointerdown', e => { if (!e.target.closest('#contsel,#sheet,#mmenu,#mpanel')) contHide(); }, true);
function ownSelect(root, opts) {
  if (root._own) return; root._own = 1;
  let t = null, sx = 0, sy = 0, active = false, anchor = null, rng = null, cont = false, last = null;
  root._cont = () => { if (!last) return false; cont = true; anchor = last.a; rng = last.r; paint(); return true; }; // 이어서 선택하기: 다음 터치는 앞 선택의 시작에서 이어짐
  const caret = (x, y) => { const r = document.caretRangeFromPoint ? document.caretRangeFromPoint(x, y) : null; return r && root.contains(r.startContainer) && opts.accept(r.startContainer) ? r : null; };
  const wordAt = r => {
    const n = r.startContainer; if (n.nodeType !== 3) { const w = document.createRange(); w.selectNodeContents(n); return w; }
    const s = n.data; let a = Math.min(r.startOffset, s.length), b = a;
    while (a > 0 && !/\s/.test(s[a - 1])) a--; while (b < s.length && !/\s/.test(s[b])) b++;
    if (b === a && b < s.length) b++;
    const w = document.createRange(); w.setStart(n, a); w.setEnd(n, b); return w;
  };
  const paint = () => { try { if (window.CSS && CSS.highlights && typeof Highlight !== 'undefined') CSS.highlights.set('pick', new Highlight(rng)); } catch (e) {} };
  const extend = (x, y) => {
    const c = caret(x, y); if (!c) return;
    const r = document.createRange();
    if (anchor.compareBoundaryPoints(Range.START_TO_START, c) <= 0) { r.setStart(anchor.startContainer, anchor.startOffset); r.setEnd(c.startContainer, c.startOffset); if (r.compareBoundaryPoints(Range.END_TO_END, anchor) < 0) r.setEnd(anchor.endContainer, anchor.endOffset); }
    else { r.setStart(c.startContainer, c.startOffset); r.setEnd(anchor.endContainer, anchor.endOffset); }
    rng = r; paint();
  };
  root.addEventListener('touchstart', e => {
    if (e.touches.length !== 1 || (opts.skip && opts.skip(e.target))) { clearTimeout(t); return; }
    const p = e.touches[0]; sx = p.clientX; sy = p.clientY; clearTimeout(t); contHide();
    if (cont && anchor) { cont = false; active = true; OWNSEL = true; opts.start && opts.start(); extend(sx, sy); return; }
    cont = false;
    t = setTimeout(() => { const c = caret(sx, sy); if (!c) return; active = true; OWNSEL = true; opts.start && opts.start(); anchor = wordAt(c); rng = anchor.cloneRange(); paint(); try { navigator.vibrate && navigator.vibrate(12); } catch (er) {} }, 450);
  }, { passive: true });
  root.addEventListener('touchmove', e => {
    const p = e.touches[0];
    if (!active) { if (Math.hypot(p.clientX - sx, p.clientY - sy) > 8) clearTimeout(t); return; }
    e.preventDefault(); extend(p.clientX, p.clientY);
  }, { passive: false });
  const end = () => { clearTimeout(t); if (!active) return; active = false; setTimeout(() => { OWNSEL = false; }, 60); lastSelAt = Date.now(); last = { a: anchor, r: rng }; opts.done(rng, rng.getBoundingClientRect()); contOffer(root, rng); };
  root.addEventListener('touchend', end); root.addEventListener('touchcancel', end);
  root.addEventListener('contextmenu', e => e.preventDefault());
}
function selFromRange(rg) { // 고른 범위 → 구절별 (시작·끝 글자 위치)
  const el = n => (n.nodeType === 1 ? n : n.parentElement);
  const fl = el(rg.commonAncestorContainer).closest('.flow'); if (!fl) return null;
  const pa = el(rg.startContainer).closest('p.v'), pb = el(rg.endContainer).closest('p.v'); if (!pa || !pb) return null;
  const ta = $('.t', pa), tb = $('.t', pb), all = $$('p.v', fl), ia = all.indexOf(pa), ib = all.indexOf(pb);
  const items = all.slice(ia, ib + 1).map((p, k) => {
    const t = $('.t', p), len = t.textContent.length;
    const s0 = k === 0 && ta.contains(rg.startContainer) ? offsetIn(ta, rg.startContainer, rg.startOffset) : 0;
    const e0 = p === pb && tb.contains(rg.endContainer) ? offsetIn(tb, rg.endContainer, rg.endOffset) : len;
    return { pid: p.dataset.pid, v: +p.dataset.v, s: s0, e: Math.max(s0, e0), len };
  }).filter(x => x.e > x.s);
  if (!items.length) return null;
  const day = D.days[items[0].pid.split('-p')[0]], whole = items.length === 1 && items[0].s === 0 && items[0].e === items[0].len;
  return { fl, day, items, mode: items.length > 1 ? 'multi' : whole ? 'verse' : 'part', text: rg.toString().trim() };
}

function refOf(items) {
  const d = D.days[items[0].pid.split('-p')[0]], p = d.pp[+items[0].pid.split('-p')[1] - 1];
  const a = items[0].v, b = items[items.length - 1].v;
  return `${p.book || String(p.ref).replace(/\s*\d.*$/, '')} ${p.ch}:${a}${b !== a ? '~' + b : ''}`;
}
function selVersesText(items) { return items.map(x => (items.length > 1 ? x.v + ' ' : '') + vtext(x.pid, x.v)).join('\n'); }
function sameMark(m, x, k, c) { return m.pid === x.pid && m.v === x.v && m.s === x.s && m.e === x.e && m.k === k && (k === 'b' || m.c === c); }
let SH_POP = '';
function pickMark(items) { // 구절 전체를 고른 경우 앱 색으로 표시 유지
  try {
    if (!window.CSS || !CSS.highlights || typeof Highlight === 'undefined') return;
    const rs = items.filter(x => x.s === 0 && x.e === x.len).map(x => { const t = $(`p.v[data-pid="${x.pid}"][data-v="${x.v}"] .t`); if (!t) return null; const r = document.createRange(); r.selectNodeContents(t); return r; }).filter(Boolean);
    if (rs.length) CSS.highlights.set('pick', new Highlight(...rs)); else CSS.highlights.delete('pick');
  } catch (e) {}
}
function verseSheet() {
  const S = selInfo; if (!S) return;
  const it = S.items, ai = ST.set.ai !== 'none';
  const on = (k, c) => it.every(x => ST.marks.some(m => sameMark(m, x, k, c)));
  const bmOn = it.length === 1 && isBm(it[0].pid, it[0].v);
  const hlOn = HL.some(c => on('hl', c)), ulOn = UL.some(c => on('ul', c));
  const partial = it.some(x => x.s > 0 || x.e < x.len);
  const sh = $('#sheet'); sh.classList.add('dk');
  const B = (attr, inner, lab, onc) => `<button class="vb ${onc ? 'on' : ''}" ${attr} aria-label="${lab}">${inner}<small>${lab}</small></button>`;
  const krvOn = it.every(x => KRV_SHOW.has(x.pid + ':' + x.v));
  sh.innerHTML = `<div class="vsh">
    <div class="vtop"><span>${esc(refOf(it))}</span>${partial ? '<button class="whole" data-whole="1">구절 전체</button>' : ''}</div>

    ${SH_POP ? `<div class="pop">${SH_POP === 'hl' ? HL.map((c, i) => `<button class="dot ${on('hl', c) ? 'on' : ''}" style="background:${c}" data-mk="hl" data-c="${c}" aria-label="${HL_NAME[i]} 칠하기"></button>`).join('') : UL.map(c => `<button class="ulb ${on('ul', c) ? 'on' : ''}" style="--c:${c}" data-mk="ul" data-c="${c}" aria-label="밑줄"></button>`).join('')}</div>` : ''}
    <div class="vgrid2 ${ai ? '' : 'noai'}">${ai ? `<button class="aib" data-ai="ask">${icon('ask')}<span>AI와<br>간단 Q&amp;A</span></button>` : ''}<div class="vrow">${B('data-pop="hl"', `<span class="hlg">${icon('hl')}</span>`, '하이라이트', hlOn || SH_POP === 'hl')}${B('data-pop="ul"', '<span class="uglyph">U</span>', '밑줄', ulOn || SH_POP === 'ul')}${B('data-mk="b"', '<span class="bglyph">B</span>', '진하게', on('b'))}${B('data-mk="clear"', icon('er'), '삭제')}</div>
      ${ai ? `<button class="aib" data-ai="tc">${icon('gem')}<span>AI로<br>번역 비교</span></button>` : ''}<div class="vrow">${B('data-a="memo"', icon('memo'), '메모')}${B('data-a="copy"', icon('copy'), '복사')}${B('data-a="share"', icon('share'), '공유')}<span class="vb"></span></div>
    </div></div>`;
  if (sh.hidden) showSheet();
  $$('[data-yv]', sh).forEach(b => b.onclick = () => { const x = it[0], p = D.days[x.pid.split('-p')[0]].pp[+x.pid.split('-p')[1] - 1]; openExt(EXT[b.dataset.yv].url(p, it[0].v, it[it.length - 1].v)); });
  const krvB = $('[data-krv]', sh); if (krvB) krvB.onclick = async () => { // 개역한글은 본문 속 그 구절 바로 아래에
    if (!krvOn && !(await loadKRV(S.day))) { toast('개역한글 본문을 불러오지 못했습니다'); return; }
    it.forEach(x => { const k = x.pid + ':' + x.v; if (krvOn) KRV_SHOW.delete(k); else KRV_SHOW.add(k); });
    holdNow(); redrawVerses(S.fl, it); pickMark(it);
    const a = pager && pager.anchor(); if (pager) { pager.layout(); if (a) pager.show(a); }
    const fl = S.fl; it.map(x => x.pid).filter((v, i, a2) => a2.indexOf(v) === i).forEach(pid => { const row = $(`.phrow h2.ph[data-pid="${pid}"]`, fl); const hb = row && row.parentElement.querySelector('.hb.dual'); if (hb) hb.classList.toggle('on', dyOf(pid).bar); });
    verseSheet(); const p0 = $(`p.v[data-pid="${it[0].pid}"][data-v="${it[0].v}"]`, fl); if (p0) keepVisible(p0.getBoundingClientRect());
  };
  const wb = $('[data-whole]', sh); if (wb) wb.onclick = () => { it.forEach(x => { x.s = 0; x.e = x.len; }); S.mode = it.length > 1 ? 'multi' : 'verse'; S.text = it.map(x => vtext(x.pid, x.v)).join(' '); holdNow(); pickMark(it); verseSheet(); };
  if (!ST.tips.tts) { ST.tips.tts = 1; save(); setTimeout(() => toast('구절을 고를 때 구글 검색 막대가 메뉴를 가리면 사용법 맨 아래 안내를 보세요', 5200), 600); }
  $$('[data-ai]', sh).forEach(b => b.onclick = () => {
    const ref = refOf(it), body = selVersesText(it);
    if (b.dataset.ai === 'tc') return openAI(`${ref}\n${body}\n\n${S.mode === 'part' ? TRIG_TC_PART(S.text) : TRIG_TC}`);
    openAI(`${ref}\n${body}\n\n${S.mode === 'part' ? TRIG_QA_PART(S.text) : TRIG_QA}\n\n질문: `);
  });
  $$('[data-pop]', sh).forEach(b => b.onclick = () => { SH_POP = SH_POP === b.dataset.pop ? '' : b.dataset.pop; verseSheet(); });
  $$('[data-mk]', sh).forEach(b => b.onclick = () => { // 서식은 눌러도 창이 닫히지 않음
    const k = b.dataset.mk, c = b.dataset.c;
    if (k === 'clear') ST.marks = ST.marks.filter(m => !it.some(x => m.pid === x.pid && m.v === x.v && m.s < x.e && m.e > x.s));
    else if (on(k, c)) ST.marks = ST.marks.filter(m => !it.some(x => sameMark(m, x, k, c)));
    else { if (k !== 'b') ST.marks = ST.marks.filter(m => !(m.k === k && it.some(x => m.pid === x.pid && m.v === x.v && m.s === x.s && m.e === x.e))); it.forEach(x => ST.marks.push({ id: 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), day: x.pid.split('-p')[0], pid: x.pid, v: x.v, s: x.s, e: x.e, k, c: k === 'b' ? null : c, ts: Date.now() })); }
    save(); holdNow(); redrawVerses(S.fl, it); pickMark(it); verseSheet();
  });
  $$('[data-a]', sh).forEach(b => b.onclick = () => {
    const a = b.dataset.a, ref = refOf(it);
    if (a === 'memo') { // 드래그한 구절은 대표 구절란에만 (일부만 고른 곳은 진하게 표시할 위치로)
      const x = it[0], same = it.filter(y => y.pid === x.pid), last = same[same.length - 1];
      const hl = same.filter(y => { const n = y.len || vtext(y.pid, y.v).length; return y.s != null && y.e != null && !(y.s <= 0 && y.e >= n); }).map(y => `${y.v}.${y.s}.${y.e}`).join(',');
      return go(`#/edit/new?at=${x.pid}:${x.v}${last.v > x.v ? '&to=' + last.v : ''}${hl ? '&hl=' + hl : ''}`);
    }
    const txt = S.mode === 'part' ? `“${S.text}”\n— ${ref} (개역개정)` : `${ref} (개역개정)\n${selVersesText(it)}`;
    if (a === 'copy') { copy(txt); toast('복사했습니다'); }
    if (a === 'share') share(txt);
    if (a === 'bm') { toggleBm(it[0].pid, it[0].v); holdNow(); redrawVerses(S.fl, it); pickMark(it); toast(isBm(it[0].pid, it[0].v) ? '책갈피를 꽂았습니다.' : '책갈피를 뺐습니다.'); verseSheet(); return; }
    getSelection().removeAllRanges(); hideSheet();
  });
}
function krvSheet(P) { // 개역한글 줄을 골랐을 때: AI·복사·메모만
  selInfo = null; selHeld = true;
  const sh = $('#sheet'); sh.classList.add('dk'); const ai = ST.set.ai !== 'none';
  const ref = refOf([{ pid: P.pid, v: P.v }]);
  const B = (a, ic, lab) => `<button class="vb" data-pa="${a}" aria-label="${lab}">${icon(ic)}<small>${lab}</small></button>`;
  sh.innerHTML = `<div class="vsh"><div class="vtop"><span>개역한글 · ${esc(ref)}</span></div>
    <div class="pgrid">${ai ? `<button class="aib" data-pa="ask">${icon('ask')}<span>AI와<br>간단 Q&amp;A</span></button><button class="aib" data-pa="tc">${icon('gem')}<span>AI로<br>번역 비교</span></button>` : ''}<button class="aib" data-pa="copy">${icon('copy')}<span>복사</span></button><button class="aib" data-pa="memo">${icon('memo')}<span>메모</span></button></div></div>`;
  if (sh.hidden) showSheet();
  const body = `${ref} (개역한글)\n${P.text}`;
  $$('[data-pa]', sh).forEach(b => b.onclick = () => {
    const a = b.dataset.pa;
    if (a === 'ask') return openAI(`${body}\n\n${P.whole ? TRIG_QA : TRIG_QA_PART(P.text)}\n\n질문: `);
    if (a === 'tc') return openAI(`${body}\n\n${P.whole ? TRIG_TC : TRIG_TC_PART(P.text)}`);
    if (a === 'memo') return go(`#/edit/new?at=${P.pid}:${P.v}&q=${encodeURIComponent(P.text + ' (개역한글)')}`);
    if (a === 'copy') { copy(`“${P.text}”\n— ${ref} (개역한글)`); toast('복사했습니다'); }
    hideSheet();
  });
}
function holdNow() { selHeld = true; clearTimeout(holdT); try { getSelection().removeAllRanges(); } catch (e) {} }
function redrawVerses(fl, items) {
  items.forEach(x => {
    const p = $(`p.v[data-pid="${x.pid}"][data-v="${x.v}"]`, fl); if (!p) return;
    while (p.nextElementSibling && p.nextElementSibling.classList.contains('bx')) p.nextElementSibling.remove();
    const day = D.days[x.pid.split('-p')[0]]; p.outerHTML = verseHTML(day, x.pid, x.v, vtext(x.pid, x.v));
  });
}
function toggleBm(pid, v) {
  const i = ST.bm.findIndex(b => b.pid === pid && b.v === v);
  if (i >= 0) ST.bm.splice(i, 1); else ST.bm.push({ day: pid.split('-p')[0], pid, v, ts: Date.now() });
  save();
}
function passageSheet(day, pid, h) {
  const j = +pid.split('-p')[1] - 1, p = day.p[j];
  const bmOn = isBm(pid, null);
  const sh = $('#sheet');
  sh.innerHTML = `<div class="what">${esc(p.ref)} 본문 전체</div>
    ${ST.set.ai !== 'none' ? `<button class="aibtn ctx" id="ai">${compassSVG()}<div><b>AI로 배경·문맥 살피기</b><small>본문과 관련해 지침대로 살핀 결과 보기</small></div><span class="go">›</span></button>` : ''}
    <div class="acts"><button data-a="copy">${icon('copy')}본문 복사</button><button data-a="share">${icon('share')}본문 공유</button></div>`;
  showSheet();
  const txt = () => `${p.ref} (개역개정)\n` + (D.text[day.vol][pid] || []).map(([v, t]) => `${v} ${t}`).join('\n');
  if ($('#ai', sh)) $('#ai', sh).onclick = () => openAI(`${p.ref}\n\n${TRIG_BCS}`);
  $$('[data-a]', sh).forEach(b => b.onclick = () => {
    const a = b.dataset.a;
    if (a === 'copy') { copy(txt()); toast('본문을 복사했습니다'); }
    if (a === 'share') share(txt());
    if (a === 'bm') { toggleBm(pid, null); toast(isBm(pid, null) ? '본문에 책갈피를 꽂았습니다.' : '책갈피를 뺐습니다.'); const fl = h.closest('.flow'); if (fl && fl._rerender) fl._rerender(); }
    hideSheet();
  });
}

/* ---------- 대역 (개역한글 자료·ESV 열쇠가 있을 때) ---------- */
async function toggleParallel(day, pid, k, rerender) {
  const vs = versesOfPid(pid);
  if (krvState(pid) === 'all') { vs.forEach(v => KRV_SHOW.delete(pid + ':' + v)); return rerender(); }
  const ok = k === 'krv' ? await loadKRV(day) : false;
  if (!ok) { // 막히면 바깥 사이트로
    const p = day.pp[+pid.split('-p')[1] - 1];
    toast(`${EXT[k].name} 본문을 불러오지 못해 ${EXT[k].name} 사이트를 엽니다.`, 3600);
    openExt(EXT[k].url(p)); return;
  }
  DBAR.add(pid); vs.forEach(v => KRV_SHOW.add(pid + ':' + v)); rerender();
}
async function loadKRV(day) {
  try {
    if (!D.krv) D.krv = {};
    if (!D.krv[day.vol]) D.krv[day.vol] = await getJSON(`data/krv-v${day.vol}.json`);
    day.p.forEach((p, j) => { const pid = `${day.id}-p${j + 1}`, arr = D.krv[day.vol][pid] || []; (PAR[pid] = PAR[pid] || {}).krv = Object.fromEntries(arr); });
    day.x.forEach((x, k) => { (PAR[`${day.id}-p${day.p.length + k + 1}`] = PAR[`${day.id}-p${day.p.length + k + 1}`] || {}).krv = Object.fromEntries(x.krv || []); });
    return true;
  } catch (e) { return false; }
}
async function restorePAR(day) { // 다시 그릴 때 켜 둔 대역 자료 채우기
  if ([...KRV_SHOW].some(k => k.startsWith(day.id + '-')) && !(await loadKRV(day))) [...KRV_SHOW].filter(k => k.startsWith(day.id + '-')).forEach(k => KRV_SHOW.delete(k));
}
function parSheet(day, bx) {
  const k = bx.dataset.par, pid = bx.dataset.pid, v = +bx.dataset.v, p = day.pp[+pid.split('-p')[1] - 1];
  const ref = `${p.abbr} ${p.ch}:${v} (개역한글)`;
  const txt = `${ref}\n${bx.textContent}`;
  const sh = $('#sheet');
  sh.innerHTML = `<div class="what">${esc(ref)}</div><div class="acts"><button data-a="copy">${icon('copy')}복사</button><button data-a="share">${icon('share')}공유</button></div>`;
  showSheet();
  $$('[data-a]', sh).forEach(b => b.onclick = () => { if (b.dataset.a === 'copy') { copy(txt); toast('복사했습니다'); } else share(txt); hideSheet(); });
}
function memoPick(ids) {
  const sh = $('#sheet');
  sh.innerHTML = `<div class="what">이 구절에 걸린 메모</div><div class="list">${ids.map(id => { const m = memoById(id); return m ? `<button class="it" data-mp="${id}"><span class="t" style="color:var(--ink)">${esc(m.title || '(제목 없음)')}</span></button>` : ''; }).join('')}</div>`;
  showSheet();
  $$('[data-mp]', sh).forEach(b => b.onclick = () => go(`#/memo/${b.dataset.mp}`));
}

/* ---------- AI·복사·공유 ---------- */
function copy(text) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  fallbackCopy(text);
}
function fallbackCopy(text) { const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); }
function share(text) { // 공유는 공유창만: 몰래 복사하지 않음
  if (navigator.share) navigator.share({ text }).catch(e => { if (!e || e.name !== 'AbortError') shareFail(text); });
  else shareFail(text);
}
function shareFail(text) { // 공유창을 못 열면 사용자가 직접 고르게
  const m = $('#modal');
  m.innerHTML = `<div class="card"><b>공유창을 열 수 없습니다</b><div class="lab" style="text-align:center">이 화면에서는 휴대폰 공유창이 열리지 않았습니다. 복사해서 붙여 넣을 수 있습니다.</div>
    <div class="row" style="justify-content:center"><button class="btn" id="sfc">닫기</button><button class="btn dark" id="sfo">복사</button></div></div>`;
  m.hidden = false;
  $('#sfc').onclick = () => { m.hidden = true; };
  $('#sfo').onclick = () => { copy(text); m.hidden = true; toast('복사했습니다'); };
}
function openAI(prompt) {
  if (ST.set.ai === 'none') { toast('AI를 활용하지 않도록 설정되어 있습니다. 설정 › AI 활용에서 바꿀 수 있습니다.'); return; }
  hideSheet(); getSelection().removeAllRanges();
  if (tipShow('g6', { goSet: 1, done: () => openAI(prompt) })) return;
  pickAI(k => {
    const a = AI[k];
    if (k === 'chatgpt') { aiGo(a.name, a.url + encodeURIComponent(prompt), '보내기만 누르면 됩니다.'); return; } // ChatGPT: 입력칸에 채워진 채 열림
    copy(prompt); aiGo(a.name, AI_HOME[k], PASTE_TIP); // Claude·Gemini: 붙여넣기 (경고창 없이)
  });
}

/* ---------- 권 화면 (진도표 + 목차) ---------- */
async function vVol(n) {
  setVolClass(n);
  const P = ST.prog[n], vol = D.st.volumes[n - 1], tid = todayDayId(n);
  const c = Object.keys(P.read).length;
  const hist = P.hist.length ? `<div class="lab">지난 회차: ${P.hist.map((h, k) => `${k + 1}독 ${new Date(h.done).toLocaleDateString('ko-KR')} 마침`).join(' · ')}</div>` : '';
  let toc = '';
  for (const tp of D.st.topics.filter(t => t.vol === n)) {
    toc += `<div class="tp-t">${esc(tp.title)}</div>`;
    for (const s of tp.subs) {
      const ds = vol.days.filter(d => d.s === s.id);
      toc += `<div class="st-t">${esc(s.title)}</div><div class="dchips">${ds.map(d => `<button class="${P.read[d.id] ? 'f' : ''}" data-go="#/read/${d.id}">${d.m}/${d.d}</button>`).join('')}</div>`;
    }
  }
  $('#app').innerHTML = `<div class="screen">${bar(vlabel(n), 'back')}
    <div class="body">
      <div class="seg" id="vs">${[1, 2, 3].map(k => `<button data-v="${k}" class="${k === n ? 'on' : ''}">${vlabel(k)}</button>`).join('')}</div>
      <div class="row between"><b style="color:var(--vc)">${roundLabel(n).split(' · ')[0]}</b><span class="lab plg"><span><i class="lg-t"></i> 오늘</span><span><i class="lg-f"></i> 읽음</span><span>${c} / 365일</span></span></div>
      <div class="grid">${vol.days.map(d => `<button class="${P.read[d.id] ? 'f' : ''} ${d.id === tid ? 't' : ''}" data-go="#/read/${d.id}" aria-label="${dlabel(d)}"></button>`).join('')}</div>
      ${hist}
    </div>${nav('')}</div>`;
  $('#vs').onclick = e => { const b = e.target.closest('button'); if (b) go(`#/vol/${b.dataset.v}`, true); };
}

/* ---------- 모아 보기 ---------- */
let colSort = 'bible', colScope = 'all', colVol = 0, colTp = null, colTpOpen = true; // 되새김 범위: 전체 › 권별 › 주제별
function locLabel(dayId) { const d = D.days[dayId]; return `${vlabel(d.vol)} ${dlabel(d)}`; }
function refShort(pid, v) { const d = D.days[pid.split('-p')[0]], p = d.pp[+pid.split('-p')[1] - 1]; return v == null ? p.ref : `${p.abbr} ${p.ch}:${v}`; }
const fmtDate = ts => { const d = new Date(ts); return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())}`; };
async function vCol() {
  await loadAll();
  // 하이라이트·밑줄·진하게를 겹쳐 했어도 한 줄만(최신 것)
  const one = new Map(); ST.marks.filter(m => D.days[m.day]).forEach(m => { const k = `${m.pid}:${m.v}:${m.s}:${m.e}`, o = one.get(k); if (!o || m.ts > o.ts) one.set(k, m); });
  const all = [...one.values()].map(m => {
    const tx = vtext(m.pid, m.v).slice(m.s, m.e), d = D.days[m.day], p = d.pp[+m.pid.split('-p')[1] - 1];
    return { ord: D.order[m.day] * 1000 + m.v + m.s / 1e4, bk: (p ? bkey(p.code, p.ch, m.v) : 0) + m.s / 1e4, ts: m.ts, vol: d.vol, tp: d.t,
      html: `<button class="it" data-go="#/read/${m.day}?at=${m.pid}:${m.v}&o=1"><span class="t">${refShort(m.pid, m.v)} · ${locLabel(m.day)}</span><span class="q">${esc(tx)}</span><span class="m">${fmtDate(m.ts)}</span></button>` };
  });
  const vol0 = ST.set.vol || 1, tps = Object.values(D.topics).sort((x, y) => x.n - y.n);
  if (!colVol) colVol = vol0;
  if (!colTp || !D.topics[colTp]) colTp = (tps.find(t => t.vol === vol0) || tps[0]).id;
  const n = f => all.filter(f).length, pill = k => `<span class="n">${k}</span>`;
  const sc = [['all', '전체'], ['vol', '권별'], ['topic', '주제별']];
  let sub = '';
  if (colScope === 'vol') sub = `<div class="colsub cvols">${[1, 2, 3].map(v => `<button data-cv="${v}" class="${v === colVol ? 'on' : ''}" style="--c:var(--v${v})">${vlabel(v)}${pill(n(r => r.vol === v))}</button>`).join('')}</div>`;
  if (colScope === 'topic') {
    const row = t => `<button data-ct="${t.id}" class="${t.id === colTp ? 'on' : ''}" style="--c:var(--v${t.vol})"><i>${t.n}</i><span class="tt">${esc(t.title)}</span>${pill(n(r => r.tp === t.id))}${!colTpOpen ? fx(false) : ''}</button>`;
    sub = `<div class="colsub ctps ${colTpOpen ? '' : 'shut'}">${(colTpOpen ? tps : tps.filter(t => t.id === colTp)).map(row).join('')}</div>`;
  }
  const ctl = `<div class="colhd"><div class="seg colseg">${sc.map(([v, t]) => `<button data-cs="${v}" class="${v === colScope ? 'on' : ''}">${t}${v === 'all' ? ` <small>${all.length}</small>` : ''}</button>`).join('')}</div><button class="xall" data-act="sort" aria-label="정렬">${icon('sort')}</button></div>${sub}`;
  let rows = colScope === 'vol' ? all.filter(r => r.vol === colVol) : colScope === 'topic' ? all.filter(r => r.tp === colTp) : all.slice();
  rows.sort((a, b) => colSort === 'recent' ? b.ts - a.ts : colSort === 'text' ? a.ord - b.ord : a.bk - b.bk || a.ord - b.ord);
  const SN = { bible: '성경 순서', text: '책 순서', recent: '최신 순' };
  $('#app').innerHTML = `<div class="screen">${bar('되새김', 'back', { big: true })}<div class="body">${ctl}
    <div class="lab colnote">${rows.length ? `${rows.length}곳 · ${SN[colSort] || ''}` : ''}</div><div class="card list" id="cl">${rows.length ? rows.map(r => r.html).join('') : `<div class="empty">${all.length ? '이 범위에는 아직 표시한 말씀이 없습니다.' : '아직 표시한 말씀이 없습니다.'}</div>`}</div></div>${nav('col', { ctx: 'col' })}</div>`;
  $$('[data-cs]').forEach(b => b.onclick = () => { if (colScope === b.dataset.cs) return; colScope = b.dataset.cs; colTpOpen = true; vCol(); });
  $$('[data-cv]').forEach(b => b.onclick = () => { colVol = +b.dataset.cv; vCol(); });
  $$('[data-ct]').forEach(b => b.onclick = () => { if (!colTpOpen) { colTpOpen = true; vCol(); return; } colTp = b.dataset.ct; colTpOpen = false; vCol(); });
}

/* ---------- 메모: 색인·분류 ---------- */
function allMemos() { // 내장 메모를 휴대폰에서 고친 내용(ST.mo)은 묶음이 바뀌어도 그대로
  if (ST.mo) for (const m of D.memos) { const o = ST.mo[m.id]; if (o) { if (o.title != null) m.title = o.title; if (o.cats) m.cats = o.cats; if (o.anchors) { if (!m._a0) m._a0 = { anchors: m.anchors, ref: m.ref, ext: m.ext, repExt: m.repExt, repX: m.repX }; m.anchors = o.anchors; m.ref = o.ref; m.ext = o.ext || []; m.repExt = !!o.repExt; m.repX = !!o.repX; m._k = null; } else if (m._a0) { Object.assign(m, m._a0); m._a0 = null; m._k = null; } } }
  return D.memos.concat(UM);
}
function memoById(id) { return allMemos().find(m => m.id === id); }
function indexMemos() {
  D.memoAt = {}; D.memoMark = {};
  for (const m of allMemos()) for (const a of m.anchors || []) if (a.x == null) (D.memoAt[a.day + ':' + a.v] = D.memoAt[a.day + ':' + a.v] || []).push(m.id);
  // 메모 아이콘 자리: 대표 구절·관련 구절마다 한 절이면 그 절, 여러 절이면 마지막 절 (같은 메모는 한 자리에 한 번)
  for (const m of allMemos()) {
    let r; try { r = memoRel(m); } catch (e) { continue; }
    [r.rep].concat(r.others).filter(i => i && !i.ext).forEach(i => { const k = i.pid + ':' + i.b, a = (D.memoMark[k] = D.memoMark[k] || []); if (!a.includes(m.id)) a.push(m.id); });
  }
}
function catsOf(m) { return ST.mcat[m.id] || m.cats || []; }
function catList() { return CATS0.concat(ST.cats.filter(c => !CATS0.includes(c))); }
const styleShort = m => m.style === '전도 대화체' ? '대화' : m.style === '나눔체' ? '나눔' : '';
function memoKey(m) { // 성경 순서 열쇠 (구절 없는 메모는 맨 아래)
  if (m._k != null) return m._k;
  const a = (m.anchors || [])[0]; let k = Infinity;
  if (m.repExt && m.ext && m.ext[0]) { const e = m.ext[0]; k = bkey(e.code, e.ch, e.a); }
  else if (a && a.x != null && D.extra[a.day] && D.extra[a.day][a.x]) { const x = D.extra[a.day][a.x]; k = bkey(x.code, x.ch, a.v); }
  else if (a && D.days[a.day]) { const pi = findPidIdx(a.day, a.v, a.ref), p = D.days[a.day].pp[pi - 1]; if (p) k = bkey(p.code, p.ch, a.v); }
  return (m._k = k);
}
function memoSort(a, b) {
  if ((ST.set.msort || 'verse') === 'date') return Date.parse(b.created) - Date.parse(a.created);
  const ka = memoKey(a), kb = memoKey(b);
  return ka !== kb ? (ka === Infinity ? 1 : kb === Infinity ? -1 : ka - kb) : Date.parse(a.created) - Date.parse(b.created);
}
function memoDates(m) { const c = m.created.slice(0, 10).replace(/-/g, '.'), u = (m.updated || m.created).slice(0, 10).replace(/-/g, '.'); return `${c} 작성${u !== c ? ' · ' + u + ' 수정' : ''}`; }
function plainOf(m) { return (m.title || '') + ' ' + (m.ref || '') + ' ' + (m.search || '') + ' ' + (m.html || '').replace(/<[^>]+>/g, ' '); }

/* ---------- 메모와 이어진 구절 (대표 · 관련) ---------- */
function parseRef(r) { const m = String(r || '').match(/^(\S+)\s+(\d+):(\d+)/); if (!m) return null; const code = ABBR_CODE[m[1]]; return code ? { code, ch: +m[2], v: +m[3] } : null; }
let ABBR_CODE = {};
function bkey(code, ch, v) { return BOOKS.indexOf(code) * 1e6 + ch * 1e3 + v; }
function memoRel(m) {
  const prom = [], extL = []; // 외부 참조가 앱(내장·내 구절)에 들어오면 저절로 연결
  for (const e of m.ext || []) { const b = KBOOKS.find(x => x.code === e.code), r = b ? vResolve({ code: e.code, abbr: b.abbr, ch: e.ch, a: e.a, b: e.b }) : { out: [], missing: [1] }; if (!r.missing.length && r.out.length) prom.push(...r.out); else extL.push(e); }
  const anc = (m.anchors || []).concat(prom), repProm = m.repExt && m.ext && m.ext[0] && !extL.includes(m.ext[0]);
  const items = [], an = anc.filter(a => a.x == null).map(a => { const pi = findPidIdx(a.day, a.v, a.ref), pid = `${a.day}-p${pi}`, p = D.days[a.day].pp[pi - 1]; return { day: a.day, pid, p, v: a.v }; });
  an.sort((x, y) => bkey(x.p.code, x.p.ch, x.v) - bkey(y.p.code, y.p.ch, y.v) || D.order[x.day] - D.order[y.day]);
  for (const a of an) {
    const last = items[items.length - 1];
    if (last && !last.x && last.pid === a.pid && a.v === last.b + 1) last.b = a.v;
    else if (!(last && !last.x && last.pid === a.pid && a.v >= last.a && a.v <= last.b)) items.push({ day: a.day, pid: a.pid, p: a.p, a: a.v, b: a.v });
  }
  const cited = parseRef(m.ref);
  const xa = anc.filter(a => a.x != null && D.extra[a.day] && D.extra[a.day][a.x]).sort((x, y) => x.day < y.day ? -1 : x.day > y.day ? 1 : x.x - y.x || x.v - y.v);
  for (const a of xa) { const x = D.extra[a.day][a.x], last = items[items.length - 1];
    if (last && last.inX && last.day === a.day && last.inX.k === a.x && a.v === last.b + 1) last.b = a.v;
    else if (!(last && last.inX && last.day === a.day && last.inX.k === a.x && a.v >= last.a && a.v <= last.b)) items.push({ day: a.day, pid: `${a.day}-p${D.days[a.day].p.length + a.x + 1}`, p: x, a: a.v, b: a.v, inX: { k: a.x } }); }
  for (const id in D.extra) D.extra[id].forEach((x, k) => {
    const hit = cited && cited.code === x.code && cited.ch === x.ch && cited.v >= x.vs && cited.v <= x.ve && !xa.some(a => a.day === id && a.x === k && a.v === cited.v);
    const viaAnchor = (m.anchors || []).some(a => { if (a.x != null) return false; const r = parseRef(a.ref); return r && r.code === x.code && r.ch === x.ch && r.v >= x.vs && r.v <= x.ve; }) || (m.repX && cited && cited.code === x.code && cited.ch === x.ch && cited.v === x.vs);
    if (hit || viaAnchor) items.push({ x: true, day: id, k, pid: `${id}-p${D.days[id].p.length + k + 1}`, p: x, a: x.vs, b: x.ve });
  });
  const exts = extL.map(e => extItem(e));
  items.push(...exts);
  items.sort((x, y) => bkey(x.p.code, x.p.ch, x.a) - bkey(y.p.code, y.p.ch, y.a));
  const seen = new Set(); for (let i = 0; i < items.length; i++) { const k = (items[i].x ? 'x' : items[i].ext ? 'e' : items[i].inX ? 'i' : '') + relLabel(items[i]); if (seen.has(k)) { items.splice(i, 1); i--; } else seen.add(k); }
  let rep = null;
  if (m.repExt && !repProm && exts[0] && exts[0].e === m.ext[0]) { const e0 = exts[0]; rep = items.find(i => i.ext && i.p.code === e0.p.code && i.p.ch === e0.p.ch && i.a === e0.a && i.b === e0.b) || null; }
  if (!rep && cited && m.repX) rep = items.find(i => i.x && i.p.code === cited.code && i.p.ch === cited.ch && cited.v === i.a) || null;
  if (!rep && cited) rep = items.find(i => !i.x && !i.ext && i.p.code === cited.code && i.p.ch === cited.ch && cited.v >= i.a && cited.v <= i.b);
  if (!rep && cited) { const xi = items.find(i => i.x && i.p.code === cited.code && i.p.ch === cited.ch && cited.v >= i.a && cited.v <= i.b); if (xi) rep = { day: xi.day, pid: xi.pid, p: xi.p, a: cited.v, b: cited.v, inX: xi }; }
  if (!rep) rep = items.find(i => !i.x && !i.ext) || null;
  return { rep, others: items.filter(i => i !== rep) };
}
const relLabel = i => i.x ? i.p.short : `${i.p.abbr} ${i.p.ch}:${i.a}${i.b !== i.a ? '~' + i.b : ''}`;
const relHref = (i, mid) => i.x ? `#/read/${i.day}?x=${i.k}&m=${mid}` : i.inX ? `#/read/${i.day}?x=${i.inX.k}&at=${i.pid}:${i.a}&m=${mid}` : `#/read/${i.day}?at=${i.pid}:${i.a}&m=${mid}`;
// 앱에 없는 구절(외부 참조): 권·장·절만 보관하고 링크는 걸지 않음. 누르면 [복사] · [구글에서 보기]
function extItem(e) { const b = KBOOKS.find(x => x.code === e.code) || { abbr: e.code, name: e.code }; return { ext: true, e, p: { code: e.code, abbr: b.abbr, name: b.name, ch: e.ch }, a: e.a, b: e.b }; }
const extFull = i => `${i.p.name} ${i.p.ch}:${i.a}${i.b !== i.a ? '~' + i.b : ''}`;
const extAttr = i => `data-xref="${esc(i.p.code + ':' + i.p.ch + ':' + i.a + ':' + i.b)}"`;
function extPop(btn) {
  const [code, ch, a, b] = btn.dataset.xref.split(':'), i = extItem({ code, ch: +ch, a: +a, b: +b }), full = extFull(i);
  const q = `${i.p.name} ${i.p.ch}:${i.a}${i.b !== i.a ? '-' + i.b : ''} 개역개정 4판`;
  edPop(btn, `<div class="lab">${esc(full)}</div><div class="extbtns"><button data-ex="copy" aria-label="구절 위치 복사">${icon('copy')}</button><button data-ex="web" aria-label="구글에서 보기">${icon('websearch')}</button></div>`, p => {
    $('[data-ex="copy"]', p).onclick = () => { closeOverlay(); copy(full); toast('복사했습니다'); };
    $('[data-ex="web"]', p).onclick = () => { closeOverlay(); openExt('https://www.google.com/search?q=' + encodeURIComponent(q)); };
  });
}
document.addEventListener('click', e => { const b = e.target.closest('[data-xref]'); if (b) { e.preventDefault(); e.stopPropagation(); extPop(b); } }, true);
let REL_OPEN = false; // 관련 구절 펼침 (메모 보기)
function relChip(i, mid) { return i.ext ? `<button class="extchip" ${extAttr(i)}>${esc(relLabel(i))}</button>` : `<button class="${i.x ? 'xchip' : ''}" data-go="${relHref(i, mid)}">${esc(relLabel(i))}</button>`; }
function repVerseHTML(m, pid, v) { // 구절을 일부만 드래그해 쓴 메모: 고른 부분만 진하게
  const t = vtext(pid, v), hs = (m.hl || []).filter(h => h.pid === pid && h.v === v).sort((a, b) => a.s - b.s);
  if (!hs.length) return esc(t);
  let out = '', i = 0; for (const h of hs) { const a = Math.max(i, h.s), b = Math.min(t.length, h.e); if (b <= a) continue; out += esc(t.slice(i, a)) + `<b class="rhl">${esc(t.slice(a, b))}</b>`; i = b; }
  return out + esc(t.slice(i));
}
function memoHeadHTML(m) {
  const { rep, others } = memoRel(m);
  if (!rep && !others.length) return '';
  let h = '<div class="mhbox">';
  if (rep && rep.ext) h += `<div class="repbox ext"><button class="rl rlg" ${extAttr(rep)}><span class="ri">${icon('flag')}<b>대표 구절 · ${esc(relLabel(rep))}</b></span><span class="rgo">${icon('websearch')}</span></button><div class="rtx">앱에 없는 구절입니다</div></div>`;
  else if (rep) {
    const t = vtext(rep.pid, rep.a), more = rep.b > rep.a;
    h += `<div class="repbox"><button class="rl rlg" data-go="${relHref(rep, m.id)}"><span class="ri">${icon('flag')}<b>대표 구절 · ${esc(relLabel(rep))}</b></span><span class="rgo">${icon('fwd')}</span></button>
      <div class="rt" id="rt"><span class="n">${rep.a}</span>${repVerseHTML(m, rep.pid, rep.a)}${more ? ` <span class="ell">…</span> <button class="rmore" id="rmore">(${rep.a + 1}${rep.b > rep.a + 1 ? '~' + rep.b : ''}절 전체 보기)</button>` : ''}</div></div>`;
  }
  if (others.length) {
    const fold = others.length > 3, open = !fold || REL_OPEN;
    const sum = others.slice(0, 2).map(i => relLabel(i)).join(', ') + (others.length > 2 ? ` 외 ${others.length - 2}` : '');
    h += `<div class="relbox ${rep ? 'joined' : ''} ${fold ? 'fold' : ''} ${open ? 'open' : ''}">${fold ? `<button class="relhd" id="relhd"><span class="rlab">${icon('link')}관련 구절 ${others.length}</span>${open ? '' : `<span class="rsum">${esc(sum)}</span>`}${icon(open ? 'chu' : 'chd', 'i rch')}</button>` : ''}<div class="rchips"${open ? '' : ' hidden'}>${fold ? '' : `<span class="rlab">${icon('link')}관련 구절</span>`}${others.map(i => relChip(i, m.id)).join('')}</div></div>`;
  }
  return h + '</div>';
}
function bindMemoHead(m) {
  const hd = $('#relhd'); if (hd) hd.onclick = e => { e.stopPropagation(); REL_OPEN = !REL_OPEN; const box = $('.mhbox'); if (box) { box.outerHTML = memoHeadHTML(m); bindMemoHead(m); } };
  const b = $('#rmore'); if (!b) return;
  b.onclick = () => { const { rep } = memoRel(m); let h = ''; for (let v = rep.a; v <= rep.b; v++) h += `<span class="n">${v}</span>${repVerseHTML(m, rep.pid, v)} `; $('#rt').innerHTML = h; };
}
function memoBand(mid, dayId, at, deepX) {
  const m = memoById(mid); if (!m) return '';
  const { rep, others } = memoRel(m), cur = at ? at.split(':') : null;
  const isCur = i => !i.ext && ((deepX != null && i.x && i.day === dayId && i.k === +deepX && !cur) || (cur && i.pid === cur[0] && +cur[1] >= i.a && +cur[1] <= i.b) || (i.inX && deepX != null && cur && i.inX.k === +deepX && i.pid === cur[0]));
  const all = (rep ? [rep] : []).concat(others).sort((x, y) => bkey(x.p.code, x.p.ch, x.a) - bkey(y.p.code, y.p.ch, y.a));
  const d = D.days[dayId];
  return `<div class="mband" id="mband"><button class="mb-back" data-mb="${mid}">${icon('back')}${icon('memos', 'i mic')}<span class="mbt">${esc(m.title || '(제목 없음)')}</span></button>${all.length ? `<div class="mrel"><div class="mrl">관련 구절</div><div class="rchips">${all.map(i => i.ext ? `<button class="extchip" ${extAttr(i)}>${i === rep ? icon('flag', 'i fl') : ''}${esc(relLabel(i))}</button>` : `<button class="${i.x ? 'xchip' : ''} ${isCur(i) ? 'cur' : ''}" data-bgo="${relHref(i, mid)}" data-rep="${i === rep ? 1 : ''}">${i === rep ? icon('flag', 'i fl') : ''}${esc(relLabel(i))}</button>`).join('')}</div></div>` : ''}${d ? `<div class="mloc">${vlabel(d.vol)} ${dlabel(d)}</div>` : ''}</div>`;
}
let LAST_HASH = '', BAND_BACK = null; // 메모에서 들어왔으면 ‹는 뒤로 가기(메모 그 자리로)
function bindBand() {
  const b = $('[data-mb]'); if (b) b.onclick = () => { if (BAND_BACK === b.dataset.mb) history.back(); else go(`#/memo/${b.dataset.mb}`); };
  $$('[data-bgo]').forEach(x => x.onclick = () => { if (x.classList.contains('cur')) return; go(x.dataset.bgo, true); }); // 띠 안에서 옮겨 다니면 바꿔 끼우기
  const c = $('#mband .cur'); if (c) c.scrollIntoView({ inline: 'center', block: 'nearest' });
}

/* ---------- Memo 목차 (분류별) ---------- */
let mOpen = null, mQuery = '';
function memoRow(m, cat) {
  const main = catsOf(m)[0], a = (m.anchors || [])[0], st = styleShort(m);
  const badge = cat && main && main !== cat ? `<span class="cbadge">${esc(main)}</span>` : '';
  return `<button class="mit" data-go="#/memo/${m.id}"><span class="mt">${esc(m.title || '(제목 없음)')}${st ? ` <span class="tag style">${st}</span>` : ''}</span>${badge}<span class="mm2">${a ? esc(m.ref || a.ref) + ' · ' : ''}${memoDates(m)}</span></button>`;
}
function recentMemoHTML() { // 메모 홈 아래: 마지막으로 읽던 메모 (그 자리로)
  const r = ST.recentM, m = r && memoById(r.id); if (!m) return '';
  return `<button class="card mrecent" data-go="#/memo/${m.id}?r=1"><span class="legend">최근 읽은 곳</span><span class="mrt">${esc(m.title || '(제목 없음)')}</span><span class="mrs">${m.ref ? esc(m.ref) + ' · ' : ''}이어 읽기 ›</span></button>`;
}
function vMemoList() {
  const ms = allMemos().slice().sort(memoSort), cats = catList();
  if (!mOpen) mOpen = {};
  const groups = cats.map(c => [c, ms.filter(m => catsOf(m).includes(c))]);
  const un = ms.filter(m => !catsOf(m).length);
  if (un.length) groups.push(['미분류', un]);
  const allOpen = groups.every(([c]) => mOpen[c]);
  const list = `<div class="card mtoc">${groups.map(([c, arr]) => `<button class="crow ${mOpen[c] ? 'open' : ''}" data-cat="${esc(c)}"><span>${esc(c)}</span><span class="cnt">${arr.length}${fx(mOpen[c])}</span></button>${mOpen[c] ? `<div class="cbody">${arr.length ? arr.map(m => memoRow(m, c)).join('') : '<div class="empty small">아직 이 분류에 넣은 메모가 없습니다.</div>'}</div>` : ''}`).join('')}
      <button class="crow add" id="addcat"><span>＋ 분류 추가</span></button></div>`;
  $('#app').innerHTML = `<div class="screen">${bar('메모', 'back', { big: true })}<div class="body">
    <div class="mhead"><b>Memo · 묵상&amp;연구</b><span class="row"><button class="btn sm" data-go="#/edit/new">${icon('memonew')}새 메모</button><button class="xall" data-act="sort" aria-label="정렬">${icon('sort')}</button><button class="xall" id="mx" aria-label="${allOpen ? '모두 접기' : '모두 펼치기'}">${icon(allOpen ? 'collapse' : 'expand')}</button></span></div>
    ${list}${recentMemoHTML()}</div>${nav('memo', { ctx: 'memo' })}</div>`;
  $('#mx').onclick = () => { mOpen = {}; if (!allOpen) groups.forEach(([c]) => mOpen[c] = true); vMemoList(); };
  $$('[data-cat]').forEach(b => b.onclick = () => { mOpen[b.dataset.cat] = !mOpen[b.dataset.cat]; const y = scrollY; vMemoList(); scrollTo(0, y); });
  if ($('#addcat')) $('#addcat').onclick = () => addCat(vMemoList);
}
function askText(title, ph, ok) { // 앱 안의 이름 입력 창
  return new Promise(res => {
    const md = $('#modal');
    md.innerHTML = `<div class="card ask"><b>${esc(title)}</b><input class="field" id="askv" placeholder="${esc(ph)}" maxlength="20"><div class="row" style="justify-content:flex-end;gap:8px"><button class="btn" data-a="x">취소</button><button class="btn dark" data-a="ok">${esc(ok)}</button></div></div>`;
    md.hidden = false; const inp = $('#askv', md); setTimeout(() => inp.focus(), 50);
    const done = v => { md.hidden = true; md.innerHTML = ''; res(v); };
    md.onclick = e => { const b = e.target.closest('[data-a]'); if (b) return done(b.dataset.a === 'ok' ? inp.value.trim() : ''); if (e.target === md) done(''); };
    inp.onkeydown = e => { if (e.key === 'Enter') done(inp.value.trim()); };
  });
}
async function addCat(after) {
  const n = smartQ(await askText('새 분류 추가', '분류 이름', '추가'));
  if (!n) return;
  if (catList().includes(n) || n === '미분류') { toast('이미 있는 분류입니다'); return; }
  ST.cats.push(n); save(); after && after();
}

/* ---------- 메모 보기 ---------- */
let MEMO_DL = null; function memoDownload() { MEMO_DL && MEMO_DL(); }
async function vMemo(id) {
  const m = memoById(id);
  if (!m) return go('#/memos', true);
  await loadAll();
  const st = styleShort(m), cs = catsOf(m);
  const badges = (cs.length ? cs.map(c => `<button class="tag cat" data-pick>${esc(c)}</button>`).join('') : '<button class="tag cat un" data-pick>미분류</button>') + (st ? `<span class="tag style">${st}</span>` : '');
  const hasOrig = !!m.orig, onlyOrig = hasOrig && !m.html;
  const back = new URLSearchParams(location.hash.split('?')[1] || '').get('r') === '1' && ST.recentM && ST.recentM.id === id ? ST.recentM : null;
  if (MEMO_CUR !== id) REL_OPEN = false;
  ST.recentM = { id, y: back ? back.y : 0, pg: back ? back.pg : 0, ts: Date.now() }; save(); MEMO_CUR = id;
  $('#app').innerHTML = `<div class="screen mview">${bar('메모', 'back', { findOnly: true, ic: 'memos', toc: '#/memos' })}
    <div class="body memo">
      <div class="row between"><span class="lab">${memoDates(m)}</span><span class="row" style="gap:5px">${badges}</span></div>
      <h1>${esc(m.title || '(제목 없음)')}</h1>
      ${memoHeadHTML(m)}
      ${hasOrig && !onlyOrig ? `<div class="seg" id="ov"><button data-v="t" class="on">폰으로 보기</button><button data-v="o">원본 보기</button></div>` : ''}
      <div class="mbody ${ST.mind && ST.mind[m.id] === false ? 'noind' : ''}${ST.mwb && ST.mwb[m.id] === false ? ' wkeep' : ''}" id="mb">${onlyOrig ? m.orig : htmlOf(m)}</div>
      <div class="funread" id="fun" hidden></div>
      <div class="row" style="justify-content:center;gap:10px;margin-top:8px">
        <button class="quiet" data-go="#/edit/${m.id}">${icon('pen')}수정</button><button class="quiet" id="mcopy">${icon('copy')}복사</button><button class="quiet" id="mshare">${icon('share')}공유</button>
        ${m.builtin ? '' : `<button class="quiet" id="mdel">${icon('x')}삭제</button>`}
      </div>
    </div></div>`;
  if ($('#ov')) $('#ov').onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('#ov button').forEach(x => x.classList.toggle('on', x === b)); $('#mb').innerHTML = b.dataset.v === 'o' ? m.orig : htmlOf(m); if (b.dataset.v !== 'o') applyFolds(m); else { const f = $('#fall'); if (f) f.remove(); } memoEnhance(m); };
  $$('[data-pick]').forEach(b => b.onclick = () => catPicker(m, () => vMemo(id)));
  bindMemoHead(m);
  if (!onlyOrig) { applyFolds(m); bindMemoMenu(m); }
  fitTitle($('.memo > h1')); setTimeout(() => { memoPager(back ? back.pg : 0); if (back && (ST.set.mmode || 'scroll') !== 'page') window.scrollTo(0, back.y); }, 50);
  const text = () => `${m.title || ''}\n${(m.anchors || []).map(a => a.ref).join(', ')}\n\n${$('#mb').innerText}`.trim();
  $('#mcopy').onclick = () => { copy(text()); toast('메모를 복사했습니다'); };
  const wsrc = () => [htmlOf(m), [(m.anchors || []).length ? (m.ref || m.anchors[0].ref) : '', memoDates(m)].filter(Boolean).join(' · ')];
  MEMO_DL = () => memoOut('dl', m, text, wsrc);
  $('#mshare').onclick = () => memoOut('share', m, text, wsrc);
  if ($('#mdel')) $('#mdel').onclick = async () => { if (!confirm('이 메모를 삭제할까요? 되돌릴 수 없습니다.')) return; UM = UM.filter(x => x.id !== m.id); await saveUM(); go('#/memos', true); };
  memoEnhance(m);
}
function catPicker(m, after) {
  let sel = catsOf(m).slice();
  const draw = () => {
    const sh = $('#sheet');
    sh.innerHTML = `<div class="what cent">분류 선택 (여러 개 가능 · 처음 고른 것이 주 분류)</div>
      <div class="catchips">${catList().map(c => `<button class="${sel.includes(c) ? 'on' : ''}" data-c="${esc(c)}">${sel.includes(c) ? `<b>${sel.indexOf(c) + 1}</b> ` : ''}${esc(c)}</button>`).join('')}<button data-add>＋ 분류 추가</button></div>
      <div style="text-align:center"><button class="btn dark" id="cok">확인</button></div>`;
    showSheet();
    $$('[data-c]', sh).forEach(b => b.onclick = () => { const c = b.dataset.c; sel = sel.includes(c) ? sel.filter(x => x !== c) : sel.concat(c); draw(); });
    $('[data-add]', sh).onclick = () => addCat(draw);
    const apply = async () => {
      if (m.builtin) { ST.mcat[m.id] = sel; save(); }
      else { m.cats = sel; m.updated = new Date().toISOString(); await saveUM(); }
      after && after();
    };
    sh._apply = apply;
    $('#cok', sh).onclick = () => { sh._apply = null; hideSheet(); apply(); };
  };
  draw();
}
function findPidIdx(dayId, v, ref) { const d = D.days[dayId], r = ref && String(ref).match(/^(\S+)\s+(\d+):/); let j = r ? d.p.findIndex(p => p.abbr === r[1] && p.ch === +r[2] && v >= p.vs && v <= p.ve) : -1; if (j < 0) j = d.p.findIndex(p => v >= p.vs && v <= p.ve); return j + 1; }
function shortAt(a) { const d = D.days[a.day], p = d.p[findPidIdx(a.day, a.v) - 1]; return `${p.abbr} ${p.ch}:${a.v}`; }

/* ---------- 메모 화면 보강: 표 → 행별 카드, 사진 확대 보기, 가운데 톡 → 읽기 메뉴 ---------- */
function memoEnhance(m) {
  const mb = $('#mb'); if (!mb) return;
  $$('table', mb).forEach(tb => { // 표 → 접기 상자 (머리 칸은 이름표로), 칸 하나짜리 표는 안내 상자
    if (tb.dataset.carded || tb.closest('.gen')) return;
    const rows = Array.from(tb.rows); if (!rows.length) return;
    if (rows.length === 1 && rows[0].cells.length === 1) { const d = document.createElement('div'); d.className = 'mnote gen'; d.innerHTML = rows[0].cells[0].innerHTML; tb.before(d); tb.hidden = true; tb.dataset.carded = '1'; return; }
    const hc = Array.from(rows[0].cells); if (rows.length < 2 || hc.length < 2) return;
    const lab = c => { const ps = $$('p', c); return ps.length > 1 ? [ps[0].textContent.trim(), ps.slice(1).map(x => x.textContent.trim()).join(' ')] : [c.textContent.trim(), '']; };
    const heads = hc.map(lab); let h = '';
    if (heads[0][0] && heads[0][0] !== '구분') h += `<p class="mlabel">${esc(heads[0][0])}</p>`;
    if (heads.slice(1).some(x => x[1])) h += `<div class="mnote">${heads.slice(1).map(x => `<b>${esc(x[0])}</b>${x[1] ? ' — ' + esc(x[1]) : ''}`).join('<br>')}</div>`;
    h += rows.slice(1).map(r => { const c = Array.from(r.cells); if (!c.length) return ''; return `<div class="fbox"><h3 class="fold">${esc(c[0].textContent.replace(/\s+/g, ' ').trim())}</h3><div class="fbody">${c.slice(1).map((x, k) => `${heads[k + 1] && heads[k + 1][0] ? `<p class="mlabel">${esc(heads[k + 1][0])}</p>` : ''}<div class="tcell">${x.innerHTML}</div>`).join('')}</div></div>`; }).join('');
    const box = document.createElement('div'); box.className = 'tfolds gen'; box.innerHTML = h; tb.before(box); tb.hidden = true; tb.dataset.carded = '1';
  });
  applyFolds(m);
  $$('img', mb).forEach(img => { img.onclick = e => { e.stopPropagation(); imgView(img.src); }; img.oncontextmenu = e => e.preventDefault(); });
  const bm = mb.closest('.body.memo') || mb;
  if (!bm._tap) {
    bm._tap = 1;
    let td = null; // 짧게 톡 누른 것만: 누른 곳·시간·스크롤 중이었는지 기억
    bm.addEventListener('pointerdown', e => { td = { x: e.clientX, y: e.clientY, t: Date.now(), fling: Date.now() - MEMO_SCROLL_AT < 160 }; });
    bm.addEventListener('click', e => {
      if (hasSel() || MM_HELD || !$('#mmenu').hidden || Date.now() - lastMemoSel < 900) return;
      if (e.target.closest('.fold,a,img,button,input,sup,summary,.tcard,.pnote,[data-go],.seg,.fall,.tag')) return;
      const d = td; td = null;
      if (!d || d.fling || Date.now() - d.t > 350 || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 10) return; // 스크롤을 멈추려고 누른 것·길게 누른 것·움직인 것은 제외
      const x = e.clientX / innerWidth; if (x < .35 || x > .65) return; // 가운데 3분의 1만
      if (Date.now() - ovJustClosed < 500) return; // 가운데를 다시 누르면 닫힘
      readPanel(null, false, true);
    });
  }
}
let MEMO_SCROLL_AT = 0; document.addEventListener('scroll', () => { MEMO_SCROLL_AT = Date.now(); }, true);
function imgView(src) { // 앱 안에서 사진 크게 보기: 두 손가락 확대·끌어서 이동·두 번 톡 확대
  let v = $('#imgv'); if (!v) { v = document.createElement('div'); v.id = 'imgv'; v.className = 'imgv'; v.hidden = true; document.body.appendChild(v); }
  v.innerHTML = `<button class="ivb" aria-label="닫기">${icon('back')}</button><div class="ivs"><img src="${src}" alt=""></div><div class="ivhint"><span class="ivx">⤢</span>두 손가락으로 벌리면 확대됩니다</div><div class="ivt"><button data-iv="share">${icon('share')}공유</button><button data-iv="save">${icon('down')}다운로드</button></div>`;
  openOverlay(v, () => { v.innerHTML = ''; });
  const blobOf = async () => { const r = await fetch(src); return r.blob(); };
  const fname = (ty) => { const t = (($('#app h1') || {}).textContent || '메모 원본').replace(/[\\/:*?"<>|]/g, '').trim().slice(0, 40); return `${t || '메모 원본'}.${/jpe?g/i.test(ty || src) ? 'jpg' : /webp/i.test(ty || '') ? 'webp' : 'png'}`; };
  const dl = b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = fname(b.type); document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); toast('사진을 내려받았습니다'); };
  $$('[data-iv]', v).forEach(b => b.onclick = async e => { e.stopPropagation(); try { const bl = await blobOf();
    if (b.dataset.iv === 'save') return dl(bl);
    const f = new File([bl], fname(bl.type), { type: bl.type || 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [f] })) await navigator.share({ files: [f], title: fname(bl.type) }); else dl(bl);
  } catch (er) { if (er && er.name !== 'AbortError') toast('사진을 불러오지 못했습니다'); } });
  const img = $('img', v); let sc = 1, tx = 0, ty = 0; const pts = new Map(); let d0 = 0, s0 = 1, last = 0, px = 0, py = 0;
  const ap = () => { img.style.transform = `translate(${tx}px,${ty}px) scale(${sc})`; };
  $('.ivb', v).onclick = () => closeOverlay();
  setTimeout(() => { const h = $('.ivhint', v); if (h) h.classList.add('fade'); }, 2600);
  const s = $('.ivs', v);
  s.onpointerdown = e => { s.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 2) { const [a, b] = [...pts.values()]; d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); s0 = sc; } px = e.clientX; py = e.clientY;
    if (pts.size === 1 && Date.now() - last < 300) { sc = sc > 1 ? 1 : 2.5; if (sc === 1) { tx = 0; ty = 0; } ap(); } last = Date.now(); };
  s.onpointermove = e => { if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2) { const [a, b] = [...pts.values()]; sc = Math.max(1, Math.min(6, s0 * Math.hypot(a[0] - b[0], a[1] - b[1]) / d0)); ap(); }
    else if (sc > 1) { tx += e.clientX - px; ty += e.clientY - py; px = e.clientX; py = e.clientY; ap(); } };
  s.onpointerup = s.onpointercancel = e => { pts.delete(e.pointerId); if (sc <= 1) { tx = 0; ty = 0; ap(); } };
}

/* ---------- 구절 연결 (쓰기 화면) ---------- */
const KBOOKS = '창세기 창|출애굽기 출|레위기 레|민수기 민|신명기 신|여호수아 수|사사기 삿|룻기 룻|사무엘상 삼상|사무엘하 삼하|열왕기상 왕상|열왕기하 왕하|역대상 대상|역대하 대하|에스라 스|느헤미야 느|에스더 에|욥기 욥|시편 시|잠언 잠|전도서 전|아가 아|이사야 사|예레미야 렘|예레미야애가 애|에스겔 겔|다니엘 단|호세아 호|요엘 욜|아모스 암|오바댜 옵|요나 욘|미가 미|나훔 나|하박국 합|스바냐 습|학개 학|스가랴 슥|말라기 말|마태복음 마|마가복음 막|누가복음 눅|요한복음 요|사도행전 행|로마서 롬|고린도전서 고전|고린도후서 고후|갈라디아서 갈|에베소서 엡|빌립보서 빌|골로새서 골|데살로니가전서 살전|데살로니가후서 살후|디모데전서 딤전|디모데후서 딤후|디도서 딛|빌레몬서 몬|히브리서 히|야고보서 약|베드로전서 벧전|베드로후서 벧후|요한일서 요일|요한이서 요이|요한삼서 요삼|유다서 유|요한계시록 계'.split('|').map((s, i) => { const [name, abbr] = s.split(' '); return { name, abbr, code: BOOKS[i] }; });
const KB_BY = {}; KBOOKS.forEach(b => { KB_BY[b.name] = b; KB_BY[b.abbr] = b; }); KB_BY['계시록'] = KB_BY['요한계시록'];
function vIndex() { // 책:장:절 → 그 절이 있는 날들(읽는 순서대로)
  if (D.vidx) return D.vidx;
  const ix = D.vidx = {}, ids = Object.keys(D.order).sort((a, b) => D.order[a] - D.order[b]);
  for (const id of ids) D.days[id].p.forEach(p => { for (let v = p.vs; v <= p.ve; v++) { const k = `${p.code}:${p.ch}:${v}`, a = ix[k] = ix[k] || []; if (!a.some(e => e.id === id)) a.push({ id }); } });
  for (const id of ids) (D.extra[id] || []).forEach((p, x) => { for (let v = p.vs; v <= p.ve; v++) { const k = `${p.code}:${p.ch}:${v}`, a = ix[k] = ix[k] || []; a.push({ id, x }); } }); // 더 깊고 넓게 읽기는 본문 다음 순위
  return ix;
}
function vParse(s) { // "창 7:19", "창세기 7:19~22", "요 3장 16절"
  const t = String(s || '').replace(/\s+/g, ' ').trim().replace(/[“”"']/g, '');
  const m = t.match(/^(.+?)\s*(\d+)\s*(?::|장\s*)\s*(\d+)\s*절?(?:\s*[~\-–]\s*(\d+)\s*절?)?$/);
  if (!m) return null;
  const b = KB_BY[m[1].replace(/\s/g, '')]; if (!b) return { err: 'book', name: m[1] };
  const a = +m[3], z = Math.max(a, +(m[4] || a));
  return { code: b.code, abbr: b.abbr, ch: +m[2], a, b: z };
}
function vResolve(r) { // 연결할 날 고르기: 범위 전체가 있는 첫날, 없으면 절마다 첫날
  const ix = vIndex(), vs = []; for (let v = r.a; v <= r.b && vs.length < 200; v++) vs.push(v);
  const lists = vs.map(v => ix[`${r.code}:${r.ch}:${v}`] || []), missing = vs.filter((v, i) => !lists[i].length);
  const same = (e, f) => e.id === f.id && e.x === f.x, whole = lists[0].find(e => lists.every(l => l.some(f => same(e, f))));
  const out = vs.map((v, i) => { const e = whole || lists[i][0]; if (!e) return null; const a = { day: e.id, v, ref: `${r.abbr} ${r.ch}:${v}` }; if (e.x != null) { a.x = e.x; const xo = D.extra[e.id][e.x]; if (xo && xo.u) a.ux = xo.u; } return a; }).filter(Boolean);
  return { out, missing };
}
const vLab = r => `${r.abbr} ${r.ch}:${r.a}${r.b !== r.a ? '~' + r.b : ''}`;
function anchGroups(anchors) { // 이어진 절은 한 묶음으로 (순서 유지)
  const g = [];
  anchors.forEach((a, i) => { const r = parseRef(a.ref), m = String(a.ref).match(/^(\S+)/), last = g[g.length - 1];
    if (last && r && last.day === a.day && last.x === a.x && last.code === r.code && last.ch === r.ch && a.v === last.b + 1) { last.b = a.v; last.idx.push(i); }
    else g.push({ day: a.day, x: a.x, code: r ? r.code : '', abbr: m ? m[1] : '', ch: r ? r.ch : 0, a: a.v, b: a.v, idx: [i] }); });
  return g;
}
function vFindRefs(text) { // 글 속 구절 표기 찾기
  const names = Object.keys(KB_BY).sort((a, b) => b.length - a.length).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  const re = new RegExp(`(^|[^가-힣])(${names})\\s?(\\d+)\\s?(?::|장\\s?)(\\d+)절?(?:\\s?[~\\-–]\\s?(\\d+)절?)?`, 'g');
  const seen = new Set(), res = []; let m;
  while ((m = re.exec(text))) { const b = KB_BY[m[2]], a = +m[4], z = Math.max(a, +(m[5] || a)), r = { code: b.code, abbr: b.abbr, ch: +m[3], a, b: z }, k = vLab(r); if (!seen.has(k)) { seen.add(k); res.push(r); } }
  return res;
}
// 연결 상태 L = { anchors, ref, ext, repExt } — 대표 구절은 ref(또는 repExt면 ext[0]), 나머지는 관련 구절
function linkFix(L) { // 대표 구절이 사라졌으면 남은 것 중 첫 구절로
  if (L.repExt && !L.ext.length) L.repExt = false;
  if (L.repExt) { const e = L.ext[0]; L.ref = vLab(Object.assign({ abbr: (KBOOKS.find(x => x.code === e.code) || {}).abbr }, e)); return L; }
  const r = memoRel(L).rep;
  if (!r) { if (L.ext.length) { L.repExt = true; return linkFix(L); } L.ref = ''; return L; }
  const pr = parseRef(L.ref); if (!(pr && pr.code === r.p.code && pr.ch === r.p.ch && pr.v >= r.a && pr.v <= r.b)) { L.ref = `${r.p.abbr} ${r.p.ch}:${r.a}`; L.repX = !!r.x; }
  return L;
}
function linkSummary(L) { const { rep, others } = memoRel(L); return { rep, others }; }
function linkDel(L, i) {
  if (i.ext) { L.ext = L.ext.filter(e => !(e.code === i.p.code && e.ch === i.p.ch && e.a === i.a && e.b === i.b)); }
  else if (i.x) { L.anchors = L.anchors.filter(a => !(a.x === i.k && a.day === i.day)); if (L.repX) L.repX = false; }
  else if (i.inX) L.anchors = L.anchors.filter(a => !(a.x === i.inX.k && a.day === i.day && a.v >= i.a && a.v <= i.b));
  else L.anchors = L.anchors.filter(a => !(a.x == null && a.day === i.day && `${a.day}-p${findPidIdx(a.day, a.v, a.ref)}` === i.pid && a.v >= i.a && a.v <= i.b));
  if (!i.ext) L.ext = L.ext.filter(e => !(e.code === i.p.code && e.ch === i.p.ch && e.a <= i.b && e.b >= i.a)); // 앱에 들어와 저절로 연결된 외부 참조도 함께 빼기
  const pr = parseRef(L.ref); if (pr && i.p.code === pr.code && i.p.ch === pr.ch && pr.v >= i.a && pr.v <= i.b) { L.ref = ''; if (i.ext) L.repExt = false; }
  if (i.ext && L.repExt && !L.ext.length) L.repExt = false;
  return linkFix(L);
}
function linkRep(L, i) { // 대표 구절로 (원래 대표 구절은 관련 구절로 남김)
  const old = memoRel(L).rep;
  if (old && old.inX && !L.anchors.some(a => a.x === old.inX.k && a.day === old.day && a.v === old.a)) for (let v = old.a; v <= old.b; v++) L.anchors.push({ day: old.day, v, ref: `${old.p.abbr} ${old.p.ch}:${v}`, x: old.inX.k });
  L.repX = false;
  if (i.ext) { L.ext = [i.e].concat(L.ext.filter(e => e !== i.e)); L.repExt = true; }
  else { L.repExt = false; L.ref = `${i.p.abbr} ${i.p.ch}:${i.a}`; if (i.x) L.repX = true; }
  return linkFix(L);
}
function versePicker(L0, text, done, opts = {}) {
  const L = { anchors: (L0.anchors || []).slice(), ref: L0.ref || '', ext: (L0.ext || []).slice(), repExt: !!L0.repExt, repX: !!L0.repX };
  linkFix(L);
  let mode = 'books', pk = {}, found = opts.found || null, msg = opts.msg || '', relOpen = false;
  const sh = $('#sheet'), ix = vIndex();
  const has = (code, ch, v) => L.anchors.some(a => { const r = parseRef(a.ref); return r && r.code === code && r.ch === ch && a.v === v; });
  const hasExt = r => L.ext.some(e => e.code === r.code && e.ch === r.ch && r.a >= e.a && r.b <= e.b);
  const add = r => { // 앱에 있는 절은 연결, 없는 절은 외부 참조로 보관 (다른 구절에 억지로 잇지 않음)
    const wasEmpty = !memoRel(L).rep && !L.ext.length;
    const { out, missing } = vResolve(r); const fresh = out.filter(a => !has(parseRef(a.ref).code, parseRef(a.ref).ch, a.v)); L.anchors = L.anchors.concat(fresh);
    const runs = []; missing.forEach(v => { const l = runs[runs.length - 1]; if (l && v === l.b + 1) l.b = v; else runs.push({ code: r.code, ch: r.ch, a: v, b: v }); });
    let nx = 0; runs.forEach(x => { if (!hasExt(x)) { L.ext.push(x); nx++; } });
    if (wasEmpty && !fresh.length && nx) L.repExt = true;
    if (wasEmpty && fresh.length) { L.repExt = false; L.ref = fresh[0].ref; }
    linkFix(L);
    msg = missing.length === r.b - r.a + 1 ? (nx ? `앱에 없는 구절이라 외부 참조로 보관했습니다 · ${vLab(r)}` : `이미 보관한 외부 참조입니다 · ${vLab(r)}`) : missing.length ? `${vLab(r)} 중 ${missing.join(', ')}절은 앱에 없어 외부 참조로 보관했습니다` : fresh.length ? `${vLab(r)} 연결` : `이미 연결된 구절입니다 · ${vLab(r)}`;
  };
  const inBooks = KBOOKS.filter(b => Object.keys(ix).some(k => k.startsWith(b.code + ':')));
  const chapters = code => [...new Set(Object.keys(ix).filter(k => k.startsWith(code + ':')).map(k => +k.split(':')[1]))].sort((a, b) => a - b);
  const verses = (code, ch) => Object.keys(ix).filter(k => k.startsWith(`${code}:${ch}:`)).map(k => +k.split(':')[2]).sort((a, b) => a - b);
  const chip = (i, k, isRep) => `<span class="vchip ${isRep ? 'rep' : ''} ${i.ext ? 'ext' : ''}"><button data-rp="${k}">${isRep ? icon('flag') : ''}${esc(relLabel(i))} <small>${i.ext ? '외부 참조' : esc(locLabel(i.day)) + (i.x ? ' · 더 깊고 넓게' : '')}</small></button><button class="vx" data-del="${k}" aria-label="빼기">${icon('x')}</button></span>`;
  const draw = () => {
    const { rep, others } = memoRel(L), all = (rep ? [rep] : []).concat(others);
    let pick = '';
    if (found) pick = `<div class="vhd"><button data-vb="back">‹</button><b>${opts.found ? '붙여 넣은 글의 구절 후보' : '본문 속 구절'} ${found.length}곳</b></div>${found.length ? `<div class="vfound">${found.map((r, i) => { const ok = vResolve(r).out.length, on = ok ? has(r.code, r.ch, r.a) : hasExt(r); return `<label><input type="checkbox" data-fi="${i}" ${on ? 'checked disabled' : 'checked'}><span>${esc(vLab(r))}</span>${on ? '<em>연결됨</em>' : ok ? '' : '<em>외부 참조</em>'}</label>`; }).join('')}</div><div class="vact"><button class="btn dark" id="vlfa">고른 구절 연결</button></div>` : '<div class="vnone">글 속에서 “창 7:19” 같은 구절 표기를 찾지 못했습니다.</div>'}`;
    else if (mode === 'books') pick = `<div class="vhd"><b>책 선택</b><span class="vhint">앱에 수록된 책만 보입니다</span></div><div class="vgrid bk">${inBooks.map(b => `<button data-bk="${b.code}">${esc(b.abbr)}</button>`).join('')}</div>`;
    else if (mode === 'ch') { const b = KBOOKS.find(x => x.code === pk.code); pick = `<div class="vhd"><button data-vb="books">‹</button><b>${esc(b.name)} · 장 선택</b></div><div class="vgrid">${chapters(pk.code).map(c => `<button data-ch="${c}">${c}</button>`).join('')}</div>`; }
    else { const b = KBOOKS.find(x => x.code === pk.code); pick = `<div class="vhd"><button data-vb="ch">‹</button><b>${esc(b.name)} ${pk.ch}장 · 절 선택</b></div><div class="vgrid">${verses(pk.code, pk.ch).map(v => `<button data-vv="${v}" class="${has(pk.code, pk.ch, v) ? 'on' : ''}">${v}</button>`).join('')}</div><div class="vtip">누르면 연결되고, 한 번 더 누르면 풀립니다.</div>`; }
    const sum = others.slice(0, 2).map(i => relLabel(i)).join(', ') + (others.length > 2 ? ` 외 ${others.length - 2}` : '');
    sh.innerHTML = `<div class="what cent">구절 연결</div>
      <div class="vsec"><span class="vst">${icon('flag')}대표 구절</span><div class="vlinked">${rep ? chip(rep, 0, true) : '<span class="vnone">처음 연결한 구절이 대표 구절이 됩니다</span>'}</div></div>
      <div class="vsec vrel ${relOpen ? 'open' : ''}"><button class="vst vrelhd" id="vrelhd">${icon('link')}관련 구절 ${others.length}${relOpen || !others.length ? '' : `<span class="vsum">${esc(sum)}</span>`}${others.length ? icon(relOpen ? 'chu' : 'chd', 'i rch') : ''}</button>${relOpen && others.length ? `<div class="vlinked">${others.map((i, k) => chip(i, k + 1, false)).join('')}</div><div class="vtip">구절을 누르면 대표 구절이 되고, ✕로 뺍니다.</div>` : ''}</div>
      <div class="vin"><input class="field" id="vlq" placeholder="예: 창 7:19 · 요 3:16~18" enterkeyhint="done" autocomplete="off"><button class="btn dark" id="vladd">연결</button></div>
      <div class="vmsg" id="vlmsg">${esc(msg)}</div>
      <div class="vpick">${pick}</div>
      <div class="vact">${found ? '' : '<button class="btn" id="vlfind">본문 속 구절 찾기</button>'}<button class="btn dark" id="vlok">확인</button></div>`;
    showSheet(); msg = '';
    $('#vrelhd', sh).onclick = () => { if (others.length) { relOpen = !relOpen; draw(); } };
    $$('[data-del]', sh).forEach(b => b.onclick = () => { linkDel(L, all[+b.dataset.del]); draw(); });
    $$('[data-rp]', sh).forEach(b => b.onclick = () => { const k = +b.dataset.rp; if (!k) return; const i = all[k]; linkRep(L, i); msg = `대표 구절 · ${relLabel(i)}`; draw(); });
    const q = $('#vlq', sh), go1 = () => { const r = vParse(q.value); if (!q.value.trim()) return; if (!r) { msg = '“창 7:19”처럼 책 이름, 장:절 순서로 적어 주세요'; } else if (r.err) { msg = `“${r.name}”은(는) 성경 책 이름으로 찾지 못했습니다`; } else add(r); draw(); };
    $('#vladd', sh).onclick = go1; q.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); go1(); } };
    $$('[data-bk]', sh).forEach(b => b.onclick = () => { pk = { code: b.dataset.bk }; mode = 'ch'; draw(); });
    $$('[data-ch]', sh).forEach(b => b.onclick = () => { pk.ch = +b.dataset.ch; mode = 'v'; draw(); });
    $$('[data-vv]', sh).forEach(b => b.onclick = () => { const v = +b.dataset.vv, b0 = KBOOKS.find(x => x.code === pk.code); if (has(pk.code, pk.ch, v)) { L.anchors = L.anchors.filter(a => { const r = parseRef(a.ref); return !(r && r.code === pk.code && r.ch === pk.ch && a.v === v); }); linkFix(L); msg = `${b0.abbr} ${pk.ch}:${v} 연결 해제`; } else add({ code: pk.code, abbr: b0.abbr, ch: pk.ch, a: v, b: v }); draw(); });
    $$('[data-vb]', sh).forEach(b => b.onclick = () => { if (found) found = null; else mode = b.dataset.vb; draw(); });
    const vf = $('#vlfind', sh); if (vf) vf.onclick = () => { found = vFindRefs(text()); draw(); };
    const fa = $('#vlfa', sh); if (fa) fa.onclick = () => { const cs = $$('[data-fi]:checked:not(:disabled)', sh); cs.forEach(c => add(found[+c.dataset.fi])); found = null; msg = cs.length ? `${cs.length}곳 연결` : ''; draw(); };
    sh._apply = () => done(L);
    $('#vlok', sh).onclick = () => { sh._apply = null; hideSheet(); done(L); };
  };
  draw();
}

/* ---------- 메모 쓰기·고치기 ---------- */
function dropEmptyQuotes(root) { // 글자를 다 지워 빈 인용 상자만 남은 것은 빼기
  $$('blockquote', root).forEach(q => { if (!q.textContent.replace(/[\s\u00a0\u200b]/g, '') && !q.querySelector('img,table,hr')) q.remove(); });
}
function stripOldQuote(root, anchors, ref) { // 0.9.37까지: 구절을 골라 쓴 메모는 본문 맨 위에 그 구절 인용이 들어갔음 → 대표 구절 상자와 겹치므로 빼기
  const first = root.firstElementChild;
  if (first && first.matches('blockquote.vquote')) {
    const sm = first.querySelector('small'), tag = sm ? sm.textContent.trim() : '';
    const refs = [ref].concat((anchors || []).map(a => a.ref)).filter(Boolean);
    const sameRef = tag && !/개역한글/.test(tag) && refs.some(r => tag.startsWith(r));
    const body = first.textContent.replace(tag, '').replace(/[\s\u00a0\u200b“”"]/g, '');
    if (!sm && body) { // 인용 표시(구절 위치)가 없어진 상자에 다른 글이 들어간 경우: 상자만 풀고 글은 살림
      const out = []; let run = null;
      [...first.childNodes].forEach(n => { if (n.nodeType === 1 && /^(P|H[1-6]|UL|OL|DIV|BLOCKQUOTE|TABLE|HR)$/.test(n.tagName)) { run = null; out.push(n); } else if (!(n.nodeType === 1 && n.tagName === 'BR' && !run)) { if (!run) { run = document.createElement('p'); out.push(run); } run.appendChild(n); } });
      first.replaceWith(...out.filter(n => n.tagName !== 'P' || n.textContent.trim() || n.querySelector('img')));
    } else if (sameRef || !body) { let nx = first.nextElementSibling; first.remove(); while (nx && nx.tagName === 'P' && !nx.textContent.replace(/[\s\u00a0\u200b]/g, '') && !nx.querySelector('img')) { const n2 = nx.nextElementSibling; nx.remove(); nx = n2; } }
  }
  dropEmptyQuotes(root);
}
let KB_H0 = 0; // 쓰기 화면: 키보드가 올라오면(화면 높이가 줄면) 대표 구절 상자를 두 줄로
function kbUp() { // 쓰기 칸이 좁아지지 않게: 키보드·더 보기 도구판이 열리면 대표 구절 상자를 두 줄로, 그래도 글 칸이 화면 3분의 1보다 작으면 한 줄로
  if (!KB_H0 || Math.abs(innerWidth - (kbUp.w || 0)) > 40) { KB_H0 = innerHeight; kbUp.w = innerWidth; } KB_H0 = Math.max(KB_H0, innerHeight);
  const b = $('.body.edit'), eb = $('#eb'), r = $('#erep'), pn = $('#epn'); if (!b || !eb) return;
  const up = innerHeight < KB_H0 * 0.8, open = !!(pn && !pn.hidden);
  b.classList.remove('etiny'); b.classList.toggle('kbup', up || open);
  if (r && !r.hidden && eb.getBoundingClientRect().height < innerHeight * 0.33) { b.classList.add('kbup'); r.classList.remove('full'); if (eb.getBoundingClientRect().height < innerHeight * 0.33) b.classList.add('etiny'); }
  if (!b.classList.contains('kbup') && r) r.classList.remove('full');
}
window.addEventListener('resize', kbUp);
async function vEdit(id, at) {
  await loadAll();
  const isNew = id === 'new' || !id;
  const bi = !isNew && !UM.find(x => x.id === id) && D.memos.find(x => x.id === id);
  const m = isNew ? { id: 'u' + Date.now().toString(36), title: '', html: '', cats: [], anchors: [], style: '', created: new Date().toISOString(), updated: new Date().toISOString() } : bi ? { id, title: bi.title, html: htmlOf(bi), cats: (bi.cats || []).slice(), anchors: (bi.anchors || []).slice(), ref: bi.ref || '', ext: (bi.ext || []).slice(), repExt: !!bi.repExt, repX: !!bi.repX, _bi: bi } : UM.find(x => x.id === id);
  if (!m) return go('#/memos', true);
  let cats = (m.cats || []).slice(), anchors = (m.anchors || []).slice(), ref = m.ref || '', ext = (m.ext || []).slice(), repExt = !!m.repExt, repX = !!m.repX;
  const qs = new URLSearchParams(location.hash.split('?')[1] || ''), q = qs.get('q');
  let hl = (m.hl || []).slice(); // 대표 구절에서 진하게 보일 부분 [{pid, v, s, e}]
  if (isNew && at) { const [pid, v] = at.split(':'), day = pid.split('-p')[0], d = D.days[day], p = d.pp[+pid.split('-p')[1] - 1]; anchors = [{ day, v: +v, ref: `${p.abbr} ${p.ch}:${v}` }]; ref = anchors[0].ref; const xi = +pid.split('-p')[1] - d.p.length - 1; if (xi >= 0) { anchors[0].x = xi; if (d.x[xi] && d.x[xi].u) anchors[0].ux = d.x[xi].u; }
    const to = +qs.get('to'); if (to > +v) for (let w = +v + 1; w <= to; w++) anchors.push(Object.assign({ day, v: w, ref: `${p.abbr} ${p.ch}:${w}` }, anchors[0].x != null ? { x: anchors[0].x } : {}));
    hl = (qs.get('hl') || '').split(',').filter(Boolean).map(t => { const [w, a, b] = t.split('.').map(Number); return { pid, v: w, s: a, e: b }; }).filter(h => h.e > h.s); }
  const quote = isNew && anchors[0] && q && / \(개역한글\)$/.test(q) ? (() => { /* 개역한글로 고른 글만 본문 인용으로 (개역개정은 대표 구절란에 이미 보임) */ const a = anchors[0], pid = at ? at.split(':')[0] : `${a.day}-p${findPidIdx(a.day, a.v)}`; const t = q || vtext(pid, a.v); return `<blockquote class="vquote">${esc(q ? `“${t}”` : t)}<br><small>${esc(a.ref)} (개역개정)</small></blockquote><p><br></p>`; })() : '';
  document.documentElement.classList.add('edlock');
  const wb0 = !(ST.mwb && ST.mwb[m.id] === false); // 한글 단어 잘림 허용 (메모마다)
  $('#app').innerHTML = `<div class="screen edscr">${bar(isNew ? '새 메모' : '메모 수정', 'back', { save: true })}
    <div class="body memo edit">
      <div class="efix" id="efix"><div class="row ettl"><input class="field ttl" id="et" placeholder="제목" value="${esc(m.title)}"><button class="pvb" id="pvb" aria-label="미리보기">${icon('eye')}</button></div>
      <div class="ecrow"><div class="catline" id="ec"></div><button class="ekbd" id="ekbd"></button></div>
      <div class="catline" id="ev"></div><div class="erep" id="erep" hidden></div>
      <div class="pvbar" id="pvbar" hidden><span class="lab">접을 부분을 드래그해 고르세요</span><button data-pf="on" disabled>${icon('chd')}접기</button><button data-pf="off" disabled>${icon('x')}접기 해제</button></div></div>
      <div class="mbody ed${wb0 ? '' : ' wkeep'}" id="eb" contenteditable="true" data-ph="여기에 쓰거나, AI의 답을 복사해 붙여 넣으세요.">${isNew ? quote : m.html}</div>
      <div class="etb epn" id="epn" hidden>${ED_PANEL.map(([lab, arr]) => `<div class="epr"><span class="epl">${lab}</span><div class="epg">${ETB(arr)}</div></div>`).join('')}</div>
      <div class="etb ekb" id="tb">${ETB([['undo', icon('undo'), '실행 취소'], ['hilite', icon('hl'), '하이라이트'], ['bold', '<b class="tg">B</b>', '진하게'], ['under', '<u class="tg">U</u>', '밑줄'], ['more', '<span class="tg more">⋯</span>', '더 보기']])}</div>
      <input type="file" id="eimg" accept="image/*" hidden>
    </div></div>`;
  const drawCats = () => { $('#ec').innerHTML = `<button class="ecat" id="ecp"><span class="ecl">분류</span><span class="ecv">${cats.length ? cats.map(c => `<span class="tag cat">${esc(c)}</span>`).join('') : '<span class="tag cat un">미분류</span>'}</span><span class="ecg">선택 ›</span></button>`; $('#ecp').onclick = () => catPicker({ id: m.id, cats, builtin: false, _tmp: true }, null); };
  drawCats();
  const LS = () => ({ anchors, ref, ext, repExt, repX });
  const setL = L => { anchors = L.anchors; ref = L.ref; ext = L.ext; repExt = L.repExt; repX = !!L.repX; const { rep: r0 } = memoRel(LS()); hl = hl.filter(h => r0 && !r0.ext && r0.pid === h.pid && h.v >= r0.a && h.v <= r0.b); drawVs(); }; // 대표 구절이 바뀌면 맞지 않는 진하게 표시는 지움
  const drawVs = () => { const { rep, others } = memoRel(LS()); $('#ev').innerHTML = `<button class="ecat" id="evp"><span class="ecl">구절</span><span class="ecv">${rep ? `<span class="tag cat vt ${rep.ext ? 'ext' : ''}">${icon('flag')}${esc(relLabel(rep))}</span>` : '<span class="tag cat un">연결 없음</span>'}${others.length ? `<span class="tag cat vt rel">${icon('link')}관련 ${others.length}</span>` : ''}</span><span class="ecg">연결 ›</span></button>`; $('#evp').onclick = () => versePicker(LS(), () => $('#eb').innerText, setL);
    const er = $('#erep'), ok = rep && !rep.ext && !rep.x; er.hidden = !ok; // 쓰는 동안에도 대표 구절 본문을 위에 (저장 뒤 읽을 때와 같게)
    if (ok) { let t = ''; for (let w = rep.a; w <= rep.b; w++) t += `<span class="n">${w}</span>${repVerseHTML({ hl }, rep.pid, w)} `; er.innerHTML = `<div class="rt">${t.trim()}</div>`; }
  };
  { const L = linkFix(LS()); anchors = L.anchors; ref = L.ref; ext = L.ext; repExt = L.repExt; repX = !!L.repX; }
  drawVs();
  ED_REFS = refs => { // AI 답 붙여넣기: 구절을 후보로만 뽑고, 확인한 것만 연결
    const L = LS(), fresh = refs.filter(r => { const o = vResolve(r).out; return o.length ? !o.every(a => L.anchors.some(b => b.ref === a.ref && b.v === a.v)) : !L.ext.some(e => e.code === r.code && e.ch === r.ch && r.a >= e.a && r.b <= e.b); });
    if (!fresh.length) return;
    toast(`붙여 넣은 글에서 구절 후보 ${fresh.length}곳을 찾았습니다 · 확인 ›`, 7000); const t = $('#toast'); t.classList.add('go');
    t.onclick = () => { t.hidden = true; versePicker(LS(), () => $('#eb').innerText, setL, { found: fresh }); };
  };
  // 분류 고르기: 임시 객체로 받고 화면만 갱신
  const origSaveUM = saveUM;
  catPickerTemp = sel => { cats = sel; drawCats(); };
  const eb = $('#eb');
  if (!isNew) stripOldQuote(eb, anchors, ref); // 예전 방식으로 본문 맨 위에 들어간 대표 구절 인용·빈 인용 상자 빼기
  // 입력 상태: 켜져 있으면 본문을 누를 때 키보드가 뜸 / 끄면 키보드 없이 고르고 서식만
  let typing = true, keepR = null;
  const kb = on => { typing = on; eb.setAttribute('inputmode', on ? 'text' : 'none'); const k = $('#ekbd'); k.classList.toggle('on', on); k.innerHTML = `${icon('kbd')}<span>${on ? '입력 중' : '입력 끔'}</span>`; k.setAttribute('aria-label', on ? '입력 끄기 (키보드 닫기)' : '입력 켜기'); };
  kb(true);
  $('#erep').onclick = () => { $('#erep').classList.toggle('full'); }; // 두 줄로 줄었을 때 눌러서 전체 보기
  kbUp();
  const saveR = () => { const s = getSelection(); keepR = s.rangeCount && eb.contains(s.anchorNode) ? s.getRangeAt(0).cloneRange() : keepR; };
  const loadR = () => { if (!keepR) return; const s = getSelection(); s.removeAllRanges(); s.addRange(keepR); };
  $('#ekbd').onmousedown = e => e.preventDefault();
  $('#ekbd').onclick = () => {
    saveR(); if (!$('#epn').hidden) { $('#epn').hidden = true; eb.setAttribute('inputmode', typing ? 'text' : 'none'); tbState(); if (typing) { eb.blur(); setTimeout(() => { eb.focus({ preventScroll: true }); loadR(); }, 30); return; } }
    if (!typing) { kb(true); eb.blur(); setTimeout(() => { eb.focus({ preventScroll: true }); loadR(); }, 30); return; }
    if (document.activeElement !== eb) { eb.focus({ preventScroll: true }); loadR(); return; }
    kb(false); eb.blur(); setTimeout(() => { eb.focus({ preventScroll: true }); loadR(); }, 30);
  };
  ED_KEEP = () => keepCaret(eb);
  const blocks = () => selBlocks(eb);
  const tbState = () => { // 지금 서식 표시
    const s = getSelection(); if (!s.rangeCount || !eb.contains(s.anchorNode)) return;
    const on = (c, v) => $$(`[data-cmd="${c}"]`).forEach(x => x.classList.toggle('on', !!v));
    on('bold', document.queryCommandState('bold')); on('under', document.queryCommandState('underline')); on('hilite', isHilite(s.anchorNode, eb));
    on('wrap', !eb.classList.contains('wkeep')); on('more', !$('#epn').hidden);
  };
  ED_STATE = tbState; tbState();
  const toolDown = e => { if (e.target.closest('button')) e.preventDefault(); };
  $('#tb').onmousedown = toolDown; $('#epn').onmousedown = toolDown;
  const POPS = new Set(['font', 'color', 'level', 'align', 'para', 'gap']);
  const run = async b => {
    const c = b.dataset.cmd;
    if (!POPS.has(c) && OV && OV.el.id === 'uipop') closeOverlay();
    if (c === 'more') { // ⋯ 패널은 키보드 자리에 뜸: 여는 동안 키보드를 닫고, 닫으면 입력 중일 때 다시 띄움
      const pn = $('#epn'), open = pn.hidden, foc = document.activeElement === eb; saveR();
      pn.hidden = !open; tbState(); kbUp();
      if (typing) { eb.setAttribute('inputmode', open ? 'none' : 'text'); if (foc || !open) { eb.blur(); setTimeout(() => { eb.focus({ preventScroll: true }); loadR(); keepCaret(eb); }, 40); } }
      setTimeout(() => keepCaret(eb), 80); return;
    }
    if (c === 'img') { $('#eimg').click(); return; }
    if (c === 'tidy') { // 빈 줄 정리: 지금 바로 / 붙여 넣을 때 자동 켜기·끄기
      const auto = ST.set.pasteTidy !== false;
      edPop(b, `<div class="lab">빈 줄 삭제 · 서식 정리</div><div class="tidyb"><button data-td="now">지금 정리하기</button><button data-td="auto" class="${auto ? 'on' : ''}">${auto ? '✓ ' : ''}붙여 넣을 때 자동 정리</button></div>`, p => {
        $('[data-td="now"]', p).onclick = () => { closeOverlay(); const before = eb.innerHTML, after = tidyHTML(before); if (after === before) { toast('정리할 빈 줄이 없습니다'); return; }
          eb.innerHTML = after; toast('빈 줄을 정리했습니다 · 되돌리려면 이 안내를 누르세요', 4200); const t = $('#toast'); t.onclick = () => { t.hidden = true; eb.innerHTML = before; }; };
        $('[data-td="auto"]', p).onclick = () => { ST.set.pasteTidy = !auto ? true : false; save(); closeOverlay(); toast(ST.set.pasteTidy ? '붙여 넣을 때 빈 줄을 정리합니다' : '붙여 넣을 때 빈 줄을 그대로 둡니다'); };
      }); return;
    }
    if (c === 'wrap') { const k = eb.classList.toggle('wkeep'); toast(k ? '한글 단어 잘림 허용 끔' : '한글 단어 잘림 허용 켬'); tbState(); return; }
    if (c === 'selall') { eb.focus({ preventScroll: true }); const r = document.createRange(); r.selectNodeContents(eb); const s = getSelection(); s.removeAllRanges(); s.addRange(r); return; }
    if (c === 'paste') { saveR(); return edPaste(eb, loadR); }
    if (document.activeElement !== eb) { eb.focus({ preventScroll: true }); loadR(); }
    const st = eb.scrollTop, bl = blocks();
    document.execCommand('styleWithCSS', false, c === 'hilite' || c === 'color');
    if (c === 'bold') document.execCommand('bold');
    else if (c === 'under') document.execCommand('underline');
    else if (c === 'hilite') { if (isHilite(getSelection().anchorNode, eb) && !getSelection().isCollapsed) document.execCommand('hiliteColor', false, 'transparent'); else document.execCommand('hiliteColor', false, '#fff1a8'); }
    else if (c === 'ul') document.execCommand('insertUnorderedList');
    else if (c === 'hr') document.execCommand('insertHorizontalRule');
    else if (c === 'undo' || c === 'redo') document.execCommand(c);
    else if (c === 'cut' || c === 'copy') { if (getSelection().isCollapsed) toast(c === 'cut' ? '잘라 낼 글을 고르세요' : '복사할 글을 고르세요'); else { document.execCommand(c); toast(c === 'cut' ? '잘라 냈습니다' : '복사했습니다'); } }
    else if (c === 'clear') { document.execCommand('removeFormat'); document.execCommand('formatBlock', false, 'p'); }
    else if (c === 'quote') { const x = bl[0]; document.execCommand('formatBlock', false, x && x.tagName === 'BLOCKQUOTE' ? 'p' : 'blockquote'); }
    else if (c === 'font') fontPick(b, f => { document.execCommand('styleWithCSS', false, true); document.execCommand('fontName', false, f); }, curFont(eb));
    else if (c === 'color') colorPick(b, eb);
    else if (c === 'level') levelPick(b, eb);
    else if (c === 'align') { const x = bl[0]; if (!x) return; const cur = x.style.textAlign || ''; edPop(b, `<div class="lab">정렬</div>${[['', '양쪽 (기본)'], ['left', '왼쪽'], ['center', '가운데'], ['right', '오른쪽']].map(([v, t]) => `<button class="srow ${v === cur ? 'on' : ''}" data-ov="${v}">${v === cur ? '✓ ' : ''}${t}</button>`).join('')}`, p => $$('[data-ov]', p).forEach(o => o.onclick = () => { closeOverlay(); blocks().forEach(y => { y.style.textAlign = o.dataset.ov; if (!y.getAttribute('style')) y.removeAttribute('style'); }); })); }
    else if (c === 'para') paraPick(b, eb);
    else if (c === 'gap') gapPick(b);
    if (!POPS.has(c)) { eb.scrollTop = st; keepCaret(eb); }
    tbState();
  };
  $('#tb').onclick = $('#epn').onclick = e => { const b = e.target.closest('[data-cmd]'); if (b) run(b); };
  $('#eimg').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; const url = await shrinkImg(f); eb.focus(); loadR(); document.execCommand('insertHTML', false, `<p><img src="${url}" alt=""></p>`); };
  eb.addEventListener('blur', saveR);
  eb.addEventListener('click', () => { // 패널이 열린 채 본문을 톡 누르면: 패널을 닫고 키보드로 (글을 끌어 고를 때는 그대로)
    const pn = $('#epn'); if (pn.hidden || !typing || !getSelection().isCollapsed) return;
    pn.hidden = true; eb.setAttribute('inputmode', 'text'); saveR(); tbState(); eb.blur(); setTimeout(() => { eb.focus({ preventScroll: true }); loadR(); keepCaret(eb); }, 30);
  });
  // 미리보기: 저장하지 않은 채 완성 모습으로, 위 줄에서 접기 정하기
  PV = false;
  { const ef = $('#efix'), bh = ($('.bar') || {}).offsetHeight || 50; if (ef) ef.style.top = bh + 'px'; }
  $('#pvb').onclick = () => setPreview(!PV);
  $('#pvbar').onmousedown = e => e.preventDefault();
  $('#pvbar').onclick = e => {
    const b = e.target.closest('[data-pf]'); if (!b || b.disabled) return;
    const r = getSelection().rangeCount && getSelection().getRangeAt(0); if (!r || !eb.contains(r.startContainer)) return;
    const st = r.startContainer.nodeType === 1 ? r.startContainer : r.startContainer.parentElement;
    if (b.dataset.pf === 'on') { $$('.fx', eb).forEach(n => n.remove()); if (!foldRange(eb, r)) toast('제목 줄 아래 접을 내용까지 함께 드래그하세요'); }
    else { const box = st.closest('.fbox'); if (box) unfoldBox(box); }
    getSelection().removeAllRanges(); pvFolds(eb); pvState();
  };
  eb.addEventListener('paste', e => { e.preventDefault(); handlePaste(e.clipboardData, eb); });
  try { document.execCommand('defaultParagraphSeparator', false, 'p'); } catch (e) { } // Enter로 나눈 줄도 늘 문단(p)
  // 들여쓴 문단 맨 앞에서 지우기: 첫 줄 들여쓰기만 먼저 없앰, 한 번 더 누르면 앞 문단과 합침 (워드·한글처럼, 0.9.32)
  const indentBack = () => {
    const s = getSelection(); if (!s.rangeCount || !s.isCollapsed) return false;
    const r = s.getRangeAt(0); if (!eb.contains(r.startContainer)) return false;
    const el = (r.startContainer.nodeType === 1 ? r.startContainer : r.startContainer.parentElement).closest('p,h2,h3,h4,li,div');
    if (!el || el === eb || !eb.contains(el) || parseFloat(getComputedStyle(el).textIndent) <= 0) return false;
    const pre = document.createRange(); pre.setStart(el, 0); pre.setEnd(r.startContainer, r.startOffset);
    if (pre.toString().replace(/[\u200b\ufeff]/g, '') !== '' || pre.cloneContents().querySelector('img')) return false;
    el.style.textIndent = '0'; eb.dispatchEvent(new Event('input', { bubbles: true })); return true;
  };
  eb.addEventListener('keydown', e => { if (e.key === 'Backspace' && !e.isComposing && indentBack()) e.preventDefault(); });
  eb.addEventListener('beforeinput', e => { if (e.inputType === 'deleteContentBackward' && !e.isComposing && indentBack()) e.preventDefault(); }); // 휴대폰 키보드
  const snap0 = () => $('#et').value + '\u0001' + eb.innerHTML + '\u0001' + cats.join(',') + '\u0001' + JSON.stringify([anchors, ref, ext, repExt, repX]) + eb.classList.contains('wkeep'), first = snap0(), here = location.hash;
  LEAVE_GUARD = () => { // 저장 안 한 채 뒤로 가면 묻기
    if (!$('#eb') || snap0() === first) return false;
    history.pushState({ top: 1 }, '', here);
    const md = $('#modal');
    md.innerHTML = `<div class="card"><b>저장하지 않은 내용이 있습니다</b><div class="row" style="justify-content:center"><button class="btn dark" data-l="save">저장하고 나가기</button><button class="btn" data-l="out">저장 안 하고 나가기</button></div><button class="lab" data-l="stay">계속 쓰기</button></div>`;
    md.hidden = false;
    $$('[data-l]', md).forEach(b => b.onclick = () => { md.hidden = true; const k = b.dataset.l; if (k === 'save') $('#es').click(); if (k === 'out') { LEAVE_GUARD = null; history.back(); } });
    return true;
  };
  $('#es').onclick = async () => {
    if (PV) setPreview(false);
    smartText(eb, true);
    dropEmptyQuotes(eb);
    const html = dropEmptyFolds(cleanHTML(eb.innerHTML)).trim();
    const title = smartQ($('#et').value.trim()) || (eb.innerText.trim().split('\n').find(x => x.trim() && !x.includes('(개역개정)')) || '').slice(0, 40);
    if (!html && !title) { toast('빈 메모는 저장하지 않습니다'); return; }
    Object.assign(m, { title, html, cats, anchors, ref, ext, repExt, repX, updated: new Date().toISOString() }); if (hl.length) m.hl = hl; else delete m.hl; m._k = null; ED_REFS = null;
    ST.mwb = ST.mwb || {}; if (eb.classList.contains('wkeep')) ST.mwb[m.id] = false; else delete ST.mwb[m.id]; save(); // 한글 단어 잘림 허용: 메모마다
    if (m._bi) { ST.mo = ST.mo || {}; ST.mo[m.id] = { title, html, cats, updated: m.updated }; const a0 = m._bi._a0 || m._bi; if (JSON.stringify([anchors, ref, ext, repExt, repX]) !== JSON.stringify([a0.anchors || [], a0.ref || '', a0.ext || [], !!a0.repExt, !!a0.repX])) Object.assign(ST.mo[m.id], { anchors, ref, ext, repExt, repX }); else if (ST.mo[m.id].anchors) delete ST.mo[m.id].anchors; save(); LEAVE_GUARD = null; allMemos(); indexMemos(); go(`#/memo/${m.id}`, true); return; } // 내장 메모: 휴대폰 안에 따로 저장
    if (isNew) UM.push(m);
    await origSaveUM(); LEAVE_GUARD = null;
    if (isNew && at) RETURN_AT = { day: at.split(':')[0].split('-p')[0], at }; // 읽다가 쓴 메모: 저장한 메모에 머물고, ‹·뒤로 가기로 읽던 구절로
    go(`#/memo/${m.id}`, true);
  };
}
let catPickerTemp = null, PV = false;
function setPreview(on) {
  const eb = $('#eb'); if (!eb) return; PV = on;
  $('#tb').hidden = on; $('#pvbar').hidden = !on; $('#ekbd').hidden = on; if (on) $('#epn').hidden = true;
  $('#pvb').innerHTML = icon(on ? 'pen' : 'eye'); $('#pvb').setAttribute('aria-label', on ? '쓰기로 돌아가기' : '미리보기');
  eb.contentEditable = on ? 'false' : 'true'; eb.classList.toggle('pv', on);
  if (on) { boxFolds(eb); pvFolds(eb); pvState(); } else { $$('.fx', eb).forEach(n => n.remove()); $$('.fbox', eb).forEach(x => x.classList.remove('open')); $$('.fbody', eb).forEach(x => x.hidden = false); }
}
function pvFolds(eb) { $$('.fbox', eb).forEach(box => { foldMark(box); const h = $(':scope > h3.fold', box); if (h) h.onclick = () => { if (hasSel()) return; box.classList.toggle('open'); foldMark(box); }; }); }
function pvState() { // 드래그한 부분에 따라 단추 켜기
  const eb = $('#eb'), bar = $('#pvbar'); if (!eb || !bar || bar.hidden) return;
  const sel = getSelection(), r = sel.rangeCount && sel.getRangeAt(0), ok = r && !r.collapsed && eb.contains(r.commonAncestorContainer);
  const inBox = ok && (r.startContainer.nodeType === 1 ? r.startContainer : r.startContainer.parentElement).closest('.fbox');
  $('[data-pf="on"]', bar).disabled = !ok || !!inBox; $('[data-pf="off"]', bar).disabled = !inBox;
  $('.lab', bar).textContent = ok ? '드래그한 부분을' : '접을 부분을 드래그해 고르세요';
}
document.addEventListener('selectionchange', () => { if (PV) pvState(); });
const foldLv = el => /^H[2-4]$/.test(el.tagName) ? el.tagName.toLowerCase() : el.tagName === 'H1' ? 'h2' : /^H[5-6]$/.test(el.tagName) ? 'h4' : 'p'; // 접기 전 원래 단계(제목 1·2·3 = h2·h3·h4, 본문 = p)
function foldBack(h) { const lv = h.dataset.lv || 'h3', e = document.createElement(lv); e.innerHTML = h.innerHTML; return e; } // 접기를 풀면 원래 단계로
function foldRange(eb, r) { // 드래그한 부분: 첫 줄은 제목, 나머지는 접힘
  const blocks = blocksIn(eb, r).filter(x => x.parentElement === eb); if (!blocks.length) return false;
  const box = document.createElement('div'), body = document.createElement('div'), h = document.createElement('h3');
  box.className = 'fbox'; body.className = 'fbody'; h.className = 'fold'; h.dataset.lv = foldLv(blocks[0]); h.innerHTML = blocks[0].innerHTML || blocks[0].textContent;
  blocks[0].before(box); box.append(h, body); blocks.slice(1).forEach(x => body.append(x)); blocks[0].remove();
  return blocks.length > 1;
}
function unfoldBox(box) { const h = $(':scope > h3.fold', box); if (!h) return; $$('.fx', h).forEach(n => n.remove()); const p = foldBack(h); const body = $(':scope > .fbody', box); box.before(p); if (body) { body.hidden = false; [...body.children].forEach(n => box.before(n)); } box.remove(); }
function dropEmptyFolds(html) { // 빈 접기는 저장하지 않음 + 모두 상자 모양으로
  const d = document.createElement('div'); d.innerHTML = html;
  $$('.fx', d).forEach(n => n.remove()); boxFolds(d);
  $$('.fbox', d).forEach(box => {
    box.classList.remove('open'); const h = $(':scope > h3.fold', box), body = $(':scope > .fbody', box); if (body) body.removeAttribute('hidden');
    const has = body && (body.textContent.trim() || body.querySelector('img,table'));
    if (!h || !h.textContent.trim() || !has) unfoldBox(box);
  });
  return d.innerHTML;
}
const FONT_CSS = { serif: 'var(--serif)', 'serif-light': '"BookSerifLight",serif', 'sans-kr': '"BookSans",sans-serif', 'sans-light': '"BookSansLight",sans-serif', sys: 'system-ui,sans-serif' };
/* ---------- 쓰기 도구 (2단계: 키보드 위 한 줄 + ⋯ 패널) ---------- */
const ED_PANEL = [
  ['글자', [['font', '<b class="tg">T</b>', '글꼴'], ['color', '<span class="tg fca">A</span>', '글자색'], ['clear', icon('er'), '서식 제거']]],
  ['문단', [['level', '<span class="hg2 big"></span>', '제목 단계'], ['align', icon('alignl'), '정렬'], ['para', icon('indent'), '문단 모양'], ['gap', icon('lsp'), '간격'], ['wrap', icon('wrap'), '잘림 허용'], ['tidy', icon('tidy'), '서식 정리']]],
  ['넣기', [['ul', icon('list'), '목록'], ['quote', icon('quote'), '인용'], ['hr', icon('hr'), '구분선'], ['img', icon('image'), '그림']]],
  ['편집', [['cut', icon('cut'), '잘라내기'], ['copy', icon('copy'), '복사'], ['paste', icon('paste'), '붙여넣기'], ['selall', icon('selall'), '모두 선택'], ['redo', icon('redo'), '다시 실행']]]
];
// 글자색: 앱 색에 맞춘 다섯 가지 (기본 = 색 지우기)
const FCOLORS = [['', '기본', 'var(--ink)'], ['#b03a2e', '빨강', '#b03a2e'], ['#2a5d9f', '파랑', '#2a5d9f'], ['#2e7d4f', '초록', '#2e7d4f'], ['#7a7f87', '회색', '#7a7f87']];
const FC_RGB = new Set(['rgb(176, 58, 46)', 'rgb(42, 93, 159)', 'rgb(46, 125, 79)', 'rgb(122, 127, 135)']);
// 제목·본문 단계: 제목 1·2·3 = h2·h3·h4, 본문 1 = p, 본문 2 = p.b2(각주용 작은 글)
const LEVELS = [['h2', '제목 1'], ['h3', '제목 2'], ['h4', '제목 3'], ['p', '본문 1'], ['b2', '본문 2 (각주)']];
let ED_KEEP = null, ED_STATE = null, EDPOP_OWNER = null, ED_REFS = null;
document.addEventListener('selectionchange', () => { if (ED_STATE && $('#eb')) ED_STATE(); });
(window.visualViewport || window).addEventListener('resize', () => { if (ED_KEEP && $('#eb')) setTimeout(ED_KEEP, 60); }); // 키보드가 뜨면 커서가 보이게
function keepCaret(eb) {
  if (!eb || document.activeElement !== eb) return;
  const s = getSelection(); if (!s.rangeCount || !eb.contains(s.focusNode)) return;
  const r = document.createRange(); r.setStart(s.focusNode, s.focusOffset); r.collapse(true);
  let rc = r.getBoundingClientRect(); if (!rc.height) { const n = s.focusNode.nodeType === 1 ? s.focusNode : s.focusNode.parentElement; rc = n.getBoundingClientRect(); }
  const e = eb.getBoundingClientRect();
  if (rc.bottom > e.bottom - 6) eb.scrollTop += rc.bottom - e.bottom + 28; else if (rc.top < e.top + 2) eb.scrollTop -= e.top - rc.top + 28;
}
const BLK = 'p,h1,h2,h3,h4,h5,h6,li,pre';
// 문단으로 묶이지 않은 맨 글자(새 메모 첫 줄 등)를 그 줄만 문단(p)으로 묶음 — 커서 위치는 그대로 (0.9.32)
function wrapLoose(eb, r) {
  const sc = r.startContainer, so = r.startOffset; let n = sc === eb ? eb.childNodes[Math.min(so, eb.childNodes.length - 1)] : sc;
  if (!n) { const p = document.createElement('p'); p.innerHTML = '<br>'; eb.appendChild(p); const rr = document.createRange(); rr.setStart(p, 0); rr.collapse(true); getSelection().removeAllRanges(); getSelection().addRange(rr); return p; }
  while (n.parentNode !== eb) n = n.parentNode;
  const BIG = BLK + ',blockquote,table,ul,ol,hr,figure,.fbox';
  if (n.nodeType === 1 && n.tagName === 'DIV' && !n.querySelector(BIG)) { const p = document.createElement('p'); for (const a of n.attributes) p.setAttribute(a.name, a.value); while (n.firstChild) p.appendChild(n.firstChild); n.replaceWith(p); }
  else if (n.nodeType === 1 && n.matches(BIG + ',div')) return null;
  else {
    const loose = y => y && y.nodeName !== 'BR' && (y.nodeType === 3 || (y.nodeType === 1 && !y.matches(BIG + ',div')));
    let a = n, b = n; if (n.nodeName === 'BR') return null;
    while (loose(a.previousSibling)) a = a.previousSibling;
    while (loose(b.nextSibling)) b = b.nextSibling;
    const p = document.createElement('p'); a.before(p);
    for (let c = a; c;) { const nx = c === b ? null : c.nextSibling; p.appendChild(c); c = nx; }
    if (p.nextSibling && p.nextSibling.nodeName === 'BR') p.nextSibling.remove(); // 줄 끝 줄바꿈은 문단이 대신함
  }
  try { const rr = document.createRange(); rr.setStart(sc, so); rr.collapse(true); getSelection().removeAllRanges(); getSelection().addRange(rr); } catch (e) { }
  return true;
}
function selBlocks(eb, again) { // 고른 범위에 걸친 문단들 (접기 상자 안 문단도 하나씩)
  const s = getSelection(); if (!s.rangeCount) return [];
  const r = s.getRangeAt(0); if (!eb.contains(r.commonAncestorContainer) && r.commonAncestorContainer !== eb) return [];
  if (!again && r.collapsed) { const res = selBlocks0(eb, r); if (res.length) return res; return wrapLoose(eb, r) ? selBlocks(eb, true) : []; }
  return selBlocks0(eb, r);
}
function selBlocks0(eb, r) {
  const one = n => { const el = n.nodeType === 1 ? n : n.parentElement; const b = el.closest(BLK); return b && eb.contains(b) ? b : (el.closest('blockquote') && eb.contains(el.closest('blockquote')) ? el.closest('blockquote') : (el !== eb ? blockOf(eb, n) : null)); };
  if (r.collapsed) { const b = one(r.startContainer); return b ? [b] : []; }
  const all = $$(BLK + ',blockquote', eb).filter(x => r.intersectsNode(x) && !x.querySelector(BLK));
  return all.length ? all : [one(r.startContainer)].filter(Boolean);
}
function isHilite(n, eb) { for (let el = n && (n.nodeType === 1 ? n : n.parentElement); el && el !== eb; el = el.parentElement) { const bg = el.style && el.style.backgroundColor; if (el.tagName === 'MARK' || (bg && !/transparent|rgba\(0, 0, 0, 0\)/.test(bg))) return true; } return false; }
function edPop(btn, html, bind) { // 누른 아이콘 가까이 뜨는 작은 창 (같은 단추 = 닫기, 다른 단추 = 바꿔 열기)
  const p = $('#uipop'), was = !p.hidden;
  if (was && EDPOP_OWNER === btn) { closeOverlay(); return; }
  p.classList.remove('fromnav'); p.classList.add('edpop'); p.innerHTML = PX + html;
  p.hidden = false; p.style.visibility = 'hidden'; p.style.right = 'auto'; p.style.left = '8px'; p.style.top = '0px';
  $$('button', p).forEach(b => { b.onmousedown = e => e.preventDefault(); });
  bind(p); // 내용을 채운 뒤 자리 잡기 (누른 아이콘 바로 위, 자리가 없으면 아래)
  const r = btn.getBoundingClientRect(), h = p.offsetHeight, w = p.offsetWidth;
  let top = r.top - h - 6; if (top < 56) top = Math.min(r.bottom + 6, innerHeight - h - 8);
  p.style.top = Math.max(8, top) + 'px'; p.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; p.style.visibility = '';
  EDPOP_OWNER = btn;
  if (!was || !OV || OV.el !== p) openOverlay(p, () => { p.style.top = p.style.left = p.style.right = ''; p.classList.remove('edpop'); EDPOP_OWNER = null; });
}
function curFont(eb) { const s = getSelection(); if (!s.rangeCount) return ''; const el = s.anchorNode && (s.anchorNode.nodeType === 1 ? s.anchorNode : s.anchorNode.parentElement); if (!el || !eb.contains(el)) return ''; const f = getComputedStyle(el).fontFamily.replace(/["']/g, '').toLowerCase(); const ser = (getComputedStyle(document.body).getPropertyValue('--serif') || '').replace(/["']/g, '').toLowerCase().trim(); const hit = FONTS.find(([v]) => { const c = (v === 'serif' ? ser : FONT_CSS[v]).replace(/["']/g, '').toLowerCase(); return c && f.split(',')[0].trim() === c.split(',')[0].trim(); }); return hit ? hit[0] : ''; }
function fontPick(btn, cb, cur) {
  edPop(btn, `<div class="lab">글꼴</div>${FONTS.map(([v, t]) => `<button class="srow ${v === cur ? 'on' : ''}" data-ff="${v}" style="font-family:${FONT_CSS[v]}">${v === cur ? '✓ ' : ''}${t}</button>`).join('')}`,
    p => $$('[data-ff]', p).forEach(b => b.onclick = () => { closeOverlay(); cb(FONT_CSS[b.dataset.ff].replace('var(--serif)', getComputedStyle(document.body).getPropertyValue('--serif').trim() || 'serif')); }));
}
function colorPick(btn, eb) {
  const s = getSelection(), el = s.anchorNode && (s.anchorNode.nodeType === 1 ? s.anchorNode : s.anchorNode.parentElement), cur = el && eb.contains(el) ? getComputedStyle(el).color : '';
  const curK = FCOLORS.find(([v]) => v && FC_RGB.has(cur) && hexRgb(v) === cur);
  edPop(btn, `<div class="lab">글자색</div><div class="fcrow">${FCOLORS.map(([v, t, css]) => `<button class="fcb ${(curK ? curK[0] : '') === v ? 'on' : ''}" data-fc="${v}"><i style="background:${css}"></i>${t}</button>`).join('')}</div>`,
    p => $$('[data-fc]', p).forEach(b => b.onclick = () => {
      closeOverlay(); if (getSelection().isCollapsed) { toast('색을 바꿀 글을 고르세요'); return; }
      document.execCommand('styleWithCSS', false, true);
      const v = b.dataset.fc; document.execCommand('foreColor', false, v || '#010203');
      if (!v) $$('[style*="color"]', eb).forEach(x => { if (x.style.color === 'rgb(1, 2, 3)') { x.style.color = ''; if (!x.getAttribute('style')) { if (x.tagName === 'SPAN') x.replaceWith(...x.childNodes); else x.removeAttribute('style'); } } });
    }));
}
const hexRgb = h => `rgb(${parseInt(h.slice(1, 3), 16)}, ${parseInt(h.slice(3, 5), 16)}, ${parseInt(h.slice(5, 7), 16)})`;
function levelOf(x) { if (!x) return ''; if (x.matches('h3.fold')) return x.dataset.lv || 'h3'; if (/^H[2-4]$/.test(x.tagName)) return x.tagName.toLowerCase(); if (x.tagName === 'H1') return 'h2'; if (x.tagName === 'P') return x.classList.contains('b2') ? 'b2' : 'p'; return ''; }
function levelPick(btn, eb) {
  const bl = selBlocks(eb), cur = levelOf(bl[0]);
  edPop(btn, `<div class="lab">제목·본문 단계</div>${LEVELS.map(([v, t]) => `<button class="srow lvrow lv-${v} ${v === cur ? 'on' : ''}" data-lv="${v}">${v === cur ? '✓ ' : ''}${t}</button>`).join('')}`,
    p => $$('[data-lv]', p).forEach(b => b.onclick = () => { closeOverlay(); setLevel(eb, b.dataset.lv); }));
}
function setLevel(eb, v) {
  const st = eb.scrollTop, bl = selBlocks(eb); if (!bl.length) { toast('문단 안에 커서를 두세요'); return; }
  const tag = v === 'b2' ? 'p' : v, folds = bl.filter(x => x.matches('h3.fold')), rest = bl.filter(x => !x.matches('h3.fold'));
  folds.forEach(h => { h.dataset.lv = v === 'b2' ? 'p' : v; });
  if (rest.length) {
    let after;
    after = rest.map( // 휴대폰 「문단 바꾸기」(formatBlock)는 창이 닫히며 선택이 풀리면 안 먹으므로 앱이 직접 바꿈
      x => { if (x.tagName.toLowerCase() === tag || x.tagName === 'LI') return x; const n = document.createElement(tag); for (const at of x.attributes) n.setAttribute(at.name, at.value); n.append(...x.childNodes); x.replaceWith(n); return n; });
    after.forEach(x => { if (x.matches('h3.fold')) return; if (x.tagName === 'P') x.classList.toggle('b2', v === 'b2'); else { x.classList.remove('b2'); x.classList.remove('li'); } if (x.hasAttribute('class') && !x.className) x.removeAttribute('class'); });
  }
  eb.scrollTop = st; keepCaret(eb);
  toast((LEVELS.find(x => x[0] === v) || [, ''])[1].replace(/ \(.*/, '') + (bl.length > 1 ? ` · 문단 ${bl.length}개` : ''));
}
function paraPick(btn, eb) { // 문단 모양: 첫 줄 / 문단 전체를 한 글자 폭씩
  const bl = selBlocks(eb); if (!bl.length) { toast('문단 안에 커서를 두세요'); return; }
  const val = x => { const cs = getComputedStyle(x), fs = parseFloat(cs.fontSize) || 16; return { fs, ti: Math.round(parseFloat(cs.textIndent) / fs), pl: Math.round(parseFloat(cs.paddingLeft) / fs) }; };
  const maxPl = fs => Math.max(2, Math.floor(eb.clientWidth * .45 / fs)); // 본문이 화면 밖으로 밀리지 않게 (폭의 절반 남김)
  const say = (n, first) => n === 0 ? '0자' : n < 0 ? `내어쓰기 ${-n}자` : `${n}자`;
  const draw = p => { const v = val(bl[0]); $('#ppti', p).textContent = say(v.ti, 1); $('#pppl', p).textContent = say(v.pl); };
  edPop(btn, `<div class="lab">문단 모양${bl.length > 1 ? ` · 문단 ${bl.length}개` : ''}</div>
    <div class="pprow"><span>첫 줄</span><button data-pa="ti" data-d="-1" aria-label="첫 줄 왼쪽으로">◀</button><b id="ppti"></b><button data-pa="ti" data-d="1" aria-label="첫 줄 오른쪽으로">▶</button></div>
    <div class="pprow"><span>문단 전체</span><button data-pa="pl" data-d="-1" aria-label="문단 왼쪽으로">◀</button><b id="pppl"></b><button data-pa="pl" data-d="1" aria-label="문단 오른쪽으로">▶</button></div>
    <div class="ppnote">한 번 누를 때마다 한 글자 폭씩 움직입니다</div>`, p => {
    draw(p);
    $$('[data-pa]', p).forEach(b => b.onclick = () => {
      const k = b.dataset.pa, d = +b.dataset.d;
      bl.forEach(x => {
        const v = val(x); x.classList.remove('ind', 'ind2', 'ind3');
        let pl = v.pl, ti = v.ti;
        if (k === 'pl') pl = Math.max(0, Math.min(maxPl(v.fs), pl + d)); else ti = Math.max(-pl, Math.min(6, ti + d));
        if (ti < -pl) ti = -pl;
        x.style.paddingLeft = pl ? pl + 'em' : ''; x.style.textIndent = ti + 'em';
        if (!x.getAttribute('style')) x.removeAttribute('style'); if (x.hasAttribute('class') && !x.className) x.removeAttribute('class');
      });
      draw(p);
    });
  });
}
function gapPick(btn) { // 간격: 메모 읽기의 간격 설정과 같은 값 (모든 메모 공통)
  const draw = p => { const s = ST.set; $('.gpb', p).innerHTML = `<div class="rrow"><span class="rlab">줄 간격</span><div class="rseg">${LH_STEPS.map(([t, v]) => `<button data-lh="${v}" class="${Math.abs(s.lh - v) < .06 ? 'on' : ''}">${t}</button>`).join('')}</div></div><div class="rrow"><span class="rlab">여백</span><div class="rseg">${PADS.map((x, i) => `<button data-pad="${i}" class="${+s.pad === i ? 'on' : ''}">${x[1]}</button>`).join('')}</div></div>`; $$('button', p).forEach(b => { b.onmousedown = e => e.preventDefault(); }); };
  edPop(btn, `<div class="lab">간격 · 메모 읽기와 같이 바뀝니다</div><div class="gpb"></div>`, p => {
    draw(p);
    p.onclick = e => { const b = e.target.closest('[data-lh],[data-pad]'); if (!b) return; if (b.dataset.lh) ST.set.lh = +b.dataset.lh; else ST.set.pad = +b.dataset.pad; save(); applyView(); draw(p); };
  });
}
async function edPaste(eb, loadR) { // ⋯ 패널의 붙여넣기: 휴대폰 클립보드에서 읽기 (처음 한 번 권한을 물을 수 있음)
  try {
    let html = '', text = '';
    if (navigator.clipboard && navigator.clipboard.read) {
      for (const it of await navigator.clipboard.read()) {
        if (it.types.includes('text/html')) html = await (await it.getType('text/html')).text();
        if (it.types.includes('text/plain')) text = await (await it.getType('text/plain')).text();
      }
    } else text = await navigator.clipboard.readText();
    if (!html && !text) { toast('붙여 넣을 내용이 없습니다'); return; }
    eb.focus({ preventScroll: true }); loadR();
    handlePaste({ getData: t => t === 'text/html' ? html : t === 'text/plain' ? text : '' }, eb);
  } catch (e) { toast('클립보드를 읽지 못했습니다. 본문을 길게 눌러 붙여 넣어 주세요', 3600); }
}
function shrinkImg(f) { return new Promise(res => { const fr = new FileReader(); fr.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, 1200 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); let u = c.toDataURL('image/webp', .8); if (!u.startsWith('data:image/webp')) u = c.toDataURL('image/jpeg', .82); res(u); }; im.src = fr.result; }; fr.readAsDataURL(f); }); }
function ETB(arr) { return arr.map(([k, inner, lab]) => `<button data-cmd="${k}" aria-label="${lab}"><span class="ei">${inner}</span><small>${lab}</small></button>`).join(''); }

// catPicker가 임시 객체(_tmp)면 저장 대신 화면에 돌려준다
const _catPicker = catPicker;
catPicker = function (m, after) {
  if (!m._tmp) return _catPicker(m, after);
  let sel = (m.cats || []).slice();
  const draw = () => {
    const sh = $('#sheet');
    sh.innerHTML = `<div class="what cent">분류 선택 (여러 개 가능 · 처음 고른 것이 주 분류)</div>
      <div class="catchips">${catList().map(c => `<button class="${sel.includes(c) ? 'on' : ''}" data-c="${esc(c)}">${sel.includes(c) ? `<b>${sel.indexOf(c) + 1}</b> ` : ''}${esc(c)}</button>`).join('')}<button data-add>＋ 분류 추가</button></div>
      <div style="text-align:center"><button class="btn dark" id="cok">확인</button></div>`;
    showSheet();
    $$('[data-c]', sh).forEach(b => b.onclick = () => { const c = b.dataset.c; sel = sel.includes(c) ? sel.filter(x => x !== c) : sel.concat(c); draw(); });
    $('[data-add]', sh).onclick = () => addCat(draw);
    sh._apply = () => { catPickerTemp && catPickerTemp(sel); };
    $('#cok', sh).onclick = () => { sh._apply = null; hideSheet(); catPickerTemp && catPickerTemp(sel); };
  };
  draw();
};

/* ---------- 붙여 넣기: 서식 살리기 · 요약/자세히 나누기 ---------- */
const OK_TAGS = new Set(['P', 'BR', 'B', 'STRONG', 'I', 'EM', 'U', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'BLOCKQUOTE', 'UL', 'OL', 'LI', 'TABLE', 'THEAD', 'TBODY', 'TR', 'TH', 'TD', 'IMG', 'HR', 'A', 'MARK', 'CODE', 'PRE', 'SMALL', 'SUP', 'SUB', 'FIGURE', 'FIGCAPTION', 'DIV', 'SPAN', 'FONT']);
// 저장할 때 남길 서식 이름 (예전엔 vquote·fold 등 몇 개만 남겨, 내장 메모를 고쳐 저장하면 인용·목록·들여쓰기 모양이 사라졌음)
const KEEP_CLS = new Set(['vquote', 'fold', 'fbox', 'fbody', 'pnote', 'pnm', 'memo-sub', 'vq', 'li', 'cline', 'mlabel', 'mnote', 'tcell', 'tfolds', 'lines', 'case', 'pray', 'persona', 'msub', 'mtable', 'figcap', 'zoomable', 'page', 'ind', 'ind2', 'ind3', 'b2']);
function cleanHTML(html) {
  const tpl = document.createElement('template'); tpl.innerHTML = html;
  const walk = el => {
    for (const n of Array.from(el.childNodes)) {
      if (n.nodeType === 8) { n.remove(); continue; }
      if (n.nodeType !== 1) continue;
      if (['SCRIPT', 'STYLE', 'META', 'LINK', 'IFRAME', 'OBJECT', 'BUTTON', 'SVG', 'INPUT', 'TEXTAREA', 'SELECT', 'NOSCRIPT'].includes(n.tagName)) { n.remove(); continue; }
      walk(n);
      if (!OK_TAGS.has(n.tagName)) { n.replaceWith(...n.childNodes); continue; }
      for (const a of Array.from(n.attributes)) {
        const k = a.name.toLowerCase();
        const keep = (n.tagName === 'A' && k === 'href' && /^https?:/i.test(a.value)) || (n.tagName === 'IMG' && k === 'src' && /^(https?:|data:image\/)/i.test(a.value)) || (n.tagName === 'IMG' && k === 'alt') || (['TD', 'TH'].includes(n.tagName) && (k === 'colspan' || k === 'rowspan')) || (k === 'class' && (a.value = a.value.split(/\s+/).filter(c => KEEP_CLS.has(c)).join(' ')) !== '') || (k === 'data-lv' && n.classList.contains('fold') && /^(h2|h3|h4|p)$/.test(a.value)) || (k === 'data-note' && n.classList.contains('pnote')) || (n.tagName === 'FONT' && k === 'face') || (k === 'style' && (a.value = a.value.split(';').filter(keepStyle).join(';')) !== '') || (n.tagName === 'OL' && k === 'start' && /^\d{1,3}$/.test(a.value));
        if (!keep) n.removeAttribute(a.name);
      }
      if (n.tagName === 'A') { n.setAttribute('target', '_blank'); n.setAttribute('rel', 'noopener'); }
      if (n.tagName === 'FONT') { const sp = document.createElement('span'); if (n.getAttribute('face')) sp.style.fontFamily = n.getAttribute('face'); sp.append(...n.childNodes); n.replaceWith(sp); continue; }
      if (n.tagName === 'SPAN' && !n.attributes.length) n.replaceWith(...n.childNodes);
    }
  };
  walk(tpl.content);
  return tpl.innerHTML.replace(/<div>/g, '<p>').replace(/<\/div>/g, '</p>');
}
function keepStyle(x) { // 남길 인라인 서식: 글자색은 앱 글자색 다섯 가지만, 문단 전체 들여쓰기는 글자(em) 단위만
  const m = x.match(/^\s*([a-z-]+)\s*:\s*(.*?)\s*$/i); if (!m) return false; const k = m[1].toLowerCase(), v = m[2].toLowerCase();
  if (k === 'background-color') return !/transparent|rgba\(0,\s*0,\s*0,\s*0\)|initial|inherit/.test(v);
  if (k === 'color') return FC_RGB.has(v.replace(/\s+/g, '').replace(/,/g, ', ')) || FCOLORS.some(([h]) => h && h === v);
  if (k === 'padding-left') return /^\d+(\.\d+)?em$/.test(v);
  return /^(font-family|text-align|text-indent|font-weight|text-decoration|text-decoration-line)$/.test(k);
}
const curly = s => s.replace(/(^|[\s(\[{>])"/g, '$1“').replace(/"/g, '”').replace(/(^|[\s(\[{>])'/g, '$1‘').replace(/'/g, '’');
function inlineMD(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*\w])\*(?![\s*])([^*]*?[^\s*])\*(?![*\w])/g, '$1<i>$2</i>').replace(/`([^`]+)`/g, '<code>$1</code>'); }
const LIST_RE = /^\s*([-*•]|\d{1,3}[.)])\s+(?!\d{1,2}[.)]\s)/; // 「2026. 11. 26.」 같은 날짜는 목록이 아님
function mdToHTML(md) {
  const hl = [...new Set((String(md).match(/^#{1,6}(?=\s)/gm) || []).map(x => x.length))].sort((a, b) => a - b), HL = hl.length >= 3 ? [2, 3, 4] : hl.length === 2 ? [3, 4] : [3];
  const mdLv = k => HL[Math.min(Math.max(hl.indexOf(k), 0), HL.length - 1)]; // # 개수가 나온 단계 순서대로 (### 하나뿐이면 제목 2) — 서식 정리와 같게
  const L = md.replace(/\r/g, '').split('\n'); let h = '', i = 0;
  while (i < L.length) {
    let l = L[i];
    if (!l.trim()) { i++; continue; }
    let m;
    if ((m = l.match(/^(#{1,6})\s+(.*)/))) { const n = mdLv(m[1].length); h += `<h${n}>${inlineMD(curly(m[2]))}</h${n}>`; i++; continue; }
    if (/^\s*(-{3,}|\*{3,})\s*$/.test(l)) { h += '<hr>'; i++; continue; }
    if (/^\s*\|.*\|\s*$/.test(l)) {
      const rows = []; while (i < L.length && /^\s*\|.*\|\s*$/.test(L[i])) { rows.push(L[i]); i++; }
      const cells = r => r.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      const body = rows.filter(r => !/^\s*\|?\s*:?-{2,}/.test(r));
      h += '<table>' + body.map((r, k) => '<tr>' + cells(r).map(c => k === 0 ? `<th>${inlineMD(curly(c))}</th>` : `<td>${inlineMD(curly(c))}</td>`).join('') + '</tr>').join('') + '</table>'; continue;
    }
    if (/^\s*>/.test(l)) { const q = []; while (i < L.length && /^\s*>/.test(L[i])) { q.push(L[i].replace(/^\s*>\s?/, '')); i++; } h += `<blockquote>${mdToHTML(q.join('\n'))}</blockquote>`; continue; }
    if (LIST_RE.test(l)) {
      const ol = /^\s*\d/.test(l), it = [], n0 = ol ? parseInt(l, 10) : 1;
      while (i < L.length && LIST_RE.test(L[i]) && /^\s*\d/.test(L[i]) === ol) { it.push(L[i].replace(/^\s*([-*•]|\d{1,3}[.)])\s+/, '')); i++; }
      h += `<${ol ? `ol${n0 > 1 ? ` start="${n0}"` : ''}` : 'ul'}>${it.map(x => `<li>${inlineMD(curly(x))}</li>`).join('')}</${ol ? 'ol' : 'ul'}>`; continue;
    }
    const para = []; while (i < L.length && L[i].trim() && !/^(#{1,6}\s|\s*>|\s*\|.*\|\s*$)/.test(L[i]) && !LIST_RE.test(L[i])) { para.push(L[i]); i++; }
    h += `<p>${para.map(x => inlineMD(curly(x))).join('<br>')}</p>`;
  }
  return h;
}
function splitAnswer(html) { // AI 답의 “요약” / “상세”(예전 “자세히 살펴보기”) 표지 찾기
  const tpl = document.createElement('template'); tpl.innerHTML = html;
  const top = Array.from(tpl.content.children);
  const norm = el => el.textContent.replace(/[\s*#:：]/g, '');
  const a = top.findIndex(el => norm(el) === '요약'), b = top.findIndex(el => ['상세', '자세히살펴보기'].includes(norm(el)));
  if (a < 0 || b < 0 || b < a) return null;
  return { tpl, top, a, b };
}
function markFolds(parts, which) { // which: sum | det | all
  const { tpl, top, a, b } = parts, H = el => /^H[1-6]$/.test(el.tagName);
  const mk = el => { const h = document.createElement('h3'); h.className = 'fold'; h.dataset.lv = foldLv(el); h.innerHTML = el.innerHTML; el.replaceWith(h); return h; };
  if (which === 'sum' || which === 'all') { const t = top.slice(a + 1, b).find(H); if (t) mk(t); }
  if (which === 'det' || which === 'all') {
    const hs = top.slice(b + 1).filter(H), num = hs.filter(h => /^\s*\d+\s*[.)]/.test(h.textContent));
    (num.length ? num : hs.slice(1)).forEach(mk);
  }
  return tpl.innerHTML;
}
// 빈 줄 정리: 빈 문단·줄바꿈 두 번을 없애고, 「1. 소제목」처럼 번호로 시작하는 짧은 한 줄은 소제목(제목 2)으로
// 남은 마크다운 기호 바꾸기: 줄 맨 앞 #·##·### → 제목(나온 단계 순서대로), **글자** → 진하게 (붙여 넣을 때 늘 / 서식 정리 때)
const LOOSE_BLK = /^(P|DIV|H[1-6]|UL|OL|LI|BLOCKQUOTE|TABLE|HR|FIGURE|PRE|SECTION|ARTICLE)$/;
function wrapLoose(root) { // 문단 틀 없이 떠 있는 글줄(맨글자·굵게 등)을 문단으로 감싸기
  [root, ...$$('div,section,article', root)].forEach(c => {
    if (c !== root && (c.closest('table') || c.classList.contains('fbox') || ![...c.children].some(n => LOOSE_BLK.test(n.tagName)))) return;
    let run = [];
    const flush = () => { const keep = run.filter(n => !(n.nodeType === 3 && !n.textContent.trim()) && n.nodeName !== 'BR'); if (keep.length && keep.some(n => (n.textContent || '').trim() || n.nodeName === 'IMG')) { const p = document.createElement('p'); run[0].before(p); run.forEach(n => n.nodeName === 'BR' && (n === run[0] || n === run[run.length - 1]) ? n.remove() : p.appendChild(n)); } run = []; };
    [...c.childNodes].forEach(n => { if (n.nodeType === 1 && LOOSE_BLK.test(n.tagName)) flush(); else if (n.nodeType === 3 || n.nodeType === 1) run.push(n); });
    flush();
  });
}
function fixMD(html) {
  if (!/#|\*\*|\\/.test(html)) return html;
  const d = document.createElement('div'); d.innerHTML = html; fixMDNode(d); return d.innerHTML;
}
function fixMDNode(d) {
  wrapLoose(d);
  { const w = document.createTreeWalker(d, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (n.nodeValue.includes('\\')) n.nodeValue = n.nodeValue.replace(/\\([.*#\-()\[\]_>+!`~|{}])/g, '$1'); } // 마크다운 기호 막이 「\」 지우기: 1\. → 1.
  const tx = h => { const e = document.createElement('div'); e.innerHTML = h; return e.textContent; };
  $$('p,div', d).forEach(p => { // 줄바꿈으로 이어진 문단 속 # 줄은 따로 나누기
    if (p.closest('table') || !p.querySelector('br') || p.querySelector('p,div,ul,ol,table,h1,h2,h3,h4') || !/(^|<br\s*\/?>)\s*#{1,6}\s/i.test(p.innerHTML)) return;
    const lines = p.innerHTML.split(/<br\s*\/?>/i).filter(x => tx(x).trim());
    p.replaceWith(...lines.map(l => { const q = document.createElement('p'); q.innerHTML = l.trim(); return q; }));
  });
  const hs = [];
  $$('p,div,li', d).forEach(p => {
    if (p.closest('table') || p.querySelector('p,div,ul,ol,table')) return;
    const m = p.textContent.match(/^\s*(#{1,6})\s+\S/); if (!m) return;
    p.innerHTML = p.innerHTML.replace(/^(\s*(?:<[^>]+>\s*)*)#{1,6}\s+/, '$1'); hs.push([p, m[1].length]);
  });
  const lvls = [...new Set(hs.map(h => h[1]))].sort((a, b) => a - b), LV = lvls.length >= 3 ? ['h2', 'h3', 'h4'] : lvls.length === 2 ? ['h3', 'h4'] : ['h3'];
  hs.forEach(([p, n]) => { const h = document.createElement(LV[Math.min(lvls.indexOf(n), LV.length - 1)]); h.innerHTML = p.innerHTML; (p.tagName === 'LI' && p.parentElement.children.length === 1 ? p.parentElement : p).replaceWith(h); });
  $$('p,div,li,h1,h2,h3,h4,h5,h6,td,th,blockquote', d).forEach(e => {
    if (e.querySelector('p,div,ul,ol,table,li') || !e.innerHTML.includes('**')) return;
    e.innerHTML = e.innerHTML.replace(/\*\*(?!\s)([^*<>]+?)(?<!\s)\*\*/g, '<b>$1</b>');
  });
}
function tidyHTML(html) {
  const d = document.createElement('div'); d.innerHTML = fixMD(html); wrapLoose(d);
  const keep = el => el.classList.contains('fbox') || el.classList.contains('fbody') || el.closest('table');
  $$('p,div', d).forEach(el => { // 문단 안의 <br><br> → 문단 나누기
    if (keep(el) || !/<br\s*\/?>(?:\s|&nbsp;)*<br/i.test(el.innerHTML) || el.querySelector('p,div,ul,ol,table,blockquote,h1,h2,h3,h4')) return;
    const parts = el.innerHTML.split(/(?:<br\s*\/?>(?:\s|&nbsp;)*){2,}/i).map(x => x.replace(/^(?:\s|&nbsp;|<br\s*\/?>)+|(?:\s|&nbsp;|<br\s*\/?>)+$/gi, '')).filter(x => x.replace(/<[^>]+>|&nbsp;|\s/g, ''));
    if (parts.length < 2) return;
    el.replaceWith(...parts.map(x => { const p = document.createElement(el.tagName === 'DIV' ? 'p' : el.tagName); if (el.className) p.className = el.className; if (el.getAttribute('style')) p.setAttribute('style', el.getAttribute('style')); p.innerHTML = x; return p; }));
  });
  $$('p,div,h1,h2,h3,h4,h5,h6,li,blockquote', d).forEach(el => { // 빈 문단 삭제
    if (keep(el) || el.querySelector('img,table,hr,video')) return;
    if (!el.textContent.replace(/[\s\u00a0\u200b]/g, '')) el.remove();
  });
  $$('p', d).forEach(p => { p.innerHTML = p.innerHTML.replace(/^(?:\s|&nbsp;|<br\s*\/?>)+|(?:\s|&nbsp;|<br\s*\/?>)+$/gi, ''); });
  // 번호 줄 정리: 짧은 한 줄 제목은 번호 종류가 처음 나온 순서대로 단계(제목 1·2·3), 목록으로 보이는 줄은 내어쓰기 목록
  $$('ol', d).forEach(ol => { // 「1. 제목」 한 줄이 번호 목록 한 칸으로 들어온 경우 → 문단으로 (번호는 글자로)
    if (keep(ol) || ol.closest('li,blockquote') || ol.children.length !== 1 || ol.children[0].querySelector('ul,ol,p,br')) return;
    const nx = ol.nextElementSibling, pv = ol.previousElementSibling; if ((nx && nx.tagName === 'OL') || (pv && pv.tagName === 'OL')) return; // 진짜 번호 목록은 그대로
    const p = document.createElement('p'); p.innerHTML = `${ol.getAttribute('start') || '1'}. ${ol.children[0].innerHTML}`; ol.replaceWith(p);
  });
  const MK = [['roman', /^\s*(?:[ⅠⅡⅢⅣⅤⅥⅦⅧⅨⅩ]|(?:I|II|III|IV|V|VI|VII|VIII|IX|X)\.)[.)]?\s+\S/], ['pnum', /^\s*\(\d{1,2}\)\s*\S/], ['num)', /^\s*\d{1,2}\)\s+\S/], ['num.', /^\s*\d{1,2}\.\s+\S/], ['circ', /^\s*[①-⑳]\s*\S/], ['kor', /^\s*[가나다라마바사아자차카타파하]\.\s+\S/], ['bul', /^\s*[-•·●▪◦*]\s+\S/]];
  const mk = el => { if (el.tagName !== 'P' || (el.className && el.className !== 'li')) return null; const t = el.textContent; const m = MK.find(([, re]) => re.test(t)); return m ? m[0] : null; };
  $$('p', d).forEach(p => { // 「※ …」 줄은 목록·예시 묶음이 아님: 예전 정리로 붙은 내어쓰기와 아래 문단 들여쓰기 되돌리기
    if (keep(p) || !/^\s*※/.test(p.textContent)) return;
    p.classList.remove('li'); if (!p.className) p.removeAttribute('class');
    let n = p.nextElementSibling; while (n && n.tagName === 'P' && n.classList.contains('ind') && !/^\s*[▶►▷※]/.test(n.textContent)) { n.classList.remove('ind'); if (!n.className) n.removeAttribute('class'); n = n.nextElementSibling; }
  });
  $$('blockquote:not(.vquote)', d).forEach(q => { // 목록 모양을 내려고 인용으로 감싼 줄들(모두 기호·번호로 시작) → 인용을 풀고 목록으로
    if (keep(q) || q.querySelector('table,img,ul,ol,blockquote')) return;
    const kids = [...q.children].filter(n => n.tagName === 'P');
    const lines = (kids.length && kids.length === q.children.length && !kids.some(k => k.querySelector('br')) ? kids.map(k => k.innerHTML) : q.innerHTML.replace(/<\/?p[^>]*>/gi, '<br>').split(/<br\s*\/?>/i)).map(x => x.trim()).filter(x => x.replace(/<[^>]+>|&nbsp;/g, '').trim());
    const tx = h => { const e = document.createElement('div'); e.innerHTML = h; return e.textContent; };
    if (lines.length < 2 || !lines.every(l => MK.some(([, re]) => re.test(tx(l))))) return;
    q.replaceWith(...lines.map(l => { const p = document.createElement('p'); p.innerHTML = l; return p; }));
  });
  $$('p', d).forEach(p => { // 한 문단 안에 번호·기호 줄이 줄바꿈으로 이어진 경우 → 줄마다 나누기
    if (keep(p) || !p.querySelector('br')) return;
    const lines = p.innerHTML.split(/<br\s*\/?>/i).map(x => x.trim()).filter(x => x.replace(/<[^>]+>|&nbsp;/g, '').trim());
    const tx = h => { const e = document.createElement('div'); e.innerHTML = h; return e.textContent; };
    if (lines.length < 2 || !lines.every(l => MK.some(([, re]) => re.test(tx(l))))) return;
    p.replaceWith(...lines.map(l => { const q = document.createElement('p'); q.innerHTML = l; return q; }));
  });
  const sentence = t => /(니다|습니다|이다|한다|된다|었다|했다|있다|없다|하라|하자)$|[.!?。:;,]$/.test(t.replace(/\s+/g, ' ').trim());
  const ps = $$('p', d).filter(p => !keep(p) && !p.closest('li,blockquote') && (p.parentElement === d || p.parentElement.classList.contains('fbody')));
  const heads = [], order = [];
  ps.forEach(p => {
    const k = mk(p); if (!k) return;
    const nx = p.nextElementSibling, pv = p.previousElementSibling, t = p.textContent.replace(/\s+/g, ' ').trim();
    const run = (nx && mk(nx) === k) || (pv && mk(pv) === k); // 같은 번호 줄이 본문 없이 연달아 → 목록
    if (k !== 'bul' && !run && !p.querySelector('br') && t.length <= 60 && !sentence(t) && nx) { heads.push([p, k]); if (!order.includes(k)) order.push(k); }
    else { p.className = 'li'; if (k === 'bul' && /^\s*\*\s/.test(p.textContent)) p.innerHTML = p.innerHTML.replace(/^(\s*(?:<[^>]+>\s*)*)\*(\s)/, '$1•$2'); } // 「* 」 목록 기호는 「• 」로
  });
  // 짧은 기호 줄(「· 인내」 같은 작은 제목 노릇) 아래 예시 줄은 한 단계 들여쓰기: 다음 기호 줄·제목·「▶」 줄 전까지
  ps.forEach(p => {
    if (!d.contains(p) || p.className !== 'li' || mk(p) !== 'bul') return;
    const t = p.textContent.replace(/\s+/g, ' ').trim(); if (t.length > 30 || sentence(t)) return;
    let n = p.nextElementSibling;
    while (n && n.tagName === 'P' && !mk(n) && !/^\s*[▶►▷※]/.test(n.textContent) && (!n.className || n.className === 'vq') && n.textContent.trim().length <= 160) { n.classList.add('ind'); n = n.nextElementSibling; }
  });
  const LV = order.length >= 3 ? ['h2', 'h3', 'h4'] : order.length === 2 ? ['h3', 'h4'] : ['h3'];
  heads.forEach(([p, k]) => { const h = document.createElement(LV[Math.min(order.indexOf(k), LV.length - 1)]); h.innerHTML = p.innerHTML; p.replaceWith(h); });
  return d.innerHTML;
}
function handlePaste(cd, eb) {
  let html = cd.getData('text/html'), text = cd.getData('text/plain');
  const mdLike = t => /^(#{1,4} \S|> |\s*\|.*\|\s*$|\s*[-*] \S|\s*\d{1,3}[.)] \S)/m.test(t || '') && /^#{1,4} \S|\*\*\S/m.test(t || '');
  const flat = h => !/<(h[1-6]|ul|ol|blockquote|table|b|strong)\b/i.test(h);
  html = html && !(flat(html) && mdLike(text)) ? cleanHTML(html) : mdToHTML(text || '');
  html = fixMD(html); // 남은 ###·** 표시는 늘 서식으로
  if (ST.set.pasteTidy !== false) html = tidyHTML(html); // 빈 줄 없애기 + 번호 소제목 (설정 › 쓰기 화면 ⋯ › 빈 줄 정리에서 끌 수 있음)
  const ins = h => {
    eb.focus();
    const sel = getSelection();
    if (!sel.rangeCount || !eb.contains(sel.anchorNode) || (eb.querySelector('.vquote') && eb.querySelector('.vquote').contains(sel.anchorNode))) {
      const r = document.createRange(); r.selectNodeContents(eb); r.collapse(false); sel.removeAllRanges(); sel.addRange(r);
    }
    document.execCommand('insertHTML', false, h);
    if (/(^|>|\n)\s*#{1,6}\s|\*\*\S/.test(eb.innerHTML)) fixMDNode(eb); // 커서 줄에 이어 붙은 첫 줄 등 남은 ###·** 표시도
    if (ED_REFS) { const d = document.createElement('div'); d.innerHTML = h; setTimeout(() => ED_REFS && ED_REFS(vFindRefs(d.innerText || d.textContent || '')), 120); }
  };
  const parts = splitAnswer(html);
  if (!parts) return ins(html);
  const m = $('#modal'), pick = ST.foldPick || 'det';
  m.innerHTML = `<div class="card"><b>접기 기능을 사용할 수 있습니다</b>
    <div class="row" style="justify-content:center">${[['sum', '요약만'], ['det', '상세만'], ['all', '모두']].map(([k, t]) => `<button class="btn ${k === pick ? 'dark' : ''}" data-f="${k}">${t}</button>`).join('')}</div>
    <button class="lab" data-f="none">접지 않고 그대로 넣기</button></div>`;
  m.hidden = false;
  $$('[data-f]', m).forEach(b => b.onclick = () => { m.hidden = true; const f = b.dataset.f; if (f !== 'none') { ST.foldPick = f; save(); } ins(f === 'none' ? html : markFolds(parts, f)); });
}

/* ---------- 접기 칸 ---------- */
function htmlOf(m) { return m.builtin ? ((ST.mo && ST.mo[m.id] && ST.mo[m.id].html) || MO[m.id] || m.html) : m.html; }
const isHead = el => el && /^H[1-6]$/.test(el.tagName);
function boxFolds(root) { // 접기 제목 + 그 아래 내용을 한 상자로 (붙여 넣은 글·예전 메모도 같은 모양으로)
  $$('h3.fold', root).forEach(h => {
    if (h.parentElement && h.parentElement.classList.contains('fbox')) return;
    const box = document.createElement('div'), body = document.createElement('div'); box.className = 'fbox'; body.className = 'fbody';
    h.before(box); box.append(h, body);
    for (let n = box.nextElementSibling; n && !isHead(n) && !n.classList.contains('fbox');) { const nx = n.nextElementSibling; body.append(n); n = nx; }
  });
}
function foldMark(box) { const h = $(':scope > h3.fold', box); if (!h) return; let fx = $('.fx', h); if (!fx) { h.insertAdjacentHTML('beforeend', '<span class="fx gen"></span>'); fx = $('.fx', h); } const open = box.classList.contains('open'); fx.innerHTML = icon(open ? 'chu' : 'chd'); fx.setAttribute('aria-label', open ? '접기' : '펼치기'); const b = $(':scope > .fbody', box); if (b) b.hidden = !open; }
function applyFolds(m) {
  const mb = $('#mb'); if (!mb) return;
  $$(':scope > p', mb).forEach(p => { if (/^(요약|상세|자세히 살펴보기|더 알아보기)$/.test(p.textContent.replace(/[\s*:：]/g, ' ').trim())) p.classList.add('mlabel'); });
  boxFolds(mb); $$('.fbox', mb).forEach(foldMark); foldAllBar();
  requestAnimationFrame(() => $$('.fbox > h3.fold', mb).forEach(fitTitle));
  const fun = $('#fun'); if (fun) fun.hidden = true;
  if (!mb._fold) { mb._fold = 1; mb.addEventListener('click', e => { const h = e.target.closest('.fbox > h3.fold'); if (h && !hasSel()) toggleFold(m, h); }); }
}
function toggleFold(m, h, force) { const box = h.closest('.fbox'); if (!box) return; box.classList.toggle('open', force != null ? force : !box.classList.contains('open')); foldMark(box); foldAllBar(); }
function foldAllBar() { // 접기가 여럿이면 본문 위 오른쪽에 「모두 펼치기 / 모두 접기」
  const mb = $('#mb'); if (!mb || mb.classList.contains('ed')) return;
  let bar = $('#fall'); const boxes = $$('.fbox', mb);
  if (boxes.length < 2) { if (bar) bar.remove(); return; }
  if (!bar) { bar = document.createElement('div'); bar.id = 'fall'; bar.className = 'fall'; mb.before(bar); bar.onclick = () => { const anyClosed = $$('.fbox', mb).some(b => !b.classList.contains('open')); $$('.fbox', mb).forEach(b => { b.classList.toggle('open', anyClosed); foldMark(b); }); foldAllBar(); }; }
  const anyClosed = boxes.some(b => !b.classList.contains('open'));
  bar.innerHTML = `<button aria-label="${anyClosed ? '모두 펼치기' : '모두 접기'}">${icon(anyClosed ? 'chd' : 'chu')}</button>`;
}
/* 메모 쪽 넘기기: 화면 한 쪽씩 (양 끝 톡·밀기), 가운데 톡은 메뉴 */
let MPG = null, MEMO_CUR = null;
let memoScT; addEventListener('scroll', () => { clearTimeout(memoScT); memoScT = setTimeout(() => { if (/^#\/memo\//.test(location.hash) && ST.recentM && ST.recentM.id === MEMO_CUR && (ST.set.mmode || 'scroll') !== 'page') { ST.recentM.y = Math.round(scrollY); save(); } }, 400); }, { passive: true });
function memoPagerOff() { if (!MPG) return; MPG.off(); MPG = null; }
function memoPager(startPg = 0) { // 쪽 넘기기: 잘리는 줄은 다음 쪽 첫 줄로, 위 여백, 쪽수는 아래 빈 띠
  memoPagerOff();
  const body = $('#app .body.memo'), on = (ST.set.mmode || 'scroll') === 'page' && !!body;
  document.documentElement.classList.toggle('mpage', on); if (!on) return;
  const GAP = 14, BAND = 34;
  const band = document.createElement('div'); band.className = 'mpband'; band.innerHTML = '<span class="mpg"></span>';
  const mask = document.createElement('div'); mask.className = 'mpmask';
  document.body.append(band, mask);
  const view = () => { const bar = $('.bar'), nav = $('.nav'); return { t: bar ? bar.getBoundingClientRect().bottom : 0, b: nav ? nav.getBoundingClientRect().top : innerHeight }; };
  const lines = () => {
    const out = [], Y = scrollY, w = document.createTreeWalker(body, NodeFilter.SHOW_TEXT), r = document.createRange(); let n;
    while ((n = w.nextNode())) { if (!n.data.trim() || n.parentElement.closest('[hidden],.fx')) continue; r.selectNodeContents(n); for (const q of r.getClientRects()) if (q.height > 0) out.push([q.top + Y, q.bottom + Y]); }
    $$('img,hr,button,.seg', body).forEach(e => { const q = e.getBoundingClientRect(); if (q.height > 0 && !e.closest('[hidden]')) out.push([q.top + Y, q.bottom + Y]); });
    $$('.fbox,.repbox,.relbox,.tcard', body).forEach(e => { const q = e.getBoundingClientRect(); if (q.height > 0) out.push([q.top + Y - 2, q.top + Y + 6]); });
    return out;
  };
  let P = [0], C = [], page = 0;
  const build = () => {
    const v = view(), L = lines(), avail = v.b - BAND - v.t - GAP; P = [0]; C = [];
    for (let k = 0; k < 400; k++) {
      const S = P[k], cut = S + v.b - BAND, rest = L.filter(x => x[1] > cut + .5);
      if (!rest.length) { C.push(null); break; }
      let nt = Math.min(...rest.map(x => x[0])), Sn = nt - v.t - GAP;
      if (Sn < S + 40) { Sn = S + avail; nt = null; }
      C.push(nt); P.push(Sn);
    }
  };
  const place = () => {
    const v = view(), S = P[page], nt = C[page];
    window.scrollTo(0, S);
    const top = nt == null ? v.b - BAND : Math.min(v.b - BAND, nt - S);
    Object.assign(band.style, { top: top + 'px', height: Math.max(BAND, v.b - top) + 'px' });
    Object.assign(mask.style, { top: v.t + 'px', height: (page ? GAP : 0) + 'px' });
    const g = $('.mpg', band); g.textContent = `${page + 1} / ${P.length}`; g.hidden = P.length < 2;
  };
  const go = (k, dir) => { k = Math.max(0, Math.min(P.length - 1, k)); if (k === page) return; page = k; if (ST.recentM && ST.recentM.id === MEMO_CUR) { ST.recentM.pg = page; save(); } body.classList.remove('sl-next', 'sl-prev'); void body.offsetWidth; body.classList.add(dir > 0 ? 'sl-next' : 'sl-prev'); place(); };
  window.scrollTo(0, 0); build(); page = Math.max(0, Math.min(P.length - 1, startPg || 0)); place();
  let sx = null, sy = 0, st = 0;
  const down = e => { if (e.button > 0) return; sx = e.clientX; sy = e.clientY; st = Date.now(); };
  const up = e => {
    if (sx == null) return; const dx = e.clientX - sx, dy = e.clientY - sy, dt = Date.now() - st; sx = null;
    if (hasSel() || MM_HELD || sheetOpen() || Date.now() - lastMemoSel < 900 || Date.now() - ovJustClosed < 500 || dt > 700) return;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) return go(page + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    if (Math.abs(dy) > 45 && Math.abs(dy) > Math.abs(dx) * 1.3) return go(page + (dy < 0 ? 1 : -1), dy < 0 ? 1 : -1);
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10 && dt < 350) {
      if (e.target.closest('a,input,.seg,.tag,.fall,.relbox button,#rmore,.mhbox button,[data-ext],[data-xref]')) return;
      const x = e.clientX / innerWidth; if (x < .2) { eat = Date.now(); go(page - 1, -1); } else if (x > .8) { eat = Date.now(); go(page + 1, 1); }
    }
  };
  let eat = 0; const eatClick = e => { if (Date.now() - eat < 450) { e.stopPropagation(); e.preventDefault(); } };
  body.style.touchAction = 'none'; // 메모 쪽 넘기기도 끌기를 앱이 받음 (0.9.33)
  body.addEventListener('pointerdown', down); body.addEventListener('pointerup', up); body.addEventListener('click', eatClick, true);
  let rt = 0; const ro = new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(() => { const S = P[page]; window.scrollTo(0, 0); build(); page = Math.max(0, P.findIndex((x, i) => x <= S + 2 && (i === P.length - 1 || P[i + 1] > S + 2))); place(); }, 80); });
  ro.observe(body);
  MPG = { hasNext: () => page < P.length - 1, next: () => go(page + 1, 1), bottom: () => { const v = view(), nt = C[page]; return nt == null ? v.b - BAND : Math.min(v.b - BAND, nt - P[page]); }, off: () => { body.style.touchAction = ''; body.removeEventListener('pointerdown', down); body.removeEventListener('pointerup', up); body.removeEventListener('click', eatClick, true); ro.disconnect(); band.remove(); mask.remove(); document.documentElement.classList.remove('mpage'); } };
}
/* 메모 제목: 양쪽 맞춤, 단어는 자르지 않되 줄 간격이 크게 벌어지면 그 제목만 잘림 허용 */
function fitTitle(h) {
  if (!h || !h.offsetWidth) return; h.style.wordBreak = 'keep-all'; h.style.textAlign = 'left'; h.style.textAlignLast = '';
  const cs = getComputedStyle(h), fs = parseFloat(cs.fontSize), hr = h.getBoundingClientRect();
  const L = hr.left + parseFloat(cs.paddingLeft), W = h.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  const rows = {}, w = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), r = document.createRange(); let n;
  while ((n = w.nextNode())) { if (n.parentElement.closest('.fx')) continue; r.selectNodeContents(n); for (const q of r.getClientRects()) { const k = Math.round(q.top / 4); rows[k] = Math.max(rows[k] || 0, q.right); } }
  const ks = Object.keys(rows).sort((a, b) => a - b);
  if (ks.slice(0, -1).some(k => W - (rows[k] - L) > fs * 1.6)) h.style.wordBreak = 'break-all';
  h.style.textAlign = 'justify'; h.style.textAlignLast = 'left';
}
/* 따옴표: 곧은 따옴표(' ")를 둥근 따옴표로 (화면 전체, 쓰는 칸 제외 · 저장할 때 메모도) */
function smartQ(t, p = ' ') { let o = ''; for (const ch of t) { if (ch === '"' || ch === "'") { const open = !p || /[\s(\[{「『<—–·:,~]/.test(p); o += ch === '"' ? (open ? '“' : '”') : (open ? '‘' : '’'); } else o += ch; p = ch; } return o; }
function prevCh(n) { let x = n; while (x) { if (x.previousSibling) { x = x.previousSibling; const t = x.textContent || ''; if (t.length) return t.slice(-1); continue; } x = x.parentElement; if (!x || !/^(B|STRONG|I|EM|U|SPAN|A|MARK|SMALL|SUP|SUB|FONT|S|DEL|INS)$/.test(x.tagName)) return ' '; } return ' '; }
function smartText(root, force) {
  if (!root) return; if (root.nodeType === 3) root = root.parentElement; if (!root) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => /['"]/.test(n.data) && (force || !n.parentElement.closest('script,style,textarea,input,code,pre,[contenteditable="true"]')) ? 1 : 3 });
  const ns = []; let n; while ((n = w.nextNode())) ns.push(n);
  ns.forEach(n => { const v = smartQ(n.data, prevCh(n)); if (v !== n.data) n.data = v; });
}
new MutationObserver(ms => { for (const m of ms) for (const nd of m.addedNodes) if (nd.nodeType === 1 || nd.nodeType === 3) smartText(nd); }).observe(document.documentElement, { childList: true, subtree: true });

function blockOf(root, node) { let n = node.nodeType === 1 ? node : node.parentElement; while (n && n.parentElement !== root) { if (n.tagName === 'LI') return n; n = n.parentElement; } return n; }
function blockHeading(root, range, tag, cls) { // 고른 글자만 제목으로 (문단 중간이면 앞·뒤를 나눔), 같은 제목이면 풀기
  let blk = blockOf(root, range.startContainer); if (!blk || blk === root) return false;
  if (blk.classList && blk.classList.contains('fbox')) { // 접기 상자 안: 제목 줄이면 단계만 바꾸거나 접기 해제, 내용이면 그 문단만
    const fh = $(':scope > h3.fold', blk);
    if (fh && fh.contains(range.startContainer)) {
      if (cls === 'fold') { unfoldBox(blk); return true; }
      const want = tag.toLowerCase(); fh.dataset.lv = (fh.dataset.lv || 'h3') === want ? 'p' : want; return true;
    }
    let n = range.startContainer.nodeType === 1 ? range.startContainer : range.startContainer.parentElement;
    while (n && n.parentElement && !n.parentElement.classList.contains('fbody')) n = n.parentElement;
    if (!n || !n.parentElement) return false; blk = n;
  }
  const same = blk.tagName === tag && (cls ? blk.classList.contains(cls) : !blk.classList.contains('fold'));
  if (same) { const p = cls === 'fold' ? foldBack(blk) : document.createElement('p'); if (cls !== 'fold') p.innerHTML = blk.innerHTML; blk.replaceWith(p); return true; }
  const pre = document.createRange(); pre.setStart(blk, 0); pre.setEnd(range.startContainer, range.startOffset);
  const post = document.createRange(); post.setStart(range.endContainer, range.endOffset); post.setEnd(blk, blk.childNodes.length);
  const sel = range.cloneRange(); if (!blk.contains(range.endContainer)) sel.setEnd(blk, blk.childNodes.length);
  const mkEl = (t, frag) => { const e = document.createElement(t); e.appendChild(frag); return e; };
  const out = [];
  if (pre.toString().trim()) out.push(mkEl(blk.tagName === 'LI' ? 'P' : blk.tagName, pre.cloneContents()));
  const h = mkEl(tag, (sel.toString().trim() ? sel : (() => { const r = document.createRange(); r.selectNodeContents(blk); return r; })()).cloneContents()); if (cls) h.className = cls; if (cls === 'fold') h.dataset.lv = blk.classList.contains('fold') ? (blk.dataset.lv || 'h3') : foldLv(blk); out.push(h);
  if (blk.contains(range.endContainer) && post.toString().trim()) out.push(mkEl(blk.tagName === 'LI' ? 'P' : blk.tagName, post.cloneContents()));
  blk.replaceWith(...out); return true;
}

/* ---------- 저장된 메모 읽기 화면: 글자 선택 메뉴 (MRAe 발췌문 메뉴와 같게, 4번은 접기) ---------- */
let MM = null; // { m, range, undo:[], redo:[], panel }
function memoSaveHTML(m) {
  const mb = $('#mb'), c = mb.cloneNode(true);
  $$('.gen', c).forEach(n => n.remove()); $$('[data-carded]', c).forEach(n => n.removeAttribute('data-carded'));
  $$('[hidden]', c).forEach(n => n.removeAttribute('hidden')); $$('.fbox', c).forEach(x => x.classList.remove('open')); $$('.fold', c).forEach(h => { h.classList.remove('open', 'done'); h.removeAttribute('data-fi'); if (!h.className) h.removeAttribute('class'); });
  const html = c.innerHTML;
  if (m.builtin) { MO[m.id] = html; idbSet('mo', MO); } else { m.html = html; m.updated = new Date().toISOString(); saveUM(); }
}
function memoSnap() { MM.undo.push($('#mb').innerHTML); if (MM.undo.length > 60) MM.undo.shift(); MM.redo = []; }
function memoOp(fn) {
  const mb = $('#mb'); if (!MM || !MM.range) return;
  memoSnap();
  mb.style.userSelect = 'text'; mb.style.webkitUserSelect = 'text'; mb.contentEditable = 'true'; const s = getSelection(); s.removeAllRanges(); s.addRange(MM.range);
  document.execCommand('styleWithCSS', false, true);
  try { fn(mb, MM.range); } finally { mb.contentEditable = 'false'; mb.style.userSelect = ''; mb.style.webkitUserSelect = ''; }
  getSelection().removeAllRanges(); hideMemoMenu(); memoSaveHTML(MM.m); applyFolds(MM.m);
}
function blocksIn(mb, r) { const a = blockOf(mb, r.startContainer), b = blockOf(mb, r.endContainer), all = Array.from(mb.children); const i = all.indexOf(a), j = all.indexOf(b); return i < 0 ? [] : all.slice(i, (j < 0 ? i : j) + 1); }
function memoMenuHTML() {
  const B = (k, inner, lab, on) => `<button data-mo="${k}" class="${on ? 'on' : ''}" aria-label="${lab}">${inner}</button>`;
  const can = MM && MM.undo.length, canR = MM && MM.redo.length;
  return `<div class="mr r5">${B('hl', icon('hl') + '<i class="hlbar"></i>', '하이라이트')}${B('b', '<b class="bg">B</b>', '진하게', document.queryCommandState && false)}${B('u', '<u class="bg">U</u>', '밑줄')}${B('fold', '<span class="fg">⌄</span><small>접기</small>', '접기')}${B('copy', icon('copy'), '복사')}</div>
    <div class="mr r8">${B('h2', '<span class="hg big"></span>', '대제목')}${B('h3', '<span class="hg"></span>', '소제목')}${B('align', icon('alignc'), '정렬')}${B('font', '<span class="aa">T</span>', '글꼴')}${B('indent', icon('indent'), '들여쓰기')}${B('clear', icon('er'), '서식 삭제')}${B('undo', icon('undo'), '실행 취소').replace('<button', `<button ${can ? '' : 'disabled'}`)}${B('redo', icon('redo'), '재실행').replace('<button', `<button ${canR ? '' : 'disabled'}`)}</div>
    <div class="mpanel" id="mpanel" hidden></div>`;
}
function hideMemoMenu() { const x = $('#mmenu'); if (x) { x.hidden = true; x.innerHTML = ''; } MM_HELD = false; try { CSS.highlights && CSS.highlights.delete('pick'); } catch (e) {} }
let MM_HELD = false, lastMemoSel = 0;
function placeMemoMenu() {
  const x = $('#mmenu'); if (!x || x.hidden || !MM || !MM.range) return;
  const r = MM.range.getBoundingClientRect(), w = Math.min(innerWidth - 16, 520), h = x.offsetHeight, barH = 56;
  // 고른 글을 가리지 않게: 아래 공간이 넉넉하면 아래, 아니면 위
  let top = r.bottom + 12;
  if (top + h > innerHeight - 70) top = r.top - h - 12;
  if (top < barH) { window.scrollBy(0, r.bottom + 12 + h - (innerHeight - 70)); const r2 = MM.range.getBoundingClientRect(); top = Math.max(barH, r2.bottom + 12); }
  x.style.width = w + 'px'; x.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; x.style.top = top + 'px';
}
function bindMemoMenu(m) {
  MM = { m, range: null, undo: [], redo: [] };
  let t;
  const onSel = () => { clearTimeout(t); t = setTimeout(function hold() {
    const mb = $('#mb'), s = getSelection(); if (!mb || !MM || MM.m !== m) return;
    if (!hasSel() || !mb.contains(s.anchorNode) || !mb.contains(s.focusNode)) { if (MM_HELD) return; if (!($('#mmenu') && $('#mmenu').contains(document.activeElement))) hideMemoMenu(); return; }
    if (touching) { t = setTimeout(hold, 200); return; } // 손을 뗀 뒤에
    lastMemoSel = Date.now();
    MM.range = s.getRangeAt(0).cloneRange();
    if (window.CSS && CSS.highlights && typeof Highlight !== 'undefined') { CSS.highlights.set('pick', new Highlight(MM.range)); MM_HELD = true; s.removeAllRanges(); }
    const x = $('#mmenu'); x.innerHTML = memoMenuHTML(); x.hidden = false; placeMemoMenu(); bindMemoMenuBtns();
  }, 900); };
  document.removeEventListener('selectionchange', MM_SEL); MM_SEL = onSel; document.addEventListener('selectionchange', onSel);
  const mb0 = $('#mb'); if (mb0) ownSelect(mb0, {
    accept: n => !!(n.nodeType === 3 ? n.parentElement : n).closest('#mb'),
    skip: tg => !!tg.closest('img,button,summary,a'),
    start: () => hideMemoMenu(),
    done: rg => { if (!MM || !rg || rg.collapsed) return; lastMemoSel = Date.now(); MM.range = rg.cloneRange(); MM_HELD = true; try { CSS.highlights.set('pick', new Highlight(MM.range)); } catch (e) {} const x = $('#mmenu'); x.innerHTML = memoMenuHTML(); x.hidden = false; placeMemoMenu(); bindMemoMenuBtns(); },
  });
}
let MM_SEL = () => {};
function memoPanel(html) { const p = $('#mpanel'); p.innerHTML = html; p.hidden = false; placeMemoMenu(); return p; }
function bindMemoMenuBtns() {
  const x = $('#mmenu'), m = MM.m;
  x.onmousedown = e => e.preventDefault();
  $$('[data-mo]', x).forEach(b => b.onclick = () => {
    const k = b.dataset.mo, txt = MM.range.toString();
    if (k === 'b') return memoOp(() => document.execCommand('bold'));
    if (k === 'u') return memoOp(() => document.execCommand('underline'));
    if (k === 'h2' || k === 'h3') return memoOp((mb, r) => blockHeading(mb, r, k.toUpperCase(), null));
    if (k === 'fold') return memoOp((mb, r) => blockHeading(mb, r, 'H3', 'fold'));
    if (k === 'copy') { copy(`“${txt.trim()}”\n— ${m.title || '메모'} (${APPNAME})`); toast('복사했습니다'); getSelection().removeAllRanges(); return hideMemoMenu(); }
    if (k === 'undo' || k === 'redo') { const from = k === 'undo' ? MM.undo : MM.redo, to = k === 'undo' ? MM.redo : MM.undo; if (!from.length) return; to.push($('#mb').innerHTML); $('#mb').innerHTML = from.pop(); memoSaveHTML(m); applyFolds(m); getSelection().removeAllRanges(); return hideMemoMenu(); }
    if (k === 'hl') {
      const p = memoPanel(`<div class="prow">${HL.map((c, i) => `<button class="dot" style="background:${c}" data-c="${c}" aria-label="${HL_NAME[i]}"></button>`).join('')}<button class="ptxt" data-c="x">서식 삭제</button></div>`);
      $$('[data-c]', p).forEach(c => c.onclick = () => memoOp(() => { if (c.dataset.c === 'x') document.execCommand('removeFormat'); else document.execCommand('hiliteColor', false, c.dataset.c); }));
      return;
    }
    if (k === 'align') {
      const p = memoPanel(`<div class="prow">${[['left', '왼쪽'], ['center', '가운데'], ['right', '오른쪽'], ['justify', '양쪽'], ['', '기본']].map(([v, t]) => `<button class="ptxt" data-a="${v}">${t}</button>`).join('')}</div>`);
      $$('[data-a]', p).forEach(c => c.onclick = () => memoOp((mb, r) => blocksIn(mb, r).forEach(el => { el.style.textAlign = c.dataset.a; })));
      return;
    }
    if (k === 'font') {
      const FAM = { serif: 'BookSerif', 'serif-light': 'BookSerifLight', 'sans-kr': 'BookSans', 'sans-light': 'BookSansLight', sys: 'system-ui' };
      const p = memoPanel(`<div class="prow">${[['', '기본']].concat(FONTS).map(([v, t]) => `<button class="ptxt" data-f="${v}" style="font-family:${FAM[v] || 'inherit'}">${t}</button>`).join('')}</div>`);
      $$('[data-f]', p).forEach(c => c.onclick = () => memoOp((mb, r) => {
        if (c.dataset.f) document.execCommand('fontName', false, FAM[c.dataset.f]);
        else { const box = r.commonAncestorContainer.nodeType === 1 ? r.commonAncestorContainer : r.commonAncestorContainer.parentElement; $$('[style*="font-family"], font[face]', box).forEach(el => { if (r.intersectsNode(el)) { el.style.fontFamily = ''; el.removeAttribute('face'); } }); }
      }));
      return;
    }
    if (k === 'indent') {
      const blks = blocksIn($('#mb'), MM.range), allOn = !$('#mb').classList.contains('noind'), thisOn = blks.length && getComputedStyle(blks[0]).textIndent !== '0px';
      const p = memoPanel(`<div class="pttl">들여쓰기</div><div class="prow"><label class="pchk"><input type="checkbox" id="pi1" ${thisOn ? 'checked' : ''}> 이 문단</label><label class="pchk"><input type="checkbox" id="pi2" ${allOn ? 'checked' : ''}> 전체</label></div>`);
      $('#pi1', p).onchange = e => memoOp((mb, r) => blocksIn(mb, r).forEach(el => { if (!isHead(el)) el.style.textIndent = e.target.checked ? '1em' : '0'; }));
      $('#pi2', p).onchange = e => { memoSnap(); const mb = $('#mb'); ST.mind[m.id] = e.target.checked; save(); mb.classList.toggle('noind', !e.target.checked); $$('p[style*="text-indent"]', mb).forEach(el => { el.style.textIndent = ''; }); memoSaveHTML(m); hideMemoMenu(); getSelection().removeAllRanges(); };
      return;
    }
    if (k === 'clear') {
      const p = memoPanel(`<div class="prow"><button class="ptxt" data-x="sel">선택 부분 서식 삭제</button><button class="ptxt" data-x="all">이 메모 전체</button></div>`);
      $('[data-x=sel]', p).onclick = () => memoOp((mb, r) => { document.execCommand('removeFormat'); blocksIn(mb, r).forEach(el => { el.style.textAlign = ''; el.style.textIndent = ''; if (isHead(el)) { const q = document.createElement('p'); q.innerHTML = el.innerHTML; el.replaceWith(q); } }); });
      $('[data-x=all]', p).onclick = () => {
        if (!confirm('이 메모 전체의 서식을 지울까요? 부분 메모와 그림은 남습니다.')) return;
        memoSnap(); const mb = $('#mb');
        $$('[style]', mb).forEach(el => { if (!el.classList.contains('pnote')) el.removeAttribute('style'); });
        $$('b,strong,u,i,em,mark,font,span:not(.pnote)', mb).forEach(el => el.replaceWith(...el.childNodes));
        $$('h1,h2,h3,h4,h5,h6', mb).forEach(el => { const q = document.createElement('p'); q.innerHTML = el.innerHTML; el.replaceWith(q); });
        memoSaveHTML(m); applyFolds(m); hideMemoMenu(); getSelection().removeAllRanges();
      };
      return;
    }
    if (k === 'note') {
      const p = memoPanel(`<div class="pttl row between"><span>부분 메모</span><button class="topsave sm" id="pns" aria-label="저장">${icon('check')}</button></div><textarea class="field" id="pn" rows="3" placeholder="고른 글에 붙일 메모"></textarea>`);
      $('#pn', p).focus();
      $('#pns', p).onclick = () => { const v = $('#pn', p).value.trim(); if (!v) return; memoOp((mb, r) => { const sp = document.createElement('span'); sp.className = 'pnote'; sp.dataset.note = v; sp.appendChild(r.extractContents()); r.insertNode(sp); const sup = document.createElement('sup'); sup.className = 'pnm'; sup.textContent = '✎'; sp.after(sup); }); };
      return;
    }
    if (k === 'share') {
      const body = `“${txt.trim()}”\n— ${m.title || '메모'} (${APPNAME})`;
      let frag = null; try { frag = getSelection().getRangeAt(0).cloneContents(); } catch (e) { }
      const p = memoPanel(`<div class="prow"><button class="ptxt" data-s="share">공유하기</button><button class="ptxt" data-s="copy">복사</button><button class="ptxt" data-s="doc">Word(.docx)</button><button class="ptxt" data-s="txt">텍스트(.txt)</button></div>`);
      $$('[data-s]', p).forEach(c => c.onclick = () => {
        const s = c.dataset.s;
        if (s === 'share') share(body); else if (s === 'copy') { copy(body); toast('복사했습니다'); }
        else if (s === 'doc') { const fr = frag; (async () => { try { const div = document.createElement('div'); if (fr) div.appendChild(fr); else div.textContent = txt; const b = await DOCX.build(`${m.title || '메모'} (발췌)`, `${APPNAME} · ${memoDates(m)}`, div); saveBlob(b, fileName(`${(m.title || '메모').slice(0, 30)}-발췌`, 'docx')); toast('Word 파일(.docx)로 내려받았습니다'); } catch (e) { toast('Word 파일을 만들지 못했습니다'); } })(); }
        else { saveBlob(new Blob([body], { type: 'text/plain;charset=utf-8' }), fileName(`${(m.title || '메모').slice(0, 30)}-발췌`, 'txt')); toast('글 파일(.txt)로 내려받았습니다'); }
        getSelection().removeAllRanges(); hideMemoMenu();
      });
    }
  });
}
document.addEventListener('click', e => { const n = e.target.closest('sup.pnm'); if (n && n.previousElementSibling && n.previousElementSibling.classList.contains('pnote')) { e.stopPropagation(); toast('메모: ' + n.previousElementSibling.dataset.note, 4200); } });
window.addEventListener('hashchange', () => { hideMemoMenu(); document.removeEventListener('selectionchange', MM_SEL); MM = null; });

/* ---------- 찾기: 범위 [전체 | 본문 | 메모], 결과는 본문·메모로 나눔 ---------- */
function bookRegex() { const names = Object.keys(D.books).concat(Object.values(D.books)).sort((a, b) => b.length - a.length); return new RegExp(`^(${names.join('|')})\\s*(\\d{1,3})\\s*(?:장|편)?\\s*(?:(?::|\\s)\\s*(\\d{1,3})\\s*절?)?$`); }
let findScope = 'all';
async function vFind(q0) {
  $('#app').innerHTML = `<div class="screen">${bar('찾기', 'back', { find: false })}<div class="body">
    <input class="field big" id="fq" placeholder="구절이나 낱말 (예: 요 3:16, 화목제물)" value="${esc(q0)}" inputmode="search">
    <div class="seg" id="fs">${[['all', '전체'], ['text', '본문'], ['memo', '메모']].map(([k, t]) => `<button data-v="${k}" class="${findScope === k ? 'on' : ''}">${t}</button>`).join('')}</div>
    <div id="fr"></div></div>${nav('find')}</div>`;
  await loadAll();
  const re = bookRegex();
  let t;
  const hit = (tx, q) => { const k = tx.indexOf(q); if (k < 0) return ''; const a = Math.max(0, k - 30); return `${a ? '…' : ''}${esc(tx.slice(a, k))}<mark class="q">${esc(q)}</mark>${esc(tx.slice(k + q.length, k + q.length + 50))}…`; };
  const run = () => {
    const q = $('#fq').value.trim(), out = $('#fr');
    if (!q) { out.innerHTML = '<div class="fnote">본문은 개역개정 기준입니다.</div>'; return; }
    const m = q.match(re);
    if (m) {
      const full = D.books[m[1]] ? m[1] : Object.keys(D.books).find(k => D.books[k] === m[1]), ch = +m[2], v = m[3] ? +m[3] : null, rows = [];
      for (const id in D.days) { const d = D.days[id]; d.p.forEach((p, j) => { if (p.book === full && p.ch === ch && (v == null || (v >= p.vs && v <= p.ve))) rows.push(`<button class="it" data-go="#/read/${id}?at=${id}-p${j + 1}:${v || p.vs}&o=1"><span class="t">${esc(p.ref)}</span><span class="m">${locLabel(id)}</span></button>`); }); }
      out.innerHTML = `<div class="fsec">본문 · ${rows.length}곳</div><div class="card list">${rows.join('') || '<div class="empty">이 책에 실린 날이 없습니다.</div>'}</div>`;
      return;
    }
    if (q.length < 2) { out.innerHTML = '<div class="empty">두 글자 이상 넣어 주세요.</div>'; return; }
    let h = '';
    if (findScope !== 'memo') {
      let n = 0; const rows = [];
      for (const id in D.days) { const d = D.days[id]; for (let j = 0; j < d.pp.length; j++) { const pid = `${id}-p${j + 1}`, p = d.pp[j]; for (const [v, tx] of D.text[d.vol][pid] || []) { if (tx.includes(q)) { n++; if (rows.length < 300) rows.push(`<button class="it" data-go="#/read/${id}?at=${pid}:${v}${j >= d.p.length ? `&x=${j - d.p.length}` : ''}&o=1"><span class="t">${p.abbr} ${p.ch}:${v} · ${locLabel(id)}</span><span class="q">${hit(tx, q)}</span></button>`); } } } }
      h += `<div class="fsec">본문 · ${n}곳${n > 300 ? ' (앞의 300곳)' : ''}</div><div class="card list">${rows.join('') || '<div class="empty">찾는 말이 든 구절이 없습니다.</div>'}</div>`;
    }
    if (findScope !== 'text') {
      const ms = allMemos().slice().sort(memoSort).filter(x => plainOf(x).includes(q));
      h += `<div class="fsec">메모 · ${ms.length}편</div><div class="card list">${ms.map(x => `<button class="it" data-go="#/memo/${x.id}"><span class="t" style="color:var(--ink)">${esc(x.title || '(제목 없음)')}</span><span class="q">${hit(plainOf(x).replace(/\s+/g, ' '), q)}</span></button>`).join('') || '<div class="empty">찾는 말이 든 메모가 없습니다.</div>'}</div>`;
    }
    out.innerHTML = h;
  };
  $('#fq').oninput = () => { clearTimeout(t); t = setTimeout(run, 250); };
  $('#fs').onclick = e => { const b = e.target.closest('button'); if (!b) return; findScope = b.dataset.v; $$('#fs button').forEach(x => x.classList.toggle('on', x === b)); run(); };
  run();
  if (!q0) $('#fq').focus();
}

/* ---------- 개인 메모 묶음 (암호로 잠김 · 버전 글자 다섯 번 누르기로 열기) ---------- */
const PACK_URL = 'data/n.dat';
async function packFetch() { try { const r = await fetch(PACK_URL, { cache: 'no-store' }); return r.ok ? await r.json() : null; } catch (e) { return null; } }
const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function packKey(pw, salt) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64(salt), iterations: 200000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
}
async function packOpen(pk, key) {
  const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(pk.iv) }, key, b64(pk.ct));
  const j = JSON.parse(new TextDecoder().decode(pt));
  const fix = h => (h || '').replace(/src="(?:data\/)?memo_media\/([^"]+)"/g, (m, f) => j.media[f] ? `src="${j.media[f]}"` : m);
  j.memos.forEach(m => { m.html = fix(m.html); if (m.orig) m.orig = fix(m.orig); });
  await idbSet('pm', j.memos); await idbSet('pk', key);
  ST.pm = { ver: pk.ver, n: j.memos.length }; save();
  D.memos = j.memos; D.memos.forEach((m, k) => { m.no = k + 1; m.builtin = true; }); indexMemos();
  return j.memos.length;
}
function packAsk(isNew) {
  if (!window.crypto || !crypto.subtle) { toast('이 화면에서는 열 수 없습니다. 설치한 앱에서 다시 해 주세요.'); return; }
  const m = $('#modal');
  m.innerHTML = `<div class="card"><b>${isNew ? '새 개인 메모가 있습니다' : '개인 메모 열기'}</b>
    <input class="field" id="pkw" type="password" autocomplete="current-password" placeholder="비밀번호">
    <div class="row" style="justify-content:center"><button class="btn" id="pkc">닫기</button><button class="btn dark" id="pko">열기</button></div><div class="lab" id="pkm"></div></div>`;
  m.hidden = false; $('#pkw').focus();
  $('#pkc').onclick = () => { m.hidden = true; };
  const go2 = async () => {
    const pw = $('#pkw').value; if (!pw) return; $('#pkm').textContent = '여는 중…';
    const pk = await packFetch(); if (!pk) { $('#pkm').textContent = '묶음을 찾지 못했습니다. 인터넷 연결을 확인해 주세요.'; return; }
    try { const n = await packOpen(pk, await packKey(pw, pk.salt)); m.hidden = true; toast(`개인 메모 ${n}편을 넣었습니다.`, 3200); route(); }
    catch (e) { $('#pkm').textContent = '비밀번호가 맞지 않습니다.'; }
  };
  $('#pko').onclick = go2; $('#pkw').onkeydown = e => { if (e.key === 'Enter') go2(); };
}
async function packCheck() { // 한 번 연 휴대폰에서만: 새 묶음이 올라오면 저절로 넣기
  if (!ST.pm) return;
  try { const r = await fetch('data/n.ver', { cache: 'no-store' }); if (r.ok) { const v = (await r.text()).trim(); if (v && v === String(ST.pm.ver)) return; } } catch (e) { return; } // 작은 표만 먼저 보고, 바뀌었을 때만 큰 묶음 받기
  const pk = await packFetch(); if (!pk || pk.ver === ST.pm.ver) return;
  try {
    const key = await idbGet('pk'), before = JSON.stringify((await idbGet('pm')) || []);
    const n = await packOpen(pk, key);
    if (JSON.stringify((await idbGet('pm')) || []) === before) return; // 버전 표시만 바뀌고 내용은 그대로면 조용히 넘어감
    toast(`개인 메모가 새로 들어왔습니다 · ${n}편`, 3600); if (/^#\/(memos|memo|find)/.test(location.hash)) route();
  }
  catch (e) { packAsk(true); }
}

/* ---------- 설정 ---------- */
function vSet() {
  const s = ST.set;
  const segs = (k, arr) => `<div class="seg" data-k="${k}">${arr.map(([v, t]) => `<button data-v="${v}" class="${String(s[k]) === String(v) ? 'on' : ''}">${t}</button>`).join('')}</div>`;
  const old = ST.lastBackup ? `${fmtDate(ST.lastBackup)} (${Math.floor((Date.now() - ST.lastBackup) / 864e5)}일 전)` : '아직 없음';
  $('#app').innerHTML = `<div class="screen">${bar('사용법 및 설정', 'back', { big: true })}
   <div class="body set">
    <button class="helpbig" data-go="#/help">${icon('manual')}<b>사용법</b><span>읽기 · 표시·메모 · AI</span></button>
    <h3>읽기·표시 설정</h3><div class="card">
      <div class="lab">화면 글자 크기 (날짜·메뉴·목록 글씨)</div><div class="ustep" id="sus"></div>
      <div class="lab">색 테마</div>${segs('theme', THEMES)}
      <div class="small">책 속 본문의 읽는 방식·글자 크기·글꼴·줄 간격·여백은 읽다가 화면 가운데를 눌러 바꿉니다.</div>
      </div>
    <h3>앱 시작 및 읽기 설정</h3><div class="card">
      <label class="chk"><input type="checkbox" id="intro" ${s.intro ? 'checked' : ''}> 앱을 열 때마다 시작 화면(롬 16:25~27) 보기</label>
      <div class="lab">올해 읽을 권</div>${segs('vol', [[1, '제1권'], [2, '제2권'], [3, '제3권']])}
      <label class="chk"><input type="checkbox" id="ny" ${s.newYear ? 'checked' : ''}> 새해 첫날 “올해 읽을 권” 묻기</label>
      <div class="row between"><span class="lab">기능별 첫 안내 상자(①~⑥)</span><button class="btn sm" id="tipre">안내 다시 보기</button></div></div>
    <h3>매일 알림</h3><div class="card">
      <div class="small">휴대폰 캘린더에 매일 반복 일정 "${NOTIFY_TITLE}"을 넣어 알림을 받습니다. 알림의 링크를 누르면 이 앱이 열립니다.</div>
      <div class="row"><span class="lab">알림 시각</span><input type="time" id="nt" class="field" style="width:auto" value="${s.notifyTime}"></div>
      <div class="row"><button class="btn" id="ncal">${icon('bell')}구글 캘린더에 넣기</button><button class="btn" id="nics">${icon('down')}캘린더 파일(.ics)</button></div></div>
    <h3 id="bksec">메모 · 기록 (백업)</h3><div class="card">
      <div class="small">진도, 최근 읽은 구절, 표시한 말씀, 내가 쓴 메모, 설정은 이 휴대폰의 이 브라우저 안에만 저장됩니다. 휴대폰을 바꾸거나 브라우저 데이터를 지우면 사라지므로 백업 파일을 저장해 두세요. 성경 본문과 ESV 열쇠는 백업에 넣지 않습니다.</div>
      <div class="lab">마지막 백업: ${old}</div>
      <div class="row"><button class="btn dark" id="bk">${icon('down')}백업 파일 내보내기</button><button class="btn" id="rs">${icon('up')}불러오기</button></div>
      <input type="file" id="rf" accept="application/json,.json" hidden></div>
    <h3 id="aisec">AI 활용</h3><div class="card">
      <div class="lab">연결할 AI (기본 AI)</div>${segs('ai', AI_CHOICES).replace('class="seg"', 'class="seg wrap ai5"')}
      ${s.ai === 'none' ? '<div class="small">AI 활용 아이콘이 모두 숨겨져 있습니다.</div>' : `<div class="small">AI를 바꾸었다면, 새 AI에는 지침이 없으니 아래 세 지침을 다시 “AI에 저장”해 주세요. AI의 기억 기능(메모리)이 켜져 있어야 다음 대화에서도 기억합니다.</div><div id="gcs">${guideCards()}</div>`}</div>
    <h3>앱 정보</h3><div class="card small">
      <span id="ver">${APPNAME}</span>${D.memos.length ? ` · 개인 메모 ${D.memos.length}편` : ''} <span class="verno">· 버전 ${VERSION}</span><br>
      성경 본문: ${esc(D.st.translation || '개역개정 4판')}. ${esc(D.st.copyright || '')}<br>
      본문 출처: 『365일 성경 묵상』 제1·2·3권</div>
   </div>${nav('set')}</div>`;
  { const us = $('#sus'), draw = () => { us.innerHTML = `<button data-us="-1" aria-label="작게" ${ST.set.ui <= 0 ? 'disabled' : ''}>−</button><b>${UI_STEPS[ST.set.ui][1]}</b><button data-us="1" aria-label="크게" ${ST.set.ui >= UI_STEPS.length - 1 ? 'disabled' : ''}>+</button>`;
    $$('[data-us]', us).forEach(x => x.onclick = () => { ST.set.ui = Math.max(0, Math.min(UI_STEPS.length - 1, ST.set.ui + +x.dataset.us)); save(); applyView(); draw(); }); }; draw(); }
  $('#tipre').onclick = () => { tipsReset(); toast('기능별 첫 안내를 다시 보여 드립니다'); };
  if (location.hash.includes('bk=1')) setTimeout(() => { const b = $('#bksec'); if (b) b.scrollIntoView({ block: 'start' }); }, 50);
  let vt = 0, vn = 0; $('#ver').onclick = () => { vn = Date.now() - vt < 900 ? vn + 1 : 1; vt = Date.now(); if (vn >= 5) { vn = 0; packAsk(); } };
  $$('.seg').forEach(g => g.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return; const k = g.dataset.k;
    s[k] = isNaN(+b.dataset.v) ? b.dataset.v : +b.dataset.v; $$('button', g).forEach(x => x.classList.toggle('on', x === b));
    save(); applyView(); if (k === 'vol') await loadVol(s.vol); if (k === 'ai') { vSet(); if (s.ai !== 'none') { toast(AI[s.ai] ? `연결할 AI를 ${AI[s.ai].name}(으)로 바꾸었습니다. 아래 지침을 새 AI에 저장해 주세요.` : 'AI를 쓸 때마다 고르는 창이 뜹니다. 고를 때 기본 AI로 지정할 수도 있습니다.', 4200); setTimeout(() => { const a = $('#aisec'); if (a) a.scrollIntoView({ block: 'start' }); }, 50); } }
  }));
  $('#ny').onchange = e => { s.newYear = e.target.checked; save(); };

  const rg = () => { const g = $('#gcs'); if (!g) return; g.innerHTML = guideCards(); bindGuideCards(rg); }; if ($('#gcs')) bindGuideCards(rg);
  $('#intro').onchange = e => { s.intro = e.target.checked; save(); };
  $('#nt').onchange = e => { s.notifyTime = e.target.value || '06:00'; save(); };
  $('#ncal').onclick = () => openExt(gcalURL());
  $('#nics').onclick = () => downloadICS();
  $('#bk').onclick = () => {
    const t = todayInfo();
    const data = JSON.stringify({ app: '365말씀묵상', edition: D.edition, version: VERSION, exported: new Date().toISOString(), state: Object.assign({}, ST, { set: Object.assign({}, ST.set, { esvKey: '' }) }), memos: UM }, null, 1);
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
    a.download = `복음묵상-백업-${t.y}${pad(t.m)}${pad(t.d)}.json`; document.body.appendChild(a); a.click(); a.remove();
    ST.lastBackup = Date.now(); save(); toast('백업 파일을 내보냈습니다. 구글 드라이브 같은 곳에 보관해 두세요.', 4000); setTimeout(vSet, 300);
  };
  $('#rs').onclick = () => $('#rf').click();
  $('#rf').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const j = JSON.parse(await f.text());
      if (j.app !== '365말씀묵상' || !j.state || j.state.v !== 1) throw new Error('형식');
      if (!confirm(`${fmtDate(Date.parse(j.exported))}에 만든 백업으로 지금 기록을 바꿀까요?`)) return;
      const key = ST.set.esvKey; normalize(j.state); ST.set.esvKey = ST.set.esvKey || key; save();
      if (Array.isArray(j.memos)) { UM = j.memos; await saveUM(); }
      mergeUX(); fixUX(); allMemos(); indexMemos();
      applyView(); toast('백업을 불러왔습니다'); go('#/', true);
    } catch (err) { toast('이 앱의 백업 파일이 아닙니다'); }
  };
}

/* ---------- 매일 알림 (캘린더 반복 일정) ---------- */
function appURL() { return location.href.split('#')[0].split('?')[0] + '#/today?n=1'; }
function notifyStart() { const t = todayInfo(), [h, mi] = ST.set.notifyTime.split(':'); return `${t.y}${pad(t.m)}${pad(t.d)}T${h}${mi}00`; }
function endOf(st) { const h = +st.slice(9, 11), mi = +st.slice(11, 13) + 10; return st.slice(0, 9) + pad(h + Math.floor(mi / 60)) + pad(mi % 60) + '00'; }
function gcalURL() {
  const st = notifyStart();
  return 'https://calendar.google.com/calendar/render?' + new URLSearchParams({ action: 'TEMPLATE', text: NOTIFY_TITLE, dates: `${st}/${endOf(st)}`, recur: 'RRULE:FREQ=DAILY', details: `오늘의 말씀 열기: ${appURL()}` });
}
function downloadICS() {
  const st = notifyStart();
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//365 Gospel Meditation//KO', 'BEGIN:VEVENT', `UID:m365-${Date.now()}@local`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`, `DTSTART:${st}`, `DTEND:${endOf(st)}`, 'RRULE:FREQ=DAILY', `SUMMARY:${NOTIFY_TITLE}`, `DESCRIPTION:오늘의 말씀 열기: ${appURL()}`, `URL:${appURL()}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${NOTIFY_TITLE}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = '오늘의-복음-묵상-알림.ics'; document.body.appendChild(a); a.click(); a.remove();
  toast('캘린더 파일을 내려받았습니다. 파일을 열어 캘린더에 추가하세요.', 4200);
}

/* ---------- 처음 안내 (처음 설정 직후 · 설정에서 다시 보기) ---------- */
const FIG = {
  read: `<div class="fgpage"><div class="fz l">‹ 앞쪽</div><div class="fz c">가운데 톡<br><small>읽는 방식·글자</small></div><div class="fz r">다음 쪽 ›</div></div>`,
  mark: () => `<div class="fgverse"><span class="n">16</span>하나님이 세상을 <span class="hl">이처럼 사랑하사</span> 독생자를 주셨으니</div><div class="hrow mn"><span>${icon('hl')}<b class="u">U</b><b>B</b>${icon('memo')}${icon('copy')}${icon('share')}</span></div>`,
  ai: () => `<div class="hrow mn"><span class="aiz">${icon('ask')}<br>AI와<br>간단 Q&amp;A</span><span class="aiz">${icon('gem')}<br>AI로<br>번역 비교</span><span class="aiz">${compassSVG()}<br>AI로 배경·<br>문맥 살피기</span></div>`,
};
function vTour() {
  const ai = ST.set.ai !== 'none';
  const cards = [
    ['읽기', FIG.read, ['화면 양옆 끝을 누르면 쪽을 넘깁니다.', '가운데를 톡 누르면 읽는 방식과 글자 크기 메뉴가 나옵니다.', '끝까지 넘기면 다음 날로 갑니다.']],
    ['표시 · 메모', FIG.mark(), ['구절을 길게 누른 채 끌어서 고르고, 손을 떼면 아래에 메뉴가 뜹니다.', '하이라이트·밑줄로 표시하고, 메모 아이콘으로 메모를 씁니다.', '쓴 메모는 아래 메뉴 “메모”에 모입니다.']],
  ];
  if (ai) cards.push(['AI 활용', FIG.ai(), ['구절을 고른 뒤 AI와 간단 Q&A, AI로 번역 비교를 누릅니다.', '구절 표시 옆 나침반은 AI로 배경·문맥 살피기입니다.'], 'AI의 답은 참고 자료입니다. 최종 판단은 스스로 내리며 묵상하세요.']);
  let i = 0;
  const draw = () => {
    const [t, fig, lines, note] = cards[i], last = i === cards.length - 1;
    $('#app').innerHTML = `<div class="screen">${bar('처음 안내', 'back')}<div class="body tour">
      <div class="tcard"><div class="hfig big">${fig}</div><h2>${t}</h2>${lines.map(l => `<p>${l}</p>`).join('')}${note ? `<p class="tnote">${note}</p>` : ''}</div>
      <div class="stepdots">${cards.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>
      ${last ? '<p class="lab" style="text-align:center">사용법은 언제든 설정 맨 위에서 다시 볼 수 있습니다.</p>' : ''}
      <div class="row" style="justify-content:center;gap:12px">${i > 0 ? '<button class="btn" id="tp">이전</button>' : '<button class="lab" id="tskip">건너뛰기</button>'}<button class="btn dark" id="tn">${last ? '시작하기' : '다음'}</button></div></div></div>`;
    $('#tn').onclick = () => { if (last) go('#/', true); else { i++; draw(); } };
    if ($('#tp')) $('#tp').onclick = () => { i--; draw(); };
    $('[data-act=back]') && ($('[data-act=back]').onclick = e => { e.stopPropagation(); if (i > 0) { i--; draw(); } else goBack(); });
    if ($('#tskip')) $('#tskip').onclick = () => go('#/', true);
  };
  draw();
}

/* ---------- 사용법: ① 읽기 ② 표시·메모 ③ AI ④ 더 알아두기 (제목을 누르면 펼침) ---------- */
function vHelp() {
  const ai = ST.set.ai !== 'none';
  const ic = (n, cls = '') => `<span class="hic ${cls}">${n === 'cmp' ? compassSVG() : icon(n)}</span>`;
  let k = 0;
  const sec = (t, body, fig = '') => `<section class="hs ${k++ === 0 ? 'open' : ''}"><button class="hh"><span>${t}</span>${fx(false)}</button><div class="hb2">${fig ? `<div class="hfig">${fig}</div>` : ''}<p>${body}</p></div></section>`;
  const tier = t => `<div class="htier">${t}</div>`;
    $('#app').innerHTML = `<div class="screen">${bar('사용법', 'back', { ic: 'manual' })}
   <div class="body help">
    <button class="btn" data-go="#/tour">처음 안내 다시 보기 ›</button>
    ${tier('① 읽기')}
    ${sec('첫 화면', '앱을 열면 [오늘의 말씀]이 켜져 있습니다. [일자별]과 [주제별]을 누르면 각각 최근 읽은 곳의 말씀이 뜨고(메모 · 찾기 · 되새김에서 연 구절도 쪽을 넘기거나 5초 이상 읽으면 두 곳 모두에 기록됩니다), 켜진 단추 안의 “☰ 목차”로 그 목차를 엽니다. 카드 아래 “펼쳐 읽기 ›”를 누르면 책 속에서 이어 읽습니다. 아래 메뉴는 늘 보이고, 그 위 가운데 화살표를 누르거나 위로 밀면 권별 진도가 올라옵니다. 읽기 · 구절 메뉴 · 메모 쓰기 · 메모 읽기 · 되새김 · AI 활용을 처음 쓸 때는 화면 위쪽에 짧은 첫 안내 상자(①~⑥)가 뜹니다. “확인”을 누르면 다음에 앱을 열 때 한 번 더 보이고, “다시 보지 않기”를 누르면 더 뜨지 않습니다. 다시 보려면 사용법 및 설정 › 앱 시작 및 읽기 설정의 “안내 다시 보기”를 누릅니다.', '<div class="hrow"><span class="pastef">일자별</span><span class="pastef">주제별</span></div><div class="hrow"><span class="pastef on" style="flex:1;text-align:center">오늘의 말씀</span></div>')}
    ${sec('쪽 넘기기 · 다음 날', '화면 오른쪽 끝을 누르거나 왼쪽으로 밀면 다음 쪽, 왼쪽 끝을 누르거나 오른쪽으로 밀면 앞쪽입니다. 마지막 쪽에서 한 번 더 넘기면 다음 날로 갑니다. 그날 끝의 “‹ 이전 날 · 다음 날 ›” 단추나 위쪽 날짜 양옆의 ‹ ›로도 앞뒤 날로 갈 수 있고, 권의 처음과 끝에서는 앞 권·다음 권으로 이어집니다. 주제별로 읽을 때는 “이전 말씀 · 다음 말씀”과 위쪽 주제 양옆의 ‹ ›로 같은 차례의 앞뒤 말씀으로 가고, 말씀 끝 오른쪽 아래 “일자별로 읽기”를 누르면 그날을 일자별로 봅니다. 그날 끝에 “읽기 완료” 단추가 있습니다.', FIG.read)}
    ${sec('읽기 메뉴 (화면 가운데)', `책 속에서 화면 가운데를 짧게 톡 누르면 메뉴가 뜹니다. 읽는 방식 · 글자 크기 · 글꼴 · 간격 · 배경색 아이콘 가운데 하나를 누르면 그 설정만 펼쳐집니다. 목차는 그날 본문 끝(읽기 완료 아래)에 있습니다. 날짜·메뉴 같은 화면 글씨는 사용법 및 설정 › 읽기·표시 설정의 “화면 글자 크기”에서 바꿉니다.`, '<div class="hrow"><span class="pastef">읽는 방식</span><span class="pastef on">가가</span><span class="pastef">글꼴</span><span class="pastef">간격</span><span class="pastef">배경색</span></div><div class="hrow"><span class="pastef">가 −</span><b>20</b><span class="pastef">가 +</span></div>')}
    ${sec('뒤로 가기 · 아래 메뉴', `왼쪽 위 ${ic('back')}와 휴대폰 뒤로 가기는 바로 앞 화면으로 돌아갑니다. 첫 화면에서는 두 번 눌러야 앱이 닫힙니다. 아래 메뉴는 어느 화면에서나 ${ic('home')} 홈 · ${ic('memos')} 메모 · ${ic('bmk')} 되새김 · ${ic('search')} 찾기 · ${ic('gearbook')} 사용법 및 설정, 다섯 칸이 같은 자리에 있고, 지금 있는 화면의 아이콘은 진하게 보입니다. 정렬은 메모·되새김 화면 오른쪽 위 ${ic('sort')} 아이콘입니다. 책 속과 메모 화면에는 아래 메뉴가 없습니다. 책 속에서는 맨 위 [제n권 일자별 읽기]나 [제n권 주제별 읽기]를 누르면 그 홈으로, 집 아이콘을 누르면 홈으로 갑니다.`)}
    ${tier('② 표시 · 메모')}
    ${sec('구절 고르기 · 표시', `구절을 길게 누르면 그 낱말이 골라지고, 손을 떼지 않고 그대로 끌면 원하는 데까지 넓어집니다. 손을 떼면 아래에 메뉴가 뜹니다. 휴대폰의 복사·검색 메뉴는 뜨지 않습니다. 한 절 전체는 메뉴 오른쪽 위 [구절 전체]로 고릅니다. 다시 고르려면 다시 길게 누르면 됩니다. 윗줄은 ${ic('hl')} 하이라이트, <b>U</b> 밑줄, <b>B</b> 진하게, ${ic('er')} 삭제, 아랫줄은 ${ic('memo')} 메모, ${ic('copy')} 복사, ${ic('share')} 공유입니다. 쪽 넘기기에서 쪽 끝까지 고르면 오른쪽 위에 “이어서 선택하기 ›”가 뜹니다. 누르면 고른 부분은 그대로 두고 다음 쪽으로 넘어가며, 그 쪽에서 끝을 누르거나 누른 채 끌면 두 쪽에 걸쳐 이어 고릅니다(메모 읽기의 쪽 넘기기도 같음). 서식은 눌러도 메뉴가 닫히지 않아 연달아 고를 수 있습니다. 일자별에서 하든 주제별에서 하든 같은 자리에 남습니다.`, FIG.mark())}
    ${sec('메모 처음 쓰기', `① 구절을 길게 누른 채 끌어 고르고 구절 메뉴의 ${ic('memo')} 메모를 누르거나, 아래 메뉴 ${ic('memos')} 메모에서 “새 메모”를 누릅니다(구절에서 시작하면 그 구절이 대표 구절로 이어집니다). ② 맨 위 칸에 제목을 쓰고, “분류 … 선택 ›”을 눌러 분류를 고릅니다. ③ 본문을 누르면 키보드가 뜹니다. 키보드 바로 위 도구 줄의 실행 취소 · 하이라이트 · 진하게 · 밑줄을 쓰고, 더 필요하면 ⋯를 눌러 글꼴 · 단계(제목/본문) · 정렬 · 목록 · 인용 · 그림 등을 고릅니다. ④ “구절 … 연결 ›”을 눌러 대표 구절과 관련 구절을 잇습니다. ⑤ AI 답을 붙여 넣으면 “요약”과 “상세”를 알아보고 무엇을 넣을지 묻고, 항목을 접어 둡니다. ⑥ 오른쪽 위 ${ic('check')}로 저장합니다. ⑦ 저장한 메모는 메모 목록의 분류 안에 있고, 읽다가 화면 가운데를 누르면 수정 · 복사 · 공유 · 다운로드(텍스트/Word)를 할 수 있습니다.`)}

    ${sec('메모', `아래 메뉴 “메모”에서 분류별로 보고 “새 메모”로 씁니다. 구절 메뉴의 ${ic('memo')} 메모로 쓰면 그 구절에 걸리고, 구절 끝에 ${ic('note')} 메모 표시(연필 없는 접힌 종이)가 붙고, 누르면 그 메모가 열립니다. 쓰기 화면은 위에 제목과 분류 줄, 아래(키보드 바로 위)에 도구 한 줄이 있습니다. 도구 줄은 실행 취소 · 하이라이트 · 진하게 · 밑줄 · ⋯ 이고, 지금 적용된 서식은 진하게 표시됩니다. ⋯를 누르면 패널이 열립니다. 글자 줄은 글꼴 · 글자색 · 서식 제거, 문단 줄은 단계 · 정렬 · 문단 모양 · 간격 · 잘림 허용, 넣기 줄은 목록 · 인용 · 구분선 · 그림, 편집 줄은 잘라내기 · 복사 · 붙여넣기 · 모두 선택 · 다시 실행입니다. 작은 창은 누른 아이콘 가까이 뜨고, 지금 값에는 ✓가 붙습니다. 단계는 제목 1 · 제목 2 · 제목 3 · 본문 1 · 본문 2(각주용 작은 글)이고 문단 단위로 바뀝니다. 문단 모양에서는 첫 줄과 문단 전체를 따로, ◀ ▶를 누를 때마다 한 글자 폭씩 움직입니다(문단 전체는 화면 폭의 절반까지). 간격은 메모 읽기의 줄 간격 · 여백과 같은 값이라 함께 바뀝니다. 잘림 허용은 한글 단어가 줄 끝에서 잘려도 되는지를 메모마다 따로 정하고, 쓰기 화면에 바로 보입니다. 붙여넣기 단추는 휴대폰에 따라 처음 한 번 클립보드 권한을 물을 수 있고, 안 되면 본문을 길게 눌러 붙여 넣으면 됩니다. 인용은 커서가 있는 문단을 인용 칸으로 만들고, 한 번 더 누르면 풀립니다. 제목 칸 오른쪽 ${ic('eye')} 미리보기를 누르면 완성된 모습이 보입니다. 접을 부분을 드래그해 고르고 위의 “접기”를 누르면 고른 부분의 첫 줄이 제목이 되고 나머지가 그 아래에 접힙니다. “접기 해제”는 고른 곳의 접기를 풀어 원래 글로 돌려놓습니다. 접기 제목은 원래 단계(대제목 · 소제목 · 본문) 모양과 진하게 · 하이라이트 같은 서식을 그대로 유지하고, 접기를 풀면 원래 단계로 돌아갑니다. 저장은 오른쪽 위 ${ic('check')}입니다. 불러온 묵상&연구 메모도 ${ic('pen')} 수정으로 고칠 수 있고, 고친 내용은 이 휴대폰에 따로 보관됩니다. 저장된 메모에서 글을 끌어 고르면 서식 메뉴가 뜨고, 고른 글에 부분 메모도 붙일 수 있습니다. 메모에 표나 그림을 넣은 경우, 표는 줄마다 접기 상자로 바뀌어 첫 칸이 제목이 되고 나머지 칸은 펼치면 보이며, 그림은 누르면 크게 보이며 두 손가락으로 확대할 수 있습니다. 크게 본 사진은 오른쪽 위 “공유”와 “다운로드”로 보내거나 휴대폰에 저장할 수 있습니다. 표나 글을 사진으로만 담았던 묵상&연구 메모는 글로 옮겨 항목마다 접어 두었고(폰 한 화면이 넘는 경우), “원본 보기”를 누르면 원래 사진을 그대로 볼 수 있습니다. AI 답에 “요약”과 “상세”가 있으면 무엇을 넣을지 묻고 자동으로 접어 둡니다. 붙여 넣을 때 문단 사이 빈 줄은 저절로 정리됩니다. 번호로 시작하는 짧은 한 줄은 제목이 되는데, “1.” 안에 “①”이 있으면 1.은 제목 2, ①은 제목 3처럼 번호 종류가 나온 순서대로 단계가 정해지고 앞뒤가 알맞게 띄워집니다. “- ”, “• ”로 시작하는 줄이나 문장으로 된 번호 항목은 둘째 줄이 기호 뒤에 맞춰 들어가는 내어쓰기 목록이 됩니다. AI 답에 남은 마크다운 표시도 바뀝니다: 줄 맨 앞 ###은 제목, **글자**는 진하게. 이미 쓴 글은 ⋯ › 문단의 “서식 정리”(빈 줄 삭제 · 서식 정리)에서 — 「· 인내」처럼 짧은 기호 줄 아래의 예시 줄은 한 단계 들여 쓰입니다 — “지금 정리하기”로 정리하고, 같은 곳에서 자동 정리를 끄거나 켭니다. 메모를 저장하면 그 메모 화면에 머물고, 구절을 읽다가 쓴 메모는 왼쪽 위 ‹나 뒤로 가기로 읽던 자리로 돌아갑니다. 구절을 골라 메모를 쓰면 그 구절은 본문이 아니라 위쪽 대표 구절 상자에 들어가고, 일부만 고른 경우 그 부분이 진하게 보입니다. 쓰는 동안 키보드가 올라오면 대표 구절 상자는 두 줄로 줄고(누르면 전체), 키보드를 닫으면 다시 모두 보입니다. 저장된 메모의 접기는 상자를 누르면 그 상자 안에 내용이 펼쳐지고, 오른쪽 ⌄ ⌃ 아이콘으로 펼침·접힘이 보입니다. 접기가 여럿인 메모는 본문 위 오른쪽 아이콘으로 모두 펼치거나 모두 접습니다. 메모를 읽다 화면 가운데(가로 3분의 1)를 짧게 톡 누르면 아래 메뉴의 “읽는 방식”에서 스크롤과 쪽 넘기기를 고를 수 있고(본문 읽기와 따로 기억합니다), 쪽 넘기기에서는 양 끝을 누르거나 밀어 넘깁니다. 쓰기 화면의 “분류 … 선택 ›” 줄을 누르면 분류를 선택합니다. 안이 빈 접기는 저장할 때 지워집니다. 저장된 메모의 ${ic('pen')} 수정 · ${ic('x')} 삭제로 고치거나 지웁니다. 메모를 읽다 화면 가운데를 누르면 아래 메뉴 맨 위에 수정(${ic('pen')}) · 복사(${ic('copy')}) · 공유(${ic('share')}) · 다운로드(${ic('down')}) 아이콘이 있습니다. 복사는 클립보드에 복사, 공유는 휴대폰 공유창 열기, 다운로드는 파일 만들기입니다. 공유와 다운로드는 텍스트와 Word(.docx) 가운데 고릅니다. Word 파일에는 제목 단계, 진하게 · 밑줄 · 하이라이트 · 글자색, 들여쓰기, 목록, 인용, 표, 그림이 최대한 그대로 담기고, 접어 둔 부분은 펼친 상태로 들어갑니다. 공유창이 열리지 않는 화면에서는 텍스트는 복사할지, Word는 내려받을지 묻습니다. 저장된 메모에서 글을 끌어 고른 뒤 공유를 누르면 고른 부분만 텍스트나 Word로 보낼 수 있습니다. 같은 메뉴의 간격에서 줄 간격과 좌우 여백을 고르면 메모에도 바로 반영됩니다. 본문을 누르면 바로 키보드가 뜹니다. 분류 줄 오른쪽 “입력 중” 단추를 누르면 키보드가 닫히고 “입력 끔”이 되어, 본문을 눌러도 키보드 없이 글을 고르고 서식만 바꿀 수 있습니다. 다시 누르면 입력이 켜집니다. 들여쓴 문단의 맨 앞에서 지우기를 한 번 누르면 첫 줄 들여쓰기만 없어지고, 한 번 더 누르면 앞 문단과 합쳐집니다(다시 들여쓰려면 ⋯ › 문단 모양의 첫 줄 ▶). 문단 전체를 띄운 곳은 왼쪽 여백으로만 보이고, 왼쪽 선은 인용에만 생깁니다. 쓰기 화면의 “구절 … 연결 ›” 줄을 누르면 구절 연결 창이 열립니다. “창 7:19”, “요 3:16~18”처럼 입력하거나 책 → 장 → 절을 눌러 연결하고, 처음 연결한 구절이 ${ic('flag')} 대표 구절, 나머지는 ${ic('link')} 관련 구절이 됩니다. 관련 구절은 접혀 있어 개수와 앞의 두 구절만 보이고, 펼치면 구절을 눌러 대표 구절로 바꾸거나 ✕로 뺄 수 있습니다. “본문 속 구절 찾기”는 써 둔 글에서 구절 표기를 찾아 고르게 하고, AI 답을 붙여 넣으면 글 속 구절을 후보로 찾아 아래에 알려 줍니다(누르면 확인 후 연결). 앱에 없는 구절은 다른 구절에 잇지 않고 외부 참조로 권·장·절만 보관합니다. 외부 참조는 회색으로 보이고, 누르면 ${ic('copy')} 구절 위치 복사와 ${ic('websearch')} 구글에서 보기(“개역개정 4판”을 붙여 찾음)가 뜹니다. 구글 화면의 AI 요약 본문은 틀릴 때도 있으니 한 번 확인하는 것이 좋습니다. 메모 머리의 대표 구절 줄(오른쪽 ›)과 관련 구절을 누르면 그 구절이 있는 쪽으로 가고, 위의 “메모로 돌아가기 ›”로 돌아옵니다. 본문으로 가면 위쪽이 메모 띠 하나로 바뀝니다. 맨 위 줄은 ‹와 메모 제목(누르면 메모로 돌아감), 그 아래는 관련 구절 칩(지금 보는 구절은 진하게), 칩 아래 오른쪽 작은 글씨는 지금 본문의 권과 날짜입니다. 띠 안의 칩을 누르면 그 구절로 바로 옮겨 가고, ‹ 한 번으로 메모에 돌아옵니다. 메모 화면에는 아래 메뉴가 없고, 위 왼쪽 ‹는 들어온 곳(본문에서 왔다면 그 본문)으로, 제목 옆 “| 목차”는 메모 목록으로 갑니다. 메모 목록 오른쪽 위 정렬 아이콘으로 구절 순서 · 최신 순을 고르고, 목록 맨 아래 “최근 읽은 곳”을 누르면 마지막으로 읽던 메모의 그 자리로 이어 읽습니다.`, `<div class="hrow"><span>${ic('flag')}<b>대표 구절 · 요 3:16</b></span><span>›</span></div><div class="hrow"><span>${ic('link')}관련 구절 5</span><span class="pastef">롬 5:8</span><span class="pastef">요일 4:10</span><span>외 3 ⌄</span></div><div class="hrow"><span class="pastef" style="color:#8a8f96">욥 38:4</span><span>${ic('copy')}</span><span>${ic('websearch')}</span></div>`)}
    ${sec('되새김 · 찾기', `${ic('bmk')} 되새김에는 하이라이트 · 밑줄 · 진하게로 표시한 말씀이 모두 모입니다(목록에서는 표시 서식 없이 보통 글자로 보이고, 누르면 그 자리로 갑니다). 맨 위에서 전체 · 권별 · 주제별 범위를 고릅니다. 권별은 제1·2·3권, 주제별은 일곱 주제가 펼쳐지고, 주제를 고르면 목록이 접혀 고른 주제만 남습니다(다시 누르면 펼침). 오른쪽 위 ${ic('sort')} 정렬에서 성경 순서 · 책 순서 · 최신 순을 고릅니다. 아래 메뉴의 ${ic('search')} 찾기에서 구절(예: 요 3:16, 시편 51편, 시 51:3)이나 낱말을 찾고, 범위를 전체 · 본문 · 메모 중에서 고릅니다. 결과는 본문과 메모로 나뉘어 보입니다. 구절 결과를 누르면 그날의 첫 쪽이 아니라 그 구절이 있는 쪽이 바로 열립니다.`, '<div class="hrow"><span class="pastef on">전체</span><span class="pastef">본문</span><span class="pastef">메모</span></div>')}
    ${ai ? tier('③ AI 활용') + sec('AI 활용 아이콘 세 가지', `구절을 고른 뒤 ${ic('ask')} AI와 간단 Q&A, ${ic('gem')} AI로 번역 비교를 누릅니다. 구절 표시 옆 ${ic('cmp')} 나침반은 AI로 배경·문맥 살피기입니다. 누르면 잠시 “붙여넣으세요” 안내가 뜬 뒤 연결한 AI 창이 열립니다. 구절과 요청은 이미 복사되어 있으니, Claude·Gemini는 입력칸을 길게 눌러 붙여넣기 한 뒤 보내면 됩니다. ChatGPT는 입력칸에 채워진 채 열리니 보내기만 누르면 됩니다. 본문 아래 펼친 개역한글 줄도 길게 눌러 고르면 AI에게 물을 수 있습니다. 최종 판단은 스스로 내리며 묵상하세요.`, FIG.ai()) + sec('AI 지침', '사용법 및 설정 › AI 활용에서 세 지침을 “AI에 저장”해 두어야 AI가 짧은 요청만으로 지침대로 답합니다. 지침은 “전문 보기”로 읽고 “수정”으로 바꿀 수 있습니다. 저장한 지침은 단추가 “✓ 저장 완료”로 바뀌고, 다시 누르면 새로 저장합니다. 붙여 넣을 때 AI가 “외부 지시문일 수 있다”는 안내를 띄울 수 있는데, 이 앱의 성경 읽기 지침이니 읽어 보고 보내시면 됩니다. 연결할 AI를 바꾸면 새 AI에 지침을 다시 저장해 주세요. 연결할 AI를 “매번 선택”으로 두면 AI를 쓸 때마다 고르는 창이 뜨고, 그 창에서 기본 AI로 지정할 수도 있습니다(해제는 설정에서 “매번 선택”). 앱이 지침을 새로 고치면 카드에 “지침이 바뀌었습니다 · 다시 저장해 주세요”가 뜹니다. 내가 수정한 지침은 앱이 바뀌어도 그대로 남습니다. 전문 보기에서는 제목·인용·목록이 모양대로 보이고, AI에 보내는 글은 원문 그대로입니다.') : ''}
    ${tier('더 알아두기')}
    ${sec('다른 번역 보기', `구절 표시 옆 ${ic('dual', 'on')}를 누르면 그 본문 아래에만 번역 줄이 나타납니다. 개역한글(⌄)은 앱 안에서 각 구절 아래에 바로 보이고, ↗는 YouVersion(성경 앱)에서 그 본문을 엽니다. ESV · 새번역 · AMP(Amplified Bible, 괄호 속 풀이로 낱말의 뜻을 넓혀 보여 주는 영어 번역)를 열 수 있습니다. 펼친 개역한글 줄을 길게 눌러 고르면 AI와 간단 Q&A · AI로 번역 비교 · 복사 · 메모 메뉴가 뜹니다.`, `<div class="hrow ph"><b>창세기 6:5~7</b><span>${ai ? ic('cmp') : ''}${ic('dual', 'on')}</span></div><div class="hrow dvl"><span>개역한글 ⌄</span><span>·</span><span>ESV ↗</span><span>|</span><span>새번역 ↗</span><span>·</span><span>NIV ↗</span></div>`)}
    ${sec('더 깊고 넓게 읽기', '어떤 날은 읽기 완료 아래에 “더 깊고 넓게 읽기” 칸이 있습니다. 누르면 그날 말씀과 이어지는 긴 본문이 펼쳐집니다. 읽기 완료와는 따로입니다. 일자별·주제별 목차 맨 아래 “더 깊고 넓게 읽기 (n)”를 누르면 세 권에 들어 있는 것과 내가 넣은 구절이 모두 모여 보이고, 누르면 그 자리로 갑니다. 그 아래 “＋ 더 깊고 넓게 읽기에 구절 추가”로 자주 묵상할 구절을 직접 넣을 수 있습니다. 구절 위치(예: 룻 1:16~18)를 적고 성경 앱 등에서 복사한 본문을 붙여 넣으면 되고, “16 … 17 …”처럼 절 번호가 있으면 절마다 나뉩니다. 내가 넣은 구절은 “내가 넣은 구절” 표시가 붙고, 펼친 본문 끝의 “수정 · 삭제”로 고칩니다. 이 휴대폰에만 저장되고 백업 파일에 함께 들어가며, 표시 · 메모 · 구절 연결도 앱에 있던 본문과 똑같이 됩니다. 메모에 외부 참조로 보관해 둔 구절을 넣으면 그 메모와 저절로 이어집니다. 나중에 같은 구절이 앱 업데이트로 들어오면 내 구절은 지우지 않고 “앱에 이미 들어 있는 것”으로 알려 주고, 메모 연결은 앱 본문 쪽으로 옮깁니다.', `<div class="hrow deepf"><span>더 깊고 넓게 읽기 · 창 7</span><span>⌄</span></div>`)}
    ${sec('매일 알림 · 백업', `사용법 및 설정 › 매일 알림에서 캘린더에 "${NOTIFY_TITLE}" 반복 일정을 넣습니다. 알림의 링크를 누르면 그날 말씀으로 바로 갑니다. 기록은 이 휴대폰 안에만 있으니 사용법 및 설정 › 메모·기록에서 백업 파일을 내보내 보관해 두세요.`)}
    ${sec('구글 검색 막대가 메뉴를 가릴 때', '구절을 고를 때 화면 아래에 구글 검색 막대(“탭하여 검색”)가 먼저 뜨면, 크롬에서 그 기능을 끄면 됩니다. 크롬 버전에 따라 위치가 조금 다르고, Google 서비스에 없으면 “개인정보 보호 및 보안” 아래쪽에 있습니다.', `<div class="hrow path">크롬 ⋮ › 설정 › Google 서비스 › <b>탭하여 검색</b> 끄기</div>`)}
   </div></div>`;
  const sync = () => $$('.help .hs').forEach(x => { const o = x.classList.contains('open'); $('.fx', x).innerHTML = icon(o ? 'collapse' : 'expand'); });
  $$('.help .hh').forEach(b => b.onclick = () => { b.parentElement.classList.toggle('open'); sync(); });
  sync();
}

boot();

/* ---------- Word(.docx) 내보내기: 외부 라이브러리 없이 앱 안에서 만듦 (0.9.30) ---------- */
const DOCX = (() => {
  const enc = new TextEncoder();
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = u => { let c = 0xFFFFFFFF; for (let i = 0; i < u.length; i++) c = CRC[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  function zip(files) { // [{name, data:Uint8Array}] → 압축 없이 묶기(stored)
    const parts = [], cen = []; let off = 0;
    const u16 = v => [v & 255, (v >>> 8) & 255], u32 = v => [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255];
    for (const f of files) {
      const nm = enc.encode(f.name), d = f.data, c = crc32(d);
      const lh = new Uint8Array([...u32(0x04034b50), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(c), ...u32(d.length), ...u32(d.length), ...u16(nm.length), ...u16(0)]);
      parts.push(lh, nm, d);
      cen.push(new Uint8Array([...u32(0x02014b50), ...u16(20), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(c), ...u32(d.length), ...u32(d.length), ...u16(nm.length), ...u16(0), ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(off)]), nm);
      off += lh.length + nm.length + d.length;
    }
    const csz = cen.reduce((s, x) => s + x.length, 0);
    const end = new Uint8Array([...u32(0x06054b50), ...u16(0), ...u16(0), ...u16(files.length), ...u16(files.length), ...u32(csz), ...u32(off), ...u16(0)]);
    return new Blob([...parts, ...cen, end], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
  }
  const X = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
  const TW = px => Math.round(px * 15); // 1px = 15twip
  const hex = c => { const m = String(c).match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,\s/]+([\d.]+))?/); if (!m) return null; if (m[4] != null && +m[4] < .15) return null; return [m[1], m[2], m[3]].map(v => (+v).toString(16).padStart(2, '0')).join('').toUpperCase(); };
  const SKIP = el => el.matches && el.matches('.fx,button,svg,script,style,.pclose,#fall,.mpband,.mpmask,[hidden]');
  const BLOCK = /^(P|H[1-6]|LI|BLOCKQUOTE|UL|OL|DIV|TABLE|HR|FIGURE|FIGCAPTION|SECTION|PRE|DETAILS|SUMMARY|IMG)$/;
  async function build(title, sub, src, opts = {}) {
    // 화면 밖에 메모 본문 모양 그대로 펼쳐 놓고(접기는 모두 편 상태) 계산된 서식을 읽음
    const host = document.createElement('div'); host.className = 'mbody'; host.style.cssText = 'position:absolute;left:-10000px;top:0;width:640px;visibility:hidden';
    if (typeof src === 'string') host.innerHTML = src; else host.appendChild(src);
    document.body.appendChild(host);
    const base = getComputedStyle(host), baseColor = hex(base.color), basePx = parseFloat(base.fontSize) || 16;
    const media = [], body = [];
    const LV = { H1: 'Title', H2: 'Heading1', H3: 'Heading2', H4: 'Heading3', H5: 'Heading3', H6: 'Heading3' };
    const runs = (node, out, st) => {
      for (const n of node.childNodes) {
        if (n.nodeType === 3) { const t = n.nodeValue.replace(/\s+/g, ' '); if (t) out.push({ t, st }); continue; }
        if (n.nodeType !== 1 || SKIP(n)) continue;
        if (n.tagName === 'BR') { out.push({ br: 1 }); continue; }
        if (n.tagName === 'IMG') { out.push({ img: n }); continue; }
        const cs = getComputedStyle(n), s2 = Object.assign({}, st);
        if (+cs.fontWeight >= 600) s2.b = 1;
        if (cs.fontStyle === 'italic') s2.i = 1;
        if (/underline/.test(cs.textDecorationLine)) s2.u = 1;
        if (/line-through/.test(cs.textDecorationLine)) s2.s = 1;
        const bg = hex(cs.backgroundColor); if (bg && bg !== 'FFFFFF' && cs.display.startsWith('inline')) s2.bg = bg;
        const col = hex(cs.color); if (col && col !== baseColor) s2.c = col;
        if (n.tagName === 'SUP') s2.sup = 1;
        if (cs.display.startsWith('inline') || !BLOCK.test(n.tagName)) runs(n, out, s2); else runs(n, out, s2);
      }
    };
    const rXML = async r => {
      if (r.br) return '<w:r><w:br/></w:r>';
      if (r.img) return await imgXML(r.img);
      const s = r.st || {}, pr = (s.b ? '<w:b/><w:bCs/>' : '') + (s.i ? '<w:i/>' : '') + (s.s ? '<w:strike/>' : '') + (s.u ? '<w:u w:val="single"/>' : '') + (s.c ? `<w:color w:val="${s.c}"/>` : '') + (s.sz ? `<w:sz w:val="${s.sz}"/><w:szCs w:val="${s.sz}"/>` : '') + (s.bg ? `<w:shd w:val="clear" w:color="auto" w:fill="${s.bg}"/>` : '') + (s.sup ? '<w:vertAlign w:val="superscript"/>' : '');
      return `<w:r>${pr ? `<w:rPr>${pr}</w:rPr>` : ''}<w:t xml:space="preserve">${X(r.t)}</w:t></w:r>`;
    };
    async function imgXML(img) {
      try {
        const im = new Image(); im.src = img.currentSrc || img.src; await im.decode();
        const w0 = im.naturalWidth, h0 = im.naturalHeight; if (!w0 || !h0) return '';
        const cv = document.createElement('canvas'), sc = Math.min(1, 1400 / w0); cv.width = Math.round(w0 * sc); cv.height = Math.round(h0 * sc);
        const cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height); cx.drawImage(im, 0, 0, cv.width, cv.height);
        const b = await new Promise(r => cv.toBlob(r, 'image/jpeg', .85)); const data = new Uint8Array(await b.arrayBuffer());
        const k = media.length + 1, id = 'rIdImg' + k; media.push({ name: `word/media/img${k}.jpg`, data, id });
        const maxW = 6.0 * 914400, wE = Math.min(maxW, Math.round(w0 * 9525)), hE = Math.round(wE * h0 / w0);
        return `<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${wE}" cy="${hE}"/><wp:docPr id="${k}" name="그림 ${k}"/><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="${k}" name="img${k}.jpg"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="${id}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${wE}" cy="${hE}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;
      } catch (e) { return '<w:r><w:t>[그림]</w:t></w:r>'; }
    }
    const pXML = async (el, rs, ctx, extra = {}) => {
      if (!rs.some(r => r.img || r.br || (r.t && r.t.trim())) && !extra.keepEmpty) return '';
      while (rs.length && rs[0].t != null && !rs[0].t.trim()) rs.shift();
      if (rs.length && rs[0].t) rs[0] = Object.assign({}, rs[0], { t: rs[0].t.replace(/^\s+/, '') });
      const cs = el ? getComputedStyle(el) : null;
      const al = cs ? ({ justify: 'both', center: 'center', right: 'right', end: 'right' })[cs.textAlign] : null;
      let left = ctx.ind || 0, first = 0;
      if (cs && !extra.style) { left += (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.marginLeft) || 0); first = parseFloat(cs.textIndent) || 0; }
      if (extra.hang) first = -extra.hang;
      const ind = left || first ? `<w:ind w:left="${TW(Math.max(0, left))}"${first > 0 ? ` w:firstLine="${TW(first)}"` : first < 0 ? ` w:hanging="${TW(-first)}"` : ''}/>` : '';
      const bdr = ctx.quote ? '<w:pBdr><w:left w:val="single" w:sz="18" w:space="8" w:color="D9CFBF"/></w:pBdr>' : extra.hr ? '<w:pBdr><w:bottom w:val="single" w:sz="6" w:space="1" w:color="D9D1C4"/></w:pBdr>' : '';
      const small = cs && !extra.style && parseFloat(cs.fontSize) < basePx * .93 ? Math.round(parseFloat(cs.fontSize) * .75 * 2) : 0; // 본문 2(작은 글)
      if (small) rs = rs.map(r => r.t != null ? Object.assign({}, r, { st: Object.assign({ sz: small }, r.st) }) : r);
      const pPr = `<w:pPr>${extra.style ? `<w:pStyle w:val="${extra.style}"/>` : ''}${bdr}${ind}${al && !extra.style ? `<w:jc w:val="${al}"/>` : ''}</w:pPr>`;
      let x = ''; for (const r of rs) x += await rXML(r);
      return `<w:p>${pPr}${x}</w:p>`;
    };
    async function blocks(el, ctx) {
      let out = '', pend = [];
      const flush = async () => { if (pend.length) { const holder = el; const rs = []; for (const n of pend) { if (n.nodeType === 3) { const t = n.nodeValue.replace(/\s+/g, ' '); if (t.trim()) rs.push({ t, st: ctx.st || {} }); } else runs({ childNodes: [n] }, rs, ctx.st || {}); } out += await pXML(holder, rs, ctx); pend = []; } };
      for (const n of [...el.childNodes]) {
        if (n.nodeType === 3) { pend.push(n); continue; }
        if (n.nodeType !== 1 || SKIP(n)) continue;
        const tg = n.tagName, cs = getComputedStyle(n);
        if (!BLOCK.test(tg) && cs.display.startsWith('inline')) { pend.push(n); continue; }
        await flush();
        if (tg === 'IMG') { out += await pXML(null, [{ img: n }], ctx); continue; }
        if (tg === 'HR') { out += await pXML(null, [], ctx, { hr: 1, keepEmpty: 1 }); continue; }
        if (/^H[1-6]$/.test(tg)) {
          const lv = n.classList.contains('fold') ? (n.dataset.lv || 'h3').toUpperCase() : tg;
          const rs = []; runs(n, rs, {});
          out += lv === 'P' ? await pXML(n, rs.map(r => r.t != null ? Object.assign({}, r, { st: Object.assign({ b: 1 }, r.st) }) : r), ctx) : await pXML(n, rs, ctx, { style: LV[lv] || 'Heading2' });
          continue;
        }
        if (tg === 'BLOCKQUOTE') { out += await blocks(n, Object.assign({}, ctx, { quote: 1, ind: (ctx.ind || 0) + 12 })); continue; }
        if (tg === 'UL' || tg === 'OL') {
          let k = +(n.getAttribute('start') || 1);
          for (const li of n.children) { if (li.tagName !== 'LI') continue;
            const mark = tg === 'OL' ? `${li.getAttribute('value') || k}. ` : '• '; k++;
            const rs = [{ t: mark, st: {} }], sub = [];
            for (const c of li.childNodes) { if (c.nodeType === 1 && /^(UL|OL)$/.test(c.tagName)) sub.push(c); else runs({ childNodes: [c] }, rs, {}); }
            out += await pXML(null, rs, Object.assign({}, ctx, { ind: (ctx.ind || 0) + 24 }), { hang: 16 });
            for (const s of sub) out += await blocks({ childNodes: [s] }, Object.assign({}, ctx, { ind: (ctx.ind || 0) + 24 }));
          }
          continue;
        }
        if (tg === 'TABLE') {
          const rows = [...n.querySelectorAll('tr')]; if (!rows.length) continue;
          const cols = Math.max(...rows.map(r => [...r.children].reduce((s, c) => s + (+c.getAttribute('colspan') || 1), 0)));
          const W = 9000, cw = Math.floor(W / cols);
          let t = `<w:tbl><w:tblPr><w:tblW w:w="${W}" w:type="dxa"/><w:tblBorders>${['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(b => `<w:${b} w:val="single" w:sz="4" w:space="0" w:color="BFB6A8"/>`).join('')}</w:tblBorders><w:tblCellMar><w:left w:w="80" w:type="dxa"/><w:right w:w="80" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${Array(cols).fill(`<w:gridCol w:w="${cw}"/>`).join('')}</w:tblGrid>`;
          for (const r of rows) {
            t += '<w:tr>';
            for (const c of r.children) { const sp = +c.getAttribute('colspan') || 1; const bg = hex(getComputedStyle(c).backgroundColor);
              let inner = await blocks(c, { st: c.tagName === 'TH' ? { b: 1 } : {} }); if (!inner) inner = '<w:p/>';
              t += `<w:tc><w:tcPr><w:tcW w:w="${cw * sp}" w:type="dxa"/>${sp > 1 ? `<w:gridSpan w:val="${sp}"/>` : ''}${bg && bg !== 'FFFFFF' ? `<w:shd w:val="clear" w:color="auto" w:fill="${bg}"/>` : ''}</w:tcPr>${inner}</w:tc>`; }
            t += '</w:tr>';
          }
          out += t + '</w:tbl><w:p/>'; continue;
        }
        const hasBlock = [...n.children].some(c => !SKIP(c) && (BLOCK.test(c.tagName) && !getComputedStyle(c).display.startsWith('inline')));
        if (hasBlock) { out += await blocks(n, ctx); continue; }
        const rs = []; runs(n, rs, ctx.st || {}); out += await pXML(n, rs, ctx);
      }
      await flush();
      return out;
    }
    let xml = '';
    try {
      xml += await pXML(null, [{ t: title || '메모', st: {} }], {}, { style: 'Title' });
      if (sub) xml += `<w:p><w:pPr><w:pStyle w:val="Sub"/></w:pPr><w:r><w:t xml:space="preserve">${X(sub)}</w:t></w:r></w:p>`;
      xml += await blocks(host, {});
    } finally { host.remove(); }
    const W_NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"';
    const doc = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ${W_NS}><w:body>${xml}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1300" w:bottom="1440" w:left="1300" w:header="720" w:footer="720" w:gutter="0"/></w:sectPr></w:body></w:document>`;
    const F = '<w:rFonts w:ascii="Malgun Gothic" w:hAnsi="Malgun Gothic" w:eastAsia="맑은 고딕" w:cs="Malgun Gothic"/>';
    const sty = (id, name, sz, extra = '', col = '1F2B45') => `<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${name}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="${sz > 30 ? 0 : 280}" w:after="120"/>${extra}</w:pPr><w:rPr><w:b/><w:bCs/><w:color w:val="${col}"/><w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/></w:rPr></w:style>`;
    const styles = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr>${F}<w:sz w:val="22"/><w:szCs w:val="22"/><w:lang w:val="ko-KR" w:eastAsia="ko-KR"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="300" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>
<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>${sty('Title', 'Title', 36, '<w:spacing w:after="80"/>')}${sty('Heading1', 'heading 1', 30, '<w:outlineLvl w:val="0"/>')}${sty('Heading2', 'heading 2', 26, '<w:outlineLvl w:val="1"/>')}${sty('Heading3', 'heading 3', 23, '<w:outlineLvl w:val="2"/>', '7A4E2D')}<w:style w:type="paragraph" w:styleId="Sub"><w:name w:val="Subtitle"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:after="240"/></w:pPr><w:rPr><w:color w:val="6B7480"/><w:sz w:val="18"/></w:rPr></w:style></w:styles>`;
    const files = [
      { name: '[Content_Types].xml', data: enc.encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="jpg" ContentType="image/jpeg"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>') },
      { name: '_rels/.rels', data: enc.encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>') },
      { name: 'word/_rels/document.xml.rels', data: enc.encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rIdSt" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>${media.map(m => `<Relationship Id="${m.id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="${m.name.replace('word/', '')}"/>`).join('')}</Relationships>`) },
      { name: 'word/document.xml', data: enc.encode(doc) },
      { name: 'word/styles.xml', data: enc.encode(styles) },
      ...media.map(m => ({ name: m.name, data: m.data })),
    ];
    return zip(files);
  }
  return { build };
})();
const fileName = (t, ext) => `${String(t || '메모').replace(/[\\/:*?"<>|]/g, '').trim().slice(0, 40) || '메모'}.${ext}`;
function saveBlob(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000); }
// 공유·다운로드 고르기: 텍스트(.txt) / Word(.docx)
function memoOut(kind, m, getText, getSrc) {
  const mo = $('#modal'), isShare = kind === 'share';
  mo.innerHTML = `<div class="card outpick"><b>${isShare ? '공유' : '다운로드'}</b><div class="lab">어떤 형식으로 ${isShare ? '보낼까요' : '내려받을까요'}?</div>
    <div class="aipk"><button class="btn" data-of="txt">${icon('note')}텍스트</button><button class="btn" data-of="docx">${icon('memo')}Word(.docx)</button></div><button class="btn" id="ofx">취소</button></div>`;
  mo.hidden = false; $('#ofx').onclick = () => { mo.hidden = true; };
  $$('[data-of]', mo).forEach(b => b.onclick = async () => {
    const f = b.dataset.of; mo.hidden = true;
    if (f === 'txt') {
      if (isShare) { share(getText()); return; }
      saveBlob(new Blob([getText()], { type: 'text/plain;charset=utf-8' }), fileName(m.title, 'txt')); toast('글 파일(.txt)로 내려받았습니다'); return;
    }
    toast('Word 파일을 만드는 중…', 1500);
    let blob; try { const [s, sub] = getSrc(); blob = await DOCX.build(m.title || '메모', sub, s); } catch (e) { console.error(e); toast('Word 파일을 만들지 못했습니다'); return; }
    const name = fileName(m.title, 'docx');
    if (isShare) {
      const file = new File([blob], name, { type: blob.type });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: m.title || '메모' }); } catch (e) { } return; }
      const c = $('#modal'); c.innerHTML = `<div class="card"><b>파일 공유를 열 수 없습니다</b><div class="lab" style="text-align:center">이 화면에서는 Word 파일을 공유창으로 보낼 수 없습니다. 내려받은 뒤 파일 앱에서 보낼 수 있습니다.</div><div class="row" style="justify-content:center"><button class="btn" id="sfc">닫기</button><button class="btn dark" id="sfd">내려받기</button></div></div>`;
      c.hidden = false; $('#sfc').onclick = () => { c.hidden = true; }; $('#sfd').onclick = () => { c.hidden = true; saveBlob(blob, name); toast('Word 파일(.docx)로 내려받았습니다'); };
      return;
    }
    saveBlob(blob, name); toast('Word 파일(.docx)로 내려받았습니다');
  });
}

/* ---------- 처음 쓰는 사람 안내: 기능별 첫 안내 상자 ①~⑥ (0.9.30) ---------- */
const TIPS = {
  g1: ['① 읽기', ['화면 양 끝을 누르거나 밀면 쪽을 넘깁니다.', '가운데를 톡 누르면 읽기 메뉴(읽는 방식·글자 크기·글꼴·간격·배경색)가 뜹니다.', '구절을 길게 누른 채 끌면 구절 메뉴가 뜹니다.']],
  g2: ['② 구절 메뉴', ['고른 구절에 하이라이트·밑줄·진하게로 표시하면 되새김에 모입니다.', '메모 아이콘으로 이 구절에 메모를 씁니다.', 'AI 아이콘으로 번역 비교·Q&A·배경·문맥을 물을 수 있습니다.']],
  g3: ['③ 메모 쓰기', ['본문을 누르면 키보드가 뜨고, 키보드 바로 위 도구 줄(실행 취소·하이라이트·진하게·밑줄·⋯)로 서식을 바꿉니다.', '“구절 … 연결 ›”로 대표 구절·관련 구절을 잇고, “분류 … 선택 ›”으로 분류를 정합니다.', '저장은 오른쪽 위 ✓입니다.']],
  g4: ['④ 메모 읽기', ['접힌 상자를 누르면 펼쳐집니다.', '화면 가운데를 누르면 수정·복사·공유·다운로드(텍스트/Word) 메뉴가 뜹니다.', '글을 끌어 고르면 서식 메뉴가 뜹니다. 위 ‹는 들어온 곳, “| 목차”는 메모 목록입니다.']],
  g5: ['⑤ 되새김', ['하이라이트·밑줄·진하게로 표시한 말씀이 모입니다.', '맨 위에서 전체·권별·주제별 범위를, 오른쪽 위 아이콘으로 정렬을 고릅니다.', '말씀을 누르면 그 자리로 갑니다.']],
  g6: ['⑥ AI 활용', ['처음 한 번, 사용법 및 설정 › AI 활용에서 세 지침을 “AI에 저장”해 두면 AI가 짧은 요청만으로 지침대로 답합니다.', 'AI의 답은 참고 자료입니다. 최종 판단은 말씀 앞에서 스스로 내리며 묵상하세요.']],
};
const TIP_SEEN = {}; // 이번에 연 동안 이미 보여 준 안내 (닫기만 하면 다음에 앱을 열 때 한 번 더)
function tipHide() { const t = $('#tipbox'); if (t) t.remove(); }
function tipShow(k, opts = {}) {
  if (!TIPS[k] || ST.tips[k] || TIP_SEEN[k] || !ST.set.setupDone) return false; // 안 띄우면 부른 쪽이 그대로 이어 감
  TIP_SEEN[k] = 1; tipHide();
  const [t, lines] = TIPS[k], d = document.createElement('div'); d.id = 'tipbox'; d.className = 'tipbox' + (opts.low ? ' low' : '');
  d.innerHTML = `<div class="tiph"><b>${t}</b><button class="tipx" aria-label="닫기">${icon('x')}</button></div><ul>${lines.map(l => `<li>${l}</li>`).join('')}</ul>
    <div class="tipb"><button class="tipno">다시 보지 않기</button>${opts.goSet ? '<button class="tipgo">지침 저장하러 가기</button>' : ''}<button class="tipok">${opts.done ? '계속' : '확인'}</button></div>`;
  document.body.appendChild(d);
  const end = (forever, to) => { if (forever) { ST.tips[k] = 1; save(); } d.remove(); if (to) { go('#/set'); setTimeout(() => { const a = $('#aisec'); if (a) a.scrollIntoView({ block: 'start' }); }, 300); return; } opts.done && opts.done(); };
  $('.tipx', d).onclick = () => end(false); $('.tipok', d).onclick = () => end(false); $('.tipno', d).onclick = () => end(true);
  if ($('.tipgo', d)) $('.tipgo', d).onclick = () => end(false, 1);
  return true;
}
function tipsReset() { Object.keys(TIPS).forEach(k => { delete ST.tips[k]; delete TIP_SEEN[k]; }); delete ST.tips.read6; save(); }
