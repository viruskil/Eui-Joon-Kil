// Lists keep byline order and use a readable separator in Excel and other spreadsheets.
const columns = [
  ['asOf', (_, asOf) => asOf],
  ['date', p => p.date],
  ['year', p => p.year],
  ['title', p => p.title],
  ['journal', p => p.journal],
  ['authors', p => p.authors],
  ['affiliationCountries', p => p.countries],
  ['doi', p => p.doi],
  ['pmid', p => p.pmid],
  ['url', p => p.url],
  ['authorKeywords', p => p.authorKeywords],
  ['keywordSourceUrl', p => p.authorKeywordSource?.url],
  ['keywordSourceField', p => p.authorKeywordSource?.field],
  ['summaryBasis', p => p.summaryBasis],
  ['summaryKo', p => p.ko],
  ['summaryEn', p => p.en],
  ['source', p => p.source],
  ['sourceUrl', p => p.sourceUrl]
];

function cell(value) {
  let text = Array.isArray(value) ? value.join(' | ') : String(value ?? '');
  // Keep strings that look like spreadsheet formulas as literal text.
  if (/^\s*[=+@-]|^[\t\r\n]/.test(text)) text = "'" + text;
  return '"' + text.replaceAll('"', '""') + '"';
}

export function papersCsv(papers, asOf) {
  const header = columns.map(([name]) => cell(name)).join(',');
  const records = papers.map(paper =>
    columns.map(([, select]) => cell(select(paper, asOf))).join(',')
  );
  return '\uFEFF' + [header, ...records].join('\r\n') + '\r\n';
}
