// Bilingual concept vocabulary. Counts represent documents containing a concept,
// not the publisher's keyword list. Expressions run against normalized prose.
const terms = [
  ['tylcv','토마토황화잎말림바이러스','Tomato yellow leaf curl virus','virus',/\btylcv\b|\btomato yellow leaf curl virus\b|토마토\s*황화\s*잎말림\s*바이러스/],
  ['tolcndv','토마토잎말림뉴델리바이러스','Tomato leaf curl New Delhi virus','virus',/\btolcndv\b|tomato leaf curl new delhi|토마토\s*잎말림\s*뉴델리/],
  ['grbv','포도붉은반점병','Grapevine red blotch','virus',/grapevine red blotch|\bgrbv\b|포도\s*(?:붉은반점|적색반점)/],
  ['cmd','카사바모자이크병','Cassava mosaic disease','virus',/cassava mosaic|\b(?:acmv|eacmv|slcmv|icmv)\b|카사바\s*모자이크/],
  ['cotton-leaf-curl','면화잎말림병','Cotton leaf curl disease','virus',/cotton leaf curl|\bclcu(?:d|muv|kv|kov|gev)\b|(?:면화|목화)\s*잎말림/],
  ['mymv','녹두황화모자이크병','Mungbean yellow mosaic','virus',/mung\s?bean yellow mosaic|\b(?:mymiv|mymv)\b|녹두\s*황화?\s*모자이크/],
  ['okra-mosaic','오크라 황화엽맥모자이크병','Okra yellow vein mosaic','virus',/okra yellow vein mosaic|bhendi yellow vein mosaic|\bbyvmv\b|오크라\s*(?:황화엽맥|황맥)\s*모자이크/],
  ['bctv','비트잎말림바이러스','Beet curly top virus','virus',/beet curly top|\bbctv\b|비트\s*잎말림\s*바이러스/],
  ['msv','옥수수줄무늬바이러스','Maize streak virus','virus',/maize streak|옥수수\s*줄무늬\s*바이러스/],
  ['wdv','밀왜화바이러스','Wheat dwarf virus','virus',/\bwheat dwarf virus\b|\bwdv\b|밀\s*왜화\s*바이러스/],
  ['sweepo','고구마잎말림바이러스','Sweet potato leaf curl virus','virus',/sweet\s?potato leaf curl|\bsplcv\b|고구마\s*잎말림\s*바이러스/],
  ['chilcv','고추잎말림바이러스','Chilli leaf curl virus','virus',/chill?i leaf curl virus|\bchilcv\b|고추\s*잎말림\s*바이러스/],
  ['begomovirus','베고모바이러스','Begomoviruses','genus',/\bbegomovir(?:us(?:es)?|al)\b|베고모바이러스/],
  ['mastrevirus','마스트레바이러스','Mastreviruses','genus',/\bmastrevir(?:us(?:es)?|al)\b|마스트레바이러스/],
  ['curtovirus','쿠르토바이러스','Curtoviruses','genus',/\bcurtovir(?:us(?:es)?|al)\b|쿠르토바이러스|커토바이러스/],
  ['grablovirus','그라블로바이러스','Grabloviruses','genus',/\bgrablovir(?:us(?:es)?|al)\b|그라블로바이러스/],
  ['tomato','토마토','Tomato','crop',/\btomato(?:es)?\b|solanum lycopersicum|토마토/],
  ['cassava','카사바','Cassava','crop',/\bcassava\b|manihot esculenta|카사바/],
  ['pepper','고추','Pepper','crop',/\b(?:chill?i(?:es|s)?|peppers?|capsicum|paprika)\b|고추|파프리카/],
  ['cotton','면화','Cotton','crop',/\bcotton\b|\bgossypium\b|목화|면화/],
  ['okra','오크라','Okra','crop',/\bokra\b|\bbhendi\b|abelmoschus esculentus|오크라/],
  ['legumes','두류','Legumes','crop',/\b(?:legumes?|beans?|soy\s?beans?|mung\s?beans?|pigeon\s?pea|black\s?gram|green\s?gram|lentils?|vigna|phaseolus|chickpea|cowpea)\b|두류|강낭콩|녹두|렌틸|동부콩|대두/],
  ['cucurbits','박과 작물','Cucurbits','crop',/\b(?:cucurbits?|cucurbitaceae|cucurbitaceous|zucchini|squash|pumpkins?|cucumbers?|melons?|watermelons?|gourds?)\b|박과|호박|오이|수박|참외/],
  ['grapevine','포도','Grapevine','crop',/\b(?:grapevines?|grapes?|viticulture|vineyards?)\b|vitis vinifera|포도/],
  ['cereals','곡류','Cereals','crop',/\b(?:maize|wheat|barley|cereals?|corn|zea mays)\b|옥수수|곡류|보리/],
  ['sweetpotato','고구마','Sweet potato','crop',/sweet\s?potato|ipomoea batatas|고구마/],
  ['whiteflies','가루이','Whiteflies','vector',/\b(?:whitefl(?:y|ies)|bemisia(?: tabaci)?)\b|담배가루이|가루이/],
  ['leafhoppers','매미충','Leafhoppers','vector',/\b(?:leafhoppers?|circulifer|cicadulina|psammotettix|dalbulus)\b|매미충/],
  ['resistance','저항성·내성','Resistance and tolerance','research',/\b(?:resistan(?:ce|t)|toleran(?:ce|t))\b|저항성|내병성|병저항성/],
  ['breeding','저항성 육종·선발','Breeding and selection','research',/\b(?:breeding|germplasm|qtl|backcross(?:ing)?|marker assisted selection|genomic selection)\b|육종|유전자원|표지\s*선발/],
  ['diagnostics','진단·검출법','Diagnostic assays','research',/\b(?:diagnosti(?:c|cs)|detection (?:method|assay|system|kit)|pcr based detection|diagnos(?:is|tic)|point of care|lamp assay|isothermal amplification|biosensor|lateral flow)\b|진단|검출법|등온\s*증폭|바이오센서/],
  ['surveys','발생 조사·감시','Surveys and surveillance','research',/\b(?:surveys?|surveyed|surveillance|monitoring|field prevalence)\b|(?:포장|현장|발생)\s*조사|예찰|감시|모니터링/],
  ['epidemio','역학·발생 동태','Epidemiology','research',/\bepidemiolog(?:y|ical|ic)\b|\bepidemic(?:s)?\b|disease (?:incidence|dynamics|progress)|역학|발병률|발생률|발생\s*동태/],
  ['evolution','분자진화·계통분석','Evolution and phylogenetics','research',/\b(?:evolution(?:ary)?|phylogen(?:y|ies|etic|etics|eticall?y)|selection pressure|diversifying selection|purifying selection)\b|분자\s*진화|유전체?\s*진화|계통\s*(?:분석|수|분류)/],
  ['diversity','유전적 다양성','Genetic diversity','research',/gen(?:etic|omic) (?:diversity|variability|variation)|population (?:structure|genetics)|nucleotide diversity|유전(?:적|체)?\s*(?:다양성|변이)|집단\s*구조/],
  ['recombination','재조합','Recombination','research',/\brecombin(?:ation|ant(?:s)?)\b|재조합/],
  ['genomics','유전체 분석','Genome characterization','research',/\bgenom(?:ics|ic characterization|ic characterisation|e analysis|e sequencing|e characterization|e characterisation)\b|complete (?:viral )?genomes?|whole genome|전장\s*유전체|유전체\s*(?:분석|해독|서열|특성)/],
  ['viromes','바이롬·메타유전체','Viromes and metagenomics','research',/\bvirom(?:e|es|ics)\b|\bmetagenom(?:e|es|ic|ics)\b|\bmetatranscriptom(?:e|es|ic|ics)\b|바이롬|메타유전체|메타전사체/],
  ['mixed','복합감염','Mixed infection','research',/\b(?:co ?infection(?:s)?|mixed infections?|co ?infected|coinfecting)\b|복합\s*감염|혼합\s*감염|중복\s*감염/],
  ['new-hosts','기주 범위·신규 기록','Host range and first reports','research',/\b(?:host range|new host|first report|first record|first detection)\b|기주\s*범위|최초\s*(?:보고|검출)|새로운\s*(?:자연)?기주/],
  ['transmission','전염·매개','Transmission','research',/\btransmi(?:ssion|tted|ssibility|tting)\b|vector competence|전염|매개\s*능력/],
  ['satellites','새틀라이트','Satellites','research',/\b(?:satellites?|betasatellites?|alphasatellites?|deltasatellites?)\b|새틀라이트|위성\s*(?:dna|핵산)/],
  ['defense','식물 방어 반응','Plant defence','research',/\b(?:plant defen[sc]e|host defen[sc]e|antiviral defen[sc]e|plant immunity|immune response|defen[sc]e respons(?:e|es))\b|(?:식물|기주|항바이러스)\s*(?:방어|면역)|방어\s*반응/],
  ['silencing','RNA 침묵·간섭','RNA silencing','research',/rna silenc|gene silenc|rna interference|\brnai\b|rna\s*(?:간섭|침묵)|유전자\s*침묵/],
  ['images','영상 분석·인공지능','Image analysis and AI','research',/\b(?:artificial intelligence|machine learning|deep learning|neural networks?|convolutional|image classif(?:ication|ier)|vision transformer|image based diagnos(?:is|tics)|hyperspectral imag(?:e|es|ery|ing))\b|인공지능|딥러닝|기계학습|머신러닝|영상\s*분류|초분광/],
  ['models','수리모형','Mathematical modelling','research',/mathematical model|differential equations?|basic reproduct(?:ion|ive) number|compartmental model|fractional order|수리\s*모[델형]|미분\s*방정식|기초\s*재생산/],
  ['management','병 관리·방제','Disease management','research',/integrated (?:disease|pest|vector) management|disease management|biological control|biocontrol|vector control|병해\s*관리|병\s*관리|생물적\s*방제|통합\s*방제/],
  ['transcriptome','전사체 분석','Transcriptomics','research',/\btranscriptom(?:e|es|ics|ic)\b|전사체\s*분석/],
];
const vocabulary = terms.map(([id,ko,en,group,pattern]) => ({id,ko,en,group,pattern}));
const glossary = new Map(vocabulary.map(entry=>[entry.id,entry]));
const compare = (a,b) => a < b ? -1 : a > b ? 1 : 0;
const nameNorm = s => String(s||'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const labelNorm = s => String(s||'').normalize('NFKC').trim().toLowerCase();
export function paperKey(p) {
  const doi=labelNorm(p.doi).replace(/^https?:\/\/(?:dx\.)?doi\.org\//,'');
  return doi ? 'doi:'+doi : p.url ? 'url:'+String(p.url).trim() : 'title:'+nameNorm(p.title);
}
function day(y,m,d) {return new Date(Date.UTC(y,m-1,d)).toISOString().slice(0,10);}
function monthLength(y,m) {return new Date(Date.UTC(y,m,0)).getUTCDate();}
function dateExtent(value) {
  const m=/^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/.exec(String(value||''));
  if(!m)return null;
  const y=Number(m[1]), mo=Number(m[2]||1), d=Number(m[3]||1);
  if(y<1000||mo<1||mo>12||d<1||d>monthLength(y,mo))return null;
  return {first:day(y,mo,d),last:m[3]?day(y,mo,d):m[2]?day(y,mo,monthLength(y,mo)):day(y,12,31)};
}
export function threeYearWindow(asOf) {
  if(String(asOf).length!==10||!dateExtent(asOf))throw new RangeError('Complete ISO archive date required.');
  const [y,m,d]=asOf.split('-').map(Number);
  const start=day(y-3,m,Math.min(d,monthLength(y-3,m)));
  return {start,startInclusive:new Date(Date.parse(start+'T00:00:00Z')+86400000).toISOString().slice(0,10),end:asOf};
}
function concepts(paper) {
  const fields=[paper.title];
  if(!['title','title-only','title_only'].includes(paper.summaryBasis))fields.push(paper.en,paper.ko);
  const text=fields.filter(Boolean).join(' ').normalize('NFKC').toLowerCase().replace(/[‐‑‒–—-]/g,' ').replace(/\s+/g,' ');
  return vocabulary.filter(t=>t.pattern.test(text)).map(t=>t.id);
}
const countryAliases=new Map(Object.entries({
 'republic of korea':'South Korea','korea republic of':'South Korea','united states of america':'United States','usa':'United States',
 'u s a':'United States','uk':'United Kingdom','united kingdom of great britain and northern ireland':'United Kingdom',
 'turkey':'Türkiye','turkiye':'Türkiye','viet nam':'Vietnam','vietnam':'Vietnam','iran islamic republic of':'Iran',
 'russian federation':'Russia','czech republic':'Czechia','cote d ivoire':'Côte d’Ivoire','ivory coast':'Côte d’Ivoire',
 'congo the democratic republic of the':'Democratic Republic of the Congo','dr congo':'Democratic Republic of the Congo',
 'tanzania united republic of':'Tanzania','myanmar burma':'Myanmar','taiwan province of china':'Taiwan',
}));
function country(value){
  const name=String(value||'').trim(), key=nameNorm(name);
  if(!key||['unknown','unreported','unspecified','n a','not reported','미확인'].includes(key))return '';
  return countryAliases.get(key)||name;
}
function authorId(value) {
  const s=String(value||'').trim();
  const a=/^(?:https?:\/\/openalex\.org\/)?(A\d+)$/i.exec(s);
  if(a)return a[1].toUpperCase();
  const o=/^(?:https?:\/\/orcid\.org\/)?(\d{4}-\d{4}-\d{4}-\d{3}[\dX])$/i.exec(s);
  return o ? 'orcid:'+o[1].toUpperCase() : '';
}
// Keep inflections, species names, numerals and diacritics distinct. Punctuation
// and whitespace variants may refer to the same author-supplied keyword.
const keywordNorm = value => value.normalize('NFKC').toLowerCase().trim()
  .replace(/[‐‑‒–—−-]+/g,' ').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
function authorKeywordRows(recent) {
  const rows=new Map();
  let covered=0;
  for(const p of recent){
    const perWork=new Map();
    for(const raw of (Array.isArray(p.authorKeywords)?p.authorKeywords:[])){
      if(typeof raw!=='string')continue;
      const label=raw.normalize('NFKC').trim().replace(/\s+/g,' ');
      const id=keywordNorm(label);
      if(id&&!perWork.has(id))perWork.set(id,label);
    }
    if(perWork.size)covered++;
    for(const [id,label] of perWork){
      if(!rows.has(id))rows.set(id,{id,count:0,papers:[],forms:new Map()});
      const row=rows.get(id);
      row.papers.push(p);row.count++;row.forms.set(label,(row.forms.get(label)||0)+1);
    }
  }
  const list=[...rows.values()].map(({id,count,papers,forms})=>{
    const preferred=[...forms].sort((a,b)=>b[1]-a[1]||compare(a[0],b[0]))[0][0];
    return {id,en:preferred,ko:preferred,count,papers};
  });
  return {list:list.sort(descending),covered};
}
const fullName = s => s.split(' ').filter(w=>w.length>=2).length>=2;
const latest = (a,b) => compare(String(b.date||''),String(a.date||''))||compare(paperKey(a),paperKey(b));
const descending = (a,b) => b.count-a.count||compare(a.id||a.name,b.id||b.name);
const cleanStrings = (items,fn) => [...new Set((Array.isArray(items)?items:[]).map(fn).filter(Boolean))];
function add(map,key,value){
  if(!map.has(key))map.set(key,new Set());
  map.get(key).add(value);
}
function makeAuthorshipRows(papers) {
  const rows=[], stableByName=new Map(), evidenceByStable=new Map(), sources=new Set();
  const openAlexForOrcid=new Map();
  for(const p of papers)for(const entry of (Array.isArray(p.authorships)?p.authorships:[])){
    const oa=authorId(entry?.id), orcid=authorId(entry?.orcid);
    if(oa.startsWith('A')&&orcid.startsWith('orcid:'))add(openAlexForOrcid,orcid,oa);
  }
  for(const p of papers){
    const byline=new Map();
    for(const a of cleanStrings(p.authors,s=>String(s||'').trim()))add(byline,nameNorm(a),a);
    const list=Array.isArray(p.authorships)?p.authorships:[];
    const work=paperKey(p);
    for(const a of list){
      if(!a||!byline.has(nameNorm(a.name)))continue;
      const matches=byline.get(nameNorm(a.name));
      const name=matches.has(a.name)?a.name:matches.size===1?[...matches][0]:'';
      const norm=nameNorm(name);
      if(!norm) continue;
      let stable=authorId(a.id)||authorId(a.orcid);
      const linked=openAlexForOrcid.get(stable);
      if(linked?.size===1)stable=[...linked][0];
      const coauthors=cleanStrings(p.authors,nameNorm).filter(v=>v!==norm&&fullName(v));
      const countries=cleanStrings(a.countries,country);
      if(a.source&&countries.length)String(a.source).split(/\s*\+\s*/).filter(Boolean).forEach(s=>sources.add(s));
      const row={name,norm,work,paper:p,stable,coauthors,countries};
      rows.push(row);
      if(!stable)continue;
      add(stableByName,norm,stable);
      if(!evidenceByStable.has(stable))evidenceByStable.set(stable,{countries:new Set(),coauthors:new Set()});
      const ev=evidenceByStable.get(stable);
      for(const c of countries)ev.countries.add(c);
      for(const n of coauthors)ev.coauthors.add(n);
    }
  }
  const unkeyed=new Map();
  for(const row of rows){
    row.key=row.stable;
    if(!row.key&&fullName(row.norm)&&row.countries.length&&row.coauthors.length){
      const stableCandidates=[...(stableByName.get(row.norm)||[])].filter(id=>{
        const ev=evidenceByStable.get(id);
        return row.countries.some(c=>ev.countries.has(c))&&row.coauthors.some(n=>ev.coauthors.has(n));
      });
      if(stableCandidates.length===1)row.key=stableCandidates[0];
      if(!stableByName.has(row.norm)) {
        // Group unresolved records only when there is both country and collaborator
        // evidence, and require agreement with every member to avoid transitive merges.
        const groups=unkeyed.get(row.norm)||[];
        const matches=groups.filter(g=>g.every(other=>row.countries.some(c=>other.countries.includes(c))&&row.coauthors.some(n=>other.coauthors.includes(n))));
        if(matches.length===1){row.key=matches[0][0].key;matches[0].push(row);}
        else {row.key='byline:'+row.work+'|'+row.norm;if(!matches.length)groups.push([row]);}
        unkeyed.set(row.norm,groups);
      }
    }
    if(!row.key)row.key='byline:'+row.work+'|'+row.norm;
  }
  return {rows,sources:[...sources].sort(compare)};
}
function compileAuthors(papers,recentKeys){
  const {rows,sources}=makeAuthorshipRows(papers);
  const authors=new Map(),byWork=new Map(),withCountry=new Set(),countriesByWork=new Map();
  for(const row of rows){
    const {key,name,work,paper,countries}=row;
    if(!authors.has(key))authors.set(key,{key,name,papers:new Map(),countryPapers:new Map()});
    const a=authors.get(key);
    if(name.length>a.name.length||(name.length===a.name.length&&compare(name,a.name)<0))a.name=name;
    a.papers.set(work,paper);
    add(byWork,work,key);
    for(const c of countries){
      add(a.countryPapers,c,work);add(countriesByWork,work,c);withCountry.add(work);
    }
  }
  const result=[];
  for(const a of authors.values()){
    const papers=[...a.papers.values()].sort(latest), recentPapers=papers.filter(p=>recentKeys.has(paperKey(p)));
    const countryPapers=Object.create(null),countryRecentPapers=Object.create(null);
    for(const [c,keys] of a.countryPapers){
      countryPapers[c]=papers.filter(p=>keys.has(paperKey(p)));
      countryRecentPapers[c]=countryPapers[c].filter(p=>recentKeys.has(paperKey(p)));
    }
    result.push({key:a.key,name:a.name,countries:Object.keys(countryPapers).sort(compare),papers,recentPapers,countryPapers,countryRecentPapers});
  }
  return {profiles:result,byWork,countriesByWork,withCountry,sources};
}
export function rankResearchers(metrics,countryName='',period='recent'){
  const c=country(countryName), isAll=period==='all';
  const getN=(r,all)=>c?(all?r.countryPapers[c]:r.countryRecentPapers[c])?.length||0:(all?r.papers:r.recentPapers).length;
  return metrics.researchers.filter(r=>r.countries.length&&getN(r,isAll)>0).sort((a,b)=>getN(b,isAll)-getN(a,isAll)||getN(b,!isAll)-getN(a,!isAll)||compare(a.name,b.name)||compare(a.key,b.key));
}
export function buildMetrics(papers,asOf){
  const window=threeYearWindow(asOf),byKey=new Map(),recent=[],recentKeys=new Set();
  let partialExcluded=0,undated=0;
  for(const p of papers||[]){
    if(!p?.title)continue;
    const key=paperKey(p);
    if(byKey.has(key))continue;
    byKey.set(key,p);
    const date=dateExtent(p.date);
    if(!date){undated++;continue;}
    if(date.first>window.start&&date.last<=window.end){recent.push(p);recentKeys.add(key);}
    else if(date.first!==date.last&&date.last>window.start&&date.first<=window.end)partialExcluded++;
  }
  recent.sort(latest);
  const allAuthors=compileAuthors([...byKey.values()].sort(latest),recentKeys);
  const topicRows=new Map(),countryRows=new Map(),features=new Map();
  const recentIndex=new Map(),archiveIndex=new Map();
  const literal=authorKeywordRows(recent);
  const coverage={dated:recent.length,countries:0,authorships:0,keywords:0,recentWithAuthorKeywords:literal.covered};
  for(const [key,p] of byKey){
    const tags=concepts(p), authors=[...(allAuthors.byWork.get(key)||[])];
    features.set(key,{tags,authors});
    const inWindow=recentKeys.has(key);
    for(const token of [...tags.map(id=>'t:'+id),...authors.map(id=>'a:'+id)]){
      add(archiveIndex,token,key);
      if(inWindow)add(recentIndex,token,key);
    }
    if(!inWindow)continue;
    if(tags.length)coverage.keywords++;
    for(const id of tags){
      if(!topicRows.has(id)){const {ko,en,group}=glossary.get(id);topicRows.set(id,{id,ko,en,group,count:0,papers:[]});}
      const entry=topicRows.get(id);entry.count++;entry.papers.push(p);
    }
    const cset=new Set([...cleanStrings(p.countries,country),...(allAuthors.countriesByWork.get(key)||[])]);
    if(cset.size)coverage.countries++;
    if(allAuthors.withCountry.has(key))coverage.authorships++;
    for(const name of cset){
      if(!countryRows.has(name))countryRows.set(name,{name,count:0,international:0,papers:[]});
      const c=countryRows.get(name);c.count++;if(cset.size>1)c.international++;c.papers.push(p);
    }
  }
  const researchers=allAuthors.profiles;
  return {...window,recent,partialExcluded,undated,byKey,authorKeywords:literal.list,
    keywords:[...topicRows.values()].sort(descending),countries:[...countryRows.values()].sort(descending),
    researchers,coverage,datasetAffiliations:allAuthors.sources,
    _features:features,_recentKeys:recentKeys,_recentIndex:recentIndex,_archiveIndex:archiveIndex,
    _researcherByKey:new Map(researchers.map(r=>[r.key,r]))};
}

function searchText(value) {
  return nameNorm(value).normalize('NFC');
}

// Build once per archive revision so queries can match author, title, journal,
// DOI, author keywords and the same bilingual concepts used in the charts.
export function buildPaperSearchIndex(metrics) {
  return [...metrics.byKey.values()].sort(latest).map(paper=>{
    const key=paperKey(paper), title=searchText(paper.title);
    const topics=metrics._features.get(key).tags.flatMap(id=>{
      const entry=glossary.get(id);
      return [entry.ko,entry.en];
    });
    const authors=searchText((paper.authors||[]).join(' '));
    const doi=labelNorm(paper.doi).replace(/^https?:\/\/(?:dx\.)?doi\.org\//,'');
    const fields=[paper.journal,paper.date,doi,...(paper.authorKeywords||[]),...topics];
    return {key,paper,title,authors,doi,recent:metrics._recentKeys.has(key),
      text:[title,authors,searchText(fields.filter(Boolean).join(' '))].join(' ')};
  });
}

export function searchPapers(index,input='',scope='recent') {
  const raw=labelNorm(input).replace(/^(?:https?:\/\/(?:dx\.)?doi\.org\/|doi:\s*)/,'').trim();
  const phrase=searchText(raw),tokens=phrase.split(' ').filter(Boolean);
  const matches=[];
  for(const row of index){
    if(scope!=='all'&&!row.recent)continue;
    if(!tokens.every(token=>row.text.includes(token)))continue;
    let score=0;
    if(raw&&raw===row.doi)score=4;
    else if(phrase&&row.title===phrase)score=3;
    else if(phrase&&row.title.includes(phrase))score=2;
    else if(phrase&&row.authors.includes(phrase))score=1;
    matches.push({row,score});
  }
  // Stable sorting keeps date/identifier order for ties and empty queries.
  return matches.sort((a,b)=>b.score-a.score).map(match=>match.row);
}

export function relatedPapers(metrics,focusKey,limit=6,scope='recent') {
  const center=metrics._features.get(focusKey), all=scope==='all';
  if(!center||(!all&&!metrics._recentKeys.has(focusKey))||!Number.isFinite(limit)||limit<1)return [];
  const index=all?metrics._archiveIndex:metrics._recentIndex;
  const potential=new Set(), n=all?metrics.byKey.size:metrics.recent.length;
  for(const token of [...center.tags.map(id=>'t:'+id),...center.authors.map(id=>'a:'+id)]){
    for(const other of index.get(token)||[])if(other!==focusKey)potential.add(other);
  }
  const edges=[];
  for(const key of potential){
    const other=metrics._features.get(key);
    const tags=center.tags.filter(t=>other.tags.includes(t)).map(id=>glossary.get(id));
    const named=tags.some(t=>t.group==='virus'), significant=tags.filter(t=>t.group==='research'||t.group==='vector');
    const sharedAuthorIds=center.authors.filter(id=>other.authors.includes(id));
    const classes=new Set(tags.map(t=>t.group));
    // Two crop or genus labels alone do not qualify. A second, distinct
    // research concept or crop plus observed research concept can qualify.
    if(!sharedAuthorIds.length&&!named&&!(significant.length>=2||(significant.length&&classes.size>=2)))continue;
    const tagScores=tags.map(t=>{
      const freq=index.get('t:'+t.id).size;
      const weight=({virus:2,research:1.35,vector:1.15,crop:.55,genus:.35})[t.group];
      return {t,score:weight*(1+Math.log((1+n)/(1+freq)))};
    }).sort((a,b)=>b.score-a.score||compare(a.t.id,b.t.id));
    const score=tagScores.reduce((sum,x)=>sum+x.score,0)/Math.sqrt(Math.max(1,center.tags.length)*Math.max(1,other.tags.length))+Math.min(sharedAuthorIds.length,3)*3;
    edges.push({key,paper:metrics.byKey.get(key),score,sharedKeywords:tagScores.map(({t})=>({id:t.id,ko:t.ko,en:t.en})),sharedAuthors:sharedAuthorIds.map(id=>metrics._researcherByKey.get(id).name).sort(compare)});
  }
  return edges.sort((a,b)=>b.score-a.score||latest(a.paper,b.paper)).slice(0,Math.floor(limit));
}
