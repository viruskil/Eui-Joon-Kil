import {fold, indexPublications} from './profile-index.js';

const messages = {
  ko: {
    title: '주요 연구자', skip: '연구자 목록으로 이동', lab: '국립경국대학교 바이러스학연구실', navigation: '메인 메뉴',
    archive: '논문 색인', trends: '연구 동향', directories: '연구자 목록', featured: '주요 연구자 소개', allAuthors: '국가별 전체 연구자',
    intro: '국가별로 제미니바이러스 연구자를 만나고, 연구 분야와 2020년부터 수록된 논문을 살펴보세요.',
    country: '소속 국가·지역', search: '이름·기관·연구 분야', placeholder: '연구자 이름, 소속기관 또는 연구 분야',
    reset: '검색 초기화', all: '전체 국가·지역', asOf: '논문 검색 기준일', official: '공식 프로필', officialPhoto: '공식 프로필과 사진', sourcePhoto: '사진 출처',
    loading: '자료를 불러오는 중입니다.', noPeople: '검색 조건에 맞는 연구자가 없습니다.',
    profilesError: '연구자 프로필을 불러오지 못했습니다.', papersError: '수록 논문을 불러오지 못했습니다.', retry: '다시 시도',
    emptyPapers: '이 연구자와 연결된 수록 논문이 아직 없습니다.', more: '논문 더 보기', noCount: '수록 논문 확인 중', unavailable: '수록 논문 확인 불가',
    count: (people, countries) => '연구자 ' + people + '명 · ' + countries + '개 국가·지역',
    papers: n => '수록 논문 ' + n + '편', method: '연구자 소개와 논문 집계 기준',
    methodText: '기관이나 연구실이 공개한 프로필로 소속과 연구 분야를 확인합니다. 소개한 연구자는 소속기관 국가별로 표시합니다. 논문은 2020년부터 이 색인에 수록된 자료에서 저자 식별자를 우선 대조합니다. 식별자가 없으면 전체 이름과 해당 저자의 게재 당시 소속국 또는 확인된 공동저자를 함께 확인합니다.'
  },
  en: {
    title: 'Featured researchers', skip: 'Skip to researchers', lab: 'Virology Laboratory, Gyeongkuk National University', navigation: 'Main navigation',
    archive: 'Publication index', trends: 'Research trends', directories: 'Researcher directories', featured: 'Featured profiles', allAuthors: 'All researchers by country',
    intro: 'Explore geminivirus research groups by country, find their research interests and read their publications indexed since 2020.',
    country: 'Affiliation country or region', search: 'Name, institution or research topic', placeholder: 'Researcher name, institution or topic',
    reset: 'Clear filters', all: 'All countries and regions', asOf: 'Publication search through', official: 'Official profile', officialPhoto: 'Official profile and photo', sourcePhoto: 'Photo source',
    loading: 'Loading the directory…', noPeople: 'No researchers match these filters.',
    profilesError: 'Researcher profiles could not be loaded.', papersError: 'Indexed publications could not be loaded.', retry: 'Try again',
    emptyPapers: 'No publications in the index have been linked to this researcher yet.', more: 'Show more publications', noCount: 'Loading publications', unavailable: 'Publications unavailable',
    count: (people, countries) => people + (people === 1 ? ' researcher' : ' researchers') + ' · ' + countries + (countries === 1 ? ' country or region' : ' countries and regions'),
    papers: n => n + (n === 1 ? ' indexed publication' : ' indexed publications'), method: 'About the profiles and publication lists',
    methodText: 'Institutional and laboratory profiles document research interests and affiliations. Profiles are grouped by the country of the listed institution. Publications come from this index since 2020. We first match author identifiers. For bylines without an identifier, we check the full name alongside the author’s affiliation country on that paper or a verified coauthor.'
  }
};

const $ = id => document.getElementById(id);
const params = new URL(location.href).searchParams;
let language = 'ko';
try { if (localStorage.getItem('gemini-index-language') === 'en') language = 'en'; } catch {}
if (['ko', 'en'].includes(params.get('lang'))) {
  language = params.get('lang');
  try { localStorage.setItem('gemini-index-language', language); } catch {}
}
let profiles = [], works = null, snapshot = null, country = params.get('country') || '', query = params.get('q') || '';
let profileState = 'loading', paperState = 'loading';
const expanded = new Set();
const visibleWorks = new Map();
const selected = params.get('person');
if (selected) expanded.add(selected);
const pageSize = 8;
const regionNames = {ko: new Intl.DisplayNames('ko', {type:'region'}), en: new Intl.DisplayNames('en', {type:'region'})};
const t = key => messages[language][key];
const region = code => regionNames[language].of(code);
const sortCountries = (a, b) => a === 'KR' ? (b === 'KR' ? 0 : -1) : b === 'KR' ? 1 : region(a).localeCompare(region(b), language);

function node(tag, className, text) {
  const result = document.createElement(tag);
  if (className) result.className = className;
  if (text != null) result.textContent = text;
  return result;
}
function link(label, url, className) {
  const result = node('a', className, label);
  result.href = url;
  result.target = '_blank';
  result.rel = 'noopener noreferrer';
  return result;
}
function paperURL(p) {
  for (const value of [p.url, p.doi && 'https://doi.org/' + p.doi, p.sourceUrl]) {
    try { const url = new URL(value); if (['http:', 'https:'].includes(url.protocol)) return url.href; } catch {}
  }
  return '';
}
function renderWorks(container, person, papers) {
  const limit = visibleWorks.get(person.slug) || pageSize;
  const list = node('ol', 'citations');
  for (const p of papers.slice(0, limit)) {
    const li = node('li'), url = paperURL(p);
    li.append(url ? link(p.title, url) : node('strong', '', p.title),
      node('p', 'citation-meta', [p.date, p.journal, (p.authors || []).join(', ')].filter(Boolean).join(' · ')));
    list.append(li);
  }
  container.replaceChildren(list);
  if (!papers.length) container.append(node('p', 'citation-meta', t('emptyPapers')));
  if (papers.length <= limit) return;
  const more = node('button', 'load-more', t('more'));
  more.type = 'button';
  more.onclick = () => {
    visibleWorks.set(person.slug, limit + pageSize);
    renderWorks(container, person, papers);
    container.querySelectorAll('li')[limit]?.querySelector('a')?.focus({preventScroll: true});
  };
  container.append(more);
}
function personCard(p) {
  const article = node('article', 'person');
  article.id = p.slug;
  const header = node('div', 'person-heading'), identity = node('div');
  const initials = node('span', 'initials', p.name.split(' ').filter((_, i, a) => !i || i === a.length - 1).map(x => x[0]).join(''));
  initials.setAttribute('aria-hidden', 'true');
  if (p.photo) {
    const img = node('img', 'portrait');
    img.src = new URL(p.photo, import.meta.url);
    img.alt = p.name; img.width = 88; img.height = 100; img.loading = 'lazy';
    const source = link('', p.photoUrl, 'portrait-link');
    source.setAttribute('aria-label', p.name + ' · ' + t('sourcePhoto'));
    source.append(img);
    img.addEventListener('error', () => source.replaceWith(initials), {once:true});
    header.append(source);
  } else header.append(initials);
  const localName = language === 'ko' && p.nameKo;
  const title = node('h3', '', localName || p.name);
  title.lang = localName ? 'ko' : 'en';
  if (localName && localName !== p.name) title.append(node('span', 'roman', ' ' + p.name));
  identity.append(title, node('p', 'institution', language === 'ko' ? p.affiliationKo : p.affiliation));
  header.append(identity);
  const links = node('div', 'person-links');
  links.append(link(t(p.profileHasPhoto ? 'officialPhoto' : 'official') + ' ↗', p.url));
  if (p.orcid && p.url !== 'https://orcid.org/' + p.orcid) links.append(link('ORCID ↗', 'https://orcid.org/' + p.orcid));
  else if (p.openAlex) links.append(link('OpenAlex ↗', 'https://openalex.org/' + p.openAlex));
  article.append(header, node('p', 'bio', p[language]), links);
  if (p.photo && p.photoCredit) {
    const credit = node('p', 'photo-credit');
    credit.append(link(t('sourcePhoto') + ' · ' + p.photoCredit, p.photoUrl));
    if (p.license) credit.append(' · ', link(p.license, p.licenseUrl));
    article.append(credit);
  }
  if (!works) {
    article.append(node('p', 'citation-meta', t(paperState === 'failed' ? 'unavailable' : 'noCount')));
    return article;
  }
  const papers = works.get(p.slug) || [], details = node('details'), output = node('div');
  details.append(node('summary', '', t('papers')(papers.length)), output);
  details.open = expanded.has(p.slug);
  if (details.open) renderWorks(output, p, papers);
  details.addEventListener('toggle', () => {
    if (!details.isConnected) return;
    if (details.open) { expanded.add(p.slug); if (!output.childNodes.length) renderWorks(output, p, papers); }
    else expanded.delete(p.slug);
  });
  article.append(details);
  return article;
}
function renderList() {
  const tokens = query.trim().split(/\s+/u).filter(Boolean).map(fold);
  const groups = new Map();
  for (const p of profiles) {
    if (country && p.country !== country) continue;
    const fields = [p.name, p.nameKo, p.affiliation, p.affiliationKo, p.ko, p.en, p.orcid, ...(p.aliases || [])].filter(Boolean).map(fold);
    if (!tokens.every(word => fields.some(field => field.includes(word)))) continue;
    if (!groups.has(p.country)) groups.set(p.country, []);
    groups.get(p.country).push(p);
  }
  const fragment = document.createDocumentFragment();
  for (const code of [...groups.keys()].sort(sortCountries)) {
    const section = node('section', 'country-group'), list = node('div');
    const people = groups.get(code).sort((a,b) => a.name.localeCompare(b.name));
    list.append(...people.map(personCard));
    section.append(node('h2', '', region(code)), list);
    fragment.append(section);
  }
  $('groups').replaceChildren(fragment);
  $('count').textContent = profileState !== 'ready' ? '' : groups.size ? t('count')([...groups.values()].reduce((n, people) => n + people.length, 0), groups.size) : t('noPeople');
  $('clear').hidden = !country && !query;
}
function paint() {
  document.documentElement.lang = language;
  document.title = t('title') + ' · Geminivirus Observatory';
  document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
  document.querySelectorAll('[data-label]').forEach(e => e.setAttribute('aria-label', t(e.dataset.label)));
  document.querySelectorAll('[data-lang]').forEach(e => e.setAttribute('aria-pressed', String(e.dataset.lang === language)));
  $('search').placeholder = t('placeholder');
  $('search').value = query;
  const codes = [...new Set(profiles.map(p => p.country))].sort(sortCountries);
  if (profileState === 'ready' && !codes.includes(country)) country = '';
  $('country').replaceChildren(new Option(t('all'), ''), ...codes.map(c => new Option(region(c), c)));
  $('country').value = country;
  $('snapshot').hidden = !snapshot;
  if (snapshot) {
    const time = node('time', '', snapshot.asOf); time.dateTime = snapshot.asOf;
    $('snapshot').replaceChildren(t('asOf'), time);
  }
  const messages = [];
  if (profileState === 'failed') messages.push(t('profilesError'));
  if (paperState === 'failed') messages.push(t('papersError'));
  $('notice').replaceChildren(...(messages.length ? [messages.join(' ')] : profileState === 'loading' ? [t('loading')] : []));
  if (messages.length) {
    const retry = node('button', '', t('retry')); retry.type = 'button'; retry.onclick = load; $('notice').append(retry);
  }
  renderList();
}
async function read(path) {
  const response = await fetch(new URL(path, import.meta.url), {cache:'no-store'});
  if (!response.ok) throw Error('Data unavailable');
  return response.json();
}
async function load() {
  if (profileState !== 'ready') profileState = 'loading';
  if (paperState !== 'ready') paperState = 'loading';
  paint();
  const loadProfiles = async () => {
    try { const data = await read('./researcher-profiles.json'); if (!Array.isArray(data)) throw Error(); profiles = data; profileState = 'ready'; }
    catch { profileState = 'failed'; }
    paint();
  };
  const loadPapers = async () => {
    try { const data = await read('./data/papers.json'); if (!data.asOf || !Array.isArray(data.papers)) throw Error(); snapshot = data; paperState = 'ready'; }
    catch { paperState = 'failed'; }
  };
  await Promise.all([profileState === 'ready' ? null : loadProfiles(), paperState === 'ready' ? null : loadPapers()]);
  if (profileState === 'ready' && paperState === 'ready') works = indexPublications(profiles, snapshot.papers);
  paint();
  if (selected && $(selected)) $(selected).scrollIntoView({block:'start'});
}
function saveFilters() {
  const u = new URL(location.href);
  for (const [k,v] of [['country',country],['q',query]]) { if (v) u.searchParams.set(k,v); else u.searchParams.delete(k); }
  u.searchParams.delete('person');
  history.replaceState(null, '', u);
  renderList();
}
$('country').onchange = e => { country = e.target.value; saveFilters(); };
$('search').oninput = e => { query = e.target.value; saveFilters(); };
$('clear').onclick = () => { country = query = ''; $('country').value = ''; $('search').value = ''; saveFilters(); $('search').focus(); };
document.querySelector('.people-filters').onsubmit = e => e.preventDefault();
for (const b of document.querySelectorAll('[data-lang]')) b.onclick = () => {
  language = b.dataset.lang;
  try { localStorage.setItem('gemini-index-language', language); } catch {}
  const u = new URL(location.href); if (u.searchParams.has('lang')) { u.searchParams.set('lang',language); history.replaceState(null,'',u); }
  paint();
};
load();
