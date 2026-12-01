// Node.js 22+. Copy only a validated, published catalog. No account or API key is needed.
import { createHash } from 'node:crypto';
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { papersCsv } from './csv.js';

const sourceUrl = 'https://gknu-geminivirus-observatory.still-bead-2421.chatgpt.site/data/papers.json';
const output = fileURLToPath(new URL('./data/', import.meta.url));

async function readPreviousVersion() {
  try {
    return JSON.parse(await readFile(output + 'version.json', 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

function validate(archive, previous) {
  const cutoff = archive.asOf;
  if (archive.coverageStart !== '2020-01-01' || !/^\d{4}-\d{2}-\d{2}$/.test(cutoff) ||
      new Date(cutoff).toISOString().slice(0, 10) !== cutoff ||
      !Array.isArray(archive.papers) || !archive.papers.length) {
    throw new Error('The response is missing the publication range or the catalog.');
  }
  if (previous && cutoff < previous.asOf) throw new Error('The source coverage date went backwards.');
  const known = new Set();
  for (const p of archive.papers) {
    const key = p.doi?.trim().toLowerCase() || p.url;
    if (!key || known.has(key) || !p.title?.trim() || !p.journal?.trim() ||
        !Array.isArray(p.authors) || !Array.isArray(p.countries) ||
        !/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/.test(p.date) ||
        p.date < archive.coverageStart.slice(0, p.date.length) || p.date > cutoff.slice(0, p.date.length) ||
        Number(p.date.slice(0, 4)) !== p.year || !p.ko?.trim() || !p.en?.trim() ||
        !['title', 'abstract'].includes(p.summaryBasis) || !/^https?:\/\//i.test(p.url)) {
      throw new Error('Invalid or duplicate publication: ' + (key || p.title));
    }
    known.add(key);
  }
}

async function download() {
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await fetch(sourceUrl, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; GKNU-Geminivirus-Observatory/1.0)', Accept: 'application/json' },
        signal: AbortSignal.timeout(60000)
      });
      if (!response.ok) throw new Error('Catalog HTTP ' + response.status);
      return await response.json();
    } catch (error) {
      if (attempt === 2) throw error;
      await delay(2000 * (attempt + 1));
    }
  }
}

const previous = await readPreviousVersion();
const archive = process.argv[2] ? JSON.parse(await readFile(process.argv[2], 'utf8')) : await download();
validate(archive, previous);

// One publication per line keeps commit diffs inspectable while preserving message order and fields.
const {papers, ...metadata} = archive;
const json = JSON.stringify(metadata).slice(0, -1) + ',\n"papers":[\n' +
  papers.map(p => JSON.stringify(p)).join(',\n') + '\n]}\n';
const csv = papersCsv(papers, archive.asOf);
const sha256 = text => createHash('sha256').update(text).digest('hex');
const blobSha = createHash('sha1').update('blob ' + Buffer.byteLength(json) + '\0').update(json).digest('hex');
const version = {
  asOf: archive.asOf,
  coverageStart: archive.coverageStart,
  papers: papers.length,
  source: sourceUrl,
  jsonSha256: sha256(json),
  csvSha256: sha256(csv),
  jsonGitBlob: blobSha
};
await mkdir(output, {recursive: true});
for (const [file, value] of Object.entries({
  'papers.json': json,
  'papers.csv': csv,
  'version.json': JSON.stringify(version, null, 2) + '\n'
})) {
  const temporary = output + file + '.' + process.pid + '.tmp';
  try {
    await writeFile(temporary, value);
    await rename(temporary, output + file);
  } finally {
    await rm(temporary, {force: true});
  }
}
const citation = [
  'cff-version: 1.2.0',
  'type: dataset',
  'title: "Geminivirus Observatory"',
  'message: "Please cite this dataset version and cite individual research findings using their original papers."',
  'authors:',
  '  - name: "Virology Laboratory, Gyeongkuk National University"',
  'version: "' + archive.asOf + '.' + version.jsonSha256.slice(0, 12) + '"',
  'url: "https://viruskil.github.io/Eui-Joon-Kil/geminivirus/"',
  ''
].join('\n');
await writeFile(new URL('./CITATION.cff', import.meta.url), citation);
console.log(papers.length + ' publications through ' + archive.asOf + '. JSON SHA-256 ' + version.jsonSha256);
