(()=>{'use strict';
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const demos=[{id:'DEMO-201',name:'Sample Patient One',phone:'9000000001',therapy:'Acupressure',date:'2026-12-10',time:'10:00',notes:'Illustrative sample only',status:'Pending',demo:true},{id:'DEMO-202',name:'Sample Patient Two',phone:'9000000002',therapy:'Reiki',date:'2026-12-08',time:'15:00',notes:'Illustrative sample only',status:'Completed',demo:true},{id:'DEMO-203',name:'Sample Patient Three',phone:'9000000003',therapy:'Consultation',date:'2026-12-07',time:'11:00',notes:'Illustrative sample only',status:'Cancelled',demo:true}];
if(!localStorage.getItem('vacucare-demo-seeded-v3')){write('vacucare-appointments',[...demos,...read('vacucare-appointments',[])]);write('vacucare-demo-seeded-v3',true)}
const root=document.createElement('div');root.id='vacucareExtras';
root.innerHTML='<style>@import url(https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;600;700;800;900&display=swap);#vacucareExtras,#vacucareExtras *{font-family:Roboto,sans-serif!important}#vacucareExtras .extra-link{display:flex;justify-content:space-between;align-items:center;width:100%;padding:15px 4px;background:transparent;border:0;border-bottom:1px solid var(--line);font-weight:700;color:var(--ink);text-align:left}#vacucareExtras .pill{display:inline-block;padding:4px 9px;border-radius:99px;background:#f3ead0;color:#6b5a29;font-size:10px;font-weight:800}#vacucareExtras .stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}#vacucareExtras .stat{padding:14px 6px;border-radius:14px;background:#EFF2EA;text-align:center;font-size:12px}#vacucareExtras .stat b{display:block;color:var(--navy);font-size:24px}#vacucareExtras .chat-shell{min-height:calc(100vh - 230px);background:#17231f;color:#f5f3ed;border-radius:18px;padding:20px;display:flex;flex-direction:column}#vacucareExtras .chat-shell h2{font:700 25px Roboto,sans-serif;color:white}#vacucareExtras .chat-shell .muted{color:#bac8bf}#vacucareExtras .bubble{background:#26352f;color:#eff3ed;border:1px solid #3c4c44;border-radius:22px;padding:15px;line-height:1.55;margin:20px 0}#vacucareExtras .chatbar{margin-top:auto;display:flex;gap:8px;background:#fff;border-radius:99px;padding:7px}#vacucareExtras .chatbar input{min-width:0;flex:1;border:0;outline:0;padding:12px;background:transparent}#vacucareExtras .chatbar button{border:0;border-radius:50%;width:44px;height:44px;background:#D8C786;color:#183126;font-size:21px}#vacucareExtras .lang-grid{display:grid;gap:4px}#vacucareExtras .lang-grid button{border:0;border-bottom:1px solid var(--line);background:white;padding:15px;text-align:left;font-size:17px}#vacucareExtras .book-slot-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}#vacucareExtras .book-slot{padding:16px 6px;border:1px solid var(--line);border-radius:16px;background:#fff;font-weight:800}#vacucareExtras .book-slot.active{background:#24463D;color:#fff;border-color:#24463D}#vacucareExtras .actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}#vacucareExtras .actions button{border:1px solid var(--line);border-radius:99px;background:#fff;padding:9px 12px;color:var(--navy);font-weight:700}@media(max-width:480px){#vacucareExtras .book-slot-grid{gap:8px}#vacucareExtras .book-slot{padding:15px 3px}}</style>'+
'<section id="languageScreen" class="screen"><h1 class="page-title">Change Language</h1><div class="card"><p class="muted">Choose your preferred app language. Some prototype content is currently English-only.</p><div class="lang-grid" id="languageOptions"></div></div></section>'+
'<section id="assistantScreen" class="screen"><div class="chat-shell"><b>✚ V ACUCARE ASSISTANT</b><h2>What would you like to know about acupressure?</h2><p class="muted">Ask in your preferred language. Answers are educational and do not replace medical care.</p><div id="chatMessages"><div class="bubble">Namaste! I am the V Acucare educational assistant. Ask about acupressure, Reiki, general wellness, session preparation or clinic services.</div></div><div class="chatbar"><input id="chatQuestion" placeholder="Type your question…"><button id="chatSend" aria-label="Send">↑</button></div><p class="muted" style="font-size:11px;text-align:center">Educational information only. Never attempt self-needling. For urgent symptoms, seek medical care.</p></div></section>'+
'<section id="bookingRefined" class="screen"><h1 class="page-title">Book Appointment</h1><div class="card"><div class="field"><label>Select Date</label><input id="refDate" type="date"></div><div class="field"><label>Select Time Slot</label><div class="book-slot-grid" id="refSlots">'+['09:00','09:30','10:00','10:30','11:00','14:00','14:30','15:00','15:30','16:00'].map((t,i)=>'<button type="button" class="book-slot '+(i===0?'active':'')+'" data-ref-time="'+t+'">'+t+'</button>').join('')+'</div></div><div class="field"><label>Additional Notes</label><textarea id="refNotes" placeholder="Describe symptoms or concerns"></textarea></div><button class="btn btn-primary" id="refConfirm" style="width:100%;padding:18px">✓ Confirm Appointment Request</button><p class="muted" style="font-size:12px">This is a request, not a confirmed appointment. The clinic must confirm availability.</p></div></section>'+
'<section id="clinicDashV2" class="screen"><h1 class="page-title">Clinic Dashboard</h1><div class="notice">DEMO MODE · Sample/local data only.</div><div class="stats" id="v2Stats"></div><div class="card" style="margin-top:16px"><h3>Appointment queue</h3><div id="v2Queue"></div><button class="btn btn-light" id="v2Csv">Export CSV</button></div></section>'+
'<section id="nearbyV2" class="screen"><h1 class="page-title">Nearby Acupuncturists</h1><div class="card"><div class="field"><label>Location</label><input id="nearLocation" value="Chandlodia, Ahmedabad, Gujarat"></div><div class="field"><label>Treatment or service</label><input id="nearTreatment" placeholder="e.g. back pain"></div><button class="btn btn-primary" id="nearSearchV2">Search</button><p class="muted">Listings are sample cards until verified provider search is connected.</p></div><div id="nearCards"></div></section>'+
'<section id="pricingV2" class="screen"><h1 class="page-title">Pricing Policy</h1><div class="card"><h3>Session pricing</h3><p>Contact V Acucare for current therapy fees, session duration and packages. No fee has been assumed.</p><a href="tel:+916359200048">Call +91 63592 00048</a></div></section>'+
'<section id="refundV2" class="screen"><h1 class="page-title">Refund Policy</h1><div class="card"><p>Appointment cancellation and rescheduling requests should be discussed with V Acucare directly. Any refund, if applicable, depends on the clinic-confirmed terms and payment record.</p><p>This is prototype wording, not a clinic-approved legal policy.</p></div></section>'+
'<section id="privacyV2" class="screen"><h1 class="page-title">Privacy Policy</h1><div class="card"><h3>Information in this demo</h3><p>Name, phone, service, date/time and notes entered here are held in this browser local storage. They are not sent to a clinic server by this prototype.</p><h3>Production requirements</h3><p>A live app must document collection purposes, consent, sharing, retention, deletion requests, security controls, incident handling and contact details. Do not enter sensitive health information into this demo.</p></div></section>'+
'<section id="termsV2" class="screen"><h1 class="page-title">Terms & Conditions</h1><div class="card"><p>V Acucare is an informational and appointment-request prototype. Requests are not confirmed until the clinic responds.</p><p>Complementary therapies are not a substitute for professional medical advice, diagnosis or treatment. The clinic must approve its final terms before production release.</p></div></section>';
document.querySelector('main.content')?.append(root);
const langs=[['English','en'],['हिन्दी','hi']];
const languageCopy={
en:{featuresTitle:'ACUVEER features included',membership:'Upgrade / update membership',membershipText:'One membership for complete clinic and practice growth tools.',appointment:'Appointments',points:'Acupressure Points',meridian:'Meridian Chart',tcm:'TCM Patterns',website:'Clinic Website',marketing:'Marketing',records:'Patient Records',casepaper:'Case Paper',training:'Free Training',membershipNote:'Membership plans and payment activation can be configured by the clinic.',language:'Language'},
hi:{featuresTitle:'ACUVEER की सभी सुविधाएँ शामिल',membership:'सदस्यता अपग्रेड / अपडेट करें',membershipText:'क्लिनिक और प्रैक्टिस के सभी टूल्स के लिए एक सदस्यता।',appointment:'अपॉइंटमेंट',points:'एक्यूप्रेशर पॉइंट्स',meridian:'मेरिडियन चार्ट',tcm:'TCM पैटर्न',website:'क्लिनिक वेबसाइट',marketing:'मार्केटिंग',records:'रोगी रिकॉर्ड',casepaper:'केस पेपर',training:'निःशुल्क प्रशिक्षण',membershipNote:'सदस्यता प्लान और भुगतान सुविधा क्लिनिक द्वारा कॉन्फ़िगर की जा सकती है।',language:'भाषा'}
};
function applyLanguage(){
 const code=langValue().code==='hi'?'hi':'en',t=languageCopy[code];
 document.documentElement.lang=code;
 document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;if(t[k])el.textContent=t[k]});
 document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{const k=el.dataset.i18nPlaceholder;if(t[k])el.placeholder=t[k]});
 const feature=document.getElementById('acuFeatureList');
 if(feature){feature.innerHTML='<h2>'+t.featuresTitle+'</h2><div class="acu-membership"><div class="acu-membership-icon">✚</div><div><h3>'+t.membership+'</h3><p>'+t.membershipText+'</p></div></div><div class="acu-feature-grid">'+[['▦','appointment'],['⌖','points'],['♙','meridian'],['⚖','tcm'],['◎','website'],['↗','marketing'],['▣','records'],['▤','casepaper'],['▶','training']].map(([icon,key])=>'<div class="acu-feature-card"><span class="acu-feature-icon">'+icon+'</span><strong>'+t[key]+'</strong><span class="acu-feature-check">✓</span></div>').join('')+'</div><p class="acu-membership-note">'+t.membershipNote+'</p>'}
 drawLanguages();
}

const langValue=()=>read('vacucare-language',{label:'English',code:'en'});
function drawLanguages(){const host=document.getElementById('languageOptions');if(host)host.innerHTML=langs.map(x=>'<button data-lang="'+x[1]+'">◎　'+x[0]+(langValue().code===x[1]?'　✓':'')+'</button>').join('')}
drawLanguages();
applyLanguage();
const profile=document.querySelector('#profile');if(profile){const menu=document.createElement('div');menu.className='card';menu.innerHTML='<h3>More</h3><button class="extra-link" data-screen-go="languageScreen">◎ Change Language　→</button><button class="extra-link" data-screen-go="assistantScreen">✦ V Acucare Assistant　→</button><button class="extra-link" data-screen-go="privacyV2">◈ Privacy Policy　→</button><button class="extra-link" data-screen-go="termsV2">☷ Terms & Conditions　→</button><button class="extra-link" data-screen-go="pricingV2">₹ Pricing　→</button><button class="extra-link" data-screen-go="refundV2">▤ Refund Policy　→</button><button class="extra-link" data-screen-go="clinicDashV2">▦ Clinic Dashboard (demo)　→</button><button class="extra-link" data-screen-go="nearbyV2">⌖ Nearby Providers (sample)　→</button>';profile.append(menu)}
let selectedTime='09:00';const localToday=new Date(),dateString=new Date(localToday-localToday.getTimezoneOffset()*60000).toISOString().slice(0,10);$('#refDate').min=dateString;$('#refDate').value=dateString;
const originalShow=window.showScreen;window.showScreen=function(id){originalShow(id);if(id==='clinicDashV2')renderDash();if(id==='nearbyV2')renderProviders()};
document.addEventListener('click',e=>{const go=e.target.closest('[data-screen-go]');if(go){window.showScreen(go.dataset.screenGo);return}const s=e.target.closest('[data-ref-time]');if(s){selectedTime=s.dataset.refTime;document.querySelectorAll('[data-ref-time]').forEach(n=>n.classList.toggle('active',n===s));return}const l=e.target.closest('[data-lang]');if(l){const found=langs.find(n=>n[1]===l.dataset.lang);write('vacucare-language',{label:found[0],code:found[1]});applyLanguage();alert(found[1]==='hi'?'भाषा हिंदी में बदल दी गई है।':'Language changed to English.')}});
$('#refConfirm').addEventListener('click',()=>{const date=$('#refDate').value,p=read('vacucare-profile',{});if(!date||date<dateString)return alert('Select a valid future date.');const rec={id:Date.now(),name:p.name||'Demo Patient',phone:p.phone||'Not supplied',therapy:'Consultation / therapy to confirm',date,time:selectedTime,notes:$('#refNotes').value.trim(),status:'Pending',demo:true};const all=read('vacucare-appointments',[]);all.unshift(rec);write('vacucare-appointments',all);alert('Appointment request saved locally. The clinic must confirm it.');window.showScreen('appointments')});
function assistantAnswer(q){const t=q.toLowerCase();if(/emergency|chest pain|breath|stroke|unconscious|severe bleeding/.test(t))return'These symptoms may need urgent medical attention. Contact local emergency services or go to the nearest emergency department. Do not rely on complementary therapy for urgent care.';if(/needle|needling|puncture/.test(t))return'This assistant cannot guide self-needling. Never insert needles yourself. Consult an appropriately qualified and registered healthcare professional about clinical acupuncture.';if(/acupressure/.test(t))return'Acupressure is a complementary practice using pressure on selected body points. Evidence and suitability vary by condition. Discuss persistent symptoms with a qualified healthcare professional.';if(/reiki/.test(t))return'Reiki is a complementary relaxation practice. It should not replace assessment or treatment by a qualified medical professional.';if(/book|appointment|timing|time/.test(t))return'Open Book Appointment to submit a request. The request is not confirmed until V Acucare contacts you.';if(/price|fee|cost/.test(t))return'Call V Acucare at +91 63592 00048 to confirm current session fees and availability.';return'I can provide general education about acupressure, Reiki, appointment preparation and clinic services. I cannot diagnose conditions or recommend stopping treatment or medicines. Consult a qualified healthcare professional for personal medical advice.'}
function addChat(q,a){const user=document.createElement('div');user.style.cssText='margin:12px 0;text-align:right;color:#e4d39a';user.textContent=q;const answer=document.createElement('div');answer.className='bubble';answer.textContent=a;$('#chatMessages').append(user,answer)}
$('#chatSend').addEventListener('click',()=>{const q=$('#chatQuestion').value.trim();if(!q)return;addChat(q,assistantAnswer(q));$('#chatQuestion').value=''});$('#chatQuestion').addEventListener('keydown',e=>{if(e.key==='Enter')$('#chatSend').click()});

/* Membership feature list and bilingual screen styling */
const acuFeatureStyle=document.createElement('style');
acuFeatureStyle.textContent=`
#acuFeatureList{margin:24px 0;color:#182b25}
#acuFeatureList h2{font:700 25px Roboto,sans-serif;color:#183d33;margin:0 0 18px}
#acuFeatureList .acu-membership{display:flex;gap:16px;align-items:center;padding:22px;border-radius:22px;background:linear-gradient(120deg,#123f72,#176aa6);color:#fff;margin-bottom:20px}
#acuFeatureList .acu-membership-icon{width:54px;height:54px;display:grid;place-items:center;border-radius:16px;background:#f5c64b;color:#183f71;font-size:29px;flex-shrink:0}
#acuFeatureList .acu-membership h3{font:700 21px Roboto,sans-serif;color:#fff;margin:0 0 8px}
#acuFeatureList .acu-membership p{color:#e6eff7;margin:0;line-height:1.5}
#acuFeatureList .acu-feature-grid{display:grid;gap:12px}
#acuFeatureList .acu-feature-card{display:flex;align-items:center;gap:16px;background:#fff;border-radius:20px;padding:17px 20px;min-height:88px;box-shadow:0 7px 24px rgba(20,35,30,.055);font-size:18px}
#acuFeatureList .acu-feature-icon{width:58px;height:58px;border-radius:17px;display:grid;place-items:center;background:#edf3fa;color:#287ab5;font-size:26px;flex-shrink:0}
#acuFeatureList .acu-feature-check{margin-left:auto;background:#31a66d;color:#fff;border-radius:50%;width:34px;height:34px;display:grid;place-items:center;font-weight:900}
#acuFeatureList .acu-membership-note{font-size:13px;color:#718078;margin-top:14px}
`;
document.head.append(acuFeatureStyle);
const membershipHost=document.querySelector('main.content');
if(membershipHost&&!document.getElementById('acuFeatureList')){
 const section=document.createElement('section');section.id='acuFeatureList';
 section.innerHTML='<h2>ACUVEER features included</h2>';
 const profileScreen=document.getElementById('profile');
 (profileScreen||membershipHost).append(section);
}

const appointments=()=>read('vacucare-appointments',[]);
function renderDash(){const all=appointments();$('#v2Stats').innerHTML=['Pending','Completed','Cancelled'].map(s=>'<div class="stat"><b>'+all.filter(x=>x.status===s).length+'</b>'+s+'</div>').join('');$('#v2Queue').innerHTML=all.slice(0,20).map(x=>'<p><b>'+esc(x.name)+'</b> · '+esc(x.therapy)+' · '+esc(x.date)+' '+esc(x.time)+' · '+esc(x.status)+(x.demo?' <span class="pill">DEMO</span>':'')+'</p>').join('')}
function renderProviders(){const items=[['V Acucare','80, Gopal Dham Society, opposite Arjun Ashram Road, Nirnay Nagar, Ahmedabad, Gujarat, India','Clinic address from supplied project details'],['Sample Acupressure Centre','Address not verified','Illustrative sample provider']];$('#nearCards').innerHTML=items.map(x=>'<div class="card" style="margin-top:12px"><span class="pill">SAMPLE / VERIFY</span><h3>'+x[0]+'</h3><p>'+x[1]+'</p><p class="muted">'+x[2]+'</p><button class="btn btn-light" onclick="showScreen(\'bookingRefined\')">Book request</button></div>').join('')}
function exportCSV(){const all=appointments(),keys=['id','name','phone','therapy','date','time','status','demo'],csv=[keys.join(','),...all.map(x=>keys.map(k=>'"'+String(x[k]??'').replace(/"/g,'""')+'"').join(','))].join('\\r\\n'),url=URL.createObjectURL(new Blob([csv],{type:'text/csv'})),link=document.createElement('a');link.href=url;link.download='vacucare-appointments-demo.csv';link.click();URL.revokeObjectURL(url)}
$('#nearSearchV2').addEventListener('click',renderProviders);$('#v2Csv').addEventListener('click',exportCSV);
const oldRender=window.renderAppointments;window.renderAppointments=function(){oldRender();const host=$('#appointmentList');if(!host)return;const filter=$('#appointmentTabs .tab.active')?.dataset.filter||'Pending',list=appointments().filter(a=>a.status===filter);if(!list.length)return;host.innerHTML=list.map(a=>'<article style="padding:12px 0;border-bottom:1px solid var(--line)"><h3>'+esc(a.therapy)+' <span class="tag">'+esc(a.status)+'</span></h3><p>'+esc(a.name)+' · '+esc(a.phone)+'</p><p>'+esc(a.date)+' · '+esc(a.time)+'</p>'+(a.demo?'<span class="pill">DEMO DATA</span>':'')+'<div class="actions">'+(a.status!=='Completed'?'<button data-change="Completed" data-id="'+esc(a.id)+'">Mark completed</button>':'')+(a.status!=='Cancelled'?'<button data-change="Cancelled" data-id="'+esc(a.id)+'">Cancel</button>':'')+'<button data-remove="'+esc(a.id)+'">Delete</button></div></article>').join('')+'<button class="btn btn-light" id="exportList">Export CSV</button>'};
document.addEventListener('click',e=>{const change=e.target.closest('[data-change]'),remove=e.target.closest('[data-remove]');if(change||remove){let all=appointments(),target=all.find(x=>String(x.id)===(change||remove).dataset.id);if(!target)return;if(remove){if(!confirm('Delete this browser-local appointment?'))return;all=all.filter(x=>x!==target)}else target.status=change.dataset.change;write('vacucare-appointments',all);window.renderAppointments()}if(e.target.closest('#exportList'))exportCSV()});

/* Additional mobile app screens based on the supplied reference captures.
   Authentication actions are UI prototypes only; no auth service is configured. */
const refStyle=document.createElement('style');
refStyle.textContent=`
#vacucareExtras .ref-top{background:#08083f;color:#fff;margin:-18px -16px 22px;padding:24px 20px;display:flex;align-items:center;gap:16px;min-height:76px}
#vacucareExtras .ref-top h1{font:700 22px Roboto,sans-serif;color:#fff;margin:0}
#vacucareExtras .ref-back{border:0;background:transparent;color:#fff;font-size:30px;padding:0 4px}
#vacucareExtras .ref-profile{background:#fff;border-radius:0;padding:0 0 26px}
#vacucareExtras .ref-data{display:grid;grid-template-columns:42% 58%;gap:0;padding:12px 20px;font-size:16px}
#vacucareExtras .ref-data b{color:#24242a}
#vacucareExtras .ref-data span{overflow-wrap:anywhere;color:#444}
#vacucareExtras .ref-wide{display:flex;width:calc(100% - 40px);margin:16px 20px 0;justify-content:center;padding:17px;border-radius:40px;border:0;background:#f6f1f8;color:#65528b;font-weight:700;box-shadow:0 2px 4px #0002}
#vacucareExtras .ref-wide.danger{background:#f04438;color:#fff}
#vacucareExtras .ref-wide.remove{background:#c92d2d;color:#fff}
#vacucareExtras .ref-login{max-width:560px;margin:0 auto;padding:0 4px}
#vacucareExtras .ref-logo{width:110px;height:110px;margin:28px auto 12px;border-radius:12px;background:#f0f0e8;display:grid;place-items:center;color:#24463d;font:700 54px Roboto,sans-serif}
#vacucareExtras .ref-login h2{text-align:center;color:#08083f;font:700 30px Roboto,sans-serif;margin:12px 0}
#vacucareExtras .ref-login .sub{text-align:center;color:#858585;margin-bottom:34px}
#vacucareExtras .ref-input{width:100%;padding:18px 16px;border:1px solid #d8d8d8;border-radius:18px;background:#fff;margin:8px 0 18px;font-size:17px}
#vacucareExtras .ref-login-btn{width:100%;padding:18px;background:#08083f;color:#fff;border:0;border-radius:18px;font-weight:700;margin-top:18px}
#vacucareExtras .ref-link{border:0;background:transparent;color:#168ca4;font-weight:700;padding:12px}
#vacucareExtras .ref-foot{text-align:center;color:#777;margin-top:24px}
#vacucareExtras .ref-empty{min-height:54vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#10133d}
#vacucareExtras .ref-empty .cal{font-size:72px;color:#a3a5b8}
#vacucareExtras .provider-search{display:grid;gap:12px}
#vacucareExtras .provider-card{display:flex;flex-direction:column;gap:10px;margin-top:14px}
#vacucareExtras .provider-card .provider-art{height:120px;border-radius:14px;background:#eff2ea;display:grid;place-items:center;color:#24463d;font-size:48px}
#vacucareExtras .provider-card .provider-actions{display:grid;gap:8px;margin-top:auto}
#vacucareExtras .provider-card .provider-actions button{padding:12px;border-radius:14px;border:1px solid #24463d;background:#fff;color:#24463d;font-weight:700}
#vacucareExtras .provider-card .provider-actions button:first-child{background:#24463d;color:#fff}
`;
document.head.append(refStyle);
root.insertAdjacentHTML('beforeend',`
<section id="patientProfileRef" class="screen ref-profile">
 <div class="ref-top"><button class="ref-back" data-ref-back="profile">‹</button><h1>My Profile</h1></div>
 <div class="ref-data"><b>User ID</b><span id="refUserId"></span></div>
 <div class="ref-data"><b>Username</b><span id="refUsername"></span></div>
 <div class="ref-data"><b>Email</b><span id="refEmail"></span></div>
 <div class="ref-data"><b>Phone</b><span id="refPhone"></span></div>
 <button class="ref-wide" data-ref-action="password">▣　Change Password</button>
 <button class="ref-wide danger" data-ref-action="logout">⇥　Logout</button>
 <button class="ref-wide remove" data-ref-action="remove">▣　Remove Profile</button>
 <p class="muted" style="padding:12px 22px;font-size:12px">Demo profile data is stored only in this browser. Password management and account deletion require a secure authentication backend.</p>
</section>
<section id="clinicLoginRef" class="screen">
 <div class="ref-top"><button class="ref-back" data-ref-back="home">‹</button><h1>Clinic Login</h1></div>
 <div class="ref-login"><div class="ref-logo">V</div><h2>V ACUCARE</h2><p class="sub">Clinic Portal</p>
 <form id="clinicLoginForm"><input class="ref-input" type="text" placeholder="Email or Mobile Number" required><input class="ref-input" type="password" placeholder="Password" required><p style="text-align:right"><button type="button" class="ref-link" data-ref-action="forgot">Forgot Password?</button></p><label><input type="checkbox" required> I accept <u>Terms &amp; Conditions</u></label><button class="ref-login-btn">Login</button></form>
 <p class="ref-foot">Don't have an account? <button class="ref-link" data-ref-action="register">Register Now</button></p><p class="ref-foot"><button class="ref-link" data-ref-back="home">⌂　Back to Home</button></p>
 <p class="muted" style="font-size:11px;text-align:center">Demo interface only. Clinic authentication is not connected.</p></div>
</section>
<section id="patientLoginRef" class="screen">
 <div class="ref-top"><button class="ref-back" data-ref-back="home">‹</button><h1>Patient Login</h1></div>
 <div class="ref-login"><div class="ref-logo">V</div><h2>V ACUCARE</h2><p class="sub">Patient Portal</p>
 <form id="patientLoginForm"><input class="ref-input" type="text" placeholder="Email or Mobile Number" required><input class="ref-input" type="password" placeholder="Password" required><p style="text-align:right"><button type="button" class="ref-link" data-ref-action="forgot">Forgot Password?</button></p><label><input type="checkbox" required> I accept <u>Terms &amp; Conditions</u></label><button class="ref-login-btn">Login</button></form>
 <p class="ref-foot">Don't have an account? <button class="ref-link" data-ref-action="register">Register Now</button></p><p class="ref-foot"><button class="ref-link" data-ref-back="home">⌂　Back to Home</button></p>
 <p class="muted" style="font-size:11px;text-align:center">Demo interface only. Patient authentication is not connected.</p></div>
</section>
<section id="appointmentsRef" class="screen">
 <div class="ref-top"><h1>Appointments</h1><button class="ref-back" style="margin-left:auto" data-ref-screen="patientProfileRef">♙</button></div>
 <div class="tabs" id="refAppointmentTabs"><button class="tab active" data-ref-filter="Pending">Pending</button><button class="tab" data-ref-filter="Completed">Completed</button><button class="tab" data-ref-filter="Cancelled">Cancelled</button></div>
 <div class="ref-empty"><div class="cal">▣</div><h3>No appointments found</h3><p class="muted">Pull down to refresh</p></div>
</section>
<section id="nearbyReference" class="screen">
 <h1 class="page-title">Nearby Acupuncturists</h1>
 <div class="provider-search"><input id="refProviderLocation" class="ref-input" value="Chandlodia, Ahmedabad, Gujarat" aria-label="Location"><div style="display:flex;gap:8px"><input id="refProviderQuery" class="ref-input" style="margin:0;min-width:0" placeholder="Treatment or service, e.g. back pain"><button class="btn btn-primary" id="refProviderSearch">⌕</button></div></div>
 <div id="refProviderResults"></div><p class="muted" style="font-size:12px">Provider listings are illustrative until a verified live directory and location service are connected.</p>
</section>
`);
function refProfileData(){let p=read('vacucare-profile',{});if(!p.userId){p.userId='VC-'+String(Math.floor(100000+Math.random()*899999));write('vacucare-profile',p)}$('#refUserId').textContent=p.userId;$('#refUsername').textContent=p.username||p.name||'Guest';$('#refEmail').textContent=p.email||'Not provided';$('#refPhone').textContent=p.phone||'Not provided'}
function refOpen(id){window.showScreen(id);if(id==='patientProfileRef')refProfileData()}
document.addEventListener('click',e=>{
 const back=e.target.closest('[data-ref-back]'),screen=e.target.closest('[data-ref-screen]'),act=e.target.closest('[data-ref-action]');
 if(back){refOpen(back.dataset.refBack);return}if(screen){refOpen(screen.dataset.refScreen);return}
 if(act){const a=act.dataset.refAction;
  if(a==='password')alert('Password changes are unavailable until secure account authentication is connected.');
  if(a==='forgot')alert('Password recovery is unavailable in this prototype. Contact the clinic administrator.');
  if(a==='register')alert('Account registration will be enabled when the authentication service is connected.');
  if(a==='logout'){if(confirm('Log out of this local demo profile?')){refOpen('home');alert('You have returned to the public home screen. Local appointment data has been retained.')}} 
  if(a==='remove'){if(confirm('Remove this local profile and its saved appointments from this browser?')){localStorage.removeItem('vacucare-profile');localStorage.removeItem('vacucare-appointments');refOpen('home');alert('Local demo profile and appointment data cleared from this browser.')}} 
 }
});
['clinicLoginForm','patientLoginForm'].forEach(id=>document.getElementById(id)?.addEventListener('submit',e=>{e.preventDefault();alert('Authentication is not connected. No login was performed.')}))
$('#refProviderSearch').addEventListener('click',()=>{
 const loc=$('#refProviderLocation').value.trim(),q=$('#refProviderQuery').value.trim();
 $('#refProviderResults').innerHTML='<article class="card provider-card"><div class="provider-art">✺</div><b>V Acucare</b><span class="muted">Acupressure &amp; Reiki</span><p>80, Gopal Dham Society, opposite Arjun Ashram Road, Nirnay Nagar, Ahmedabad, Gujarat, India.</p><span class="pill">Clinic details supplied for this app</span><div class="provider-actions"><button onclick="showScreen(\'book\')">Book Appointment</button><button onclick="showScreen(\'locations\')">Explore</button></div></article><p class="muted" style="font-size:12px">Search: '+esc(q||'All services')+' · '+esc(loc||'Location not specified')+'. No live nearby provider results are available.</p>';
});
const profileCard=document.querySelector('#profile .card');if(profileCard){const b=document.createElement('button');b.className='btn btn-light';b.style.marginTop='10px';b.textContent='Open My Profile';b.onclick=()=>refOpen('patientProfileRef');profileCard.append(b)}
const moreMenu=document.querySelector('#profile .card:last-child');if(moreMenu){const add=(label,id)=>{const b=document.createElement('button');b.className='extra-link';b.textContent=label;b.onclick=()=>refOpen(id);moreMenu.append(b)};add('Clinic Login　→','clinicLoginRef');add('Patient Login　→','patientLoginRef');add('Nearby Acupuncturists　→','nearbyReference');add('V Acucare Assistant　→','assistantScreen');add('Appointment Tabs　→','appointmentsRef')}

})();
