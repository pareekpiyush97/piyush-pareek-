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
var s=document.createElement('style');s.textContent="#qd,.qfab{--ink:#12132B;--muted:#575B78;--line:#ECEBF5;--line-2:#DEDCEE;--white:#fff;--violet:#6D4AFF;--violet-2:#4F46E5}#qd,#qd *{box-sizing:border-box}#qd{font-family:inherit;line-height:1.45}#qd .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;font-size:14px;font-weight:700;  padding:13px 22px;border-radius:11px;border:1px solid transparent;transition:.22s;white-space:nowrap;  cursor:pointer;font-family:inherit}#qd .btn-p{background:linear-gradient(96deg,var(--violet),var(--violet-2));color:#fff;  box-shadow:0 10px 26px -10px rgba(109,74,255,.75)}#qd .btn-p:hover{transform:translateY(-2px);box-shadow:0 16px 34px -12px rgba(109,74,255,.85)}#qd .btn-w{background:var(--white);color:var(--ink);border-color:var(--line-2)}#qd .btn-w:hover{border-color:var(--violet);transform:translateY(-2px)}#qd .btn-sm{padding:10px 18px;font-size:13px;border-radius:9px}#qd{border:0;border-radius:18px;padding:0;width:min(520px,calc(100% - 32px));max-height:calc(100dvh - 32px);color:var(--ink);box-shadow:0 40px 90px -30px rgba(18,19,43,.5)}#qd::backdrop{background:rgba(18,19,43,.55);backdrop-filter:blur(3px)}#qd form,#qd .qb{padding:22px;display:grid;gap:14px}#qd h3{margin:0;font-size:20px}#qd p{margin:0;color:var(--muted);font-size:13.5px}#qd .qh{display:flex;justify-content:space-between;gap:12px;align-items:flex-start}#qd label{display:grid;gap:6px;font-size:12.5px;font-weight:700}#qd input[type=text],#qd input[type=tel],#qd input[type=email],#qd select{font:inherit;font-size:16px;font-weight:500;padding:11px 12px;border:1px solid var(--line-2);border-radius:10px;background:#fff;color:var(--ink)}#qd input:focus-visible,#qd select:focus-visible,#qd button:focus-visible,#qd a:focus-visible{outline:2px solid var(--violet);outline-offset:2px}#qd fieldset{border:0;padding:0;margin:0;display:grid;gap:8px}#qd legend{font-size:12.5px;font-weight:700;margin-bottom:8px;padding:0}#qd .chk{display:flex;flex-direction:row;align-items:center;gap:10px;font-weight:500;font-size:14px;padding:9px 11px;border:1px solid var(--line);border-radius:10px;cursor:pointer}#qd .chk input{width:18px;height:18px;accent-color:var(--violet);flex:none}#qd .qe{white-space:pre-line;color:#B42318;min-height:0;font-weight:600}#qd .res{text-align:center;padding:8px 0}#qd .res .from{font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--violet)}#qd .res b{display:block;font-size:36px;margin:4px 0 8px;color:var(--ink)}#qd .qn{font-size:12px}#qd form,#qd .qb{padding:20px;gap:12px}#qd legend{text-transform:uppercase;letter-spacing:.07em;color:var(--muted);font-size:11px;font-weight:800;margin-bottom:10px}#qd fieldset{background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px}#qd .chk:hover{border-color:#cfc7ff}#qd .chk:has(input:checked){border-color:var(--violet);background:#f3f0ff}#qd .res{background:linear-gradient(180deg,#f3f0ff,#fdfcff);border:1px solid var(--line-2);border-radius:14px;padding:14px 12px}#qd .res b{font-size:30px}.qfab{position:fixed;right:20px;bottom:20px;z-index:300;font:inherit;font-weight:650;font-size:14.5px;letter-spacing:-.01em;color:#fff;background:linear-gradient(135deg,#6D4AFF,#4F46E5);border:0;border-radius:14px;padding:12px 18px 12px 12px;box-shadow:0 10px 24px -8px rgba(109,74,255,.55),0 2px 6px rgba(18,19,43,.18),inset 0 1px 0 rgba(255,255,255,.18);cursor:pointer;display:inline-flex;align-items:center;gap:9px;transition:transform .18s cubic-bezier(.2,.8,.2,1),box-shadow .18s ease}.qfab:hover{transform:translateY(-2px);box-shadow:0 16px 34px -8px rgba(109,74,255,.7),0 3px 8px rgba(18,19,43,.2),inset 0 1px 0 rgba(255,255,255,.22)}.qfab:active{transform:translateY(0)}.qfab-i{display:grid;place-items:center;width:22px;height:22px;border-radius:8px;background:rgba(255,255,255,.18);font-size:13px;line-height:1}.qfab::after{content:\"\";position:absolute;inset:0;border-radius:14px;box-shadow:0 0 0 0 rgba(109,74,255,.5);animation:qpulse 2.4s ease-out infinite;pointer-events:none}@keyframes qpulse{0%{box-shadow:0 0 0 0 rgba(109,74,255,.5)}70%{box-shadow:0 0 0 12px rgba(109,74,255,0)}100%{box-shadow:0 0 0 0 rgba(109,74,255,0)}}@media(max-width:520px){.qfab{right:14px;bottom:14px;padding:11px 15px 11px 11px;font-size:13.5px}}@media(prefers-reduced-motion:reduce){.qfab::after{animation:none}}"+"#qd{margin:auto;width:min(520px,calc(100vw - 24px));max-width:calc(100vw - 24px);overflow-x:hidden;font-size:15px;line-height:1.45;text-align:left}#qd .qb,#qd form,#qd fieldset,#qd label{min-width:0;max-width:100%}#qd .btn{display:flex;width:100%;white-space:normal;text-align:center;justify-content:center;text-decoration:none;font-size:14px;line-height:1.3;padding:13px 18px}#qd .btn-sm{width:auto;padding:8px 14px}#qd .btn-p{color:#fff!important}#qd .btn-w{color:var(--ink)!important;background:#fff;border:1px solid var(--line-2)}#qd table{min-width:0!important;width:100%;table-layout:auto}#qd td,#qd th{padding:5px 0;border:0;background:none;font-size:14px;line-height:1.4}#qd p{margin:0}#qd select,#qd input{max-width:100%;width:100%}#qd .chk input{width:18px}#qd input[type=number]{width:72px}";document.head.appendChild(s);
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
    var plan=b.querySelector('[name=plan]').value;
    var add={}, qty={};
    b.querySelectorAll('[name=add]:checked').forEach(function(i){ add[i.value]=1; });
    var ep=b.querySelector('[name=qty_extra_page]'); if(ep) qty.extra_page=Math.max(0,parseInt(ep.value||0,10)||0);
    var ex=b.querySelector('[name=timeline]:checked');
    return {plan:plan, add:add, qty:qty, express:ex&&ex.value==='express'};
  }
  function refresh(){ var q=lines(state()); var t=b.querySelector('#qtot'); if(t) t.textContent=money(q.total); }

  function addonRow(a){
    if(a.qty) return '<label class="chk"><span>'+a.label+'</span>'+
      '<input type="number" name="qty_'+a.id+'" min="0" step="1" value="0" inputmode="numeric" '+
      'style="width:64px;height:34px;margin-left:auto;text-align:center;border:1px solid var(--line-2);border-radius:8px;font:inherit"></label>';
    return '<label class="chk"><input type="checkbox" name="add" value="'+a.id+'">'+a.label+
      ' <small style="margin-left:auto;color:var(--muted)">+'+money(a[CUR])+'</small></label>';
  }

  function form(plan){
    V.plan=plan||V.plan||'growth';
    var opts=Object.keys(BASE).map(function(k){return '<option value="'+k+'"'+(k===V.plan?' selected':'')+'>'+BASE[k].label+' — from '+money(BASE[k][CUR])+'</option>';}).join('');
    b.innerHTML='<form novalidate>'+
      '<div class="qh"><div><h3 id="qt">Instant Quote</h3><p>Pick your build and get a price now. We confirm it on a free call before any work begins.</p></div>'+
      '<button type="button" class="btn btn-w btn-sm" data-x aria-label="Close">✕</button></div>'+
      '<label>Plan<select name="plan">'+opts+'</select></label>'+
      '<fieldset><legend>Add-ons</legend>'+ADDONS.map(addonRow).join('')+'</fieldset>'+
      '<fieldset><legend>Timeline</legend>'+
        '<label class="chk"><input type="radio" name="timeline" value="standard" checked> Standard</label>'+
        '<label class="chk"><input type="radio" name="timeline" value="express"> Express <small style="margin-left:auto;color:var(--muted)">+20%</small></label>'+
      '</fieldset>'+
      (V.design?'<p class="qn"><b>Selected design:</b> '+esc(V.design)+'</p>':'')+'<div class="res" style="padding:4px 0"><span class="from">Your estimate</span><b id="qtot">'+money(BASE[V.plan][CUR])+'</b></div>'+
      '<label>Your name<input type="text" name="n" autocomplete="name" required value="'+esc(V.n)+'"></label>'+
      '<label>Email (we send your quotation here)<input type="email" name="e" autocomplete="email" required value="'+esc(V.e)+'"></label>'+
      '<label>Mobile number<input type="tel" name="p" inputmode="tel" autocomplete="tel" required value="'+esc(V.p)+'"></label>'+
      '<p class="qe" role="alert" id="qe"></p>'+
      '<button class="btn btn-p" type="submit">See my quotation →</button>'+
      '<p class="qn">Payment is non-refundable. Your quotation is emailed to the address above.</p>'+
      '</form>';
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
    var q=lines(st); LAST={st:st,q:q};
    var rows=q.rows.map(function(r){return '<tr><td>'+r.label+'</td><td style="text-align:right;font-weight:600">'+money(r.amount)+'</td></tr>';}).join('');
    b.innerHTML='<div class="qb">'+
      '<div class="qh"><h3 id="qt">Your quotation</h3><button type="button" class="btn btn-w btn-sm" data-x aria-label="Close">✕</button></div>'+
      '<p style="margin:0 0 8px;color:var(--muted);font-size:13px">For '+esc(V.n)+' · '+esc(V.e)+'</p>'+
      '<table style="width:100%;border-collapse:collapse;font-size:14px;margin:4px 0 6px">'+rows+
        '<tr><td style="border-top:1px solid var(--line);padding-top:8px;font-weight:700">Estimated total</td>'+
        '<td style="border-top:1px solid var(--line);padding-top:8px;text-align:right;font-weight:800;font-size:18px">'+money(q.total)+'</td></tr>'+'<tr><td style="padding-top:7px;color:#444">Booking token now (30%)</td><td style="padding-top:7px;text-align:right;font-weight:800;color:#6D4AFF">'+money(Math.round(q.total*0.3))+'</td></tr><tr><td style="color:#888;font-size:12px">Balance on completion</td><td style="text-align:right;color:#888;font-size:12px">'+money(q.total-Math.round(q.total*0.3))+'</td></tr>'+
      '</table>'+
      '<p class="qn" style="margin:0 0 12px">This estimate is non-refundable once work begins and is confirmed on a free call first.</p>'+
      '<button type="button" class="btn btn-p" data-pay>Pay booking token '+money(Math.round(q.total*0.3))+' →</button>'+'<button type="button" class="btn btn-w" data-dl style="margin-top:8px">Show quotation (PDF) ↓</button>'+
      '<a class="btn btn-w" target="_blank" rel="noopener" href="'+waLink(st,q,false)+'" style="margin-top:8px">Consult — free 15-min call</a>'+
      '<button type="button" class="btn btn-w btn-sm" data-edit style="margin-top:8px">Change my answers</button>'+
      '</div>';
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

  function pay(btn){
    if(!LAST) return; var st=LAST.st, old=btn.textContent;
    btn.disabled=true; btn.textContent='Opening secure checkout…';
    fetch('https://zrimat-quote.pareekpiyush97.workers.dev/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'order',name:V.n,email:V.e,currency:CUR,plan:st.plan,addons:Object.keys(st.add),extra_pages:(st.qty.extra_page||0),express:!!st.express,contact:V.p})})
      .then(function(r){return r.json();}).then(function(j){ if(!j||!j.ok||!j.order_id) throw 0; btn.disabled=false; btn.textContent=old; d.close(); new Razorpay({key:j.key_id,order_id:j.order_id,amount:j.amount,currency:j.currency,name:"Zrimat",description:"Website booking token (30%)"+(V.design?" — "+V.design:""),notes:{design:V.design||"",plan:st.plan},image:"https://zrimat.com/favicon-192.png",prefill:{name:V.n,email:V.e,contact:V.p},theme:{color:"#6D4AFF"},handler:function(){d.showModal();b.innerHTML='<div class="qb"><div class="qh"><h3 id="qt">Payment received</h3><button type="button" class="btn btn-w btn-sm" data-x aria-label="Close">\u2715</button></div><p style="color:#444">Thank you \u2014 your booking is confirmed. The invoice is on its way to '+esc(V.e)+'.</p></div>';}}).open(); })
      .catch(function(){ btn.disabled=false; btn.textContent='Payment unavailable — try again'; setTimeout(function(){btn.textContent=old;},3000); });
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
