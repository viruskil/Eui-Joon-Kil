import {buildMetrics, rankResearchers} from './obs-metrics.js';

const get = id => document.getElementById(id);
const copy = {
  ko:{
    skip:'분석으로 이동',lab:'국립경국대학교 바이러스학연구실',back:'논문 색인',downloadData:'데이터·인용',pageTitle:'연구 동향',intro:'최근 3년간의 제미니바이러스 연구를 주제·국가·연구자별로 살펴보세요.',recentPapers:'분석 논문',countries:'소속 국가·지역',activeResearchers:'소속국 확인 연구자',
    topics:'주제 키워드',countriesHeading:'국가별 연구',directory:'국가별 연구자',leaders:'주요 연구자 소개',loading:'분석 자료를 불러오는 중입니다.',failed:'논문 자료를 불러올 수 없습니다.',retry:'다시 불러오기',topicInfo:'각 막대는 해당 주제나 키워드가 나타난 논문 수입니다. 항목을 선택하면 논문 목록이 열립니다.',countryInfo:'저자 소속기관의 국가·지역별 논문 수입니다. 빗금은 저자 소속이 두 국가·지역 이상에 걸친 논문입니다.',directoryInfo:'국가를 선택하면 그 국가 소속으로 발표한 논문 수가 많은 연구자부터 표시합니다. 이름을 선택해 전체 수록 논문을 확인하세요.',selectCountry:'소속 국가·지역',findAuthor:'연구자 검색',rankingPeriod:'순위 산정 기간',threeYears:'최근 3년',allIndexed:'전체 수록 기간 (2020년부터)',methods:'분석 기준 및 수록 범위',topicMode:'키워드 집계 방식',themeMode:'연구 주제',authorKeywords:'저자 키워드',
    namePlaceholder:'이름 입력',allCountries:'모든 국가·지역',nav:'분석 항목',close:'닫기',partial:'일부 날짜만 제공된 논문',scope:'분석 기간',noteThemes:'제목과 요약에 나타난 동의어를 연구 주제로 묶었습니다. 같은 논문은 각 주제에서 한 번씩 집계됩니다.',authorNote:(n,t)=>'분석 논문 '+t+'편 중 저자 키워드가 확인된 '+n+'편을 집계했습니다. 키워드는 원문 표기를 따릅니다.',more:(n)=>'전체 '+n+'개 보기',less:'상위 항목만 보기',papers:n=>n+'편',people:n=>n+'명',empty:'이 조건에 해당하는 논문이 없습니다.',emptyResearchers:'이 조건에 해당하는 연구자가 없습니다.',noCountry:'소속국 미확인',countryDetail:(n)=>'두 국가·지역 이상 소속 '+n+'편',openPaper:'원문 보기',newWindow:'새 창에서 열기',entry:'논문',countryLabel:'저자 소속 국가·지역',authorLabel:'연구자',allInIndex:'2020년부터 수록된 논문',countryInPeriod:'선택 범위 논문',allYears:'2020년부터 수록된 논문',prev:'이전',next:'다음',page:(p,t)=>p+' / '+t,range:(s,e,n)=>n+'명 중 '+s+'–'+e+'번째',dialogCount:(n)=>'논문 '+n+'편',authorDetail:'저자 상세',affCountries:'확인된 소속 국가·지역',archiveCoverage:(a,c,n,x)=>'논문 '+n+'편 중 저자 소속국이 확인된 논문은 '+c+'편, 연구자 개인의 소속국을 한 명 이상 확인한 논문은 '+a+'편입니다. 날짜 정밀도가 낮아 최근 기간 포함 여부를 결정할 수 없는 논문 '+x+'편은 기간 집계에서 제외했습니다.',
    methodKeyword:'분석일을 포함해 달력 기준 최근 3년을 집계합니다. 각 수치는 목록을 갱신할 때마다 현재 색인에서 다시 계산합니다. 연구 주제와 저자 키워드는 별도로 집계합니다.',methodCountry:'여러 국가의 소속이 기재된 논문은 각 소속국에서 한 번씩 집계합니다. 소속국은 연구가 수행된 장소와 다를 수 있습니다.',methodAuthor:'연구자 순위는 2020년부터 이 사이트에 수록된 논문을 대상으로 합니다. 해당 논문의 개인별 소속이 확인된 경우에 국가에 귀속합니다. 동명이인이나 저자 표기가 불확실하면 분리될 수 있습니다. 인용 수나 연구자의 전체 경력을 평가하는 순위가 아닙니다.',overall:'전체',recent:'최근',profileSource:'연구자 식별자',knownRegion:'소속국 확인 연구자만 포함합니다.',countryNav:'이 국가 연구자 보기',sourceSummary:'분석 서지정보',
  },
  en:{
    skip:'Skip to analysis',lab:'Virology Laboratory, Gyeongkuk National University',back:'Publication index',downloadData:'Data & citation',pageTitle:'Research trends',intro:'Explore the past three years of geminivirus research by subject, affiliation country and researcher.',recentPapers:'Papers in range',countries:'Affiliation countries & regions',activeResearchers:'Researchers with known affiliations',
    topics:'Research keywords',countriesHeading:'Research by country',directory:'Researchers by country',leaders:'Featured researchers',loading:'Loading research data…',failed:'The publication data could not be loaded.',retry:'Try again',topicInfo:'Each bar counts papers mentioning the subject or keyword. Select one to open the underlying papers.',countryInfo:'Papers by author affiliation country or region. Hatching marks papers with affiliations in more than one country.',directoryInfo:'Choose a country to rank researchers by papers published with an affiliation there. Select a name to view their complete indexed bibliography.',selectCountry:'Affiliation country or region',findAuthor:'Find a researcher',rankingPeriod:'Ranking period',threeYears:'Last three years',allIndexed:'Entire index (since 2020)',methods:'Methods and coverage',topicMode:'Keyword analysis mode',themeMode:'Research themes',authorKeywords:'Author keywords',
    namePlaceholder:'Enter a name',allCountries:'All countries and regions',nav:'Analysis sections',close:'Close',partial:'Papers with partial dates',scope:'Analysis window',noteThemes:'Terms in titles and summaries are grouped into research themes. A paper counts once per theme.',authorNote:(n,t)=>'Author-supplied keywords are available for '+n+' of '+t+' papers in the window. Terms retain their original wording.',more:(n)=>'Show all '+n,less:'Show leading entries',papers:n=>n+(n===1?' paper':' papers'),people:n=>n+(n===1?' researcher':' researchers'),empty:'No indexed papers match this selection.',emptyResearchers:'No researchers match this selection.',noCountry:'Affiliation country unavailable',countryDetail:(n)=>n+(n===1?' paper':' papers')+' with affiliations in multiple countries',openPaper:'View original',newWindow:'opens in a new tab',entry:'Publication',countryLabel:'Affiliation country or region',authorLabel:'Researcher',allInIndex:'Indexed since 2020',countryInPeriod:'Papers in selected scope',allYears:'Papers indexed since 2020',prev:'Previous',next:'Next',page:(p,t)=>p+' / '+t,range:(s,e,n)=>'Showing '+s+'–'+e+' of '+n+' researchers',dialogCount:(n)=>n+(n===1?' paper':' papers'),authorDetail:'Researcher details',affCountries:'Verified affiliation countries',archiveCoverage:(a,c,n,x)=>'Of '+n+' papers in the window, '+c+' have a known affiliation country and '+a+' have a country linked to at least one named author. '+x+' papers with partial dates could not be assigned to the window.',
    methodKeyword:'The window covers three calendar years through the analysis date. Figures are recalculated from the current publication index. Research themes and author-supplied keywords are counted separately.',methodCountry:'Each paper counts once in every country represented in its author affiliations. Study locations can differ from affiliation countries.',methodAuthor:'Researcher rankings cover publications in this archive from January 1, 2020 onward. Country attribution requires evidence linking the individual author to an affiliation on that paper. Uncertain names can appear separately. Counts indicate indexed publications, not citation impact or career output.',overall:'All',recent:'Recent',profileSource:'Researcher identifier',knownRegion:'Includes researchers with a verified affiliation country.',countryNav:'View researchers in this country',sourceSummary:'Bibliographic coverage',
  },
};

let lang='ko';
try {lang=localStorage.getItem('gemini-index-language')==='en'?'en':'ko';} catch {}
let archive, m, failed=false, mode='themes', moreKeywords=false, moreCountries=false;
let selectedCountry='', authorQuery='', rankPeriod='recent', rankPage=1;
let dialogView=null, dialogPage=1;
const t=key=>copy[lang][key];
const number=n=>new Intl.NumberFormat(lang).format(n);
const label=(name,...args)=>typeof t(name)==='function'?t(name)(...args):t(name);
const compact=s=>String(s||'').normalize('NFKC').trim();
const fold=s=>compact(s).normalize('NFKD').replace(/\p{M}/gu,'').toLocaleLowerCase();
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n};
const o=(value,txt)=>new Option(txt,value);
const countryCodes=new Map();
const aliases={'south korea':'KR','republic of korea':'KR','united states':'US','united kingdom':'GB','turkey':'TR','türkiye':'TR','iran':'IR','russia':'RU','taiwan':'TW','czechia':'CZ','myanmar':'MM','democratic republic of the congo':'CD','republic of the congo':'CG','côte d’ivoire':'CI','laos':'LA','vietnam':'VN','tanzania':'TZ'};
const displays={};
if(typeof Intl.DisplayNames==='function'){
  displays.ko=new Intl.DisplayNames(['ko'],{type:'region'});displays.en=new Intl.DisplayNames(['en'],{type:'region'});
  for(let a=65;a<=90;a++)for(let b=65;b<=90;b++){const c=String.fromCharCode(a,b),v=displays.en.of(c);if(v!==c){countryCodes.set(fold(v),c);countryCodes.set(fold(c),c)}}
}
for(const [a,c] of Object.entries(aliases))countryCodes.set(fold(a),c);
function region(v){const c=countryCodes.get(fold(v));return c&&displays[lang]?displays[lang].of(c):v}
function validLink(value){try{const u=new URL(value);return ['https:','http:'].includes(u.protocol)?u.href:''}catch{return ''}}
function paperLink(p){return validLink(p.url)||(/^10\.\d{4,9}\/\S+$/i.test(p.doi||'')?'https://doi.org/'+p.doi:'')}
function original(p,cls,text){const url=paperLink(p);const a=el(url?'a':'span',cls,text);if(url){a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label',text+' ('+t('newWindow')+')')}return a}
function dateText(v){return lang==='ko'?String(v||'').replaceAll('-','.'):String(v||'')}
function sortPapers(rows){return [...rows].sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))||a.title.localeCompare(b.title,lang))}
function staticText(){document.documentElement.lang=lang;document.title=t('pageTitle')+' · Geminivirus Observatory';document.querySelectorAll('[data-t]').forEach(n=>n.textContent=t(n.dataset.t));document.querySelectorAll('[data-lang]').forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.lang===lang)));get('section-nav').setAttribute('aria-label',t('nav'));get('close-dialog').setAttribute('aria-label',t('close'));get('research-name').placeholder=t('namePlaceholder')}
function setLanguage(next){lang=next;try{localStorage.setItem('gemini-index-language',lang)}catch{}staticText();if(m){render();if(dialogView)renderDialog()}else if(failed)showFailure()}
document.querySelectorAll('[data-lang]').forEach(n=>n.addEventListener('click',()=>setLanguage(n.dataset.lang)));
function themeName(x){return x[lang]||x.en||x.ko||x.name||x.id}
function activeRows(){return mode==='themes'?m.keywords:(m.authorKeywords||[])}
function barSection(type){
  const country=type==='countries';const rows=country?m.countries:activeRows();
  const limit=8, all=country?moreCountries:moreKeywords, shown=all?rows:rows.slice(0,limit);
  const container=get(country?'country-bars':'keyword-bars');container.replaceChildren();
  const max=Math.max(1,...rows.map(x=>x.count));
  for(const row of shown){
    const title=country?region(row.name):themeName(row);
    const btn=el('button','rank-bar');btn.type='button';
    btn.setAttribute('aria-label',title+', '+label('papers',row.count)+(country?', '+label('countryDetail',row.international):''));
    const track=el('span','bar-track'),fill=el('span','bar-fill');track.setAttribute('aria-hidden','true');fill.style.width=100*row.count/max+'%';
    if(country&&row.international>0){const intl=el('span','bar-international');intl.style.width=100*Math.min(row.count,row.international)/row.count+'%';fill.append(intl)}
    track.append(fill);btn.append(el('span','rank-label',title),track,el('span','bar-count',number(row.count)));
    btn.addEventListener('click',()=>openDialog({kind:country?'country':mode==='themes'?'theme':'keyword',row},btn));container.append(btn);
  }
  if(!shown.length)container.append(el('p','empty',t('empty')));
  const more=get(country?'more-countries':'more-keywords');more.hidden=rows.length<=limit;more.setAttribute('aria-expanded',String(all));more.textContent=all?t('less'):label('more',number(rows.length));
}
function updateCharts(){
  get('mode-themes').setAttribute('aria-pressed',String(mode==='themes'));get('mode-authors').setAttribute('aria-pressed',String(mode==='authors'));
  get('keyword-note').textContent=mode==='themes'?t('noteThemes'):label('authorNote',number(m.coverage.recentWithAuthorKeywords||0),number(m.recent.length));
  barSection('keywords');barSection('countries')
}
function pager(host,current,total,onChange){
  host.replaceChildren();if(total<=1)return;
  const prev=el('button','',t('prev')),next=el('button','',t('next'));
  prev.type=next.type='button';prev.disabled=current<=1;next.disabled=current>=total;
  prev.addEventListener('click',()=>onChange(current-1));next.addEventListener('click',()=>onChange(current+1));
  host.append(prev,el('span','',label('page',number(current),number(total))),next)
}
function countFor(r,c,p){return c?(p==='all'?r.countryPapers:r.countryRecentPapers)?.[c]?.length||0:(p==='all'?r.papers:r.recentPapers)?.length||0}
function renderDirectory(resetOptions=true){
  if(resetOptions){
    const set=new Set(m.researchers.flatMap(a=>a.countries||[]));const select=get('research-country');if(selectedCountry&&!set.has(selectedCountry))selectedCountry='';
    select.replaceChildren(o('',t('allCountries')),...[...set].sort((a,b)=>region(a).localeCompare(region(b),lang)).map(c=>o(c,region(c))));select.value=selectedCountry;
    get('rank-period').value=rankPeriod;
  }
  const ranked=rankResearchers(m,selectedCountry,rankPeriod);
  const withRank=[];let lastCount=-1,displayRank=0;
  for(const [i,r] of ranked.entries()){
    const value=countFor(r,selectedCountry,rankPeriod);
    if(value!==lastCount){displayRank=i+1;lastCount=value}
    if(!authorQuery||fold(r.name).includes(fold(authorQuery)))withRank.push({r,value,displayRank});
  }
  const pageSize=10,total=withRank.length,totalPages=Math.max(1,Math.ceil(total/pageSize));rankPage=Math.min(Math.max(1,rankPage),totalPages);
  const offset=(rankPage-1)*pageSize,shown=withRank.slice(offset,offset+pageSize);const host=get('research-list');host.replaceChildren();
  get('author-count').textContent=total?label('range',number(offset+1),number(offset+shown.length),number(total))+' · '+t('knownRegion'):t('emptyResearchers');
  for(const {r,value,displayRank} of shown){
    const b=el('button','researcher-row');b.type='button';const author=el('span');author.append(el('span','research-name',r.name),el('span','author-regions',[...r.countries].map(region).sort((a,b)=>a.localeCompare(b,lang)).join(' · ')));
    b.append(el('span','rank-num',number(displayRank)),author,el('span','research-num',label('papers',value)));
    b.addEventListener('click',()=>openDialog({kind:'author',r},b));host.append(b)
  }
  pager(get('directory-pager'),rankPage,totalPages,p=>{rankPage=p;renderDirectory(false);get('research-list').scrollIntoView({block:'nearest'})});
}
function countryDeepLink(v){try{const u=new URL(location.href);if(v)u.searchParams.set('country',v);else u.searchParams.delete('country');history.replaceState(null,'',u)}catch{}}
function chooseCountry(v){selectedCountry=v;authorQuery='';get('research-name').value='';rankPage=1;countryDeepLink(v);renderDirectory()}
function paperRow(p){const row=el('article','paper-item');row.append(original(p,'paper-title',p.title));row.append(el('p','paper-meta',[dateText(p.date),p.journal,(p.authors||[]).join(', ')].filter(Boolean).join(' · ')));return row}
function monthlyChart(papers) {
  const start=new Date(m.startInclusive+'T00:00:00Z');
  const end=new Date(m.end+'T00:00:00Z');
  const months=new Map();
  const fmt=new Intl.DateTimeFormat(lang,{month:'short',timeZone:'UTC'});
  for(const cursor=new Date(Date.UTC(start.getUTCFullYear(),start.getUTCMonth(),1));cursor<=end;cursor.setUTCMonth(cursor.getUTCMonth()+1)){
    const key=cursor.toISOString().slice(0,7);
    months.set(key,{label:fmt.format(cursor),count:0});
  }
  for(const p of papers){const month=months.get(String(p.date||'').slice(0,7));if(month)month.count++}
  const max=Math.max(1,...[...months.values()].map(row=>row.count));
  const figure=el('figure','month-chart');
  const cap=el('figcaption');
  cap.append(el('strong','',lang==='ko'?'월별 논문 수':'Publications by month'));
  cap.append(el('span','',dateText(m.startInclusive)+' – '+dateText(m.end)));
  figure.append(cap);
  let currentYear='', bars, monthlyTotal=0;
  for(const [key,row] of months){
    const year=key.slice(0,4);
    if(year!==currentYear){
      currentYear=year;
      const group=el('div','month-year');
      const yearLabel=el('strong','month-year-label',year);
      bars=el('ol','month-bars');bars.setAttribute('aria-label',year);
      group.append(yearLabel,bars);figure.append(group);
    }
    const cell=el('li'),track=el('span','month-bar-track'),fill=el('span','month-bar-fill');
    const startDay=key===m.startInclusive.slice(0,7)?m.startInclusive.slice(8):'01';
    const monthEnd=new Date(Date.UTC(Number(year),Number(key.slice(5,7)),0)).toISOString().slice(8,10);
    const endDay=key===m.end.slice(0,7)?m.end.slice(8):monthEnd;
    const partial=startDay!=='01'||endDay!==monthEnd;
    const localized=dateText(key+'-'+startDay)+' – '+dateText(key+'-'+endDay);
    const month=Number(key.slice(5,7));
    cell.style.setProperty('--month-slot',month);
    cell.style.setProperty('--half-slot',(month-1)%6+1);
    cell.title=localized+' · '+label('papers',row.count);
    fill.style.height=(100*row.count/max)+'%';track.setAttribute('aria-hidden','true');track.append(fill);
    cell.append(el('span','month-value',number(row.count)),track,el('span','month-label',row.label));
    if(partial)cell.append(el('span','month-days',Number(startDay)+'–'+Number(endDay)));
    bars.append(cell);monthlyTotal+=row.count;
  }
  const missing=papers.length-monthlyTotal;
  if(missing)figure.append(el('p','small-note',lang==='ko'?'게재 연도만 확인된 논문 '+number(missing)+'편은 월별 막대에서 제외했습니다.':number(missing)+' papers have only a publication year and cannot be assigned to a month.'));
  return figure;
}
function openDialog(v){
  if(v.kind==='author'){
    const url=new URL(location.href);
    if(url.searchParams.get('researcher')!==v.r.key){
      url.searchParams.set('researcher',v.r.key);
      if(selectedCountry)url.searchParams.set('country',selectedCountry);
      url.hash='researchers';
      history.pushState({insightsProfile:v.r.key},'',url);
    }
  }
  dialogView=v;dialogPage=1;renderDialog();
  const d=get('paper-dialog');if(!d.open)d.showModal();get('close-dialog').focus();
}
function renderDialog(){
  if(!dialogView)return;const {kind,row,r}=dialogView;const body=get('dialog-content');body.replaceChildren();let papers=[];
  if(kind==='author'){
    get('dialog-title').textContent=r.name;get('dialog-kicker').textContent=t('authorDetail');
    body.append(el('p','profile-note',t('affCountries')+' · '+r.countries.map(region).sort((a,b)=>a.localeCompare(b,lang)).join(', ')));
    const counts=el('div','profile-counters');counts.append(el('span','',t('countryInPeriod')+' · '+label('papers',countFor(r,selectedCountry,rankPeriod))),el('span','',t('allInIndex')+' · '+label('papers',r.papers.length)));
    body.append(counts);papers=sortPapers(r.papers);
    const id=String(r.key);
    const url=/^A\d+$/i.test(id)?'https://openalex.org/'+id:/^orcid:\d{4}-\d{4}-\d{4}-\d{3}[0-9X]$/i.test(id)?'https://orcid.org/'+id.slice(6):'';
    if(url){const a=el('a','profile-id',url.includes('orcid.org')?'ORCID ↗':'OpenAlex ↗');a.href=url;a.rel='noopener noreferrer';a.target='_blank';body.append(a)}
  }else{
    get('dialog-title').textContent=kind==='country'?region(row.name):themeName(row);
    get('dialog-kicker').textContent=kind==='country'?t('countriesHeading'):kind==='keyword'?t('authorKeywords'):t('themeMode');
    let desc=label('dialogCount',row.count);if(kind==='country')desc+=' · '+label('countryDetail',row.international);
    body.append(el('p','profile-note',desc));papers=sortPapers(row.papers);body.append(monthlyChart(papers));
    if(kind==='country'&&m.researchers.some(r=>r.countries.includes(row.name))){const btn=el('button','more-bars',t('countryNav'));btn.type='button';btn.addEventListener('click',()=>{get('paper-dialog').close();chooseCountry(row.name);get('researchers').scrollIntoView({block:'start'});get('research-country').focus({preventScroll:true})});body.append(btn)}
  }
  const pageSize=12,pages=Math.max(1,Math.ceil(papers.length/pageSize));dialogPage=Math.min(dialogPage,pages);
  for(const p of papers.slice((dialogPage-1)*pageSize,dialogPage*pageSize))body.append(paperRow(p));
  if(!papers.length)body.append(el('p','empty',t('empty')));pager(get('dialog-pager'),dialogPage,pages,p=>{dialogPage=p;renderDialog();get('paper-dialog').scrollTop=0});
}
get('close-dialog').addEventListener('click',()=>get('paper-dialog').close());
get('paper-dialog').addEventListener('close',()=>{
  const key=dialogView?.kind==='author'?dialogView.r.key:null;
  dialogView=null;
  const u=new URL(location.href);
  if(!key||u.searchParams.get('researcher')!==key)return;
  if(history.state?.insightsProfile===key)history.back();
  else{u.searchParams.delete('researcher');history.replaceState(null,'',u)}
});
function syncProfile(){
  if(!m)return;
  const url=new URL(location.href);
  const key=url.searchParams.get('researcher');
  if(key){
    const r=m.researchers.find(row=>row.key===key&&row.countries.length);
    if(r){openDialog({kind:'author',r});return}
    url.searchParams.delete('researcher');history.replaceState(null,'',url);
  }
  if(dialogView?.kind==='author'&&get('paper-dialog').open)get('paper-dialog').close();
}
window.addEventListener('popstate',syncProfile);
get('paper-dialog').addEventListener('click',e=>{if(e.target!==get('paper-dialog'))return;const d=e.target.getBoundingClientRect();if(e.clientX<d.left||e.clientX>d.right||e.clientY<d.top||e.clientY>d.bottom)get('paper-dialog').close()});
get('research-country').addEventListener('change',()=>{selectedCountry=get('research-country').value;rankPage=1;countryDeepLink(selectedCountry);renderDirectory(false)});
get('research-name').addEventListener('input',()=>{authorQuery=get('research-name').value;rankPage=1;renderDirectory(false)});
get('rank-period').addEventListener('change',()=>{rankPeriod=get('rank-period').value;rankPage=1;renderDirectory(false)});
get('mode-themes').addEventListener('click',()=>{mode='themes';moreKeywords=false;updateCharts()});
get('mode-authors').addEventListener('click',()=>{mode='authors';moreKeywords=false;updateCharts()});
get('more-keywords').addEventListener('click',()=>{moreKeywords=!moreKeywords;barSection('keywords')});
get('more-countries').addEventListener('click',()=>{moreCountries=!moreCountries;barSection('countries')});
function render(){
  get('window').textContent=dateText(m.startInclusive)+' – '+dateText(m.end);
  get('total-papers').textContent=number(m.recent.length);get('total-countries').textContent=number(m.countries.length);
  get('total-researchers').textContent=number(rankResearchers(m,'','recent').length);
  updateCharts();renderDirectory();
  const details=get('methods-text');details.replaceChildren(...['methodKeyword','methodCountry','methodAuthor'].map(k=>el('p','',t(k))));
  details.append(el('p','',label('archiveCoverage',number(m.coverage.authorships),number(m.coverage.countries),number(m.recent.length),number(m.partialExcluded))));
  const sources=el('p','method-source');
  const links=[
    ['OpenAlex · '+(lang==='ko'?'저자 및 소속 정보':'Author affiliations'),'https://docs.openalex.org/api-entities/works/work-object/authorship-object'],
    ['PubMed · '+t('authorKeywords'),'https://dtd.nlm.nih.gov/ncbi/pubmed/doc/out/250101/el-KeywordList.html']
  ];
  for(const [title,url] of links){const a=el('a','',title+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';sources.append(a)}
  details.append(sources);
}
function showFailure(){const state=get('load-state');state.hidden=false;state.textContent=t('failed');const again=el('button','',t('retry'));again.type='button';again.addEventListener('click',load);state.append(again)}
async function load(){
  failed=false;get('load-state').hidden=false;get('load-state').textContent=t('loading');
  try{
    const response=await fetch(new URL('./data/papers.json', import.meta.url),{cache:'no-store'});if(!response.ok)throw Error('Unable to load catalog');
    archive=await response.json();if(!Array.isArray(archive.papers)||!archive.asOf)throw Error('Malformed catalog');
    m=buildMetrics(archive.papers,archive.asOf);
    get('content').hidden=false;get('load-state').hidden=true;
    const params=new URL(location.href).searchParams;
    const profile=params.has('researcher')?m.researchers.find(r=>r.key===params.get('researcher')):null;
    selectedCountry=params.get('country')||profile?.countries[0]||(m.researchers.some(r=>r.countries.includes('South Korea'))?'South Korea':'');
    render();
    syncProfile();
    if(location.hash){const id=location.hash.slice(1);if(['keywords','countries','researchers'].includes(id))requestAnimationFrame(()=>get(id).scrollIntoView({block:'start'}))}
  }catch(error){get('content').hidden=true;failed=true;showFailure();console.error(error)}
}
staticText();load();
