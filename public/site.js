'use strict';
const $ = s => document.querySelector(s);
const all = s => Array.from(document.querySelectorAll(s));
const nav = $('#main-nav');
const mobile = $('#menu-toggle');
const work = $('#work-menu-button');
const roles = all('#prior-roles details');
const mediaWidth = matchMedia('(max-width:960px)');
function workMenu(open){
  work.setAttribute('aria-expanded', String(open));
  $('#work-links').hidden = !open;
}
function mainMenu(open){
  mobile.setAttribute('aria-expanded',String(open));
  mobile.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  nav.classList.toggle('expanded',open);
  if(!open) workMenu(false);
}
function closeMenus(){mainMenu(false)}
work.addEventListener('click',()=>workMenu($('#work-links').hidden));
mobile.addEventListener('click',()=>mainMenu(!nav.classList.contains('expanded')));
mediaWidth.addEventListener('change',closeMenus);
document.addEventListener('click',e=>{
  if(!e.target.closest('.work-menu')) workMenu(false);
  if(!e.target.closest('#main-nav, #menu-toggle') || e.target.closest('a')) closeMenus();
});
document.addEventListener('focusin', e=>{
  if(!e.target.closest('.work-menu')) workMenu(false);
  if(!e.target.closest('#main-nav, #menu-toggle')) closeMenus();
});
document.addEventListener('keydown', e=>{
  if(e.key!=='Escape'||$('dialog[open]')) return;
  if(!$('#work-links').hidden){workMenu(false);work.focus()}
  else if(nav.classList.contains('expanded')){closeMenus();mobile.focus()}
});
const expandCareer=$('#expand-career');
function setHistoryLabel(){
  expandCareer.textContent=roles.every(row=>row.open)?'Collapse all roles':'Expand all roles';
}
expandCareer?.addEventListener('click',()=>{
  const open=roles.some(row=>!row.open);
  roles.forEach(row=>row.open=open);
  setHistoryLabel();
});
roles.forEach(row=>row.addEventListener('toggle',setHistoryLabel));
if(location.pathname==='/about/' && location.hash==='#recognition')location.replace('/recognition/#recognition');
if(location.pathname==='/entrepreneurship/' && location.hash==='#adivantix-awards')location.replace('/recognition/#adivantix-awards');
if(location.hash==='#earlier-ventures' && $('#earlier-ventures'))$('#earlier-ventures').open=true;
const scrollTopLink=$('.scroll-top');
function updateNav(){
  $('.header').classList.toggle('raised',scrollY>12);
  scrollTopLink.hidden=scrollY < Math.min(360,innerHeight * .55);
}
scrollTopLink.addEventListener('click',event=>{
  event.preventDefault();
  document.querySelector('header .logo').focus({preventScroll:true});
  window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  if(location.hash && !document.querySelector("#request-choices"))history.replaceState(history.state,'',location.pathname+location.search);
});
addEventListener('resize',updateNav);
addEventListener('pageshow',updateNav);
addEventListener('scroll',updateNav,{passive:true});
updateNav();
addEventListener('pageshow',closeMenus);

// Preserve links to the earlier single-page version.
const legacy={"about": "/about/", "corporate": "/corporate/", "entrepreneurship": "/entrepreneurship/", "teaching": "/teaching/", "speaking": "/speaking/", "contact": "/contact/", "work": "/corporate/", "credentials": "/about/#credentials", "experience": "/corporate/#experience", "arcacad": "/entrepreneurship/#arcacad", "adivantix": "/entrepreneurship/#adivantix", "cinec": "/speaking/#cinec", "wayamba": "/speaking/#wayamba", "engagements": "/speaking/#engagements", "press": "/speaking/#press"};
function forwardOldLink(){
  const key=location.hash.slice(1);
  if(document.body.dataset.page==='home'&&Object.hasOwn(legacy,key))location.replace(legacy[key]);
}
forwardOldLink();
addEventListener('hashchange',forwardOldLink);

function initMarquee(){
  const root=$('.associations'), slider=$('.marquee'), track=$('.track'), marks=$('.marks');
  const toggle=$('#motion');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const duplicate=marks.cloneNode(true);
  duplicate.setAttribute('aria-hidden','true');
  duplicate.querySelectorAll('a').forEach(link=>link.tabIndex=-1);
  track.append(duplicate);
  for(const img of root.querySelectorAll('img')){
    function show(){
      if(!img.complete)return;
      if(img.naturalWidth){img.hidden=false;img.closest('a').classList.add('ready')}
      else if(img.dataset.backup){
        const next=img.dataset.backup;
        delete img.dataset.backup;
        img.src=next;
      }else img.hidden=true;
    }
    img.addEventListener('load',show);
    img.addEventListener('error',show);
    if(img.complete)show();
  }
  function mode(next){
    root.dataset.motion=next;
    const label=next==='running'?'Pause scrolling logos':'Play scrolling logos';
    toggle.setAttribute('aria-label',label);
    toggle.title=label;
    if(next==='running')slider.scrollLeft=0;
  }
  function preference(){mode(reduce.matches?'manual':'running')}
  preference();
  reduce.addEventListener('change',preference);
  toggle.hidden=false;
  toggle.addEventListener('click',()=>mode(root.dataset.motion==='running'?'paused':'running'));
  slider.addEventListener('focusin',e=>{
    if(e.target.matches(':focus-visible')){
      slider.classList.add('keyboard');
      e.target.scrollIntoView({block:'nearest',inline:'center',behavior:'instant'});
    }
  });
  slider.addEventListener('focusout',e=>{
    if(!slider.contains(e.relatedTarget)){
      slider.classList.remove('keyboard');
      if(root.dataset.motion!=='manual')slider.scrollLeft=0;
    }
  });
}
if($('.marquee'))initMarquee();
all('.dismiss').forEach(button=>button.addEventListener('click',()=>button.closest('dialog').close()));
all('dialog').forEach(dialog=>dialog.addEventListener('click',event=>{
  if(event.target!==dialog) return;
  const r=dialog.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();
}));
async function copyText(text,status,label){
  try{
    await navigator.clipboard.writeText(text);
    status.textContent=label+' copied.';
  }catch{
    const field=document.createElement('textarea');
    field.value=text;
    field.style='position:absolute;left:0;width:1px;height:1px;opacity:0';
    status.parentNode.append(field);
    field.focus({preventScroll:true});
    field.select();
    let copied=false;
    try{copied=document.execCommand('copy')}catch{}
    field.remove();
    status.textContent=copied?label+' copied.':'Copy unavailable. Select the text to copy it manually.';
  }
}

const openCredentials=()=>{
  if(location.hash==='#selected-credentials'&&$('#selected-credentials'))$('#selected-credentials').open=true;
  if(location.hash==='#advisory-work'&&$('#advisory-work'))$('#advisory-work').open=true;
};
openCredentials();
addEventListener('hashchange',openCredentials);
if($('#enquiries'))initPlanner();
document.body.dataset.ready='true';
function initPlanner(){
const talks={
  governance:{
    title:'Who checks the AI when everyone is busy?',
    type:'Keynote',time:'30–40 min',
    summary:'A team member quietly starts using an unapproved AI tool to get a report out on time. We follow that report through the business and find the points where someone could have caught a mistake.',
    outcome:'You’ll leave with three questions to ask before handing a decision to AI.',
    audience:'Business leaders, risk teams and AI practitioners',
    angle:'how teams can keep human oversight meaningful when deadlines are tight'
  },
  mlops:{
    title:'The model works. Now who owns it?',
    type:'University seminar',time:'45–60 min',
    summary:'A prediction that made sense last month starts failing today. Using a worked example, we follow a model from a promising experiment into production and decide when to intervene.',
    outcome:'You’ll map the people responsible for testing, deployment, monitoring and recovery.',
    audience:'Computing students, engineering teams and product leaders',
    angle:'how ownership changes as a machine learning model moves from an experiment into production'
  },
  stem:{
    title:'What happens when the answer comes first?',
    type:'Workshop',time:'45–60 min',
    summary:'A student knows her AI-generated paragraph feels wrong, but she can’t say why. Her question opens up a different way to teach STEM when anyone can get a polished answer in seconds.',
    outcome:'You’ll learn a classroom exercise for turning a quick answer into a testable question.',
    audience:'Students, teachers, parents and general audiences',
    angle:'how students can keep their curiosity and judgement when answers are instant'
  },
  leadership:{
    title:'Why good technology gets ignored',
    type:'Panel discussion',time:'30–45 min',
    summary:'The new tool is live, the training is over and the team quietly returns to its spreadsheet. What did the rollout miss? We look at the decision from the perspectives of a manager, a customer and a frontline employee.',
    outcome:'You’ll identify one behaviour to measure after launch and one question to ask the people doing the work.',
    audience:'Executives, founders, operations and change leaders',
    angle:'why a successful launch can still fall short of lasting adoption'
  }
};
let selected='governance';
const planner=$('#planner'),bio=$('#bio'),host=$('#enquiries');
const topicButtons=all('[data-topic]');
function choose(key){
  selected=key;
  const t=talks[key];
  topicButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.topic===key)));
  for(const [id,value] of Object.entries({'talk-title':t.title,'talk-description':t.summary, 'outcome':t.outcome,'duration':t.time,'event-type':t.type,'for-whom':t.audience})){
    document.getElementById(id).textContent=value;
  }
}

const subjectNames={governance:'AI governance',mlops:'Enterprise AI & MLOps',stem:'STEM education',leadership:'Technology leadership'};
topicButtons.forEach(b=>b.addEventListener('click',()=>choose(b.dataset.topic)));

$('#bio-open')?.addEventListener('click',()=>{
  $('#bio .notice').textContent='';bio.showModal();bio.scrollTop=0;
});
$('#copy-bio')?.addEventListener('click',()=>copyText($('#biography').textContent,$('#bio .notice'),'Bio'));

// All three entry points share the same form definitions. Only the visitor's
// explicit submit sends a request. The optional preview is generated locally.
const inbox='nethushar@arcacad.org';
const delivery='https://formsubmit.co/ajax/'+inbox;
const checkDelivery=!planner&&new URLSearchParams(location.search).get('test')==='delivery';
// Dates and times are proposals in the organiser's chosen time zone.
// Keep the calendar day independent of the device's UTC offset.
const localZone=Intl.DateTimeFormat().resolvedOptions().timeZone||'Asia/Colombo';
const homeZone='Asia/Colombo';
const zoneNames={
  'Asia/Colombo':'Colombo, Sri Lanka','Asia/Calcutta':'Kolkata, India','Asia/Kolkata':'Kolkata, India',
  'UTC':'UTC','Etc/UTC':'UTC','Asia/Katmandu':'Kathmandu, Nepal','Europe/Kiev':'Kyiv, Ukraine'
};
function zoneName(zone){
  if(Object.hasOwn(zoneNames,zone))return zoneNames[zone];
  const parts=zone.replaceAll('_',' ').split('/');
  const city=parts.pop();
  return parts.length?city+' · '+parts.join(', '):city;
}
const availableZones=Intl.supportedValuesOf?.('timeZone')||[
  'America/Chicago','America/Los_Angeles','America/New_York','America/Toronto',
  'Asia/Dubai','Asia/Hong_Kong','Asia/Kolkata','Asia/Kuala_Lumpur','Asia/Singapore',
  'Asia/Tokyo','Australia/Sydney','Europe/Berlin','Europe/London','Europe/Paris','Pacific/Auckland'
];
const topZones=[...new Set([localZone,homeZone,'UTC'])];
const zoneList=availableZones.filter(zone=>!topZones.includes(zone))
  .map(zone=>[zone,zoneName(zone)]).sort((a,b)=>a[1].localeCompare(b[1],'en'));
function addZones(select){
  for(const zone of topZones)select.add(new Option(zoneName(zone),zone,zone===localZone,zone===localZone));
  // Initialise the full city list only when a visitor uses this selector.
  function loadCities(){
    select.removeEventListener('pointerdown',loadCities);
    select.removeEventListener('focus',loadCities);
    const group=document.createElement('optgroup');
    group.label='Other time zones';
    for(const [zone,label] of zoneList)group.append(new Option(label,zone));
    select.append(group);
  }
  select.addEventListener('pointerdown',loadCities);
  select.addEventListener('focus',loadCities);
}
function earliestDay(form){
  const zone=form.elements.zone.value;
  const parts=new Intl.DateTimeFormat('en-GB',{
    timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'
  }).formatToParts(new Date());
  const values=Object.fromEntries(parts.map(p=>[p.type,p.value]));
  form.elements.when.min=[values.year,values.month,values.day].join('-');
}
function schedule(dateLabel,timeLabel){
  return `
     <label>${dateLabel}<input type="date" name="when"></label>
     <label>${timeLabel}<input type="time" name="time"></label>
     <label class="full">Time zone<select name="zone"></select></label>`;
}
const writtenDay=new Intl.DateTimeFormat('en-GB',{
  timeZone:'UTC',weekday:'long',day:'numeric',month:'long',year:'numeric'
});
function proposedTiming(kind,d){
  if(!d.when&&!d.time)return '';
  const label={talk:'Event',media:'Recording or deadline',consultation:'Preferred timing'}[kind];
  const date=d.when?writtenDay.format(new Date(d.when+'T00:00:00Z')):'';
  const time=d.time?d.time+' ('+zoneName(d.zone)+')':'';
  return label+' — '+[date,time].filter(Boolean).join(' at ');
}
const choices={
  talk:{
    hash:'speaking',title:'Speaking invitation',send:'Send invitation',
    fields:`
     <label class="full">Event or organisation *
      <input name="event" autocomplete="organization" required maxlength="100" placeholder="Conference, university or company">
     </label>
     <label>Speaking topic
      <select name="topic">${Object.entries(subjectNames).map(([key,label])=>'<option value="'+key+'">'+label+'</option>').join('')}<option value="other">Another topic</option></select>
     </label>
     <label>Format
      <select name="format"><option>Keynote</option><option>Panel discussion</option><option>University seminar</option><option>Workshop</option></select>
     </label>
     <p class="idea full" aria-live="polite"></p>
     ${schedule('Event date','Start time')}
     <label>Location<input name="place" maxlength="90" placeholder="City or online"></label>
     <label>Audience<input name="audience" maxlength="120" placeholder="Who will be attending?"></label>
     <label class="full">What would you like me to cover?
      <textarea name="notes" maxlength="1000" rows="3" placeholder="Your theme, goals or any other details"></textarea>
     </label>`
  },
  media:{
    hash:'interview',title:'Interview request',send:'Send interview request',
    fields:`
     <label class="full">Publication, programme or podcast *
      <input name="outlet" autocomplete="organization" required maxlength="100" placeholder="Name of your outlet or show">
     </label>
     <label class="full">Interview format
      <select name="format"><option>Media interview</option><option>Podcast</option><option>TV or radio</option><option>Written Q&amp;A</option><option>Expert comment</option></select>
     </label>
     ${schedule('Recording date or deadline','Time')}
     <label class="full">Story or interview topic *
      <textarea name="notes" required maxlength="1200" rows="4" placeholder="What are you covering? Which questions would you like to explore?"></textarea>
     </label>`
  },
  consultation:{
    hash:'consultation',title:'Consultation request',send:'Send request',
    fields:`
     <label class="full">Consultation topic
      <select name="area"><option>General enquiry</option><option>ArcAcad · Training and workshops</option><option>Adivantix · Career consultation</option><option>Aurelis Advisory · Future security reviews</option><option>Shine Foundry · Brand refresh</option><option>AI adoption</option><option>Team training</option><option>STEM education</option><option>Career guidance</option><option>Personal branding</option></select>
     </label>
     <label class="full">What would you like help with? *
      <textarea name="notes" required rows="4" maxlength="1200" placeholder="What are you trying to decide or achieve?"></textarea>
     </label>
     ${schedule('Preferred date','Preferred time')}`
  }
};
const verbs={'Keynote':'deliver a keynote','Panel discussion':'join a panel discussion','Workshop':'lead a workshop','University seminar':'give a university seminar'};
function compose(kind,d){
  if(kind==='consultation'&&checkDelivery&&$('#panel-consultation .setup-guidance')){
    return {subject:'Email delivery check',body:d.notes};
  }
  const timing=proposedTiming(kind,d);
  const subject=choices[kind].title;
  let lines;
  if(kind==='talk'){
    const idea=talks[d.topic];
    lines=[
      'I’d like to invite you to '+verbs[d.format]+(d.event?' at '+d.event:'')+'.',
      idea?'Your talk “'+idea.title+'” caught my attention. I’d love to explore '+idea.angle+'.':'I have another topic in mind.',
      d.audience?'Audience — '+d.audience:'',timing,d.place?'Location — '+d.place:'',
      d.notes,'Could you let me know your availability and speaking fees?'
    ];
  }else if(kind==='media'){
    lines=[
      'I’m getting in touch'+(d.outlet?' from '+d.outlet:'')+' to request your perspective for a story.',
      'Format — '+d.format,timing,
      d.notes,'Would you be available to contribute?'
    ];
  }else{
    lines=[
      'I’d like to request a consultation.',
      d.area!=='General enquiry'?'Topic — '+d.area:'',d.notes,timing,
      'Could you let me know your availability, fees and how to arrange a session?'
    ];
  }
  const body=['Dear Nethusha,',...lines,'Best regards,\n'+(d.name||'[Your name]')+(d.email?'\n'+d.email:'')].filter(Boolean).join('\n\n');
  return {subject,body};
}
function formMarkup(kind){
  const spec=choices[kind];
  return `<section id="panel-${kind}" class="enquiry-panel" aria-label="${spec.title}" hidden>
    ${planner?'':'<h2>'+spec.title+'</h2>'}
    <form class="enquiry" data-kind="${kind}" method="post">
     <p class="form-help">Fields marked * are required.</p>
     <div class="fields">
      <label>Your name *<input name="name" autocomplete="name" maxlength="80" required placeholder="Full name"></label>
      <label>Email address *<input name="email" autocomplete="email" type="email" maxlength="160" required placeholder="you@example.com"></label>
      ${spec.fields}
      <label hidden aria-hidden="true">Leave blank<input name="_honey" type="text" tabindex="-1" autocomplete="off"></label>
     </div>
     <details class="email-preview">
      <summary>Preview email</summary>
      <div class="preview-body">
       <p class="preview-subject"></p>
       <p class="preview-message"></p>
       <button class="text-link" type="button" data-copy>Copy draft</button>
       <span class="notice" role="status"></span>
      </div>
     </details>
     <div class="send-row">
      <button type="submit" class="button"><svg class="icon" aria-hidden="true"><use href="#mail"/></svg><span>${spec.send}</span></button>
      <button type="reset" class="text-link">Reset</button>
     </div>
     <p class="delivery-note">Requests go to Nethusha via <a href="https://formsubmit.co/documentation" target="_blank" rel="noopener noreferrer">FormSubmit</a>, which keeps a copy for 30 days.</p>
     <p class="delivery-error" role="alert" tabindex="-1" hidden><span></span> You can also email <a href="mailto:${inbox}">${inbox}</a>.</p>
    </form>
    <div class="confirmation" role="status" tabindex="-1" hidden>
     <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>
     <h3>Thank you.</h3><p></p>
     <button type="button" class="text-link">Start a new request</button>
    </div>
   </section>`;
}
const kinds=planner&&!$('#home')?['talk','media']:Object.keys(choices);
host.innerHTML=kinds.map(formMarkup).join('');
const panels=Array.from(host.children);
function refresh(form){
  const kind=form.dataset.kind;
  const data=Object.fromEntries([...new FormData(form)].map(([key,value])=>[key,value.trim()]));
  if(kind==='talk'){
    const idea=form.querySelector('.idea');
    idea.hidden=!talks[data.topic];
    idea.textContent=idea.hidden?'':'Suggested talk · '+talks[data.topic].title;
  }
  const draft=compose(kind,data);
  form.querySelector('.preview-subject').textContent=draft.subject;
  form.querySelector('.preview-message').textContent=draft.body;
  form.querySelector('.notice').textContent='';
  return {data,draft};
}
async function submitRequest(e){
  e.preventDefault();
  const form=e.currentTarget;
  if(form.getAttribute('aria-busy')==='true')return;
  const kind=form.dataset.kind, spec=choices[kind];
  const error=form.querySelector('.delivery-error');
  const feedback=form.parentElement.querySelector('.confirmation');
  const label=form.querySelector('[type=submit] span');
  const {data,draft}=refresh(form);
  if(data._honey)return;
  earliestDay(form);
  if(!form.reportValidity())return;
  for(const input of form.querySelectorAll('[required]')){
    if(!input.value.trim()){
      input.setCustomValidity('Please fill in this field.');
      input.reportValidity();
      return;
    }
  }
  // A fixed recipient and a fixed set of provider fields. Never pass through
  // arbitrary field names or use a visitor's address as the destination.
  const payload=new URLSearchParams({
    _subject:'Portfolio | '+draft.subject,
    _url:location.origin+'/contact/',
    _template:'table',
    name:data.name,email:data.email,message:draft.body,
    _honey:''
  });
  const controls=Array.from(form.querySelectorAll('input,select,textarea,button'));
  const buttonText=label.textContent;
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),18000);
  form.setAttribute('aria-busy','true');
  error.hidden=true;
  label.textContent='Sending…';
  controls.forEach(c=>c.disabled=true);
  try{
    const response=await fetch(delivery,{
      method:'POST',body:payload,headers:{Accept:'application/json'},
      credentials:'omit',referrerPolicy:'origin',signal:controller.signal
    });
    const result=await response.json();
    const pending=/activat|confirm your (?:email|form)|verify your email/i.test(String(result?.message||''));
    if(!response.ok||pending||!(result?.success===true||result?.success==='true')){
      const rejection=new Error('Unconfirmed form submission');
      rejection.activation=pending;
      throw rejection;
    }
    feedback.querySelector('p').textContent=form.querySelector('.setup-guidance')
      ?'FormSubmit accepted the test. Check '+inbox+' for a confirmation link or the test message.'
      :'Your '+spec.title.toLowerCase()+' was submitted. Replies will go to '+data.email+'.';
    form.reset();
    form.hidden=true;
    feedback.hidden=false;
    if(feedback.getClientRects().length)feedback.focus();
  }catch(failure){
    error.querySelector('span').textContent=failure.activation?
      (form.querySelector('.setup-guidance')?'Check '+inbox+' for a FormSubmit activation link, including your junk folder.':'Email delivery is awaiting inbox activation. FormSubmit may hold this request until the inbox is confirmed.'):
      'We couldn’t confirm submission. Your details are still here. Check your connection before trying again.';
    error.hidden=false;
    if(error.getClientRects().length)error.focus();
  }finally{
    clearTimeout(timer);
    form.removeAttribute('aria-busy');
    controls.forEach(c=>c.disabled=false);
    label.textContent=form.querySelector('.setup-guidance')?buttonText:spec.send;
  }
}


function prepare(panel){
  const form=panel.querySelector('form');
  const feedback=panel.querySelector('.confirmation');
  addZones(form.elements.zone);
  earliestDay(form);
  form.elements.zone.addEventListener('change',()=>earliestDay(form));
  form.elements.when.addEventListener('focus',()=>earliestDay(form));
  for(const control of [form.elements.when,form.elements.time]){
    // Open the native picker from the whole field on pointer devices.
    // Preserve keyboard entry and the browser's own picker if unavailable.
    control.addEventListener('click',event=>{
      if(!event.detail||!control.showPicker)return;
      try{control.showPicker()}catch{}
    });
  }
  form.addEventListener('input',e=>{
    if(form.querySelector('.setup-guidance')){
      form.querySelector('.setup-guidance').remove();
      form.querySelector('[type=submit] span').textContent=choices[form.dataset.kind].send;
    }
    e.target.setCustomValidity?.('');
    refresh(form);
  });
  form.addEventListener('change',()=>refresh(form));
  form.addEventListener('reset',()=>{
    form.querySelectorAll('[required]').forEach(f=>f.setCustomValidity(''));
    form.querySelector('.delivery-error').hidden=true;
    form.querySelector('details').open=false;
    queueMicrotask(()=>{earliestDay(form);refresh(form)});
  });
  form.addEventListener('submit',submitRequest);
  form.querySelector('[data-copy]').addEventListener('click',()=>{
    const {draft}=refresh(form);
    copyText('To: '+inbox+'\nSubject: '+draft.subject+'\n\n'+draft.body,form.querySelector('.notice'),'Draft');
  });
  feedback.querySelector('button').addEventListener('click',()=>{
    feedback.hidden=true;
    form.hidden=false;
    form.elements.namedItem('name').focus();
  });
  refresh(form);
}
panels.forEach(prepare);
function display(kind){
  panels.forEach(p=>p.hidden=p.id!=='panel-'+kind);
  all('[data-choose]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.choose===kind)));
}
if(planner){
  let lastTopic;
  all('[data-invite]').forEach(b=>b.addEventListener('click',()=>{
    closeMenus();
    const kind=b.dataset.invite;
    const panel=$('#panel-'+kind);
    const form=panel.querySelector('form');
    if(kind==='talk'&&topicButtons.length&&lastTopic!==selected&&!form.hasAttribute('aria-busy')){
      form.elements.topic.value=selected;
      form.elements.format.value=talks[selected].type;
      form.hidden=false;
      panel.querySelector('.confirmation').hidden=true;
      lastTopic=selected;
      refresh(form);
    }
    display(kind);
    $('#dialog-title').textContent=choices[kind].title;
    planner.showModal();
    planner.scrollTop=0;
  }));
  if(topicButtons.length){
    $('#panel-talk form').addEventListener('reset',e=>queueMicrotask(()=>{
      const f=e.target;
      f.elements.topic.value=selected;
      f.elements.format.value=talks[selected].type;
      refresh(f);
    }));
  }
}else{
  const queryKind=()=>kinds.find(k=>'#'+choices[k].hash===location.hash);
  display(queryKind()||'talk');
  const venture=new URLSearchParams(location.search).get('venture');
  const index=['arcacad','adivantix','aurelis','shine'].indexOf(venture);
  if(queryKind()==='consultation' && index>=0){
    const form=$('#panel-consultation form');
    form.elements.area.selectedIndex=index+1;
    refresh(form);
  }
  if(queryKind())requestAnimationFrame(()=>host.scrollIntoView({block:'start',behavior:'instant'}));
  all('[data-choose]').forEach(b=>b.addEventListener('click',()=>{
    const kind=b.dataset.choose;
    display(kind);
    history.replaceState(null,'',location.pathname+'#'+choices[kind].hash);
    if(matchMedia('(max-width: 850px)').matches)host.scrollIntoView({block:'start'});
  }));
  addEventListener('hashchange',()=>{if(queryKind())display(queryKind())});
  if(checkDelivery){
    display('consultation');
    const f=$('#panel-consultation form');
    const note=document.createElement('p');
    note.className='setup-guidance';
    note.textContent='Email delivery check. Send this test once, then check nethushar@arcacad.org for a confirmation from FormSubmit. No appointment will be booked.';
    f.prepend(note);
    f.elements.namedItem('name').value='Portfolio email check';
    f.elements.email.value=inbox;
    f.elements.notes.value='This is a delivery test for the three forms on my portfolio. No consultation is needed.';
    f.querySelector('[type=submit] span').textContent='Send test request';
    refresh(f);
    f.addEventListener('reset',()=>{
      history.replaceState(null,'',location.pathname+'#consultation');
      note.remove();
      f.querySelector('[type=submit] span').textContent=choices.consultation.send;
    },{once:true});
  }
}
}
