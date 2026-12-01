'use strict';

const ui = {
  ko: {
    navData: '데이터·인용', dataTitle: '데이터 다운로드와 인용',
    dataIntro: 'Excel에서 분석할 때는 CSV를, 저자별 소속국·식별자와 키워드 출처까지 활용할 때는 JSON을 선택하세요.',
    downloadCsv: '전체 CSV 다운로드', downloadJson: '전체 JSON 다운로드', dataGuide: '필드 설명과 Python 예제',
    dataHistory: '데이터 변경 이력', correct: '누락 논문·서지 오류 제보', citeAction: '데이터 인용하기',
    copyCitation: '인용문 복사', copied: '인용문을 복사했습니다.', selectCitation: '인용문을 선택했습니다. 복사해서 사용하세요.',
    exactVersion: '이 버전의 기록', citePaper: '개별 연구 결과를 인용할 때는 각 논문의 원문 DOI를 사용하세요.',
    filteredCsv: '검색 결과 CSV', liveArchive: '연구실 운영 색인',
    navInsights: '연구 동향', navResearchers: '연구자', insightTitle: '최근 3년 연구 동향', leadTopic: '최다 연구 주제', leadCountry: '최다 논문 소속국', viewInsights: '분석 그래프 보기', viewResearchers: '국가별 연구자 찾기', viewConnections: '논문 연결 검색', paperConnections: '연결 논문 보기',
    skip: '논문 목록으로 이동', lab: '바이러스학연구실', univ: '국립경국대학교', navArchive: '논문 색인',
    navMethod: '수록 기준', navLab: '연구실', deck: '2020년 1월 1일부터 게재된 제미니바이러스과 논문과 주요 연구 결과를 한국어와 영어로 살펴보세요.', year: '게재 연도', allYears: '전체 연도', archiveRange: '수록 기간',
    caption: '제미니바이러스의 쌍구형 캡시드 모식도', papersMetric: '수록 논문', journalsMetric: '학술지', countriesMetric: '저자 소속국',
    updated: '검색 기준일', archive: '논문 색인', search: '통합 검색', journal: '학술지', author: '저자', country: '저자 소속국',
    placeholder: '논문 제목, 저자, 주제어 검색', allJournals: '전체 학술지', allAuthors: '전체 저자', allCountries: '전체 국가',
    unknown: '정보 미확인', sort: '정렬', reset: '검색 초기화', newest: '최신순', oldest: '오래된순', byJournal: '학술지명순',
    byAuthor: '제1저자명순', byCountry: '소속국명순', byJournalDesc: '학술지명 역순', byAuthorDesc: '제1저자명 역순', byCountryDesc: '소속국명 역순', original: '원문 보기', basisTitle: '제목 기반 소개',
    noSummary: '이 논문의 요약은 아직 제공되지 않습니다.', noAuthor: '저자 정보 미확인', incomplete: '외', authorsHide: '접기',
    authorMore: n => '+' + n + '명', countryUnknown: '소속국 미확인', noDate: '날짜 미확인', noJournal: '학술지 미확인',
    results: (n, total) => n === total ? '전체 논문 ' + n.toLocaleString('ko') + '편' : '전체 ' + total.toLocaleString('ko') + '편 중 ' + n.toLocaleString('ko') + '편',
    noResults: '검색 조건에 맞는 논문이 없습니다.', noResultsText: '검색어를 바꾸거나 선택한 필터를 해제해 보세요.',
    noPapers: '아직 등록된 논문이 없습니다.', loading: '논문 불러오는 중…', failed: '논문 자료를 불러올 수 없습니다.', retry: '다시 불러오기',
    prev: '이전', next: '다음', page: n => n + '페이지', m1: '어떤 논문을 수록하나요?',
    m2: '국가와 요약은 어떻게 표시하나요?', scope: '2020년 1월 1일부터 게재된 논문 중 제미니바이러스과(Geminiviridae) 또는 그 구성 바이러스를 다룬 연구를 수록합니다. 출판사와 서지 데이터베이스의 색인 시점에 따라 최근 논문은 나중에 추가될 수 있습니다.',
    methodMeta: '국가는 논문에 기재된 저자의 소속기관을 기준으로 하며, 공동연구는 여러 국가로 표시합니다. 국가명순 정렬에는 표시 언어에서 사전순으로 가장 앞선 소속국을 사용합니다. 결과를 확인할 수 있는 논문은 주요 내용을 한국어와 영어로 요약하고, 제목만 확인된 논문에는 이를 별도로 표시합니다. 논문 제목과 저자명은 원어로 표기합니다.',
    footer: '국립경국대학교 바이러스학연구실 제공', visit: '연구실 홈페이지', scheduled: '연구실 문헌 검색 · 매일 00:00 KST', navigation: '메인 메뉴',
    language: '언어', metrics: '색인 현황', pagination: '페이지 선택', dataDate: '자료 기준일', urlNote: '새 창에서 열기'
  },
  en: {
    navData: 'Data & citation', dataTitle: 'Download and cite the data',
    dataIntro: 'Use CSV for spreadsheets. The JSON also preserves author-level affiliations and identifiers, and the original keyword sources.',
    downloadCsv: 'Download all CSV', downloadJson: 'Download all JSON', dataGuide: 'Field guide and Python example',
    dataHistory: 'Dataset history', correct: 'Report a missing paper or correction', citeAction: 'Cite this dataset',
    copyCitation: 'Copy citation', copied: 'Citation copied.', selectCitation: 'Citation selected. Copy it to your clipboard.',
    exactVersion: 'Exact version record', citePaper: 'When citing a research finding, use the DOI of the original paper.',
    filteredCsv: 'Export results as CSV', liveArchive: 'Lab-maintained index',
    navInsights: 'Insights', navResearchers: 'Researchers', insightTitle: 'Three years of research', leadTopic: 'Most frequent topic', leadCountry: 'Leading affiliation country', viewInsights: 'Explore the charts', viewResearchers: 'Find researchers by country', viewConnections: 'Search paper connections', paperConnections: 'Explore related papers',
    skip: 'Skip to publications', lab: 'Virology Laboratory', univ: 'Gyeongkuk National University', navArchive: 'Publications',
    navMethod: 'Coverage', navLab: 'Laboratory', deck: 'Explore research on the Geminiviridae family published since January 1, 2020, with summaries in English and Korean.', year: 'Publication year', allYears: 'All years', archiveRange: 'Archive coverage',
    caption: 'Schematic of a geminate capsid', papersMetric: 'Publications', journalsMetric: 'Journals', countriesMetric: 'Affiliation countries',
    updated: 'Search complete through', archive: 'Publication index', search: 'Search', journal: 'Journal', author: 'Author', country: 'Affiliation country',
    placeholder: 'Search titles, authors, or keywords', allJournals: 'All journals', allAuthors: 'All authors', allCountries: 'All countries',
    unknown: 'Unreported', sort: 'Sort by', reset: 'Clear filters', newest: 'Newest first', oldest: 'Oldest first', byJournal: 'Journal A–Z',
    byAuthor: 'First author A–Z', byCountry: 'Country A–Z', byJournalDesc: 'Journal Z–A', byAuthorDesc: 'First author Z–A', byCountryDesc: 'Country Z–A', original: 'View paper', basisTitle: 'Title-based overview',
    noSummary: 'A summary is not yet available for this publication.', noAuthor: 'Author information unavailable', incomplete: 'et al.', authorsHide: 'Show less',
    authorMore: n => '+' + n + ' more', countryUnknown: 'Country unreported', noDate: 'Date unavailable', noJournal: 'Journal unreported',
    results: (n, total) => n === total ? n.toLocaleString('en') + (n === 1 ? ' publication' : ' publications') : n.toLocaleString('en') + ' of ' + total.toLocaleString('en') + ' publications',
    noResults: 'No publications match your search.', noResultsText: 'Try a different keyword or clear the selected filters.',
    noPapers: 'No publications have been listed yet.', loading: 'Loading publications…', failed: 'Publication data could not be loaded.', retry: 'Try again',
    prev: 'Previous', next: 'Next', page: n => 'Page ' + n, m1: 'Which publications are included?',
    m2: 'How are countries and summaries presented?', scope: 'The index covers research published since January 1, 2020 on the Geminiviridae family and its members. Newly published papers may appear after a delay in publisher and bibliographic indexing.',
    methodMeta: 'Countries refer to the affiliations reported by the authors. International collaborations can appear under several countries. Country sorting uses the alphabetically first affiliation country in the selected language. English and Korean summaries draw on the available research record. Overviews based only on a title carry a separate label. Titles and author names retain their original language.',
    footer: 'A service of the Virology Laboratory, Gyeongkuk National University', visit: 'Laboratory website', scheduled: 'Lab literature search · daily at 00:00 KST', navigation: 'Main navigation',
    language: 'Language', metrics: 'Index overview', pagination: 'Publication pages', dataDate: 'Data through', urlNote: 'opens in a new tab'
  }
};

const get = id => document.getElementById(id);
const make = (tag, className, content) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (content != null) element.textContent = content;
  return element;
};
const textValue = value => typeof value === 'string' ? value.trim() : '';
const entries = value => Array.isArray(value) ? value.map(textValue).filter(Boolean) : [];
const norm = value => String(value || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[‘’]/g, "'").toLowerCase().replace(/\s+/g, ' ').trim();
const UNKNOWN = '__unreported__';
const pageSize = 12;
let lang = 'ko';
try {
  if (localStorage.getItem('gemini-index-language') === 'en') lang = 'en';
} catch {}
let site = {};
let records = [];
let matchedRecords = [];
let homeMetrics = null;
let status = 'loading';
let page = 1;
let filterLists = {journal: [], author: [], country: []};
let activeSort = 'newest';
let selectedYear = new URLSearchParams(location.search).get('year') || '';
let yearCounts = new Map();
let collator;
const countries = new Map();
const commonNames = {
  'myanmar': 'MM', 'democratic republic of the congo': 'CD', 'republic of the congo': 'CG', 'south korea': 'KR', 'republic of korea': 'KR', 'korea, republic of': 'KR', 'korea (republic of)': 'KR', usa: 'US', 'u.s.a.': 'US',
  'united states of america': 'US', uk: 'GB', 'united kingdom of great britain and northern ireland': 'GB', 'russian federation': 'RU',
  'iran (islamic republic of)': 'IR', 'viet nam': 'VN', 'peoples republic of china': 'CN', "people's republic of china": 'CN',
  'taiwan, province of china': 'TW', 'türkiye': 'TR', 'turkey': 'TR', 'czech republic': 'CZ', 'the netherlands': 'NL', 'ivory coast': 'CI', 'brasil': 'BR', 'republic of china (taiwan)': 'TW'
};
const countryNames = {};
if (typeof Intl.DisplayNames === 'function') {
  countryNames.en = new Intl.DisplayNames(['en'], {type: 'region'});
  countryNames.ko = new Intl.DisplayNames(['ko'], {type: 'region'});
  for (let i = 65; i <= 90; i++) {
    for (let j = 65; j <= 90; j++) {
      const code = String.fromCharCode(i, j);
      const en = countryNames.en.of(code);
      if (en && en !== code) {
        countries.set(norm(en), code);
        countries.set(norm(code), code);
      }
    }
  }
}
Object.entries(commonNames).forEach(([name, code]) => countries.set(norm(name), code));
function localCountry(name, language = lang) {
  const code = countries.get(norm(name));
  return code && countryNames[language] ? countryNames[language].of(code) : name;
}
function safeUrl(value) {
  try {
    const u = new URL(value);
    return ['http:', 'https:'].includes(u.protocol) ? u.href : '';
  } catch { return ''; }
}
function paperUrl(p) {
  if (p.doi) {
    const doi = String(p.doi).replace(/^https?:\/\/(dx\.)?doi\.org\//i, '').replace(/^doi:\s*/i, '').trim();
    if (/^10\.\d{4,9}\/\S+$/i.test(doi)) return 'https://doi.org/' + doi;
  }
  return safeUrl(p.url);
}
function dateParts(value) {
  const m = String(value || '').match(/^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?(?:$|T|\s)/);
  if (!m || +m[1] < 1) return null;
  const month = +m[2] >= 1 && +m[2] <= 12 ? m[2] : '';
  const monthDays = month ? new Date(Date.UTC(+m[1], +month, 0)).getUTCDate() : 0;
  const day = +m[3] >= 1 && +m[3] <= monthDays ? m[3] : '';
  return [m[1], month, day];
}
function displayDate(value) {
  const d = dateParts(value);
  if (!d) return ui[lang].noDate;
  if (lang === 'ko') return d.filter(Boolean).join('.');
  if (!d[1]) return d[0];
  const date = new Date(Date.UTC(+d[0], +d[1] - 1, +(d[2] || 1)));
  return new Intl.DateTimeFormat('en-GB', {year: 'numeric', month: 'short', day: d[2] ? 'numeric' : undefined, timeZone: 'UTC'}).format(date);
}
function normalizedPaper(p) {
  const authors = entries(p.authors);
  const namedAffiliations = (Array.isArray(p.authorships) ? p.authorships : [])
    .filter(a => a && authors.includes(a.name))
    .flatMap(a => entries(a.countries));
  const reported = [...entries(p.countries), ...namedAffiliations].filter(c => !['unknown', 'unreported', 'unspecified', 'not reported', 'n/a', '-', '미확인'].includes(norm(c)));
  const countryList = [...new Set(reported.map(c => localCountry(c, 'en')))];
  const journal = textValue(p.journal);
  const title = textValue(p.title);
  const date = (dateParts(p.date) || dateParts(p.year) || []).filter(Boolean).join('-');
  const searchable = norm([title, p.en, p.ko, p.doi, journal, ...entries(p.authorKeywords), ...authors, ...countryList, ...countryList.map(c => localCountry(c, 'ko'))].join(' '));
  return {...p, title, journal, date, authors, countries: countryList, searchable};
}
function prepareLists() {
  yearCounts = new Map();
  for (const p of records) {
    const year = p.date.slice(0, 4);
    if (year) yearCounts.set(year, (yearCounts.get(year) || 0) + 1);
  }
  if (!yearCounts.has(selectedYear)) selectedYear = '';
  const journalNames = new Map();
  for (const paper of records) {
    if (!paper.journal) continue;
    const folded = paper.journal.normalize('NFKC').toLowerCase();
    if (!journalNames.has(folded)) journalNames.set(folded, paper.journal);
    paper.journal = journalNames.get(folded);
  }
  filterLists = {
    journal: [...journalNames.values()],
    author: [...new Set(records.flatMap(p => p.authors))],
    country: [...new Set(records.flatMap(p => p.countries))]
  };
}
function updateFilters() {
  const t = ui[lang];
  const labels = {journal: t.allJournals, author: t.allAuthors, country: t.allCountries};
  for (const key of ['journal', 'author', 'country']) {
    const select = get(key);
    const current = select.value;
    const options = filterLists[key].map(name => ({name, label: key === 'country' ? localCountry(name) : name}));
    options.sort((a, b) => collator.compare(a.label, b.label));
    const list = document.createDocumentFragment();
    list.append(new Option(labels[key], ''));
    for (const opt of options) list.append(new Option(opt.label, opt.name));
    if (key === 'country' && records.some(p => p.countries.length === 0)) list.append(new Option(t.unknown, UNKNOWN));
    select.replaceChildren(list);
    if ([...select.options].some(o => o.value === current)) select.value = current;
  }
  const yearSelect = get('year');
  const years = [...yearCounts.keys()].sort().reverse();
  yearSelect.replaceChildren(new Option(t.allYears, ''), ...years.map(y => new Option(y + ' (' + yearCounts.get(y).toLocaleString(lang) + ')', y)));
  yearSelect.value = selectedYear;
  const sort = get('sort');
  sort.replaceChildren(...['newest', 'oldest', 'byJournal', 'byJournalDesc', 'byAuthor', 'byAuthorDesc', 'byCountry', 'byCountryDesc'].map(s => new Option(t[s], s)));
  sort.value = activeSort;
}
function updateHomeInsights() {
  if (!homeMetrics) return;
  const m = homeMetrics;
  const label = n => lang === 'ko' ? n.toLocaleString('ko') + '편' : n.toLocaleString('en') + (n === 1 ? ' paper' : ' papers');
  get('home-insight-period').textContent = displayDate(m.startInclusive) + ' – ' + displayDate(m.end) + ' · ' + label(m.recent.length);
  const first = (rows, labelOf) => {
    if (!rows.length) return '—';
    const tied = rows.filter(row => row.count === rows[0].count);
    return tied.map(labelOf).join(' / ') + ' · ' + label(rows[0].count);
  };
  get('home-insight-topic').textContent = first(m.keywords, row => row[lang]);
  get('home-insight-country').textContent = first(m.countries, row => localCountry(row.name));
}
function updateHeader() {
  updateHomeInsights();
  const t = ui[lang];
  get('num-papers').textContent = status === 'ready' ? records.length.toLocaleString(lang) : '–';
  get('num-journals').textContent = status === 'ready' ? filterLists.journal.length.toLocaleString(lang) : '–';
  get('num-countries').textContent = status === 'ready' ? filterLists.country.length.toLocaleString(lang) : '–';
  get('date-asof').textContent = site.asOf ? displayDate(site.asOf) : '–';
  const lab = safeUrl(site.labUrl);
  document.querySelectorAll('.lab-link').forEach(a => {
    a.hidden = !lab;
    if (lab) a.href = lab;
  });
  get('schedule').hidden = site.scheduleActive !== true;
  get('schedule').textContent = t.scheduled;
  const start = displayDate(site.coverageStart || '2020-01-01');
  get('archive-range').textContent = t.archiveRange + ' · ' + start + (site.asOf ? ' – ' + displayDate(site.asOf) : '');
  const coverage = t.scope;
  get('coverage').textContent = coverage;
  get('coverage').hidden = !coverage;
}
function language(next) {
  lang = next === 'en' ? 'en' : 'ko';
  document.documentElement.lang = lang;
  get('copy-status').textContent = '';
  const t = ui[lang];
  document.title = 'Geminivirus Observatory · ' + t.univ + ' ' + t.lab;
  collator = new Intl.Collator(lang, {numeric: true, sensitivity: 'base'});
  document.querySelectorAll('[data-i]').forEach(el => { el.textContent = t[el.dataset.i]; });
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  for (const [id, label] of [['languages', t.language], ['main-nav', t.navigation], ['metrics', t.metrics], ['sort', t.sort], ['pagination', t.pagination], ['filter-group', t.search]]) get(id).setAttribute('aria-label', label);
  get('search').placeholder = t.placeholder;
  updateFilters();
  updateHeader();
  render();
}
function compareNonempty(a, b, descending = false) {
  if (a && !b) return -1;
  if (!a && b) return 1;
  return (descending ? -1 : 1) * collator.compare(a || '', b || '');
}
function sortValue(p) {
  if (activeSort.startsWith('byJournal')) return p.journal;
  if (activeSort.startsWith('byAuthor')) return p.authors[0] || '';
  if (activeSort.startsWith('byCountry')) return p.countries.map(c => localCountry(c)).sort(collator.compare)[0] || '';
  return '';
}
function filtered(terms, journal, author, country) {
  return records.filter(p =>
    (!selectedYear || p.date.slice(0,4) === selectedYear) &&
    (!journal || p.journal === journal) &&
    (!author || p.authors.includes(author)) &&
    (!country || (country === UNKNOWN ? !p.countries.length : p.countries.includes(country))) &&
    terms.every(term => p.searchable.includes(term))
  ).sort((a, b) => {
    if (activeSort.startsWith('by')) {
      const primary = compareNonempty(sortValue(a), sortValue(b), activeSort.endsWith('Desc'));
      if (primary) return primary;
    }
    if (a.date !== b.date) {
      if (!a.date) return 1;
      if (!b.date) return -1;
      return (activeSort === 'oldest' ? 1 : -1) * a.date.localeCompare(b.date);
    }
    return collator.compare(a.title, b.title);
  });
}
function authorLine(p) {
  const t = ui[lang];
  const line = make('div', 'paper-authors');
  const authors = p.authors;
  const label = make('span');
  const update = expanded => {
    const displayed = expanded ? authors : authors.slice(0, 5);
    label.textContent = displayed.length ? displayed.join(', ') : t.noAuthor;
    if (p.authorsComplete === false && (expanded || authors.length <= 5) && authors.length) label.textContent += lang === 'en' ? ', et al.' : ' 외';
  };
  update(false);
  line.append(label);
  if (authors.length > 5) {
    const more = make('button', 'author-more', t.authorMore(authors.length - 5));
    more.type = 'button';
    more.setAttribute('aria-expanded', 'false');
    more.addEventListener('click', () => {
      const expanded = more.getAttribute('aria-expanded') !== 'true';
      update(expanded);
      more.setAttribute('aria-expanded', String(expanded));
      more.textContent = expanded ? t.authorsHide : t.authorMore(authors.length - 5);
    });
    line.append(more);
  }
  return line;
}
function article(p) {
  const t = ui[lang];
  const item = make('article', 'paper');
  const date = make('time', 'paper-date', displayDate(p.date));
  if (dateParts(p.date)) date.dateTime = p.date;
  const content = make('div', 'paper-content');
  const journal = make('p', 'paper-journal', p.journal || t.noJournal);
  const title = make('h3', '', p.title);
  const summary = make('p', 'paper-summary', p[lang] || t.noSummary);
  summary.lang = lang;
  const notes = make('div', 'paper-notes');
  const country = make('span', 'country-item');
  const globe = make('i', 'globe');
  globe.setAttribute('aria-hidden', 'true');
  country.append(globe, make('span', 'sr-only', t.country + ' · '), make('span', '', p.countries.length ? p.countries.map(c => localCountry(c)).sort(collator.compare).join(' · ') : t.countryUnknown));
  notes.append(country);
  const identifier = p.doi || (p.url && 'url:' + p.url);
  if (identifier) {
    const related = make('a', 'paper-connections', t.paperConnections);
    related.href = 'insights/?' + new URLSearchParams({paper:identifier}) + '#relationships';
    related.setAttribute('aria-label', t.paperConnections + ' · ' + p.title);
    notes.append(related);
  }
  if (['title', 'title-only', 'title_only'].includes(p.summaryBasis)) notes.append(make('span', 'basis', t.basisTitle));
  content.append(journal, title, authorLine(p), summary, notes);
  item.append(date, content);
  const url = paperUrl(p);
  if (url) {
    const link = make('a', 'paper-link', t.original);
    link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', t.original + ' · ' + p.title + ' (' + t.urlNote + ')');
    const icon = make('i', 'external');
    icon.setAttribute('aria-hidden', 'true');
    link.append(icon); item.append(link);
  }
  return item;
}
function setYear(value) {
  selectedYear = value;
  const url = new URL(location.href);
  if (value) url.searchParams.set('year', value);
  else url.searchParams.delete('year');
  history.replaceState(null, '', url);
}
function updateSearchUrl() {
  const url = new URL(location.href);
  const query = get('search').value.trim();
  if (query) url.searchParams.set('q', query);
  else url.searchParams.delete('q');
  if (url.href !== location.href) history.replaceState(null, '', url);
}
function resetFilters() {
  setYear('');
  get('year').value = '';
  for (const id of ['search', 'journal', 'author', 'country']) get(id).value = '';
  updateSearchUrl();
  page = 1;
  render();
}
function emptyBlock(heading, description, buttonText, action) {
  const box = make('div', 'empty');
  box.append(make('h3', '', heading));
  if (description) box.append(make('p', '', description));
  if (action) {
    const b = make('button', '', buttonText);
    b.type = 'button'; b.addEventListener('click', action); box.append(b);
  }
  return box;
}
function goPage(nextPage) {
  page = nextPage;
  render();
  get('archive').focus({preventScroll: true});
  get('archive').scrollIntoView({block:'start'});
}
function pagination(count) {
  const root = get('pagination'), t = ui[lang];
  root.replaceChildren();
  root.hidden = count <= 1;
  if (root.hidden) return;
  function button(label, index, disabled, current) {
    const b = make('button', '', label);
    b.type = 'button'; b.disabled = disabled;
    if (current) b.setAttribute('aria-current', 'page');
    if (typeof label === 'number') b.setAttribute('aria-label', t.page(index));
    b.addEventListener('click', () => goPage(index));
    root.append(b);
  }
  button(t.prev, page - 1, page === 1, false);
  const range = [...new Set([1, page - 1, page, page + 1, count])].filter(i => i >= 1 && i <= count).sort((a,b) => a-b);
  let prev = 0;
  for (const n of range) {
    if (n > prev + 1) root.append(make('span', '', '…'));
    button(n, n, false, page === n); prev = n;
  }
  button(t.next, page + 1, page === count, false);
}
function render() {
  const t = ui[lang];
  const results = get('results');
  results.setAttribute('aria-busy', String(status === 'loading'));
  if (status !== 'ready') {
    matchedRecords = [];
    get('filtered-csv').disabled = true;
    get('result-count').textContent = status === 'loading' ? t.loading : t.failed;
    results.replaceChildren();
    if (status === 'error') results.append(emptyBlock(t.failed, '', t.retry, loadData));
    pagination(0);
    return;
  }
  const search = norm(get('search').value);
  const journal = get('journal').value, author = get('author').value, country = get('country').value;
  const matched = filtered(search.split(' ').filter(Boolean), journal, author, country);
  matchedRecords = matched;
  get('filtered-csv').disabled = !matched.length;
  const count = Math.ceil(matched.length / pageSize);
  page = Math.max(1, Math.min(page, count));
  get('result-count').textContent = t.results(matched.length, records.length);
  get('clear').hidden = !(selectedYear || search || journal || author || country);
  const display = document.createDocumentFragment();
  for (const p of matched.slice((page - 1) * pageSize, page * pageSize)) display.append(article(p));
  if (!matched.length) {
    display.append(records.length ? emptyBlock(t.noResults, t.noResultsText, t.reset, resetFilters) : emptyBlock(t.noPapers));
  }
  results.replaceChildren(display);
  pagination(count);
}
async function loadData() {
  status = 'loading';
  render();
  try {
    const response = await fetch('data/papers.json', {cache: 'no-cache'});
    if (!response.ok) throw Error('Publication data unavailable');
    const data = await response.json();
    if (!data || !Array.isArray(data.papers)) throw Error('Unexpected publication data');
    site = data;
    records = data.papers.filter(p => p && typeof p.title === 'string').map(normalizedPaper);
    prepareLists();
    status = 'ready';
    import('./obs-metrics.js').then(({buildMetrics}) => {
      if (site !== data) return;
      homeMetrics = buildMetrics(data.papers, data.asOf);
      updateHomeInsights();
    }).catch(() => { /* The archive and navigation are available independently. */ });
  } catch {
    status = 'error';
  }
  updateFilters();
  updateHeader();
  render();
}
document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
  try { localStorage.setItem('gemini-index-language', b.dataset.lang); } catch {}
  language(b.dataset.lang);
}));
document.querySelectorAll('.method-link').forEach(a => a.addEventListener('click', () => { get('method').open = true; }));
if (location.hash === '#method') get('method').open = true;
for (const id of ['year', 'journal', 'author', 'country', 'sort']) get(id).addEventListener('change', () => {
  if (id === 'year') setYear(get('year').value);
  activeSort = get('sort').value || 'newest'; page = 1; render();
});
get('search').value = new URLSearchParams(location.search).get('q') || '';
get('search').addEventListener('change', updateSearchUrl);
get('search').addEventListener('input', () => { page = 1; render(); });
get('clear').addEventListener('click', () => { resetFilters(); get('search').focus(); });
const catalogUrl = 'https://viruskil.github.io/Eui-Joon-Kil/geminivirus/';
async function loadCitation() {
  let citation = 'Virology Laboratory, Gyeongkuk National University. Geminivirus Observatory [dataset]. ' + catalogUrl;
  try {
    const response = await fetch('data/version.json', {cache: 'no-cache'});
    if (!response.ok) throw Error('Version unavailable');
    const v = await response.json();
    if (!/^[0-9a-f]{64}$/.test(v.jsonSha256) || !/^[0-9a-f]{40}$/.test(v.jsonGitBlob)) throw Error('Invalid version');
    citation = 'Virology Laboratory, Gyeongkuk National University. Geminivirus Observatory [dataset]. ' +
      'Version ' + v.asOf + '.' + v.jsonSha256.slice(0, 12) + '. ' + catalogUrl;
    get('exact-json').href = 'https://api.github.com/repos/viruskil/Eui-Joon-Kil/git/blobs/' + v.jsonGitBlob;
  } catch { /* The general citation and the CFF download remain available. */ }
  get('citation-text').textContent = citation;
  get('copy-citation').hidden = false;
}

get('copy-citation').addEventListener('click', async () => {
  const content = get('citation-text');
  try {
    await navigator.clipboard.writeText(content.textContent);
    get('copy-status').textContent = ui[lang].copied;
  } catch {
    const range = document.createRange();
    range.selectNodeContents(content);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    get('copy-status').textContent = ui[lang].selectCitation;
  }
});
get('filtered-csv').addEventListener('click', async () => {
  if (!matchedRecords.length) return;
  const {papersCsv} = await import('./csv.js');
  // The spreadsheet uses the source labels even when the page is displayed in Korean.
  const raw = new Map(site.papers.map(p => [p.doi || p.url, p]));
  const ordered = matchedRecords.map(p => raw.get(p.doi || p.url));
  const file = new Blob([papersCsv(ordered, site.asOf)], {type: 'text/csv;charset=utf-8'});
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'geminivirus-results-' + site.asOf + '.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
});
language(lang);
loadData();
loadCitation();

// A cut, twinned icosahedral surface, rendered as an editorial schematic.
function capsidMesh() {
  const ringX = 1 / Math.sqrt(5);
  const ringR = 2 / Math.sqrt(5);
  const vertices = [[1, 0, 0], [-1, 0, 0]];
  for (let k = 0; k < 2; k++) {
    for (let i = 0; i < 5; i++) {
      const angle = i * 2 * Math.PI / 5 + k * Math.PI / 5 + .18;
      vertices.push([k ? -ringX : ringX, ringR * Math.cos(angle), ringR * Math.sin(angle)]);
    }
  }
  const faces = [];
  for (let i = 0; i < 5; i++) {
    const next = (i + 1) % 5;
    faces.push([0, 2+i, 2+next], [2+i, 7+i, 2+next], [7+i, 7+next, 2+next], [1, 7+next, 7+i]);
  }
  const polygons = [];
  const divisions = 3, seam = .69;
  for (const face of faces) {
    const [a,b,c] = face.map(i => vertices[i]);
    function point(i, j) {
      const p = a.map((v, k) => (v * (divisions-i-j) + b[k]*i + c[k]*j) / divisions);
      const length = Math.hypot(...p);
      return p.map(v => v * (.39 + .61/length));
    }
    function trimmed(poly) {
      const clipped = [];
      for (let k = 0; k < poly.length; k++) {
        const v = poly[k], w = poly[(k+1)%poly.length];
        if (v[0] <= seam) clipped.push(v);
        if ((v[0] <= seam) !== (w[0] <= seam)) {
          const r = (seam - v[0])/(w[0]-v[0]);
          clipped.push(v.map((x, j) => x + r*(w[j]-x)));
        }
      }
      if (clipped.length < 3) return;
      for (const direction of [-1,1]) polygons.push(clipped.map(([x,y,z]) => [direction*(seam-x), y, z]));
    }
    for (let i = 0; i < divisions; i++) {
      for (let j = 0; j < divisions-i; j++) {
        trimmed([point(i,j),point(i+1,j),point(i,j+1)]);
        if (i+j < divisions-1) trimmed([point(i+1,j),point(i+1,j+1),point(i,j+1)]);
      }
    }
  }
  return polygons;
}
const mesh = capsidMesh();
function drawCapsid() {
  const canvas = get('capsid');
  const width = canvas.clientWidth, height = canvas.clientHeight;
  if (!width || !height) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width*ratio);
  canvas.height = Math.round(height*ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  const compact = width < 245;
  const tilt = compact ? -.99 : -.47;
  function project([x,y,z]) {
    const yr = y*.94 - z*.34, zr = z*.94 + y*.34;
    const xr = x*.96 + zr*.28, depth = zr*.96 - x*.28;
    return [xr*Math.cos(tilt)-yr*Math.sin(tilt), xr*Math.sin(tilt)+yr*Math.cos(tilt), depth];
  }
  const shapes = mesh.map((p, i) => {
    const points = p.map(project);
    return {points, i, depth: points.reduce((sum,v) => sum + v[2],0)/points.length};
  }).sort((a,b) => a.depth-b.depth);
  const bounds = shapes.flatMap(s => s.points);
  const maxX = Math.max(...bounds.map(p => Math.abs(p[0])));
  const maxY = Math.max(...bounds.map(p => Math.abs(p[1])));
  const scale = Math.min(width*(compact ? .48 : .39) / maxX, height*(compact ? .39 : .41) / maxY);
  const cx = width*(compact ? .48 : .51), cy = height*(compact ? .50 : .49);
  let seed = 47892;
  function random() { seed = (seed*16807)%2147483647; return seed/2147483647; }
  const halo = ctx.createRadialGradient(cx,cy,0,cx,cy,scale*2.1);
  halo.addColorStop(0,'rgba(91,120,76,.21)');
  halo.addColorStop(.55,'rgba(75,105,78,.09)');
  halo.addColorStop(1,'rgba(50,75,63,0)');
  ctx.fillStyle=halo;ctx.fillRect(0,0,width,height);
  for(let i=0;i<Math.round(width*height/110);i++){
    const x=random()*width,y=random()*height;
    const fade=Math.max(0,1-Math.hypot((x-cx)/(width*.67),(y-cy)/(height*.8)));
    ctx.fillStyle='rgba(190,205,167,'+(fade*random()*.21)+')';
    ctx.fillRect(x,y,.6+random()*.6,.6);
  }
  ctx.save();
  ctx.translate(cx,cy);ctx.scale(scale,scale);
  ctx.strokeStyle='rgba(174,194,152,.25)';ctx.lineWidth=.7/scale;
  ctx.setLineDash([1.7/scale,5.5/scale]);
  ctx.beginPath();ctx.ellipse(0,0,2.00,1.01,tilt+.13,0,2*Math.PI);ctx.stroke();
  ctx.setLineDash([]);
  if (!compact) {
    for(const pos of [[-1.92,-.65],[1.9,.56],[-.88,1.18],[.82,-1.2]]){
      const [x,y]=pos;
      ctx.strokeStyle='rgba(174,194,152,.38)';ctx.beginPath();
      ctx.moveTo(x-.038,y);ctx.lineTo(x+.038,y);ctx.moveTo(x,y-.038);ctx.lineTo(x,y+.038);ctx.stroke();
    }
  }
  const dots = [];
  for (const {points,depth,i} of shapes) {
    const a=points[0],b=points[1],c=points[2];
    const nx=(b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]);
    const ny=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]);
    const nz=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
    const n=Math.hypot(nx,ny,nz)||1;
    const light=Math.min(1,Math.abs((-nx*.48-ny*.74+nz*.35)/n));
    const front=depth>-.04;
    const f=front ? light*.84 : light*.12;
    const color=[24+f*50,60+f*42,45+f*17].map(Math.round);
    ctx.beginPath();
    points.forEach(([x,y],j)=>j?ctx.lineTo(x,y):ctx.moveTo(x,y));
    ctx.closePath();
    ctx.fillStyle='rgb('+color.join(',')+')';ctx.fill();
    ctx.strokeStyle=front ? 'rgba(215,210,149,'+(.34+.39*light)+')' : 'rgba(123,159,125,.48)';
    ctx.lineWidth=(front?.77:.64)/scale;ctx.stroke();
    if (front && i%9===0) dots.push(a);
  }
  ctx.fillStyle='rgba(235,225,166,.86)';
  for(const [x,y] of dots){ctx.beginPath();ctx.arc(x,y,.94/scale,0,Math.PI*2);ctx.fill();}
  ctx.restore();
}
if (typeof ResizeObserver === 'function') new ResizeObserver(drawCapsid).observe(get('capsid').parentElement);
window.addEventListener('resize', drawCapsid, {passive:true});
drawCapsid();
