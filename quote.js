/* Shared Instant Quote + Razorpay checkout for every page (same widget as index.html). */
(function(){
if(document.getElementById('qd'))return;
var cur=(function(){
  function detect(){
    var tz='';
    try{ tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''; }catch(e){}
    if(tz){
      if(tz==='Asia/Kolkata'||tz==='Asia/Calcutta') return 'INR';
      if(tz.indexOf('Europe/')===0) return 'EUR';
      return 'USD';
    }
    var r='';
    try{ if(window.Intl&&Intl.Locale) r=new Intl.Locale(navigator.language).region||''; }catch(e){}
    if(!r){ var l=(navigator.language||'').split('-'); r=l.length>1?l[1].toUpperCase():''; }
    if(r==='IN') return 'INR';
    var EU='AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE';
    if(EU.indexOf(r)>-1) return 'EUR';
    return 'USD';
  }
return detect();})();
document.documentElement.setAttribute('data-currency',cur);
(function(){var c=getComputedStyle(document.body).backgroundColor,m=c.match(/[\d.]+/g)||[];if(m.length>3&&+m[3]===0){m=(getComputedStyle(document.documentElement).backgroundColor.match(/[\d.]+/g)||[])}var l=m.length>2?(0.299*m[0]+0.587*m[1]+0.114*m[2])/255:1;document.documentElement.setAttribute('data-qth',l<0.4?'dark':'light');var k=document.createElement('link');k.rel='stylesheet';k.href='https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';document.head.appendChild(k);})();
var s=document.createElement('style');s.textContent="#qd{--ink:#0B0D17;--mut:#5B6078;--line:#E7E8F0;--soft:#F6F7FB;--v:#6D4AFF;--v2:#4F46E5;--ok:#12B76A;--bg:#fff;--card:#fff;--tint:#faf9ff;--onv:#fff;--err:#B42318;--glow:var(--glow);--ring:var(--ring);padding:0;border:0;margin:auto;width:min(880px,calc(100vw - 32px));max-height:calc(100dvh - 32px);border-radius:20px;background:var(--bg);color:var(--ink);font:14px/1.5 var(--qf,'Plus Jakarta Sans'),system-ui,-apple-system,'Segoe UI',sans-serif;box-shadow:0 0 0 1px rgba(11,13,23,.06),0 40px 100px -24px rgba(11,13,23,.45);overflow:auto;-webkit-font-smoothing:antialiased;text-align:left}\n#qd::backdrop{background:rgba(11,13,23,.55);backdrop-filter:blur(4px)}\n#qd *{box-sizing:border-box;margin:0;padding:0;font:inherit;color:inherit;letter-spacing:normal;text-transform:none;border:0;background:none;text-decoration:none;min-width:0;line-height:inherit}\n#qd b,#qd h3,#qd h4{font-weight:700}#qd small{font-size:12px;color:var(--mut)}#qd ol{list-style:none}#qd label{cursor:pointer}\n#qd .qtop{display:flex;align-items:center;gap:12px;padding:14px 20px;border-bottom:1px solid var(--line);position:sticky;top:0;background:var(--bg);z-index:3}\n#qd .qlogo{width:30px;height:30px;border-radius:0;background:none;display:block;object-fit:contain}\n#qd .qtit{font-weight:700;line-height:1.2}#qd .qsec{font-size:11px;color:var(--mut)}\n#qd .qsteps{display:flex;gap:14px;margin-left:auto;font-size:12px;color:var(--mut)}#qd .qsteps li{display:flex;align-items:center;gap:6px}\n#qd .qsteps i{display:grid;place-items:center;width:20px;height:20px;border-radius:50%;border:1px solid var(--line);font-style:normal;font-size:11px;font-weight:700}\n#qd .qsteps .on{color:var(--ink);font-weight:700}#qd .qsteps .on i{background:var(--ink);color:var(--bg);border-color:var(--ink)}#qd .qsteps .done i{background:var(--ok);color:var(--onv);border-color:var(--ok)}\n#qd .qx{display:grid;place-items:center;width:32px;height:32px;border-radius:9px;border:1px solid var(--line);cursor:pointer;flex:none}#qd .qx:hover{background:var(--soft)}\n#qd .qgrid{display:grid;grid-template-columns:minmax(0,1fr) 300px}\n#qd .qm{padding:20px;display:grid;gap:22px;align-content:start}\n#qd .qa{background:var(--soft);border-left:1px solid var(--line);padding:20px;display:grid;gap:12px;align-content:start}\n#qd .qh4{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--mut);margin-bottom:10px}\n#qd .qplans{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n#qd .qp{position:relative;display:grid;gap:2px;padding:12px 14px;border:1px solid var(--line);border-radius:12px;background:var(--bg);transition:.15s}\n#qd .qp input{position:absolute;opacity:0;pointer-events:none}#qd .qp:hover{border-color:var(--v)}\n#qd .qp:has(input:checked){border-color:var(--v);box-shadow:0 0 0 3px var(--ring);background:var(--tint)}\n#qd .qp:has(input:focus-visible),#qd .qin:focus-visible,#qd .qbtn:focus-visible,#qd .qx:focus-visible{outline:2px solid var(--v);outline-offset:2px}\n#qd .qlist{display:grid;gap:8px}\n#qd .qrow{display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--line);border-radius:12px;background:var(--bg)}\n#qd .qrow small{margin-left:auto}#qd .qrow input[type=checkbox]{width:18px;height:18px;accent-color:var(--v);flex:none}#qd .qrow:has(input:checked){border-color:var(--v);background:var(--tint)}\n#qd .qrow:has(.qnum){flex-wrap:wrap}#qd .qrow .qnum{margin-left:auto;width:72px;height:36px;text-align:center}\n#qd .qfld{display:grid;gap:12px}#qd .qfld label{display:grid;gap:6px;font-size:12.5px;font-weight:600}\n#qd .qin{width:100%;height:44px;padding:0 12px;border:1px solid var(--line);border-radius:10px;background:var(--bg);font-size:16px;font-weight:500}\n#qd .qchip{display:inline-flex;gap:4px;padding:6px 10px;border-radius:999px;background:var(--tint);color:var(--v2);font-size:12.5px;width:fit-content}\n#qd .qrw{display:flex;justify-content:space-between;gap:12px;padding:7px 0;font-size:13.5px}#qd .qrw span{color:var(--mut)}\n#qd .qtl{border-top:1px solid var(--line);margin-top:4px;padding-top:10px;font-size:15px}#qd .qtl span{color:var(--ink);font-weight:700}\n#qd .qtk{color:var(--v2)}#qd .qtk span{color:var(--v2);font-weight:600}\n#qd .qsum{border:1px solid var(--line);border-radius:12px;padding:6px 14px;background:var(--bg)}\n#qd .qnote,#qd .qtrust{font-size:12px;color:var(--mut)}#qd .qwho{font-size:14px}\n#qd .qbig{font-size:34px;font-weight:800;letter-spacing:-.02em}\n#qd .qe{color:var(--err);font-weight:600;white-space:pre-line;font-size:13px}#qd .qe:empty{display:none}\n#qd .qbar{position:sticky;bottom:0;display:flex;align-items:center;gap:16px;padding:12px 20px;background:var(--bg);border-top:1px solid var(--line);z-index:3}\n#qd .qt{display:grid;line-height:1.2}#qd .qt b{font-size:20px}\n#qd .qbtn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:46px;padding:0 20px;border-radius:12px;background:linear-gradient(96deg,var(--v),var(--v2));color:var(--onv)!important;font-weight:700;font-size:14px;cursor:pointer;box-shadow:0 10px 24px -10px var(--glow);text-align:center}\n#qd .qbar .qbtn{width:auto;margin-left:auto}#qd .qbtn[disabled]{opacity:.6;cursor:wait}\n#qd .qbtn2{background:var(--bg);color:var(--ink)!important;border:1px solid var(--line);box-shadow:none}#qd .qbtn2:hover{border-color:var(--v)}\n#qd .qlink{font-size:13px;color:var(--mut);cursor:pointer;text-align:left}#qd .qlink:hover{color:var(--ink)}\n#qd .qok{place-items:center;text-align:center;padding:48px 24px;gap:12px}#qd .qok .qbtn{width:auto;min-width:160px}\n#qd .qdone{display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:var(--ok);color:var(--onv);font-size:26px}\n@media(max-width:700px){#qd{width:100vw;max-width:100vw;margin:auto 0 0;border-radius:20px 20px 0 0;max-height:94dvh}#qd .qgrid{grid-template-columns:1fr}#qd .qa{border-left:0;border-top:1px solid var(--line)}#qd .qsteps li:not(.on){display:none}#qd .qm,#qd .qa{padding:16px}#qd .qbar{padding:10px 16px}}\n.qfab{position:fixed;right:20px;bottom:20px;z-index:300;font:inherit;font-weight:650;font-size:14.5px;letter-spacing:-.01em;color:#fff;background:linear-gradient(135deg,#6D4AFF,#4F46E5);border:0;border-radius:14px;padding:12px 18px 12px 12px;box-shadow:0 10px 24px -8px rgba(109,74,255,.55),0 2px 6px rgba(18,19,43,.18),inset 0 1px 0 rgba(255,255,255,.18);cursor:pointer;display:inline-flex;align-items:center;gap:9px;transition:transform .18s cubic-bezier(.2,.8,.2,1),box-shadow .18s ease}.qfab:hover{transform:translateY(-2px);box-shadow:0 16px 34px -8px var(--glow),0 3px 8px rgba(18,19,43,.2),inset 0 1px 0 rgba(255,255,255,.22)}.qfab:active{transform:translateY(0)}.qfab-i{display:grid;place-items:center;width:22px;height:22px;border-radius:8px;background:rgba(255,255,255,.18);font-size:13px;line-height:1}.qfab::after{content:\"\";position:absolute;inset:0;border-radius:14px;box-shadow:0 0 0 0 rgba(109,74,255,.5);animation:qpulse 2.4s ease-out infinite;pointer-events:none}@keyframes qpulse{0%{box-shadow:0 0 0 0 rgba(109,74,255,.5)}70%{box-shadow:0 0 0 12px rgba(109,74,255,0)}100%{box-shadow:0 0 0 0 rgba(109,74,255,0)}}@media(max-width:520px){.qfab{right:14px;bottom:14px;padding:11px 15px 11px 11px;font-size:13.5px}}@media(prefers-reduced-motion:reduce){.qfab::after{animation:none}}#qd .qp,#qd .qrow,#qd .qin,#qd .qsum,#qd .qbtn2{background:var(--card)}#qd .qbig,#qd .qok h3{font-family:'Instrument Serif',Georgia,serif;font-weight:400;letter-spacing:-.01em}#qd .qbig{font-size:46px;line-height:1.05}#qd .qok h3{font-size:30px}html[data-qth=dark] #qd{--qf:Inter;--ink:#E7E7EC;--mut:#9A9AA8;--line:#1E1E28;--soft:#0A0A0F;--v:#E8B84B;--v2:#D9A52F;--ok:#2DD4BF;--bg:#12121A;--card:#0A0A0F;--tint:rgba(232,184,75,.08);--onv:#0A0A0F;--err:#FF7A7A;--glow:rgba(232,184,75,.45);--ring:rgba(232,184,75,.22);color-scheme:dark;box-shadow:0 0 0 1px #1E1E28,0 40px 100px -24px rgba(0,0,0,.8)}html[data-qth=dark] #qd .qchip{color:var(--v)}html[data-qth=dark] #qd .qtk,html[data-qth=dark] #qd .qtk span{color:var(--v)}html[data-qth=dark] .qfab{background:linear-gradient(135deg,#E8B84B,#D9A52F);color:#0A0A0F;box-shadow:0 10px 24px -8px rgba(232,184,75,.5)}html[data-qth=dark] .qfab-i{background:rgba(10,10,15,.15)}";document.head.appendChild(s);
document.body.insertAdjacentHTML('beforeend','<dialog id="qd" aria-labelledby="qt"><div id="qb"></div></dialog><button type="button" class="qfab" data-quote="growth" aria-label="Get an instant quote"><span class="qfab-i">⚡</span>Get Quote</button>');
['https://checkout.razorpay.com/v1/checkout.js','https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'].forEach(function(u){var t=document.createElement('script');t.src=u;t.async=true;document.head.appendChild(t);});
})();
/* Instant Quote — base plan + add-ons + timeline, email-gated, Consult + Pay.
   Currency (INR/USD/EUR) is read from <html data-currency>; the on-screen total
   is the same table used everywhere. Pay routes to Consult until Razorpay is live. */
(function(){
  var WA='918949498980';
  var CUR=document.documentElement.getAttribute('data-currency')||'INR';
  var SYM={INR:'₹',USD:'$',EUR:'€'}, LOC={INR:'en-IN',USD:'en-US',EUR:'en-IE'};
  var d=document.getElementById('qd'), b=document.getElementById('qb'), V={}, LAST=null;

  var BASE={
    starter:{label:'Starter — Portfolio',        INR:5999,  USD:99,  EUR:99},
    growth: {label:'Growth — Business website',   INR:10999, USD:149, EUR:129},
    ecom:   {label:'E-commerce store',            INR:19999, USD:699, EUR:649},
    erp:    {label:'ERP / CRM system',            INR:24999, USD:999, EUR:929}
  };
  var ADDONS=[
    {id:'extra_page', label:'Extra pages',        INR:1500, USD:39,  EUR:35, qty:true},
    {id:'cart',       label:'Cart + checkout',    INR:8000, USD:179, EUR:169},
    {id:'gateway',    label:'Payment gateway',    INR:3000, USD:69,  EUR:65},
    {id:'wa',         label:'WhatsApp automation',INR:5000, USD:109, EUR:99},
    {id:'ai',         label:'AI automation',      INR:8000, USD:179, EUR:169},
    {id:'booking',    label:'Booking system',     INR:5000, USD:109, EUR:99},
    {id:'seo',        label:'SEO setup',          INR:4000, USD:89,  EUR:85},
    {id:'multilang',  label:'Multi-language',     INR:4000, USD:89,  EUR:85}
  ];
  var EXPRESS=1.20;

  function money(n){ return SYM[CUR]+Math.round(n).toLocaleString(LOC[CUR]); }
  function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;'); }
  var EMAIL_RE=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function lines(st){
    var out=[{label:BASE[st.plan].label, amount:BASE[st.plan][CUR]}], sub=out[0].amount;
    ADDONS.forEach(function(a){
      var q=a.qty?(st.qty[a.id]||0):(st.add[a.id]?1:0);
      if(q>0){ var amt=a[CUR]*q; out.push({label:a.qty?a.label+' ×'+q:a.label, amount:amt}); sub+=amt; }
    });
    var total=sub;
    if(st.express){ total=Math.round(sub*EXPRESS); out.push({label:'Express delivery (+20%)', amount:total-sub}); }
    return {rows:out, total:total};
  }

  function state(){
    var plan=b.querySelector('[name=plan]:checked').value;
    var add={}, qty={};
    b.querySelectorAll('[name=add]:checked').forEach(function(i){ add[i.value]=1; });
    var ep=b.querySelector('[name=qty_extra_page]'); if(ep) qty.extra_page=Math.max(0,parseInt(ep.value||0,10)||0);
    var ex=b.querySelector('[name=timeline]:checked');
    return {plan:plan, add:add, qty:qty, express:ex&&ex.value==='express'};
  }
  function refresh(){
    var q=lines(state()), s=b.querySelector('#qsum'), t=b.querySelector('#qtot'); if(t) t.textContent=money(q.total);
    if(s) s.innerHTML=q.rows.map(function(r){return '<div class="qrw"><span>'+esc(r.label)+'</span><b>'+money(r.amount)+'</b></div>';}).join('')+
      '<div class="qrw qtl"><span>Total</span><b>'+money(q.total)+'</b></div><div class="qrw qtk"><span>Due now · 30% token</span><b>'+money(Math.round(q.total*0.3))+'</b></div>';
  }

  function addonRow(a){
    if(a.qty) return '<label class="qrow"><span>'+a.label+'</span><small>'+money(a[CUR])+' each</small><input class="qin qnum" type="number" name="qty_'+a.id+'" min="0" step="1" value="0" inputmode="numeric"></label>';
    return '<label class="qrow"><input type="checkbox" name="add" value="'+a.id+'"><span>'+a.label+'</span><small>+'+money(a[CUR])+'</small></label>';
  }
  var STEPS=['Configure','Review','Pay'];
  function top(n){
    return '<div class="qtop"><img class="qlogo" src="/zrimat-icon-transparent.png" alt="" width="30" height="30"><div><div class="qtit">Zrimat</div><div class="qsec">Secure checkout · Razorpay</div></div><ol class="qsteps">'+
      STEPS.map(function(t,i){return '<li class="'+(i<n?'done':i===n?'on':'')+'"><i>'+(i<n?'✓':i+1)+'</i>'+t+'</li>';}).join('')+
      '</ol><button type="button" class="qx" data-x aria-label="Close">✕</button></div>';
  }
  function chip(){ return V.design?'<div class="qchip">Selected design · <b>'+esc(V.design)+'</b></div>':''; }
  function form(plan){
    V.plan=plan||V.plan||'growth';
    var plans=Object.keys(BASE).map(function(k){var x=BASE[k];return '<label class="qp"><input type="radio" name="plan" value="'+k+'"'+(k===V.plan?' checked':'')+'><b>'+x.label+'</b><small>from '+money(x[CUR])+'</small></label>';}).join('');
    b.innerHTML='<form novalidate class="qs">'+top(0)+'<div class="qgrid"><div class="qm">'+chip()+
      '<section><h4 class="qh4">Plan</h4><div class="qplans">'+plans+'</div></section>'+
      '<section><h4 class="qh4">Add-ons</h4><div class="qlist">'+ADDONS.map(addonRow).join('')+'</div></section>'+
      '<section><h4 class="qh4">Timeline</h4><div class="qplans"><label class="qp"><input type="radio" name="timeline" value="standard" checked><b>Standard</b><small>Normal schedule</small></label><label class="qp"><input type="radio" name="timeline" value="express"><b>Express</b><small>+20% · priority</small></label></div></section>'+
      '<section><h4 class="qh4">Your details</h4><div class="qfld"><label>Name<input class="qin" type="text" name="n" autocomplete="name" required value="'+esc(V.n)+'"></label>'+
      '<label>Email — your quotation is sent here<input class="qin" type="email" name="e" autocomplete="email" required value="'+esc(V.e)+'"></label>'+
      '<label>Mobile<input class="qin" type="tel" name="p" inputmode="tel" autocomplete="tel" required value="'+esc(V.p)+'"></label></div><p class="qe" role="alert" id="qe"></p></section>'+
      '</div><aside class="qa"><h4 class="qh4">Order summary</h4><div id="qsum"></div><p class="qnote">Final price is confirmed on a free call before any work begins. 30% booking token now, balance on completion.</p></aside></div>'+
      '<div class="qbar"><div class="qt"><small>Estimated total</small><b id="qtot"></b></div><button class="qbtn" type="submit">Review quotation →</button></div></form>';
    refresh();
  }

  function waLink(st,q,approve){
    var parts=['Hi Zrimat, '+(approve?'I approve this quotation — please send me the secure payment link.':'I want a free 15-min consult on this quotation.'),
      'Name: '+(V.n||'-'), 'Email: '+(V.e||'-')];
    if(V.p) parts.push('WhatsApp: '+V.p); if(V.design) parts.push('Design: '+V.design);
    parts.push('— '+q.rows.map(function(r){return r.label+': '+money(r.amount);}).join(' | '));
    parts.push('Total: '+money(q.total)+' ('+CUR+')');
    return 'https://wa.me/'+WA+'?text='+encodeURIComponent(parts.join('\n'));
  }

  function quote(st){
    var q=lines(st); LAST={st:st,q:q}; var tok=Math.round(q.total*0.3);
    var rows=q.rows.map(function(r){return '<div class="qrw"><span>'+esc(r.label)+'</span><b>'+money(r.amount)+'</b></div>';}).join('');
    b.innerHTML='<div class="qs">'+top(1)+'<div class="qgrid"><div class="qm">'+
      '<div><h4 class="qh4">Quotation for</h4><p class="qwho"><b>'+esc(V.n)+'</b><br>'+esc(V.e)+'</p></div>'+chip()+
      '<section><h4 class="qh4">Scope &amp; pricing</h4><div class="qsum">'+rows+'<div class="qrw qtl"><span>Estimated total</span><b>'+money(q.total)+'</b></div><div class="qrw"><span>Balance on completion</span><b>'+money(q.total-tok)+'</b></div></div></section>'+
      '<p class="qnote">Non-refundable once work begins. Scope and price are confirmed on a free call first.</p></div>'+
      '<aside class="qa"><h4 class="qh4">Booking token</h4><div class="qbig">'+money(tok)+'</div><p class="qnote">30% reserves your slot. Pay by UPI, card or netbanking.</p>'+
      '<p class="qe" role="alert" id="qpe"></p>'+
      '<button type="button" class="qbtn" data-pay>Pay '+money(tok)+' securely</button>'+
      '<button type="button" class="qbtn qbtn2" data-dl>Download quotation (PDF)</button>'+
      '<a class="qbtn qbtn2" target="_blank" rel="noopener" href="'+waLink(st,q,false)+'">Talk first — free 15-min call</a>'+
      '<button type="button" class="qlink" data-edit>← Change my answers</button>'+
      '<p class="qtrust">Payments by Razorpay · 256-bit SSL</p></aside></div></div>';
  }

  b.addEventListener('change', function(e){ if(b.querySelector('form')) refresh(); });
  b.addEventListener('input',  function(e){ if(e.target.name&&e.target.name.indexOf('qty_')===0) refresh(); });
  b.addEventListener('submit', function(e){
    e.preventDefault();
    var f=e.target.elements, er=document.getElementById('qe');
    var n=f.n.value.trim(), em=f.e.value.trim(), p=f.p.value.replace(/\D/g,'');
    if(!n){ er.textContent='Please enter your name.'; return; }
    if(!EMAIL_RE.test(em)){ er.textContent='Please enter a valid email — your quotation is sent there.'; return; }
    if(p.length<10){ er.textContent='Please enter a valid 10-digit mobile number.'; return; }
    var st=state(); V.n=n; V.e=em; V.p=f.p.value.trim();
    var q=lines(st);
    try{ fetch('https://zrimat-quote.pareekpiyush97.workers.dev/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:n,email:em,currency:CUR,plan:st.plan,addons:Object.keys(st.add),extra_pages:(st.qty.extra_page||0),express:!!st.express,company_website:''})}).catch(function(){}); }catch(_){}
    try{ if(window.gtag) gtag('event','generate_lead',{lead_type:'quote_'+st.plan,value:q.total,currency:CUR}); }catch(_){}
    quote(st);
  });

  function note(t){ var e=b.querySelector('#qpe'); if(e) e.textContent=t; }
  function reopen(){ if(!d.open) d.showModal(); }
  function pay(btn){
    if(!LAST) return; var st=LAST.st, old=btn.textContent; note('');
    btn.disabled=true; btn.textContent='Opening secure checkout…';
    fetch('https://zrimat-quote.pareekpiyush97.workers.dev/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'order',name:V.n,email:V.e,currency:CUR,plan:st.plan,addons:Object.keys(st.add),extra_pages:(st.qty.extra_page||0),express:!!st.express,contact:V.p})})
      .then(function(r){return r.json();}).then(function(j){
        if(!j||!j.ok||!j.order_id) throw 0;
        btn.disabled=false; btn.textContent=old; d.close();
        var rz=new Razorpay({key:j.key_id,order_id:j.order_id,amount:j.amount,currency:j.currency,name:"Zrimat",description:"Website booking token (30%)"+(V.design?" — "+V.design:""),notes:{design:V.design||"",plan:st.plan},image:"https://zrimat.com/favicon-192.png",prefill:{name:V.n,email:V.e,contact:V.p},theme:{color:"#6D4AFF"},
          modal:{ondismiss:reopen},
          handler:function(){ reopen(); b.innerHTML='<div class="qs">'+top(3)+'<div class="qm qok"><div class="qdone">✓</div><h3>Payment received</h3><p>Your booking is confirmed. The invoice is on its way to '+esc(V.e)+'.</p><button type="button" class="qbtn" data-x>Done</button></div></div>'; }});
        rz.on('payment.failed',function(){ reopen(); note('Payment failed. No money was taken. Please try again or use another method.'); });
        rz.open(); })
      .catch(function(){ btn.disabled=false; btn.textContent=old; note(CUR==='INR'?'Could not open checkout. Please try again.':'International card payments are being enabled. Tap "Talk first" and we will send you a payment link.'); });
  }
  function pdfMoney(cur,n){ n=Math.round(n); var s=cur==='USD'?'$':cur==='EUR'?'€':'Rs. '; return s+n.toLocaleString(cur==='INR'?'en-IN':'en-US'); }
  function dlPDF(){
    if(!LAST||!(window.jspdf&&window.jspdf.jsPDF)) return;
    var q=LAST.q, st=LAST.st, d=new window.jspdf.jsPDF({unit:'pt',format:'a4'});
    var W=d.internal.pageSize.getWidth(), PH=d.internal.pageSize.getHeight(), M=48, R=W-M, y=M, CW=R-M;
    var ref='ZRM-'+Date.now().toString(36).toUpperCase(), today=new Date(), valid=new Date(today.getTime()+5*864e5); var token=Math.round(q.total*0.3), balance=q.total-token; var SCOPE={starter:['Single-page business website','Booking & reminder setup','Deployment on your domain','WhatsApp enquiry','On-page SEO + social preview cards'],growth:['Multipage business website','Order & enquiry management system','Deployment on your domain','WhatsApp enquiry','On-page SEO + social preview cards','Booking & reminder setup'],ecom:['Product catalogue with categories','Cart & secure checkout flow','Payment gateway integration','Order & inventory tracking','Customer accounts','Shipping & tax setup'],erp:['Sales & lead pipeline (CRM)','Inventory & order management','Employee & attendance records','Finance & reporting dashboards','Role-based access control','Automation & AI workflows']}, FREEBIES=['Responsive design for mobile, tablet & desktop','Secure contact form & basic security setup','Basic SEO setup','Website deployment & live setup','Free bug fixes for 30 days after launch'];
    function fmt(t){return t.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});}
    function need(h){ if(y+h>PH-M){ d.addPage(); y=M; } }
    function hr(){ d.setDrawColor(225); d.setLineWidth(.7); d.line(M,y,R,y); }
    function head(t){ need(34); y+=4; d.setFont('helvetica','bold'); d.setFontSize(11.5); d.setTextColor(79,70,229); d.text(t,M,y); y+=16; d.setTextColor(40); }
    d.setFillColor(109,74,255); d.rect(0,0,W,70,'F');
    d.setTextColor(255); d.setFont('helvetica','bold'); d.setFontSize(20); d.text('Zrimat',M,40);
    d.setFont('helvetica','normal'); d.setFontSize(9.5); d.text('Web Design & Development   support@zrimat.com   +91 8949498980',M,56);
    y=100; d.setTextColor(30);
    d.setFont('helvetica','bold'); d.setFontSize(15); d.text('QUOTATION',W/2,y,{align:'center'}); y+=18;
    d.setFont('helvetica','normal'); d.setFontSize(10); d.setTextColor(110); d.text('Website Design & Development Proposal',W/2,y,{align:'center'}); y+=22; d.setTextColor(30);
    function meta(k,val){ d.setFont('helvetica','normal'); d.setTextColor(120); d.setFontSize(9.5); d.text(k,M,y); d.setTextColor(30); d.setFont('helvetica','bold'); d.text(String(val),R,y,{align:'right'}); y+=15; }
    meta('Quotation No.',ref); meta('Prepared For',V.n||'Client'); meta('Email',V.e||'-'); meta('Date',fmt(today)); meta('Valid Until',fmt(valid));
    y+=6; hr(); y+=16;
    d.setFont('helvetica','normal'); d.setFontSize(10); d.setTextColor(60);
    var intro=d.splitTextToSize('Thank you for the opportunity. We are pleased to present this quotation for the design and development of your website.',CW);
    d.text(intro,M,y); y+=intro.length*13+6; d.setTextColor(40);
    head('Scope of Work'); d.setFont('helvetica','normal'); d.setFontSize(10);
    var _al=Object.keys(st.add).map(function(id){return ADDONS[id]?ADDONS[id].label:null;}).filter(Boolean); if(st.qty.extra_page>0) _al.unshift('Extra pages ×'+st.qty.extra_page); (SCOPE[st.plan]||[]).concat(_al).forEach(function(lbl,i){ var w=d.splitTextToSize((i+1)+'.  '+lbl,CW); need(w.length*13); d.text(w,M+2,y); y+=w.length*13; }); y+=10; head('Included at No Extra Cost'); d.setFont('helvetica','normal'); d.setFontSize(10); FREEBIES.forEach(function(s){ need(14); d.text('•  '+s,M+2,y); y+=13; }); y+=6;
    head('Pricing'); d.setFont('helvetica','bold'); d.setFontSize(9.5); d.setTextColor(120);
    d.text('Description',M,y); d.text('Amount',R,y,{align:'right'}); y+=6; hr(); y+=14; d.setTextColor(40); d.setFont('helvetica','normal'); d.setFontSize(10);
    q.rows.forEach(function(r){ need(16); d.text(r.label,M,y); d.text(pdfMoney(CUR,r.amount),R,y,{align:'right'}); y+=14; });
    need(24); hr(); y+=16; d.setFont('helvetica','bold'); d.setFontSize(11); d.text('Total Project Cost',M,y); d.text(pdfMoney(CUR,q.total),R,y,{align:'right'}); y+=20;
    head('Payment Terms'); d.setFont('helvetica','normal'); d.setFontSize(10);
    need(16); d.text('Booking token (30%) — payable now to confirm',M,y); d.text(pdfMoney(CUR,token),R,y,{align:'right'}); y+=14;
    need(16); d.text('Balance (70%) — before the website goes live',M,y); d.text(pdfMoney(CUR,balance),R,y,{align:'right'}); y+=16;
    head('Project Timeline'); d.setFont('helvetica','normal'); d.setFontSize(10);
    ['Project start: within 24–48 hours of the booking token.','Estimated completion: '+(st.express?'priority 3–5 working days':'5–7 working days')+', subject to timely content & approvals.'].forEach(function(s){ var w=d.splitTextToSize('•  '+s,CW); need(w.length*13); d.text(w,M+2,y); y+=w.length*13+2; }); y+=6;
    head('Client Responsibilities'); d.setFont('helvetica','normal'); d.setFontSize(10);
    ['Logo and brand assets (if available)','Text content, images and contact details','Any domain / access needed for deployment'].forEach(function(s){ need(14); d.text('•  '+s,M+2,y); y+=13; }); y+=8;
    head('Terms & Conditions'); d.setFont('helvetica','normal'); d.setFontSize(9); d.setTextColor(90);
    var tc=d.splitTextToSize('The booking token is non-refundable once work begins. The final scope and price are confirmed on a free call before work starts. New features, redesigns or pages beyond this scope are quoted separately. By paying the booking token, the client accepts the scope, payment terms and timeline above.',CW);
    need(tc.length*12+10); d.text(tc,M,y); y+=tc.length*12+16; d.setTextColor(40);
    need(60); d.setFont('helvetica','bold'); d.setFontSize(10); d.text('Prepared By: Zrimat',M,y); y+=14;
    d.setFont('helvetica','normal'); d.setFontSize(9.5); d.setTextColor(90); d.text('support@zrimat.com   +91 8949498980',M,y); y+=26; d.setTextColor(40);
    d.text('Client Signature: ____________________',M,y); d.text('Date: __________',R,y,{align:'right'});
    d.save('Zrimat-Quotation-'+ref+'.pdf');
  }

  document.addEventListener('click', function(e){
    var q=e.target.closest('[data-quote]');
    var ds=e.target.closest('a.sel[href*="wa.me"]'), dm=ds&&decodeURIComponent(ds.href).match(/like this one \((Growth|Starter) plan[^\n]*\n\n([^\n]+)/);
    if(dm){ e.preventDefault(); V.design=dm[2].trim(); form(dm[1].toLowerCase()); d.showModal(); return; }
    if(q){ V.design=''; form(q.getAttribute('data-quote')||V.plan||'growth'); d.showModal(); return; }
    if(!d.open) return;
    if(e.target===d||e.target.closest('[data-x]')) d.close();
    else if(e.target.closest('[data-pay]')) pay(e.target.closest('[data-pay]')); else if(e.target.closest('[data-dl]')) dlPDF(); else if(e.target.closest('[data-edit]')) form(V.plan);
  });
})();
