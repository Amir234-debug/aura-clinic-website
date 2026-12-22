const SITE_CONFIG = {
  brand: "Aura Dental & Aesthetic Studio",
  whatsapp: "+923312952118",
  address: "Main Boulevard, Gulberg III, Lahore, Pakistan",
  email: "hello@example.com",
  pkrPerDollar: 280,
  // Sunday first, opening and closing hours in Pakistan time
  hours: [null,[10,19],[10,19],[10,19],[10,19],[10,19],[10,16]],
  categories: ["All","Dental Care","Cosmetic","Skin & Aesthetics","Orthodontics"],
  // Name, category, price in PKR, minutes, photo, description
  treatments: [
    ["Dental Consultation",1,2000,30,6,"Discuss your concerns and get a personalized care plan."],
    ["Teeth Whitening",2,18000,60,0,"Brighten your smile with in-studio whitening."],
    ["Hydrating Facial",3,8500,45,12,"Gentle exfoliation and hydration for a fresh glow."],
    ["Clear Aligners",4,150000,45,2,"Explore removable trays for a straighter smile."],
    ["Scaling & Polishing",1,6000,45,16,"Remove buildup and surface stains for a cleaner smile."],
    ["Porcelain Veneers",2,35000,60,3,"Refine tooth shape and shade. Price per tooth."],
    ["Skin Consultation",3,3500,30,1,"Build a skincare routine around your goals."],
    ["Braces Consultation",4,4000,30,6,"Compare alignment options and discuss your timeline."]
  ],
  // Name, specialty, credentials, years, photo, weekdays, categories
  doctors: [
    ["Dr. Sara Ahmed","Restorative & Cosmetic Dentistry","BDS, FCPS",12,8,[1,2,3,4,5,6],[1,2]],
    ["Dr. Hamza Ali","Orthodontics","BDS, MDS",10,9,[1,3,5,6],[4]],
    ["Dr. Aisha Khan","Aesthetic Dermatology","MBBS, FCPS",9,10,[2,4,5,6],[3]]
  ],
  reviews: [
    ["Mariam K.","Dental care","I was nervous about the cleaning. Dr. Sara explained each step and gave me a break whenever I asked."],
    ["Omar R.","Orthodontics","I left with a clear timeline for my aligners and a breakdown of what each visit would cost."],
    ["Zoya A.","Skin & aesthetics","Dr. Aisha listened to what I wanted and helped me simplify my morning routine. I finally know what to use."]
  ]
};

const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const {brand,whatsapp,address,email,hours,categories,treatments,doctors,reviews} = SITE_CONFIG;
const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const short = n => days[n].slice(0,3);
const chat = 'https://wa.me/' + whatsapp.replace(/\D/g,'') + '?text=';
const iconPaths = {
 calendar:'M5 5h14q2 0 2 2v13H3V7q0-2 2-2M7 3v4m10-4v4M3 10h18M8 15h1m3 0h1',
 arrow:'M3 12h17m-7-7 7 7-7 7',menu:'M3 6h18M3 12h18M3 18h18',
 wa:'M3 21l1.4-5a9.4 9.4 0 1 1 3.7 3.8L3 21M9 7c-4 2 6 12 8 8l-3-1.7-1.2 1Q10 13 9.5 11l1-1z',
 shield:'M12 2Q8 5 3 5v6q0 7 9 11 9-4 9-11V5q-5 0-9-3M8 12l3 3 5-6',
 star:'M12 2l3 6.5 7 1-5 5 1.2 7-6.2-3.4-6.2 3.4 1.2-7-5-5 7-1z',
 users:'M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21v-2q0-5 7-5t7 5v2M17 4q6 4 0 8m1 3q4 1 4 6',
 award:'M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0M8 15l-1 7 5-3 5 3-1-7M10 9l1.5 1.5 3-3',
 heart:'M12 21L3 12C-2 5 7 0 12 7c5-7 14-2 9 5z',
 scan:'M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M3 12h18',
 check:'M3 12l6 6L21 5'
};
all('[data-i]').forEach(el => el.innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${iconPaths[el.dataset.i]}"/></svg>`);
document.title = brand + ' | Lahore';
$('meta[property="og:title"]').content = brand;
all('.brand').forEach(el => el.innerHTML = `<img src="assets/mark.svg" alt=""><span>${brand.split(' ')[0]}<small>${brand.split(' ').slice(1).join(' ')}</small></span>`);
all('.wa').forEach(el => el.href = chat + encodeURIComponent('Hello '+brand+', I have a question.'));
$('address').innerHTML = `<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}">${address} ↗</a><a href="tel:${whatsapp}">${whatsapp}</a><a href="mailto:${email}">${email}</a>`;
const clock = h => (h%12||12)+':00 '+(h>=12?'PM':'AM');
$('tbody').innerHTML = days.map((day,i)=>`<tr><th scope="row">${day}</th><td>${hours[i]?hours[i].map(clock).join(' – '):'Closed'}</td></tr>`).join('');

const menu = $('#menu'), nav = $('#nav');
function toggle(open){
 nav.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',open);
}
menu.onclick = () => toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target)) toggle(false)});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape' && nav.classList.contains('open')){toggle(false);menu.focus()}
});
const photos = [[5,$('#slide').alt],[1,'Bright dental treatment room'],[12,'Facial treatment at the studio']];
let current = 0;
all('.controls button').forEach((button,i)=>button.onclick = ()=>{
 current = (current+(i?1:2))%3;
 const [id,alt] = photos[current];
 $('#slide').hidden=false;
 $('#slide').src='assets/'+id+'.jpg';
 $('#slide').alt=alt;
 $('.controls span').textContent='0'+(current+1)+' / 03';
});
function fallback(img){img.hidden=true}
document.addEventListener('error',e=>{if(e.target instanceof HTMLImageElement)fallback(e.target)},true);
all('img').forEach(img=>{if(img.complete&&!img.naturalWidth)fallback(img)});
const photo = id => `<div class="photo"><img loading="lazy" alt="" src="assets/${id}.jpg"></div>`;
$('#team').innerHTML = doctors.map(([name,specialty,degree,years,id,dates])=>`<article>${photo(id)}<div class="pad"><h3>${name}</h3><strong>${specialty}</strong><p>${degree} · ${years} years</p>${dates.map(short).join(' · ')}</div></article>`).join('');
$('#quotes').innerHTML = reviews.map(([name,type,quote])=>`<article class="pad"><span class="stars" aria-label="Five stars">★★★★★</span><blockquote>“${quote}”</blockquote><b>${name}</b> <span class="tag">✓ ${type}</span></article>`).join('');

const treatment=$('#treatment'), doctor=$('#doctor'), date=$('#date'), form=$('#form');
let category=0, usd=false;
$('#filters').innerHTML=categories.map((c,i)=>`<button aria-pressed="${!i}">${c}</button>`).join('');
treatments.forEach(([name])=>treatment.add(new Option(name,name)));
function render(){
 $('#cards').innerHTML=treatments.map(([name,group,cost,min,id,desc],i)=>{
  if(category && category!==group)return '';
  const price=(usd?'USD ':'PKR ')+(usd?Math.round(cost/SITE_CONFIG.pkrPerDollar):cost).toLocaleString('en-US');
  return `<article>${photo(id)}<div class="pad"><strong>${categories[group]} · ${min} min</strong><h3>${name}</h3><p>${desc}</p>From <b>${price}</b><a class="link" data-index="${i}" href="#booking">Book This Treatment →</a></div></article>`;
 }).join('');
}
['filters','currency'].forEach(group=>{
 const buttons=all('#'+group+' button');
 buttons.forEach((button,i)=>button.onclick=()=>{
  buttons.forEach(b=>b.setAttribute('aria-pressed',button===b));
  if(group==='filters') category=i; else usd=!!i;
  render();
 });
});
render();
$('#cards').onclick=e=>{
 if(e.target.dataset.index!==undefined){
  treatment.selectedIndex=Number(e.target.dataset.index)+1;
  updateDoctors();
 }
};

const nowPK=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Karachi',dateStyle:'short',timeStyle:'short'}).format(new Date()).split(' ');
function available(){
 const service=treatments[treatment.selectedIndex-1];
 return doctors.filter(d=>!service||d[6].includes(service[1]));
}
function updateDoctors(){
 doctor.replaceChildren(new Option('First available',''));
 available().forEach(([name])=>doctor.add(new Option(name,name)));
 updateSlots();
}
function updateSlots(preferred=''){
 const [today,time]=nowPK();
 date.min=today;
 const active=available().filter(d=>!doctor.value||doctor.value===d[0]);
 const allowed=days.map((_,i)=>i).filter(i=>hours[i]&&active.some(d=>d[5].includes(i)));
 const day=new Date(date.value+'T12:00:00Z').getUTCDay();
 const slots=[];
 if(date.value>=today && allowed.includes(day)){
  for(let h=hours[day][0];h<hours[day][1];h++){
   if(date.value!==today||h>Number(time.slice(0,2)))slots.push(clock(h));
  }
 }
 const error=date.value&&!slots.length?'No times available. Choose another date.':'';
 date.setCustomValidity(error);
 $('#days').textContent=error||('Available '+allowed.map(short).join(', ')+(date.value?'':'. Select a date to see times.'));
 $('#slots').innerHTML=slots.map(t=>`<label><input type="radio" name="time" value="${t}" required ${preferred===t?'checked':''}><span>${t}</span></label>`).join('');
}
treatment.onchange=updateDoctors;
doctor.onchange=date.oninput=()=>updateSlots();
updateDoctors();
const {patient,phone,email:mail}=form.elements;
function validate(){
 patient.setCustomValidity(/\p{L}.*\p{L}/u.test(patient.value)?'':'Please enter your name.');
 phone.setCustomValidity(/^\+?[\d ()-]+$/.test(phone.value.trim())&&/^\d{9,15}$/.test(phone.value.replace(/\D/g,''))?'':'Enter a phone number with 9 to 15 digits.');
 mail.setCustomValidity(!mail.value||/@[^@]+\.[^@.]+$/.test(mail.value)?'':'Please include a complete email domain.');
}
form.addEventListener('input',validate);
const dialog=$('dialog');
$('#edit').onclick=()=>dialog.close();
form.onsubmit=e=>{
 e.preventDefault();
 validate();
 updateSlots(form.elements.time.value);
 if(!form.reportValidity())return;
 const ref='AUR-'+crypto.getRandomValues(new Uint32Array(1))[0].toString(16).toUpperCase().padStart(8,'0');
 const fields=['Name','Phone','Email','Treatment','Doctor','Date','Time (PKT)','Notes'];
 const values=['patient','phone','email','treatment','doctor','date','time','notes'].map(k=>form.elements[k].value.trim()||(k==='doctor'?'First available':'—'));
 $('#ref').textContent='Reference ID · '+ref;
 $('dl').replaceChildren();
 const lines=fields.map((key,i)=>{
  const dt=document.createElement('dt'), dd=document.createElement('dd');
  dt.textContent=key;dd.textContent=values[i];$('dl').append(dt,dd);
  return key+': '+values[i];
 });
 $('#send').href=chat+encodeURIComponent([brand,'Appointment request '+ref,...lines].join('\n'));
 dialog.showModal();
};
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.remove('waiting');observer.unobserve(entry.target)}
 }),{rootMargin:'80px'});
 all('.block').forEach(el=>{el.classList.add('waiting');observer.observe(el)});
}

