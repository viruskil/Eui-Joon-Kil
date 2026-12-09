import {paperKey} from './obs-metrics.js';

export function fold(value) {
  return String(value || '').toLowerCase().normalize('NFD')
    .replace(/\p{M}/gu, '').normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, '');
}

function identifier(value) {
  return String(value || '').trim().replace(/^https?:\/\/(?:www\.)?(?:orcid\.org|openalex\.org)\//i, '')
    .replace(/^orcid:/i, '').replace(/\/$/, '').toUpperCase();
}

function addTo(map, key, value) {
  if (!map.has(key)) map.set(key, new Set());
  map.get(key).add(value);
}

// The directory country is the profile institution. Publication evidence is taken
// only from the corresponding byline, never the paper-wide list of countries.
export function indexPublications(profiles, papers) {
  const ids = new Map(), names = new Map(), people = new Map(), candidates = [];
  const regions = new Intl.DisplayNames('en', {type: 'region'});
  const countryAliases = {KR: ['South Korea', 'Republic of Korea', 'Korea, Republic of'],
    US: ['United States of America', 'USA'], FR: ['Réunion'], CI: ['Ivory Coast']};
  for (const profile of profiles) {
    const {slug} = profile;
    const result = {works: new Map(), collaborators: new Set(), countries: new Set(
      [regions.of(profile.country), profile.country, ...(countryAliases[profile.country] || [])].map(fold))};
    people.set(slug, result);
    for (const id of [profile.orcid, profile.openAlex].filter(Boolean)) ids.set(identifier(id), profile);
    for (const name of [profile.name, profile.nameKo, ...(profile.aliases || [])].filter(Boolean)) addTo(names, fold(name), profile);
  }
  const seen = new Set();
  for (const paper of papers) {
    if (!paper?.title || !Array.isArray(paper.authors)) continue;
    const key = paperKey(paper);
    if (seen.has(key)) continue;
    seen.add(key);
    const byline = new Map(paper.authors.map(name => [fold(name), []]));
    for (const row of paper.authorships || []) {
      if (row?.name) byline.get(fold(row.name))?.push(row);
    }
    for (const [name, rows] of byline) {
      const supplied = new Set(rows.flatMap(a => [a.orcid, a.id]).filter(Boolean).map(identifier));
      const identified = new Set([...supplied].map(id => ids.get(id)).filter(Boolean));
      if (identified.size > 1) continue;
      const exact = [...identified][0];
      const matches = names.get(name);
      const profile = exact || (matches?.size === 1 ? [...matches][0] : null);
      if (!profile) continue;
      const person = people.get(profile.slug);
      const orcids = [...supplied].filter(id => /^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/.test(id));
      const openAlex = [...supplied].filter(id => /^A\d+$/.test(id));
      if (profile.orcid && orcids.some(id => id !== profile.orcid)) continue;
      if (!orcids.includes(profile.orcid) && profile.openAlex && openAlex.some(id => id !== profile.openAlex)) continue;
      // Initials alone never corroborate another person.
      const others = paper.authors.filter(author => fold(author) !== name &&
        String(author).split(/[^\p{L}]+/u).filter(part => part.length > 1).length >= 2).map(fold);
      if (exact) {
        person.works.set(key, paper);
        for (const author of others) person.collaborators.add(author);
      } else {
        const atInstitutionCountry = rows.some(row => (row.countries || []).some(c => person.countries.has(fold(c))));
        candidates.push({person, key, paper, others, atInstitutionCountry});
      }
    }
  }
  for (const {person, key, paper, others, atInstitutionCountry} of candidates) {
    if (atInstitutionCountry || others.some(author => person.collaborators.has(author))) person.works.set(key, paper);
  }
  return new Map([...people].map(([slug, person]) => [slug, [...person.works.values()].sort((a, b) =>
    (b.date || '').localeCompare(a.date || '') || a.title.localeCompare(b.title))]));
}
