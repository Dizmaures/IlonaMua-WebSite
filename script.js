const groups = [
  {id:'makeup',  name:'Make up un frizūra'},
  {id:'brows',   name:'Uzacis un skropstas'},
  {id:'pmu',     name:'Permanentais grims'},
  {id:'lessons', name:'Apmācības'},
];
const services = [
  {id:'makeup',   cat:'makeup',  name:'Make up', price:50},
  {id:'hair',     cat:'makeup',  name:'Frizūra', price:20, max:50},

  {id:'browcor',  cat:'brows',   name:'Uzacu korekcija + krāsošana', price:20},
  {id:'browlam',  cat:'brows',   name:'Uzacu laminēšana', sub:'+ krāsošana, korekcija, botokss', price:35},
  {id:'lashlam',  cat:'brows',   name:'Skropstu laminēšana', sub:'+ krāsošana, botokss', price:35},
  {id:'bothlam',  cat:'brows',   name:'Uzacu + skropstu laminēšana', price:60},

  {id:'lips',     cat:'pmu',     name:'Lūpu permanents', price:110},
  {id:'brows',    cat:'pmu',     name:'Uzacu permanents', price:110},
  {id:'pmucor',   cat:'pmu',     name:'Lūpu / uzacu permanenta korekcija', sub:'veic 4-6 nedēļas pēc procedūras', price:60},
  {id:'pmuref',   cat:'pmu',     name:'Lūpu / uzacu permanenta atjaunošana', sub:'veic 1,5-2 gadus pēc procedūras', price:80},
  {id:'liner',    cat:'pmu',     name:'Starpskropstu līnijas permanents', price:70},
  {id:'linercor', cat:'pmu',     name:'Starpskropstu līnijas permanenta korekcija', price:50},

  {id:'course',   cat:'lessons', name:'Make up apmācības · pilns kurss', sub:'individuālas vai līdz 2 cilvēkiem · 6 h, materiāli iekļauti', price:150},
  {id:'group',    cat:'lessons', name:'Make up apmācības grupām', sub:'vecmeitu ballītes, dzimšanas dienas, saliedēšanās pasākumi u.c.', price:null},
];

const reviews = [
  {t:'Kāzu grims izturēja visu dienu un nakti, un fotogrāfijās izskatījos tieši tā, kā biju sapņojusi.', n:'Klientes vārds', s:'Make up'},
  {t:'Uzacu laminēšana izskatās tik dabiski! Ļoti rūpīga un patīkama procedūra.', n:'Klientes vārds', s:'Uzacu laminēšana'},
  {t:'Apmācībās beidzot iemācījos ikdienas grimu, kas der tieši manai sejai. Iesaku!', n:'Klientes vārds', s:'Make up apmācības'},
];

const faqs = [
  {q:'Cik laicīgi jāpiesakās vizītei?', a:'Ikdienas procedūrām parasti pietiek pieteikties dažas dienas iepriekš. Kāzām un pasākumiem ieteicams rezervēt laiku vismaz 1-3 mēnešus iepriekš, jo sestdienas aizpildās ātri.'},
  {q:'Kā sagatavoties grima procedūrai?', a:'Lūdzu, ierodieties ar tīru, mitrinātu ādu. Uzacu un skropstu procedūrām attiecīgajā dienā neizmantojiet skropstu tušu un uzacu produktus.'},
  {q:'Kad jāveic PMU korekcija un atjaunošana?', a:'Lūpu vai uzacu permanenta korekciju veic 4-6 nedēļas pēc procedūras, bet atjaunošanu 1,5-2 gadus pēc procedūras.'},
  {q:'Vai veicat citu meistaru PMU korekciju?', a:'Jā. Citu meistaru PMU korekcija vai atjaunošana tiek pielīdzināta pirmreizējās PMU procedūras cenai.'},
  {q:'Vai iespējams izbraukums pie klienta?', a:'Jā, iespējams. Izbraucieniem pie klientiem uz mājām tiek papildus pierēķināti degvielas izdevumi. Atzīmējiet to, piesakoties vizītei.'},
  {q:'Kā notiek grupu apmācības?', a:'Grupu apmācības piemērotas vecmeitu ballītēm, dzimšanas dienām, saliedēšanās pasākumiem u.c. Cenu un detaļas lūdzu saskaņot privāti.'},
];

const SLOTS = ['10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00'];

const $  = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const state = {selected:new Set(), date:'', time:''};
const priceText = (s, short) => s.price == null ? (short ? 'pēc vienošanās' : 'sazināties<br>privāti')
                              : s.max ? `${s.price}-${s.max} €` : `${s.price} €`;

const words = ['Make up','Frizūras','Laminēšana','Permanentais grims','Apmācības'];
$('#ribbon').innerHTML = [...words,...words,...words,...words].map(w=>`<span>${w}</span>`).join('');

function renderMenu(cat='all'){
  $('#menu').innerHTML = groups.filter(g=>cat==='all'||g.id===cat).map((g,gi)=>`
    <div class="group" style="animation-delay:${gi*.06}s">
      <p class="group-label">${g.name}</p>
      ${services.filter(s=>s.cat===g.id).map(s=>{
        const on = state.selected.has(s.id);
        return `<button type="button" class="m-row ${on?'on':''}" data-id="${s.id}" aria-pressed="${on}">
          <span class="pill m-name"><span><b>${s.name}</b>${s.sub?`<small>${s.sub}</small>`:''}</span><span class="m-check">${on?'✓':'+'}</span></span>
          <span class="pill m-price ${s.price==null?'contact':''}">${priceText(s)}</span>
        </button>`;}).join('')}
    </div>`).join('');
}
$('#tabs').addEventListener('click', e=>{
  const t = e.target.closest('.tab'); if(!t) return;
  $$('.tab').forEach(x=>x.classList.remove('active')); t.classList.add('active');
  renderMenu(t.dataset.cat);
});
$('#menu').addEventListener('click', e=>{
  const r = e.target.closest('.m-row'); if(!r) return;
  const cb = document.getElementById('c-'+r.dataset.id);
  cb.checked = !cb.checked; cb.dispatchEvent(new Event('change',{bubbles:true}));
});

$('#chips').innerHTML = services.map(s=>`
  <span class="chip"><input type="checkbox" id="c-${s.id}" value="${s.id}"><label for="c-${s.id}">${s.name}<small>${priceText(s,true)}</small></label></span>`).join('');
$('#chips').addEventListener('change', e=>{
  e.target.checked ? state.selected.add(e.target.value) : state.selected.delete(e.target.value);
  renderMenu($('.tab.active').dataset.cat); updateSummary();
});
$('#travel').addEventListener('change', updateSummary);

function prettyDate(v){ return new Date(v+'T12:00').toLocaleDateString('lv-LV',{weekday:'long',day:'numeric',month:'long'}); }
function totalText(chosen){
  if(!chosen.length) return '0 €';
  const sum = chosen.reduce((a,s)=>a+(s.price||0),0);
  const variable = chosen.some(s=>s.max || s.price==null);
  if(sum===0) return 'pēc vienošanās';
  return (variable?'no ':'') + sum + ' €';
}
function updateSummary(){
  const chosen = services.filter(s=>state.selected.has(s.id));
  $('#sumList').innerHTML = chosen.length
    ? chosen.map(s=>`<li><span>${s.name}</span><span>${priceText(s,true)}</span></li>`).join('')
    : '<li class="empty">Pakalpojumi vēl nav izvēlēti.</li>';
  $('#sumTotal').textContent = totalText(chosen);
  $('#sumWhen').textContent = state.date ? prettyDate(state.date)+(state.time?', '+state.time:'') : '-';
  $('#sumTravel').textContent = $('#travel').checked ? 'Jā, + degviela' : 'Nē';
  return chosen;
}

const today = new Date(); today.setMinutes(today.getMinutes()-today.getTimezoneOffset());
$('#date').min = today.toISOString().slice(0,10);
$('#date').addEventListener('change', e=>{
  state.date = e.target.value; state.time = '';
  const box = $('#slots');
  if(!state.date){ box.innerHTML='<p class="hint">Izvēlieties datumu, lai redzētu laikus. Ilona apstiprinās laiku personīgi.</p>'; return updateSummary(); }
  const day = new Date(state.date+'T12:00').getDay();
  if(day===0){ box.innerHTML='<p class="hint">Svētdienās studija ir slēgta. Lūdzu, izvēlieties citu datumu.</p>'; return updateSummary(); }
  const list = day===6 ? SLOTS.slice(0,6) : SLOTS;
  box.innerHTML = list.map(t=>`<button type="button" class="slot" data-t="${t}">${t}</button>`).join('');
  updateSummary();
});
$('#slots').addEventListener('click', e=>{
  const b = e.target.closest('.slot'); if(!b||b.disabled) return;
  $$('.slot').forEach(x=>x.classList.remove('active')); b.classList.add('active');
  state.time = b.dataset.t; updateSummary();
});

$('#bookingForm').addEventListener('submit', e=>{
  e.preventDefault();
  const err = $('#error');
  const name=$('#name').value.trim(), phone=$('#phone').value.trim(), email=$('#email').value.trim();
  if(!state.selected.size) return err.textContent='Lūdzu, izvēlieties vismaz vienu pakalpojumu.';
  if(!state.date||!state.time) return err.textContent='Lūdzu, izvēlieties datumu un laiku.';
  if(!name||!phone) return err.textContent='Lūdzu, ievadiet savu vārdu un tālruņa numuru.';
  if(!/^\S+@\S+\.\S+$/.test(email)) return err.textContent='Lūdzu, ievadiet derīgu e-pasta adresi.';
  if(!$('#consent').checked) return err.textContent='Lūdzu, apstipriniet piekrišanu datu apstrādei.';
  err.textContent='';
  const chosen = updateSummary();
  $('#mName').textContent = name.split(' ')[0];
  $('#modalDetails').innerHTML = `
    <div><span>Pakalpojumi</span><b>${chosen.map(s=>s.name).join(', ')}</b></div>
    <div><span>Datums</span><b>${prettyDate(state.date)}</b></div>
    <div><span>Laiks</span><b>${state.time}</b></div>
    <div><span>Izbraukums</span><b>${$('#travel').checked?'Jā':'Nē'}</b></div>
    <div><span>Kopā</span><b>${totalText(chosen)}</b></div>
    <div><span>E-pasts</span><b>${esc(email)}</b></div>`;
  $('#modal').classList.add('show');
});
$('#closeModal').addEventListener('click', ()=>{
  $('#modal').classList.remove('show');
  $('#bookingForm').reset(); state.selected.clear(); state.date=''; state.time='';
  $('#slots').innerHTML='<p class="hint">Izvēlieties datumu, lai redzētu laikus. Ilona apstiprinās laiku personīgi.</p>';
  renderMenu($('.tab.active').dataset.cat); updateSummary();
});
$('#modal').addEventListener('click', e=>{ if(e.target.id==='modal') $('#closeModal').click(); });
document.addEventListener('keydown', e=>{ if(e.key==='Escape' && $('#modal').classList.contains('show')) $('#closeModal').click(); });

let q = 0, qTimer;
function showQuote(i){
  q = (i+reviews.length)%reviews.length;
  const t = $('#qText'); t.classList.add('out');
  setTimeout(()=>{
    t.textContent = '„'+reviews[q].t+'”';
    $('#qName').innerHTML = `${reviews[q].n}<small>${reviews[q].s}</small>`;
    $('#qCount').innerHTML = `0${q+1} <i>/ 0${reviews.length}</i>`;
    t.classList.remove('out');
  },350);
  clearInterval(qTimer); qTimer = setInterval(()=>showQuote(q+1),7000);
}
$('#qPrev').addEventListener('click',()=>showQuote(q-1));
$('#qNext').addEventListener('click',()=>showQuote(q+1));
showQuote(0);

const portfolio = [
  {src:'foto/sleep.jpg',    t:'Make up',                 c:['makeup','foto'], cls:'big'},
  {src:'foto/lips.jpg',     t:'Lūpu permanents',         c:['pmu']},
  {src:'foto/umbrella.jpg', t:'Kāzu make up',            c:['kazas','makeup'], cls:'tall'},
  {src:'foto/lam.jpg',      t:'Uzacu laminēšana',        c:['lam']},
  {src:'foto/bw-logo.jpg',  t:'Make up · fotosesija',    c:['makeup','foto'], cls:'tall'},
  {src:'foto/winter2.jpg',  t:'Make up',                 c:['makeup']},
  {src:'foto/bluesuit.jpg', t:'Fotosesija',              c:['foto','makeup'], cls:'wide'},
  {src:'foto/white2.jpg',   t:'Make up · fotosesija',    c:['makeup','foto']},
  {src:'foto/studio2.jpg',  t:'Kāzu make up studijā',    c:['kazas','makeup']},
  {src:'foto/brows.jpg',    t:'Uzacu permanents',        c:['pmu']},
  {src:'foto/stool.jpg',    t:'Fotosesija',              c:['foto','makeup'], cls:'tall'},
  {src:'foto/mature.jpg',   t:'Make up',                 c:['makeup','foto'], cls:'tall'},
  {src:'foto/leather.jpg',  t:'Make up un frizūra',      c:['foto','makeup'], cls:'tall'},
  {src:'foto/leopard.jpg',  t:'Make up',                 c:['makeup']},
  {src:'foto/laptop2.jpg',  t:'Make up · fotosesija',    c:['makeup','foto']},
];
const pfEl = $('#portfolio');
pfEl.innerHTML = portfolio.map((p,i)=>`<figure class="pf ${p.cls||''}" data-i="${i}"><img src="${p.src}" alt="${p.t}" loading="lazy"><figcaption>${p.t}</figcaption></figure>`).join('');
let pfFilter = 'all';
$('#pfTabs').addEventListener('click',e=>{
  const b = e.target.closest('.pf-tab'); if(!b) return;
  $$('.pf-tab').forEach(x=>x.classList.remove('active')); b.classList.add('active');
  pfFilter = b.dataset.f;
  pfEl.classList.toggle('filtered', pfFilter!=='all');
  pfEl.querySelectorAll('.pf').forEach(f=>{
    const p = portfolio[+f.dataset.i];
    f.classList.toggle('hide', pfFilter!=='all' && !p.c.includes(pfFilter));
  });
});
const visible = () => portfolio.map((p,i)=>i).filter(i=>pfFilter==='all'||portfolio[i].c.includes(pfFilter));
let lb = 0;
function openLb(i){ const v=visible(); lb=(i+v.length)%v.length; const p=portfolio[v[lb]]; $('#lbImg').src=p.src; $('#lbImg').alt=p.t; $('#lightbox').classList.add('show'); }
pfEl.addEventListener('click',e=>{ const f=e.target.closest('.pf'); if(f) openLb(visible().indexOf(+f.dataset.i)); });
$('#lbClose').addEventListener('click',()=>$('#lightbox').classList.remove('show'));
$('#lbPrev').addEventListener('click',()=>openLb(lb-1));
$('#lbNext').addEventListener('click',()=>openLb(lb+1));
$('#lightbox').addEventListener('click',e=>{ if(e.target.id==='lightbox') $('#lightbox').classList.remove('show'); });
document.addEventListener('keydown',e=>{
  if(!$('#lightbox').classList.contains('show')) return;
  if(e.key==='Escape') $('#lightbox').classList.remove('show');
  if(e.key==='ArrowLeft') openLb(lb-1);
  if(e.key==='ArrowRight') openLb(lb+1);
});

$('#faqList').innerHTML = faqs.map(f=>`
  <div class="faq-item"><button class="faq-q">${f.q}<span class="ico"></span></button><div class="faq-a"><p>${f.a}</p></div></div>`).join('');
$('#faqList').addEventListener('click', e=>{
  const b = e.target.closest('.faq-q'); if(!b) return;
  const item = b.parentElement, a = item.querySelector('.faq-a');
  const open = item.classList.toggle('open');
  a.style.maxHeight = open ? a.scrollHeight+'px' : 0;
});

$('#burger').addEventListener('click',()=>{ $('#burger').classList.toggle('open'); $('#navLinks').classList.toggle('open'); });
$$('#navLinks a').forEach(a=>a.addEventListener('click',()=>{ $('#burger').classList.remove('open'); $('#navLinks').classList.remove('open'); }));
addEventListener('scroll',()=>{
  $('#header').classList.toggle('scrolled', scrollY>10);
  $('#toTop').classList.toggle('show', scrollY>700);
},{passive:true});
$('#toTop').addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));

const io = new IntersectionObserver(entries=>entries.forEach(en=>{
  if(!en.isIntersecting) return;
  en.target.classList.add('in'); io.unobserve(en.target);
}),{threshold:.12});
$$('.reveal').forEach(el=>io.observe(el));

const hp = $('#heroPath');
if(hp && !matchMedia('(prefers-reduced-motion:reduce)').matches){
  const L = hp.getTotalLength();
  hp.style.strokeDasharray = L; hp.style.strokeDashoffset = L;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    hp.style.transition = 'stroke-dashoffset 3.5s cubic-bezier(.22,.61,.36,1)';
    hp.style.strokeDashoffset = 0;
  }));
}

$('#year').textContent = new Date().getFullYear();
renderMenu(); updateSummary();
