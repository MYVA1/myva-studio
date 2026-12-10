/* MyVA Studio offer popup: 15% off our build fee, first 5 new website or store clients, call booked by 1 Jan 2027.
   Desktop: card after 12 s or when the mouse leaves the window. Mobile: slim bar after a short scroll, full sheet only on tap.
   Shows once per visitor. Add ?offer=preview to any page URL to see it at once (for testing).
   TO STOP IT (all 5 places taken): set enabled:false and upload this file again. */
(function(){
  var OFFER={
    enabled:true,
    percent:15,
    places:5,
    code:'FIRST15',
    end:'2027-01-01T23:59:59-05:00',
    callHref:'https://calendar.google.com/calendar/appointments/schedules/AcZssZ0sVo5PVwtwB7n4wWdCJzXlbXUyqPAEZduID5yDgxgVaoXBt8LlJVOoidl87JthoUOoLEyzp7ba',
    email:'rohan@myva.in',
    delayMs:12000,
    key:'myva_offer_v2'
  };
  var preview=/[?&]offer=preview\b/.test(location.search);
  var left=Math.ceil((new Date(OFFER.end).getTime()-Date.now())/86400000);
  if(!OFFER.enabled||left<=0) return;
  if(!preview){ try{ if(localStorage.getItem(OFFER.key)) return; }catch(e){} }
  var mobile=window.matchMedia('(max-width:700px)').matches;
  var mail='mailto:'+OFFER.email+'?subject='+encodeURIComponent('Website offer '+OFFER.code)+
    '&body='+encodeURIComponent('Hi Rohan,\n\nI would like the '+OFFER.percent+'% offer (code '+OFFER.code+').\nMy business: \nWhat I need (website / online store / system): \n');
  var closed=false, opener=null;
  function ga(n,p){ if(window.gtag) gtag('event',n,p||{}); }
  function seen(){ if(preview) return; try{ localStorage.setItem(OFFER.key,String(Date.now())); }catch(e){} }
  var css=
  '.mo{position:fixed;z-index:2147483000;font-family:"Instrument Sans",system-ui,sans-serif;color:#1a1714}'+
  '.mo *{box-sizing:border-box}'+
  '.mo-back{inset:0;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(20,17,14,.6);animation:mo-fade .25s ease both}'+
  '.mo-card{position:relative;display:grid;grid-template-columns:270px 1fr;width:100%;max-width:760px;max-height:calc(100vh - 32px);overflow:auto;background:#f7f5f1;border-radius:14px;box-shadow:0 30px 80px rgba(0,0,0,.35);animation:mo-up .35s cubic-bezier(.2,.7,.2,1) both}'+
  '.mo-side{background:#0649a8;color:#f7f5f1;padding:36px 28px;display:flex;flex-direction:column;justify-content:space-between;gap:24px}'+
  '.mo-big{font:400 112px/.9 "Instrument Serif",Georgia,serif;margin:0;letter-spacing:-.02em}.mo-big sup{font-size:48px;vertical-align:top;line-height:1.2}'+
  '.mo-off{font:400 34px/1.05 "Instrument Serif",Georgia,serif;margin:6px 0 0}'+
  '.mo-spots{border-top:1px solid rgba(247,245,241,.35);padding-top:16px;font-size:15px;line-height:1.45;margin:0}'+
  '.mo-main{padding:36px 36px 28px}'+
  '.mo-h{font:400 36px/1.08 "Instrument Serif",Georgia,serif;margin:0 0 14px;color:#1a1714}'+
  '.mo-list{list-style:none;padding:0;margin:0 0 20px}.mo-list li{display:flex;gap:10px;font-size:15.5px;line-height:1.45;margin:0 0 8px;color:#3d3832}'+
  '.mo-list li:before{content:"\\2713";color:#0649a8;font-weight:700}'+
  '.mo-coderow{display:flex;gap:8px;margin:0 0 14px}'+
  '.mo-code{flex:1;display:flex;align-items:center;justify-content:center;border:1.5px dashed #0649a8;border-radius:6px;color:#0649a8;font-weight:600;letter-spacing:.14em;font-size:18px;min-height:46px}'+
  '.mo-copy{min-width:90px;min-height:46px;border:1px solid rgba(26,23,20,.35);background:transparent;border-radius:6px;font:500 15px "Instrument Sans",system-ui,sans-serif;color:#1a1714;cursor:pointer}'+
  '.mo-btn{display:flex;align-items:center;justify-content:center;min-height:52px;border-radius:6px;background:#0649a8;color:#fff!important;text-decoration:none;font-weight:600;font-size:16px;padding:0 20px;text-align:center}'+
  '.mo-btn:hover{background:#04337a}'+
  '.mo-alt{display:block;text-align:center;margin:12px 0 0;font-size:15px;color:#0649a8;min-height:24px}'+
  '.mo-fine{font-size:12.5px;line-height:1.5;color:#5c564e;margin:16px 0 0;border-top:1px solid rgba(26,23,20,.14);padding-top:12px}'+
  '.mo-x{position:absolute;top:8px;right:8px;width:44px;height:44px;border:0;border-radius:50%;background:rgba(247,245,241,.9);font-size:26px;line-height:1;color:#1a1714;cursor:pointer}'+
  '.mo a:focus-visible,.mo button:focus-visible{outline:3px solid #f0b429;outline-offset:2px}'+
  '.mo-bar{left:10px;right:10px;bottom:10px;display:flex;align-items:center;gap:12px;background:#0649a8;color:#f7f5f1;border-radius:12px;padding:10px 6px 10px 12px;box-shadow:0 10px 30px rgba(0,0,0,.3);animation:mo-up .35s ease both}'+
  '.mo-badge{font:400 34px/1 "Instrument Serif",Georgia,serif;white-space:nowrap}'+
  '.mo-bartxt{flex:1;font-size:13.5px;line-height:1.3}'+
  '.mo-see{border:0;border-radius:8px;background:#f7f5f1;color:#0649a8;font:600 14px "Instrument Sans",system-ui,sans-serif;min-height:44px;padding:0 14px;cursor:pointer;white-space:nowrap}'+
  '.mo-bar .mo-x{position:static;width:36px;height:44px;background:transparent;color:#f7f5f1;flex:none}'+
  '@media (max-width:700px){.mo-back{align-items:flex-end;padding:0}.mo-card{grid-template-columns:1fr;border-radius:18px 18px 0 0;max-height:92vh}'+
    '.mo-side{padding:20px 22px;flex-direction:row;align-items:center;gap:14px}.mo-big{font-size:72px}.mo-big sup{font-size:32px}.mo-off{font-size:24px}.mo-spots{display:none}'+
    '.mo-main{padding:20px 22px 22px}.mo-h{font-size:29px}.mo-x{top:6px;right:6px}}'+
  '@keyframes mo-fade{from{opacity:0}}@keyframes mo-up{from{opacity:0;transform:translateY(24px)}}'+
  '@media (prefers-reduced-motion:reduce){.mo,.mo-card{animation:none!important}}';
  function style(){ if(document.getElementById('mo-css'))return; var s=document.createElement('style'); s.id='mo-css'; s.textContent=css; document.head.appendChild(s); }
  function wipe(){ var n=document.querySelector('.mo'); if(n) n.remove(); document.removeEventListener('keydown',keys); }
  function close(why){ closed=true; seen(); wipe(); ga('offer_popup_close',{reason:why}); if(opener&&opener.focus&&document.contains(opener)) opener.focus(); }
  function keys(e){
    if(e.key==='Escape'){ close('esc'); return; }
    if(e.key==='Tab'){ var f=document.querySelectorAll('.mo-card button,.mo-card a'); if(!f.length)return;
      var a=f[0],z=f[f.length-1];
      if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}
      else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();} }
  }
  function modal(){
    wipe(); style(); opener=document.activeElement;
    var w=document.createElement('div'); w.className='mo mo-back'; w.setAttribute('role','dialog'); w.setAttribute('aria-modal','true'); w.setAttribute('aria-labelledby','mo-t');
    w.innerHTML='<div class="mo-card"><button class="mo-x" type="button" aria-label="Close offer">&times;</button>'+
      '<div class="mo-side"><div><p class="mo-big">'+OFFER.percent+'<sup>%</sup></p><p class="mo-off">off your new website or store</p></div>'+
      '<p class="mo-spots">Holiday offer for our first '+OFFER.places+' new clients.<br>Ends 1 January 2027 ('+left+(left===1?' day':' days')+' left).</p></div>'+
      '<div class="mo-main"><h2 class="mo-h" id="mo-t">This New Year, gift yourself a website</h2>'+
      '<ul class="mo-list"><li>You approve the design before any code is written</li><li>You own the site and everything on it</li><li>30 days of support after launch</li></ul>'+
      '<div class="mo-coderow"><div class="mo-code">'+OFFER.code+'</div><button class="mo-copy" type="button">Copy</button></div>'+
      '<a class="mo-btn" href="'+OFFER.callHref+'">Book my free 15-minute call</a>'+
      '<a class="mo-alt" href="'+mail+'">Or email us with the code</a>'+
      '<p class="mo-fine">For the first '+OFFER.places+' new clients who book by 1 January 2027. '+OFFER.percent+'% comes off our build fee, not Shopify plans, domains, hosting, apps or video editing.</p></div></div>';
    document.body.appendChild(w);
    w.querySelector('.mo-x').addEventListener('click',function(){close('x');});
    w.addEventListener('click',function(e){ if(e.target===w) close('outside'); });
    var copy=w.querySelector('.mo-copy');
    copy.addEventListener('click',function(){
      function ok(){ copy.textContent='Copied'; ga('offer_code_copy'); }
      if(navigator.clipboard) navigator.clipboard.writeText(OFFER.code).then(ok,function(){ copy.textContent=OFFER.code; });
      else copy.textContent=OFFER.code;
    });
    w.querySelector('.mo-btn').addEventListener('click',function(){ seen(); ga('offer_popup_click',{to:'call'}); });
    w.querySelector('.mo-alt').addEventListener('click',function(){ seen(); ga('offer_popup_click',{to:'email'}); });
    document.addEventListener('keydown',keys);
    w.querySelector('.mo-btn').focus({preventScroll:true});
    ga('offer_popup_view',{format:mobile?'sheet':'modal'});
  }
  function bar(){
    style();
    var w=document.createElement('div'); w.className='mo mo-bar';
    w.innerHTML='<span class="mo-badge">'+OFFER.percent+'%</span><span class="mo-bartxt">off this New Year: gift yourself a website</span><button class="mo-see" type="button">See offer</button><button class="mo-x" type="button" aria-label="Close offer">&times;</button>';
    document.body.appendChild(w);
    w.querySelector('.mo-see').addEventListener('click',modal);
    w.querySelector('.mo-x').addEventListener('click',function(){close('x');});
    ga('offer_popup_view',{format:'bar'});
  }
  var fired=false;
  function show(){ if(fired||closed) return; fired=true; (mobile?bar:modal)(); }
  if(preview){ setTimeout(show,600); return; }
  if(mobile){
    var onScroll=function(){ if(window.scrollY>window.innerHeight*0.4){ window.removeEventListener('scroll',onScroll); setTimeout(show,3000); } };
    window.addEventListener('scroll',onScroll,{passive:true});
  }else{
    var t0=Date.now(); setTimeout(show,OFFER.delayMs);
    document.addEventListener('mouseout',function(e){ if(!e.relatedTarget&&e.clientY<=0&&Date.now()-t0>4000) show(); });
  }
})();
