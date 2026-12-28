/* MyVA Studio offer bar (home page), the only offer notice on the page; removes itself after the end date.
   TO STOP IT EARLY (all 5 places taken): set enabled to false here and delete the price__offer line in index.html. */
(function(){
  var enabled=true, end=Date.parse('2027-01-01T23:59:59-05:00'), code='FIRST15';
  var call='https://calendar.google.com/calendar/appointments/schedules/AcZssZ0sVo5PVwtwB7n4wWdCJzXlbXUyqPAEZduID5yDgxgVaoXBt8LlJVOoidl87JthoUOoLEyzp7ba';
  var header=document.querySelector('header.nav');
  if(!enabled||!header||Date.now()>=end) return;
  try{ if(sessionStorage.getItem('myva_bar_closed')) return; }catch(e){}
  function ga(n){ if(window.gtag) gtag('event',n,{offer:code}); }
  var st=document.createElement('style');
  st.textContent='.ob{position:relative;z-index:1;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px 12px;padding:11px 46px;text-align:center;background:#7c1c28;color:#fff6e6;font:500 15px/1.3 "Instrument Sans",system-ui,sans-serif}'+
  '.ob-big{font:400 30px/1 "Instrument Serif",Georgia,serif;color:#ffd98a}'+
  '.ob-code{border:1.5px dashed #ffd98a;border-radius:6px;background:transparent;color:#ffd98a;font:700 14px "Instrument Sans",system-ui,sans-serif;letter-spacing:.12em;min-height:36px;padding:0 12px;cursor:pointer}'+
  '.ob-time{display:flex;gap:6px}.ob-time span{background:rgba(0,0,0,.28);border-radius:6px;padding:4px 8px;font-weight:700;white-space:nowrap}'+
  '.ob a.ob-go{background:#e8b75a;color:#1b1406;text-decoration:none;border-radius:999px;font-weight:700;white-space:nowrap;min-height:36px;padding:0 18px;display:inline-flex;align-items:center}'+
  '.ob-x{position:absolute;right:6px;top:50%;transform:translateY(-50%);width:40px;height:40px;border:0;background:transparent;color:#fff6e6;font-size:24px;cursor:pointer}'+
  '.ob button:focus-visible,.ob a:focus-visible{outline:3px solid #f0b429;outline-offset:2px}'+
  '@media(max-width:700px){.ob{flex-wrap:nowrap;justify-content:flex-start;gap:12px;padding:4px 48px 4px 24px;font-size:14px}.ob-big{font-size:24px;white-space:nowrap}.ob-txt,.ob a.ob-go{display:none}.ob-code{min-height:44px;padding:0;border:0;letter-spacing:.06em;white-space:nowrap}.ob-time span{padding:4px 7px}.ob-x{width:44px;height:44px;right:2px}}';
  document.head.appendChild(st);
  var bar=document.createElement('div'); bar.className='ob'; bar.setAttribute('role','region'); bar.setAttribute('aria-label','New Year offer');
  bar.innerHTML='<span class="ob-big">15% off</span><span class="ob-txt">the build fee for our first 5 new website or store clients</span>'+
    '<button type="button" class="ob-code" aria-label="Copy code '+code+'">'+code+' ⧉</button>'+
    '<span class="ob-time" title="Time left to book"></span>'+
    '<a class="ob-go" target="_blank" rel="noopener" href="'+call+'">Book free call →</a>'+
    '<button type="button" class="ob-x" aria-label="Close offer">×</button>';
  header.parentNode.insertBefore(bar,header);
  var time=bar.querySelector('.ob-time'), copy=bar.querySelector('.ob-code');
  function two(n){ return (n<10?'0':'')+n; }
  function tick(){
    var m=Math.floor((end-Date.now())/60000);
    if(m<0){ bar.remove(); clearInterval(timer); return; }
    time.innerHTML='<span>'+Math.floor(m/1440)+' d</span><span>'+two(Math.floor(m/60)%24)+' h</span><span>'+two(m%60)+' m</span>';
  }
  var timer=setInterval(tick,15000); tick();
  copy.onclick=function(){
    if(!navigator.clipboard) return;
    navigator.clipboard.writeText(code).then(function(){ copy.textContent='Copied ✓'; setTimeout(function(){ copy.textContent=code+' ⧉'; },1800); });
    ga('offer_bar_copy');
  };
  bar.querySelector('.ob-go').onclick=function(){ ga('offer_bar_click'); try{ localStorage.setItem('myva_offer_v2',String(Date.now())); }catch(e){} };
  bar.querySelector('.ob-x').onclick=function(){ bar.remove(); clearInterval(timer); ga('offer_bar_close'); try{ sessionStorage.setItem('myva_bar_closed','1'); }catch(e){} };
})();
