/* MyVA Studio demo request form (home page, #contact).
   Answers go to a Google Form, so they collect in one Google Sheet and Google emails each new one.
   FORM.url is the form's address ending in /formResponse; FORM.fields maps our fields to its entry ids.
   With url empty, the form opens an email to rohan@myva.in with the answers filled in. */
(function(){
  var FORM={url:'https://docs.google.com/forms/d/e/1FAIpQLSetpBYz5oDJ1cvVNMK3IMwErWetUuz6X0qoU6ZWrNaBCkzPJg/formResponse',
    fields:{name:'entry.103128797',business:'entry.1477538566',email:'entry.731324384',link:'entry.1769538317',plan:'entry.1868711639'}};
  var MAIL='rohan@myva.in';
  var form=document.getElementById('ask'), done=document.getElementById('ask-done');
  if(!form||!done) return;
  var plan=form.elements.plan, btn=form.querySelector('button[type=submit]'), err=form.querySelector('.ask__error');
  function ga(n,p){ if(window.gtag) gtag('event',n,p||{}); }

  // sends one set of answers; the pricing steps use it too
  window.myvaLead=function(v){
    var body=new URLSearchParams(); Object.keys(FORM.fields).forEach(function(k){ body.append(FORM.fields[k],v[k]||''); });
    return fetch(FORM.url,{method:'POST',mode:'no-cors',body:body});
  };

  // a price button picks its package in the form
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[data-plan]'); if(!a) return;
    plan.value=a.getAttribute('data-plan'); if(plan.selectedIndex<0) plan.selectedIndex=0;
    ga('plan_pick',{plan:plan.value});
  });

  function values(){ var v={}; Object.keys(FORM.fields).forEach(function(k){ v[k]=form.elements[k].value.trim(); }); v.plan=v.plan||'Not sure yet'; return v; }
  function mailto(v){
    return 'mailto:'+MAIL+'?subject='+encodeURIComponent('Free demo: '+v.business)+'&body='+encodeURIComponent(
      'Name: '+v.name+'\nBusiness: '+v.business+'\nEmail: '+v.email+'\nInstagram or website: '+v.link+'\nWhat I need: '+v.plan+'\n');
  }
  function fail(v){
    err.textContent='That did not go through. Please try again, or ';
    var a=document.createElement('a'); a.href=mailto(v); a.textContent='email '+MAIL; err.appendChild(a); err.appendChild(document.createTextNode('.'));
    err.hidden=false; btn.disabled=false; btn.textContent='Get my free demo';
  }
  form.addEventListener('submit',function(e){
    e.preventDefault(); err.hidden=true;
    if(form.elements.company_fax.value) return;
    var v=values();
    if(!v.name||!v.business){ (v.name?form.elements.business:form.elements.name).focus(); return; }
    if(!FORM.url){ location.href=mailto(v); return; }
    btn.disabled=true; btn.textContent='Sending…';
    window.myvaLead(v).then(function(){
      form.hidden=true; form.style.display='none'; done.hidden=false; done.focus({preventScroll:true}); done.scrollIntoView({block:'nearest'});
      ga('generate_lead',{plan:v.plan});
    }).catch(function(){ fail(v); });
  });
})();
