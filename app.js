/* Fire Prayer Vision Ministries: shared layout, data and motion */
const I = {
  phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  arrow:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  up:'<path d="m18 15-6-6-6 6"/>',
  chevL:'<path d="m15 18-6-6 6-6"/>', chevR:'<path d="m9 18 6-6-6-6"/>',
  clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  book:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  calPlus:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M12 14v4M10 16h4"/>',
  youtube:'<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',
  fb:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  wa:'<path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>', x:'<path d="M18 6 6 18M6 6l12 12"/>',
  lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  play:'<polygon points="6 3 20 12 6 21 6 3"/>',
  quote:'<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>'
};
const svg = (n, cls='') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I[n]}</svg>`;
const fsvg = n => `<svg viewBox="0 0 24 24">${I[n]}</svg>`;

/* ---------- Content (in production this comes from the admin panel / API) ---------- */
const CHURCH = {
  ta:'அக்கினி ஜெப தரிசன ஊழியங்கள்', en:'Fire Prayer Vision Ministries',
  ministry:'அக்கினி ஜெப தரிசன ஊழியங்கள்', ministryEn:'Fire Prayer Vision Ministries',
  address:'No.1, R.K. நகர், ஆலங்குடி ரோடு, உசிலங்குளம் (அஞ்சல்), புதுக்கோட்டை – 622 001',
  office:'சகாயமாதா காம்ப்ளக்ஸ், கீழராஜ வீதி, புதுக்கோட்டை',
  phone:'04322 266747', officePhone:'04322 227913', email:'sagayamfpvm@gmail.com',
  branches:['அரசடிப்பட்டி','தென்னந்திரையன்பட்டி','இச்சடி','ரெகுநாதபுரம்','ஆலங்குடி','அறந்தாங்கி']
};
/* ---------- Branch churches ----------
   Fill in each branch below. Empty values show a "coming soon" placeholder on the page.
   photo / pastor.photo: put the image in the img folder, e.g. 'img/branches/alangudi.jpg'
   services: [{day:'ஞாயிறு', ta:'ஞாயிறு ஆராதனை', t:'காலை 9.00 – 11.00'}, ...]                        */
const BRANCHES = [
  {slug:'arasadipatti', ta:'அரசடிப்பட்டி', en:'Arasadipatti', address:'', phone:'', map:'', photo:'', pastor:{name:'', photo:''}, services:[]},
  {slug:'thennanthiraiyanpatti', ta:'தென்னந்திரையன்பட்டி', en:'Thennanthiraiyanpatti', address:'', phone:'', map:'', photo:'', pastor:{name:'', photo:''}, services:[]},
  {slug:'ichadi', ta:'இச்சடி', en:'Ichadi', address:'', phone:'', map:'', photo:'', pastor:{name:'', photo:''}, services:[]},
  {slug:'regunathapuram', ta:'ரெகுநாதபுரம்', en:'Regunathapuram', address:'', phone:'', map:'', photo:'', pastor:{name:'', photo:''}, services:[]},
  {slug:'alangudi', ta:'ஆலங்குடி', en:'Alangudi', address:'', phone:'', map:'', photo:'', pastor:{name:'', photo:''}, services:[]},
  {slug:'aranthangi', ta:'அறந்தாங்கி', en:'Aranthangi', address:'', phone:'', map:'', photo:'', pastor:{name:'', photo:''}, services:[]}
];
const branchUrl = b => `branch.html?b=${b.slug}`;
const esc = v => String(v??'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const SUNDAY = [
  {n:'01',eb:'FIRST SERVICE',ta:'முதல் ஆராதனை',t:'காலை 5.00 – 7.30',s:[5,0],icon:'sun'},
  {n:'02',eb:'SECOND SERVICE',ta:'இரண்டாம் ஆராதனை',t:'காலை 8.30 – 11.30',s:[8,30],icon:'sun'},
  {n:'03',eb:'YOUTH SERVICE',ta:'வாலிபர் ஆராதனை',t:'மதியம் 3.30 – 4.30',s:[15,30],icon:'users'},
  {n:'04',eb:'DELIVERANCE SERVICE',ta:'விடுதலை ஆராதனை',t:'மாலை 6.00 – 7.30',s:[18,0],icon:'flame'}
];
const DAILY = [
  {ta:'காலை தியான ஆராதனை',en:'Morning devotion',t:'காலை 5.00 – 6.00',s:[5,0]},
  {ta:'அப்போஸ்தல ஜெப நேரம்',en:'Apostolic prayer hour',t:'காலை 11.00 – மதியம் 1.00',s:[11,0]}
];
const WEEKLY = [
  {d:1,day:'திங்கள்',dEn:'MON',ta:'தானியேல் ஜெபக்குழு',en:'Daniel prayer group',t:'மாலை 6.00 – 7.00',s:[18,0]},
  {d:3,day:'புதன்',dEn:'WED',ta:'குடும்ப ஆசீர்வாத கூடுகை',en:'Family blessing meeting',t:'மாலை 6.00 – 7.30',s:[18,0]},
  {d:4,day:'வியாழன்',dEn:'THU',ta:'வேத ஆராய்ச்சி கூட்டம்',en:'Bible study',t:'மாலை 6.00 – 7.30',s:[18,0]},
  {d:5,day:'வெள்ளி',dEn:'FRI',ta:'பெண்கள் தெபொராள் ஜெபக் கூடுகை',en:"Women's Deborah prayer meeting",t:'காலை 11.00 – மதியம் 1.00',s:[11,0]}
];
const MONTHLY = [
  {rule:{type:'day',n:1},when:'மாதத்தின் முதல் நாள்',ta:'வாக்குத்தத்த ஆராதனை',en:'Promise service',t:'காலை 5.00 – 6.30',s:[5,0]},
  {rule:{type:'nth',dow:5,n:1},when:'முதல் வெள்ளிக்கிழமை',ta:'முழு இரவு ஜெபம்',en:'All-night prayer',t:'இரவு 9.00 – அதிகாலை 5.00',s:[21,0],feature:true},
  {rule:{type:'nth',dow:6,n:3},when:'மூன்றாம் சனிக்கிழமை',ta:'திறப்பின் வாசல் உபவாச ஜெபம்',en:'Fasting prayer',t:'காலை 9.00 – மதியம் 3.00',s:[9,0]},
  {rule:{type:'nth',dow:5,n:4},when:'நான்காம் வெள்ளிக்கிழமை',ta:'அற்புத சுகமளிக்கும் கூட்டம்',en:'Miracle healing meeting',t:'மாலை 6.00 – இரவு 8.30',s:[18,0]},
  {rule:{type:'nth',dow:5,n:4},when:'நான்காம் வெள்ளி – சனி',ta:'சங்கிலித் தொடர் ஜெபம்',en:'24-hour chain prayer',t:'வெள்ளி இரவு 12.00 – சனி இரவு 12.00',s:[24,0]},
  {rule:{type:'last'},when:'மாதத்தின் கடைசி நாள்',ta:'நன்றி ஸ்தோத்திர கூட்டம்',en:'Thanksgiving meeting',t:'மாலை 6.00 – இரவு 7.30',s:[18,0]}
];
const TA_MONTH=['ஜன','பிப்','மார்','ஏப்','மே','ஜூன்','ஜூலை','ஆக','செப்','அக்','நவ','டிச'];
const TA_DAY=['ஞாயிறு','திங்கள்','செவ்வாய்','புதன்','வியாழன்','வெள்ளி','சனி'];

function ruleDate(rule, y, m){
  if(rule.type==='day') return new Date(y,m,rule.n);
  if(rule.type==='last') return new Date(y,m+1,0);
  const first=new Date(y,m,1); const off=(rule.dow-first.getDay()+7)%7; return new Date(y,m,1+off+7*(rule.n-1));
}
function upcomingEvents(from=new Date(), months=2){
  const out=[];
  for(let k=0;k<=months;k++){
    const y=from.getFullYear(), m=from.getMonth()+k;
    MONTHLY.forEach(ev=>{ const d=ruleDate(ev.rule,y,m); d.setHours(ev.s[0],ev.s[1]); if(d>=from) out.push({...ev,date:d}); });
  }
  return out.sort((a,b)=>a.date-b.date);
}
function nextService(now=new Date()){
  const list=[];
  for(let k=0;k<8;k++){
    const day=new Date(now.getFullYear(),now.getMonth(),now.getDate()+k); const dow=day.getDay();
    const add=(e,label)=>{const d=new Date(day); d.setHours(e.s[0],e.s[1],0,0); if(d>now) list.push({name:e.ta,label,date:d});};
    if(dow===0) SUNDAY.forEach(e=>add(e,'ஞாயிறு')); else DAILY.forEach(e=>add(e,TA_DAY[dow]));
    WEEKLY.filter(w=>w.d===dow).forEach(e=>add(e,TA_DAY[dow]));
  }
  upcomingEvents(now,1).forEach(e=>list.push({name:e.ta,label:'சிறப்பு',date:e.date}));
  return list.sort((a,b)=>a.date-b.date)[0];
}
const fmtTime = d => { const h=d.getHours(), m=String(d.getMinutes()).padStart(2,'0'); const p=h<12?'காலை':h<16?'மதியம்':h<19?'மாலை':'இரவு'; const hh=h%12||12; return `${p} ${hh}.${m}`; };

/* ---------- Layout ---------- */
const PAGES=[['index.html','முகப்பு'],['about.html','எங்களைப் பற்றி'],['worship.html','சபைகள்'],['sermons.html','செய்திகள்'],['events.html','நிகழ்வுகள்'],['prayer.html','ஜெப விண்ணப்பம்'],['contact.html','தொடர்பு']];
const CHURCH_MENU = () => [['worship.html', 'தலைமை சபை · புதுக்கோட்டை'], ...BRANCHES.map(b=>[branchUrl(b), b.ta])];
const churchesActive = active => active==='worship.html' || active==='branch.html';
function navItem([h,l], active){
  if(h!=='worship.html') return `<a href="${h}" class="${h===active?'active':''}">${l}</a>`;
  const here = location.pathname.split('/').pop()==='branch.html' ? 'branch.html?b='+new URLSearchParams(location.search).get('b') : active;
  return `<div class="dd"><button class="dd-btn ${churchesActive(active)?'active':''}" aria-expanded="false" aria-haspopup="true">${l}<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg></button>
    <div class="dd-menu">${CHURCH_MENU().map(([u,t])=>`<a href="${u}" class="${u===here?'current':''}">${t}</a>`).join('')}</div></div>`;
}
function mobileItem([h,l], i, active){
  if(h!=='worship.html') return `<a href="${h}" style="--i:${i}" class="${h===active?'active':''}"><small>0${i+1}</small>${l}</a>`;
  return `<div class="mm-group" style="--i:${i}"><span class="mm-label ${churchesActive(active)?'active':''}"><small>0${i+1}</small>${l}</span><div class="mm-sub">${CHURCH_MENU().map(([u,t])=>`<a href="${u}">${t}</a>`).join('')}</div></div>`;
}
function header(active){
  return `
  <div class="utility"><div class="container">
    <div class="u-left">
      <a class="u-item" href="tel:04322266747">${svg('phone')}${CHURCH.phone}</a>
      <a class="u-item" href="mailto:${CHURCH.email}">${svg('mail')}${CHURCH.email}</a>
      <span class="u-item">${svg('pin')}R.K. நகர், ஆலங்குடி ரோடு, புதுக்கோட்டை</span>
    </div>
    <div class="u-right">
      <a class="live-pill" href="sermons.html"><i class="live-dot"></i>LIVE · ${CHURCH.ministryEn}</a>
      <button class="lang">${svg('globe','')}தமிழ் <span>/ EN</span></button>
    </div>
  </div></div>
  <header class="site-header"><div class="container">
    <a class="brand" href="index.html"><img src="img/fpvm-logo.png" alt="${CHURCH.en} logo"><div><div class="b-ta">${CHURCH.ta}</div><div class="b-en">FIRE PRAYER VISION MINISTRIES</div></div></a>
    <nav class="nav">${PAGES.filter(p=>p[0]!=='prayer.html').map(p=>navItem(p,active)).join('')}</nav>
    <a class="btn btn-primary hide-sm" href="prayer.html">ஜெப விண்ணப்பம் ${svg('arrow')}</a>
    <button class="menu-btn" aria-label="Menu">${svg('menu')}</button>
  </div></header>
  <div class="m-menu"><div class="mm-inner">
    <button class="mm-close" aria-label="Close">${svg('x')}</button>
    ${PAGES.map((p,i)=>mobileItem(p,i,active)).join('')}
    <div class="mm-foot"><a class="btn btn-primary" href="prayer.html">ஜெப விண்ணப்பம் ${svg('arrow')}</a></div>
  </div></div>`;
}
/* Sticky "worship times" tab on the side of every page, opens a small panel */
function worshipTab(){
  if(document.body.dataset.page==='worship.html') return '';
  const row=(n,t)=>`<li><span>${n}</span><b>${t}</b></li>`;
  return `
  <button class="wt-tab" aria-expanded="false" aria-controls="wt-panel">${svg('clock')}<span>ஆராதனை நேரங்கள்</span></button>
  <div class="wt-overlay"></div>
  <aside class="wt-panel" id="wt-panel" role="dialog" aria-modal="true" aria-label="ஆராதனை நேரங்கள்" hidden>
    <div class="wt-head"><h3>ஆராதனை நேரங்கள்</h3><button class="wt-close" aria-label="Close">${svg('x')}</button></div>
    <div class="wt-next"><span class="lbl">அடுத்த ஆராதனை · NEXT</span><b class="nm"></b><span class="when"></span></div>
    <h4>ஞாயிறு ஆராதனைகள்</h4><ul>${SUNDAY.map(x=>row(x.ta,x.t)).join('')}</ul>
    <h4>தினமும்</h4><ul>${DAILY.map(x=>row(x.ta,x.t)).join('')}</ul>
    <h4>வாரக் கூட்டங்கள்</h4><ul>${WEEKLY.map(x=>row(`${x.day} · ${x.ta}`,x.t)).join('')}</ul>
    <a class="btn btn-primary" href="worship.html">எல்லா நேரங்களும் ${svg('arrow')}</a>
  </aside>`;
}
function initWorshipTab(){
  const tab=document.querySelector('.wt-tab'); if(!tab) return;
  const panel=document.getElementById('wt-panel'), ov=document.querySelector('.wt-overlay');
  const ns=nextService(); if(ns){ panel.querySelector('.nm').textContent=ns.name; panel.querySelector('.when').textContent=`${ns.label} · ${ns.date.getDate()} ${TA_MONTH[ns.date.getMonth()]} · ${fmtTime(ns.date)}`; }
  const set=o=>{ if(o) panel.hidden=false; requestAnimationFrame(()=>document.body.classList.toggle('wt-open',o)); tab.setAttribute('aria-expanded',o);
    if(o) setTimeout(()=>panel.querySelector('.wt-close').focus(),50); else { tab.focus({preventScroll:true}); setTimeout(()=>{ if(!document.body.classList.contains('wt-open')) panel.hidden=true; },400); } };
  tab.addEventListener('click',()=>set(true));
  panel.querySelector('.wt-close').addEventListener('click',()=>set(false));
  ov.addEventListener('click',()=>set(false));
  document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&document.body.classList.contains('wt-open')) set(false); });
}
function footer(){
  return `
  <div class="cta-band" data-reveal>
    <div><h3>இந்த ஞாயிறு எங்களுடன் ஆராதிக்க வாருங்கள்</h3><p>முதல் ஆராதனை காலை 5.00 மணிக்கு. உங்கள் குடும்பத்தோடு வருக!</p></div>
    <div class="ctas"><a class="btn btn-primary" href="worship.html">ஆராதனை நேரங்கள் ${svg('arrow')}</a><a class="btn btn-ghost" href="contact.html">வழி காட்டு ${svg('pin')}</a></div>
  </div>
  <footer><div class="container">
    <div class="f-grid">
      <div class="f-brand">
        <div class="f-logos"><img src="img/fpvm-logo.png" alt="${CHURCH.ministryEn} logo"></div>
        <p>${CHURCH.ta}<br>${CHURCH.en}, Pudukkottai</p>
        <div class="socials"><a href="#" aria-label="YouTube">${svg('youtube')}</a><a href="#" aria-label="Facebook">${svg('fb')}</a><a href="#" aria-label="WhatsApp">${svg('wa')}</a></div>
      </div>
      <div><h6>பக்கங்கள்</h6>${PAGES.map(([h,l])=>`<a href="${h}">${h==='worship.html'?'ஆராதனை நேரங்கள்':l}</a>`).join('')}</div>
      <div><h6>கிளை சபைகள்</h6>${BRANCHES.map(b=>`<a href="${branchUrl(b)}">${b.ta}</a>`).join('')}</div>
      <div class="f-contact"><h6>தொடர்புக்கு</h6>
        <div>${svg('pin')}<span>${CHURCH.address}</span></div>
        <div>${svg('phone')}<span>${CHURCH.phone} (சபை)<br>${CHURCH.officePhone} (அலுவலகம்)</span></div>
        <div>${svg('mail')}<span>${CHURCH.email}</span></div>
      </div>
    </div>
    <div class="f-bottom"><span>© 2026 ${CHURCH.en}, Pudukkottai.</span><span>“ஜெபமே ஜெயம்” · Prayer Brings Victory</span></div>
  </div></footer>
  <a class="to-top" href="#top" aria-label="Back to top">${svg('up')}</a>
  ${worshipTab()}`;
}

/* ---------- Motion ---------- */
function splitWords(el){ el.innerHTML = el.innerHTML.split(/(<br>)/).map(part=> part==='<br>'?part: part.split(' ').filter(Boolean).map((w,i)=>`<span class="w"><span style="animation-delay:${(0.25+i*0.09).toFixed(2)}s">${w}</span></span>`).join(' ')).join(''); }

function initReveal(){
  const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{threshold:.15,rootMargin:'0px 0px -60px 0px'});
  document.querySelectorAll('[data-stagger]').forEach(g=>[...g.children].forEach((c,i)=>{ c.setAttribute('data-reveal',c.getAttribute('data-reveal')||''); c.style.setProperty('--d',(i*0.09)+'s'); }));
  document.querySelectorAll('[data-reveal],.mask-reveal,.b-map,.photo').forEach(el=>io.observe(el));
  const cio=new IntersectionObserver(es=>es.forEach(e=>{ if(!e.isIntersecting) return; const el=e.target, to=+el.dataset.count; let t0; const step=t=>{ t0??=t; const p=Math.min((t-t0)/1400,1); el.textContent=Math.round(to*(1-Math.pow(1-p,3))); if(p<1) requestAnimationFrame(step); }; requestAnimationFrame(step); cio.unobserve(el); }),{threshold:.6});
  document.querySelectorAll('[data-count]').forEach(el=>cio.observe(el));
}
function initDropdown(){
  document.querySelectorAll('.dd').forEach(dd=>{
    const btn=dd.querySelector('.dd-btn'), set=o=>{dd.classList.toggle('open',o); btn.setAttribute('aria-expanded',o);};
    btn.addEventListener('click',e=>{ e.stopPropagation(); set(!dd.classList.contains('open')); });
    document.addEventListener('click',e=>{ if(!dd.contains(e.target)) set(false); });
    dd.addEventListener('keydown',e=>{ if(e.key==='Escape'){ set(false); btn.focus(); } });
  });
}
function initHeader(){
  const h=document.querySelector('.site-header'), top=document.querySelector('.to-top');
  const on=()=>{ h.classList.toggle('scrolled',scrollY>60); top&&top.classList.toggle('show',scrollY>700); };
  addEventListener('scroll',on,{passive:true}); on();
  const mm=document.querySelector('.m-menu');
  document.querySelector('.menu-btn')?.addEventListener('click',()=>mm.classList.add('open'));
  document.querySelector('.mm-close')?.addEventListener('click',()=>mm.classList.remove('open'));
}
function initCurtain(){
  const c=document.createElement('div'); c.className='curtain enter'; c.innerHTML='<img src="img/fpvm-logo.png" alt="">'; document.body.appendChild(c);
  document.addEventListener('click',e=>{ const a=e.target.closest('a[href$=".html"],a[href*=".html?"]'); if(!a||e.metaKey||e.ctrlKey) return; e.preventDefault(); c.className='curtain leave'; setTimeout(()=>location.href=a.href,650); });
}
function initHero(){
  const slides=[...document.querySelectorAll('.slide')]; if(!slides.length) return;
  const dots=[...document.querySelectorAll('.dots button')]; let i=0, timer;
  slides.forEach(s=>s.querySelectorAll('h1').forEach(splitWords));
  const go=n=>{ slides[i].classList.remove('active'); dots[i].classList.remove('active'); i=(n+slides.length)%slides.length; void slides[i].offsetWidth; slides[i].classList.add('active'); dots[i].classList.add('active'); clearTimeout(timer); timer=setTimeout(()=>go(i+1),6000); };
  dots.forEach((d,k)=>d.addEventListener('click',()=>go(k)));
  document.querySelector('.arrows .prev')?.addEventListener('click',()=>go(i-1));
  document.querySelector('.arrows .next')?.addEventListener('click',()=>go(i+1));
  go(0);
  const ns=nextService(); const card=document.querySelector('.next-card');
  if(ns&&card){
    card.querySelector('.nm').textContent=ns.name; card.querySelector('.when').textContent=`${ns.label} · ${ns.date.getDate()} ${TA_MONTH[ns.date.getMonth()]} · ${fmtTime(ns.date)}`;
    const cells=card.querySelectorAll('.countdown b');
    const tick=()=>{ let s=Math.max(0,(ns.date-new Date())/1000|0); const v=[s/86400|0,(s%86400)/3600|0,(s%3600)/60|0,s%60]; v.forEach((x,k)=>cells[k].textContent=String(x).padStart(2,'0')); };
    tick(); setInterval(tick,1000);
  }
}
function initTabs(){
  document.querySelectorAll('.tabs').forEach(tabs=>{
    const btns=[...tabs.querySelectorAll('button')], ind=tabs.querySelector('.ind'), scope=tabs.closest('[data-tabs]')||document;
    const set=b=>{ btns.forEach(x=>x.classList.toggle('active',x===b)); ind.style.width=b.offsetWidth+'px'; ind.style.transform=`translateX(${b.offsetLeft-6}px)`; scope.querySelectorAll('.panel').forEach(p=>p.classList.toggle('active',p.dataset.panel===b.dataset.tab)); };
    btns.forEach(b=>b.addEventListener('click',()=>set(b))); requestAnimationFrame(()=>set(btns[0]));
  });
}
function initEmbers(){
  document.querySelectorAll('.fire-band').forEach(band=>{ for(let k=0;k<22;k++){ const e=document.createElement('i'); e.className='ember'; e.style.left=(40+Math.random()*58)+'%'; e.style.animationDuration=(4+Math.random()*5)+'s'; e.style.animationDelay=(-Math.random()*8)+'s'; e.style.setProperty('--x',(Math.random()*120-60)+'px'); const sz=3+Math.random()*5; e.style.width=e.style.height=sz+'px'; band.appendChild(e);} });
}
function initForm(){
  document.querySelectorAll('form[data-prayer]').forEach(f=>f.addEventListener('submit',e=>{ e.preventDefault(); const t=document.querySelector('.toast'); t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),3500); f.reset(); }));
}

document.addEventListener('DOMContentLoaded',()=>{
  const page=document.body.dataset.page;
  document.getElementById('site-top').innerHTML=header(page);
  document.getElementById('site-bottom').innerHTML=footer();
  document.querySelectorAll('[data-render]').forEach(el=>RENDER[el.dataset.render]?.(el));
  document.querySelectorAll('.page-hero h1').forEach(splitWords);
  initCurtain(); initHeader(); initDropdown(); initHero(); initTabs(); initEmbers(); initForm(); initWorshipTab(); initReveal();
});

/* ---------- Data-driven blocks ---------- */
const RENDER={
  branch(el){
    const slug=new URLSearchParams(location.search).get('b'), b=BRANCHES.find(x=>x.slug===slug);
    const hero=document.querySelector('.page-hero');
    if(!b){
      hero.querySelector('h1').textContent='கிளை சபைகள்'; hero.querySelector('.en-i').textContent='Branch churches'; hero.querySelector('.crumb-here').textContent='சபைகள்';
      el.innerHTML=`<div class="b-list">${BRANCHES.map((x,k)=>`<a class="b-item" href="${branchUrl(x)}"><span class="n">${k+1}</span><b>${x.ta}</b></a>`).join('')}</div>`; return;
    }
    document.title=`${b.ta} கிளை சபை | ${CHURCH.ta}`;
    hero.querySelector('h1').textContent=`${b.ta} கிளை சபை`; hero.querySelector('.en-i').textContent=`${b.en} branch church`; hero.querySelector('.crumb-here').textContent=b.ta;
    const soon=t=>`<span class="soon">${t}</span>`;
    const photo = b.photo ? `<img src="${esc(b.photo)}" alt="${esc(b.ta)} சபை">` : `<div class="ph">${svg('users')}<span>சபை புகைப்படம் விரைவில்</span></div>`;
    const pPhoto = b.pastor.photo ? `<img src="${esc(b.pastor.photo)}" alt="${esc(b.pastor.name)}">` : `<div class="ph">${svg('users')}</div>`;
    const rows = b.services.length
      ? `<div class="rows">${b.services.map(s=>`<div class="row br-row"><span class="when">${esc(s.day)}</span><div><b>${esc(s.ta)}</b>${s.en?`<span class="en">${esc(s.en)}</span>`:''}</div><span class="tm">${esc(s.t)}</span></div>`).join('')}</div>`
      : `<div class="br-empty">${svg('clock')}<div><b>ஆராதனை நேரங்கள் விரைவில் சேர்க்கப்படும்</b><span>நேரங்களுக்கு தொடர்பு கொள்ளுங்கள்: <a href="tel:04322266747">${CHURCH.phone}</a></span></div></div>`;
    el.innerHTML=`
    <div class="br-top">
      <div class="br-photo" data-reveal="left">${photo}</div>
      <div class="br-info" data-reveal="right">
        <span class="eyebrow">கிளை சபை · Branch</span>
        <h2 class="h2">${esc(b.ta)}</h2>
        <p class="h2-en">${esc(CHURCH.ta)} · ${esc(b.en)}</p>
        <div class="ct-line"><i>${svg('pin')}</i><span>${b.address?esc(b.address):soon('முகவரி விரைவில்')}</span></div>
        <div class="ct-line"><i>${svg('phone')}</i><span>${b.phone?`<a href="tel:${esc(b.phone.replace(/\s/g,''))}">${esc(b.phone)}</a>`:soon('தொலைபேசி விரைவில்')}</span></div>
        ${b.map?`<a class="btn btn-dark" href="${esc(b.map)}" target="_blank" rel="noopener">Google Maps-ல் வழி ${svg('arrow')}</a>`:''}
      </div>
    </div>
    <div class="br-bottom">
      <div class="s-block" data-reveal><h3>ஆராதனை நேரங்கள் <em>Worship times</em></h3>${rows}</div>
      <aside class="pastor" data-reveal>
        <div class="pastor-photo">${pPhoto}</div>
        <span class="lbl">சபை போதகர் · Pastor</span>
        <b>${b.pastor.name?esc(b.pastor.name):soon('போதகர் பெயர் விரைவில்')}</b>
      </aside>
    </div>
    <div class="br-others" data-reveal><h3>மற்ற கிளை சபைகள்</h3><div class="b-list">${BRANCHES.filter(x=>x!==b).map(x=>`<a class="b-item" href="${branchUrl(x)}"><span class="n">${BRANCHES.indexOf(x)+1}</span><b>${x.ta}</b></a>`).join('')}</div></div>`;
  },
  sunday(el){ el.innerHTML=SUNDAY.map(s=>`<article class="s-card"><div class="top"><span class="ico">${svg(s.icon)}</span><span class="num">${s.n}</span></div><span class="eb">${s.eb}</span><h3 class="ta">${s.ta}</h3><span class="time">${svg('clock')}${s.t}</span></article>`).join(''); },
  weekly(el){ el.innerHTML=WEEKLY.map(w=>`<div class="w-item"><div class="day"><small>${w.dEn}</small><b>${w.day}</b></div><div><h4 class="ta">${w.ta}</h4><p>${w.en}</p></div><div class="tm">${w.t}</div></div>`).join(''); },
  daily(el){ el.innerHTML=DAILY.map((w,k)=>`<div class="w-item"><div class="day" style="background:var(--royal-600)"><small>DAILY</small><b>தினமும்</b></div><div><h4 class="ta">${w.ta}</h4><p>${w.en}</p></div><div class="tm">${w.t}</div></div>`).join(''); },
  monthly(el){ el.innerHTML=MONTHLY.map((m,k)=>`<article class="m-card ${m.feature?'feature':''}"><span class="when">${svg('cal')}${m.when}</span><h4 class="ta">${m.ta}</h4><div class="tm">${svg('clock')}${m.t}</div><span class="big">0${k+1}</span></article>`).join(''); },
  events(el){ const imgs=['img/hero.jpg','img/worship.jpg']; el.innerHTML=upcomingEvents(new Date(),2).slice(0,+el.dataset.limit||9).map((e,k)=>`<article class="ev"><div class="top"><img src="${imgs[k%2]}" alt=""><div class="date"><b>${e.date.getDate()}</b><small>${TA_MONTH[e.date.getMonth()]} · ${TA_DAY[e.date.getDay()]}</small></div></div><div class="body"><h4>${e.ta}</h4><div class="tm">${svg('clock')}${e.t}</div><div class="rule">${e.when} · ${e.en}</div></div></article>`).join(''); },
  schedule(el){
    const row=(when,ta,en,t)=>`<div class="row"><span class="when">${when}</span><div><b>${ta}</b><span class="en">${en}</span></div><span class="tm">${t}</span><button class="add" aria-label="Add to calendar">${svg('calPlus')}</button></div>`;
    el.innerHTML=`
    <div class="s-block" id="sunday" data-reveal><h3>ஞாயிறு ஆராதனைகள் <em>Sunday worship</em></h3><div class="rows">${SUNDAY.map(s=>row('ஞாயிறு',s.ta,s.eb.toLowerCase().replace(/^./,c=>c.toUpperCase()),s.t)).join('')}${row('ஞாயிறு','சிறுவர்கள் ஆராதனை','Kids church','இரண்டு ஆராதனையிலும்')}</div></div>
    <div class="s-block" id="daily" data-reveal><h3>தினக் கூடுகை <em>Daily</em></h3><div class="rows">${DAILY.map(d=>row('தினமும்',d.ta,d.en,d.t)).join('')}</div></div>
    <div class="s-block" id="weekly" data-reveal><h3>வாரக் கூட்டங்கள் <em>Weekly</em></h3><div class="rows">${WEEKLY.map(w=>row(w.day,w.ta,w.en,w.t)).join('')}</div></div>
    <div class="s-block" id="monthly" data-reveal><h3>மாதக் கூட்டங்கள் <em>Monthly</em></h3><div class="rows">${MONTHLY.map(m=>row(m.when,m.ta,m.en,m.t)).join('')}</div></div>`;
  }
};
