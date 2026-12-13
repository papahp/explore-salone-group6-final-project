const burger=document.getElementById('burger'),nav=document.getElementById('nav');
burger.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('.chip').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.chip').forEach(c=>c.classList.remove('on'));b.classList.add('on');
  document.getElementById('rt').textContent=b.dataset.t;
  document.getElementById('rd').innerHTML=b.dataset.d;
}));
document.getElementById('totop').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

/* ===== Destinations page ===== */
const DESTINATIONS=[
 {id:"river-number-two",name:"River Number Two Beach",cats:["Beaches"],img:"images/d-river.jpg",desc:"Famous for its white sandbars and turquoise lagoon where the river meets the Atlantic Ocean."},
 {id:"tokeh",name:"Tokeh Beach",cats:["Beaches"],img:"images/d-tokeh.jpg",desc:"Serene palm-fringed shoreline with luxury eco-resorts and calm waters for swimming and relaxation."},
 {id:"tacugama",name:"Tacugama Chimpanzee Sanctuary",cats:["Wildlife","Nature"],img:"images/d-tacugama.jpg",desc:"Rainforest wildlife sanctuary nestled in the Western Area Peninsula protecting rescued chimpanzees in natural habitats."},
 {id:"bunce-island",name:"Bunce Island",cats:["History","Islands"],img:"images/d-bunce.jpg",desc:"Historic 18th-century stone fortress and preserved heritage landmark located in the Sierra Leone River estuary."},
 {id:"banana-islands",name:"Banana Islands",cats:["Islands","Beaches"],img:"images/d-banana.jpg",desc:"Scenic coastal archipelago featuring traditional fishing boats, historic villages, snorkeling, and ocean views."},
 {id:"outamba-kilimi",name:"Outamba-Kilimi National Park",cats:["Nature","Wildlife"],img:"images/d-outamba.jpg",desc:"Expansive riverine rainforest and savannah reserve renowned for canoe safaris, hippos, and diverse wildlife."},
 {id:"tiwai-island",name:"Tiwai Island Wildlife Sanctuary",cats:["Wildlife","Nature","Islands"],img:"images/d-tiwai.jpg",desc:"River island sanctuary in the Moa River, known for its primates, birdlife and guided walks."},
 {id:"turtle-islands",name:"Turtle Islands",cats:["Islands","Wildlife"],img:"images/d-turtle.jpg",desc:"Island group off the south coast of Sierra Leone, known for sea turtles and quiet, unspoiled beaches."},
 {id:"bureh-beach",name:"Bureh Beach",cats:["Beaches"],img:"images/d-bureh.jpg",desc:"Beach on the Freetown Peninsula, popular for surfing and a relaxed fishing-village atmosphere."},
 {id:"aberdeen-beach",name:"Aberdeen Beach",cats:["Beaches"],img:"images/d-aberdeen.jpg",desc:"Freetown beach on the Aberdeen peninsula, popular for relaxing by the Atlantic Ocean."},
 {id:"lumley-beach",name:"Lumley Beach",cats:["Beaches"],img:"images/d-lumley.jpg",desc:"Long city beach in Freetown, lined with bars and restaurants and busy at weekends."},
 {id:"loma-mountains",name:"Loma Mountains & Mount Bintumani",cats:["Nature","Wildlife"],img:"images/d-loma.jpg",desc:"Remote highland national park in the north-east, home to Mount Bintumani, the highest peak in Sierra Leone."},
 {id:"gola-rainforest",name:"Gola Rainforest National Park",cats:["Nature","Wildlife"],img:"images/d-gola.jpg",desc:"One of the largest remaining areas of Upper Guinean rainforest in the country, rich in birds and forest wildlife."},
 {id:"bumbuna-falls",name:"Bumbuna Falls",cats:["Nature"],img:"images/d-bumbuna.jpg",desc:"Waterfall on the Seli River in the Northern Province, set in forested hills."},
 {id:"kambui-hills",name:"Kambui Hills Forest Reserve",cats:["Nature","Wildlife"],img:"images/d-kambui.jpg",desc:"Forested hills near Kenema in the Eastern Province, popular for hiking and birdwatching."},
 {id:"john-obey-beach",name:"John Obey Beach",cats:["Beaches"],img:"images/d-johnobey.jpg",desc:"Quiet stretch of coast on the Freetown Peninsula, known for calm surroundings and local seafood."},
 {id:"national-museum",name:"Sierra Leone National Museum",cats:["History"],img:"images/d-museum.jpg",desc:"Freetown museum presenting the country's history, culture and heritage through its collections."}
];
(function(){
 const grid=document.getElementById('grid');if(!grid)return;
 const more=document.getElementById('more'),none=document.getElementById('none'),qEl=document.getElementById('q');
 const STEP=6;let cat='All',q='',shown=STEP;
 const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 function render(){
  const list=DESTINATIONS.filter(d=>(cat==='All'||d.cats.includes(cat))&&d.name.toLowerCase().includes(q));
  grid.innerHTML=list.slice(0,shown).map(d=>`<article class="dcard">${d.img?`<img src="${d.img}" alt="${esc(d.name)}" loading="lazy">`:`<div class="ph">${esc(d.name)}<br><small>Photo coming soon</small></div>`}<div class="dbody"><h3>${esc(d.name)}</h3><p>${esc(d.desc)}</p><a href="destination.html?id=${d.id}">Learn more &rsaquo;</a></div></article>`).join('');
  more.hidden=list.length<=shown;none.hidden=list.length>0;
 }
 document.getElementById('filters').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  document.querySelectorAll('#filters button').forEach(x=>x.classList.toggle('on',x===b));
  cat=b.dataset.cat;shown=STEP;render();
 });
 document.getElementById('searchForm').addEventListener('submit',e=>{e.preventDefault();q=qEl.value.trim().toLowerCase();shown=STEP;render();});
 qEl.addEventListener('input',()=>{q=qEl.value.trim().toLowerCase();shown=STEP;render();});
 more.addEventListener('click',()=>{shown+=STEP;render();});
 const p=new URLSearchParams(location.search),c=(p.get('category')||'').toLowerCase();
 const map={beaches:'Beaches',islands:'Islands',wildlife:'Wildlife',nature:'Nature',hiking:'Nature',history:'History'};
 if(map[c]){cat=map[c];document.querySelectorAll('#filters button').forEach(x=>x.classList.toggle('on',x.dataset.cat===cat));}
 if(p.get('q')){qEl.value=p.get('q');q=qEl.value.toLowerCase();}
 render();
})();

/* ===== Destination details ===== */
const DETAILS={
 "river-number-two":["Freetown Peninsula","River Number Two Beach lies on the Freetown Peninsula, where a river meets the Atlantic Ocean beside a wide stretch of white sand. Its sandbars and turquoise lagoon make it one of the best-known beaches in the country.","White sand beach|River meets the ocean|Turquoise lagoon|Swimming and relaxing|Local seafood nearby|Scenic coastal views"],
 "tokeh":["Freetown Peninsula","Tokeh Beach is located on the Freetown Peninsula, renowned for its tranquil atmosphere, soft golden-white sands, and warm Atlantic waters framed by lush tropical palms and welcoming coastal hospitality.","Pristine White Sands|Turquoise Atlantic Waters|Relaxing Beach Resorts|Fresh Seafood Dining|Water Sports Activities|Scenic Coastal Views","Whether you are unwinding at serene beachfront eco-resorts, kayaking across the calm estuary lagoon, or enjoying freshly caught seafood by the shore, Tokeh Beach offers an idyllic escape just south of Freetown."],
 "tacugama":["Western Area Peninsula","Tacugama Chimpanzee Sanctuary sits in the forested hills of the Western Area Peninsula above Freetown, caring for rescued and orphaned chimpanzees. Visitors can learn about conservation and see chimpanzees in a forest setting.","Rescued chimpanzees|Rainforest setting|Guided visits|Conservation education|Forest scenery|Close to Freetown"],
 "bunce-island":["Sierra Leone River Estuary","Bunce Island is a historic island in the Sierra Leone River estuary, home to the ruins of an 18th-century fortress linked to the transatlantic slave trade. It is an important heritage site reached by boat.","Fortress ruins|Heritage landmark|Guided history visits|Boat journey|River estuary views|Cultural significance"],
 "banana-islands":["Off the Freetown Peninsula","The Banana Islands lie off the coast of the Freetown Peninsula and are reached by boat. They offer fishing villages, historic sites, quiet beaches and clear water.","Island boat trip|Fishing villages|Quiet beaches|Snorkelling|Historic sites|Ocean views"],
 "outamba-kilimi":["Northern Province","Outamba-Kilimi National Park is in the north of Sierra Leone and protects savannah, forest and river habitat. It is known for its wildlife and for exploring by canoe.","Savannah and forest|River canoe trips|Hippos|Birdlife|Wildlife viewing|Remote nature"],
 "tiwai-island":["Moa River, Southern Province","Tiwai Island Wildlife Sanctuary is an island in the Moa River, known for its primates, birdlife and forest trails. Visits are on foot with local guides.","Primates|Birdwatching|Guided walks|River crossing|Forest trails|Community-run visits"],
 "turtle-islands":["South Coast","The Turtle Islands are a group of small islands off the south coast of Sierra Leone, known for sea turtles, fishing communities and quiet beaches.","Island hopping|Sea turtles|Quiet beaches|Fishing communities|Clear waters|Remote escape"],
 "bureh-beach":["Freetown Peninsula","Bureh Beach is on the Freetown Peninsula and is known for its surf and relaxed fishing-village atmosphere.","Surfing|Golden sand|Fishing village|Beachfront relaxing|Local seafood|Coastal scenery"],
 "aberdeen-beach":["Freetown","Aberdeen Beach is on the Aberdeen peninsula in Freetown, a convenient place to enjoy the Atlantic Ocean close to the city.","City beach|Atlantic views|Sunset walks|Easy access from Freetown|Beachside relaxing|Local food nearby"],
 "lumley-beach":["Freetown","Lumley Beach is a long city beach in Freetown, lined with bars and restaurants and especially lively at weekends.","Long sandy beach|Beach bars|Restaurants nearby|Weekend atmosphere|Sunset views|Easy access from Freetown"],
 "loma-mountains":["Northern Province","Loma Mountains National Park is a remote highland area in the north-east of Sierra Leone and is home to Mount Bintumani, the country's highest peak.","Mount Bintumani|Highland forest|Hiking|Rare wildlife|Remote wilderness|Mountain views"],
 "gola-rainforest":["Eastern Province","Gola Rainforest National Park protects one of the largest remaining areas of Upper Guinean rainforest in Sierra Leone, rich in birds and forest wildlife.","Upper Guinean rainforest|Birdwatching|Forest trails|Rich biodiversity|Guided forest walks|Conservation area"],
 "bumbuna-falls":["Northern Province","Bumbuna Falls is a waterfall on the Seli River in the Northern Province, set among forested hills.","Waterfall views|Forested hills|River scenery|Photography|Nature walks|Quiet surroundings"],
 "kambui-hills":["Eastern Province","Kambui Hills Forest Reserve is a forested hill area near Kenema in the Eastern Province, popular for hiking and birdwatching.","Hiking trails|Forest reserve|Birdwatching|Hill views|Wildlife|Near Kenema"],
 "john-obey-beach":["Freetown Peninsula","John Obey Beach is a quiet stretch of coast on the Freetown Peninsula, known for its calm surroundings and local seafood.","Quiet coastline|Local seafood|Swimming|Relaxed atmosphere|Fishing boats|Sea views"],
 "national-museum":["Freetown","The Sierra Leone National Museum in Freetown presents the country's history, culture and heritage through its collections.","Historical collections|Cultural heritage|Sierra Leone history|Educational visit|Central Freetown|Local culture"]
};
const GALLERY={
 tokeh:[1,2,3,4,5].map(n=>"images/t-tokeh-"+n+".jpg"),
 tacugama:["images/d-tacugama.jpg"].concat([1,2,3,4].map(n=>"images/t-tac-"+n+".jpg"))
};
(function(){
 const dd=document.getElementById('dd');if(!dd)return;
 const id=new URLSearchParams(location.search).get('id'),d=DESTINATIONS.find(x=>x.id===id),info=DETAILS[id];
 if(!d||!info){dd.hidden=true;document.getElementById('dHero').hidden=true;document.getElementById('nf').hidden=false;return;}
 document.title=d.name+" | Explore Salone";
 document.getElementById('dTitle').textContent=d.name;
 if(d.img)document.getElementById('dHero').style.setProperty("--hero",`url(../${d.img})`);
 document.getElementById('p1').textContent=info[1];
 const p2=document.getElementById('p2');if(info[3])p2.textContent=info[3];else p2.remove();
 document.getElementById('region').textContent=info[0];
 const mf=document.getElementById('mapFrame');mf.src='https://maps.google.com/maps?q='+encodeURIComponent(d.name+', Sierra Leone')+'&z=12&output=embed';mf.title='Map of '+d.name;
 document.getElementById('gmap').href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(d.name+", Sierra Leone");
 const li=document.getElementById('hlList');info[2].split('|').forEach(t=>{const e=document.createElement('li');e.textContent=t;li.appendChild(e);});
 const pics=GALLERY[id]||(d.img?[d.img]:[null,null,null,null,null]);
 const frag=(src,small)=>src?`<img src="${src}" alt="${d.name}">`:`<div class="ph2">${small?'':d.name+'<br>'}<small>Photo coming soon</small></div>`;
 const slide=document.getElementById('slide'),th=document.getElementById('thumbs');let i=0;
 th.innerHTML=pics.map((s,k)=>`<button type="button" data-i="${k}" aria-label="Photo ${k+1}">${frag(s,true)}</button>`).join('');
 function show(n){i=(n+pics.length)%pics.length;slide.innerHTML=frag(pics[i]);th.querySelectorAll('button').forEach((b,k)=>b.classList.toggle('on',k===i));}
 th.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(+b.dataset.i);});
 document.getElementById('prev').onclick=()=>show(i-1);document.getElementById('next').onclick=()=>show(i+1);
 show(0);
 if(pics.length===1){th.hidden=true;document.getElementById('prev').hidden=true;document.getElementById('next').hidden=true;}
})();

/* ===== Services ===== */
const gm=q=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(q+", Sierra Leone");
const STAY=[
 {n:"Radisson Blu Mammy Yoko Hotel",d:"Beachside international hotel with a swimming pool.",i:"s-radisson",q:"Radisson Blu Mammy Yoko Hotel Freetown"},
 {n:"Country Lodge Hotel",d:"Pool and dining area overlooking Lumley Beach and Aberdeen Creek.",i:"s-country",q:"Country Lodge Hotel Freetown"},
 {n:"Sierra Palm Resort",d:"One of the oldest hotels in Freetown, close to the beach.",i:"s-sierrapalm",q:"Sierra Palms Resort Freetown"},
 {n:"Cape Sierra Hotel",d:"Hotel in the Aberdeen area of Freetown. Details to be verified.",i:"s-capesierra",q:"Cape Sierra Hotel Freetown",x:1},
 {n:"Bintumani Hotel",d:"Hotel in the Aberdeen area of Freetown. Details to be verified.",i:"s-bintumani",q:"Bintumani Hotel Freetown",x:1},
 {n:"Tokeh Sands Beach Resort",d:"Beach resort at Tokeh Beach on the Freetown Peninsula. Details to be verified.",i:"s-tokehsands",q:"Tokeh Sands Beach Resort",x:1}
];
const EAT=[
 {n:"DeVillage Beach Bar",d:"West African classics and late-night beach vibes.",i:"e-devillage",q:"DeVillage Beach Bar Freetown"},
 {n:"Gigibonta",d:"Traditional Italian pizza and pasta.",i:"e-gigibonta",q:"Gigibonta Freetown"},
 {n:"Bliss Restaurant",d:"Curry, Thai dishes, Sierra Leonean specialties and lasagna.",i:"e-bliss",q:"Bliss Restaurant Freetown"},
 {n:"Franco's Restaurant",d:"Restaurant on Lumley Beach Road, Freetown. Details to be verified.",i:"e-francos",q:"Franco's Restaurant Lumley Freetown",x:1},
 {n:"Crown Bakery",d:"Bakery and cafe in Freetown. Details to be verified.",i:"e-crown",q:"Crown Bakery Freetown",x:1},
 {n:"Bureh Beach Surf Club",d:"Beachfront surf club and lodge on Bureh Beach with food and drink. Details to be verified.",i:"e-bureh",q:"Bureh Beach Surf Club",x:1}
];
(function(){
 const st=document.getElementById('stayTrack');if(!st)return;
 const card=o=>`<article class="scard${o.x?' extra':''}">${o.i?`<img src="images/${o.i}.jpg" alt="${o.n}" loading="lazy">`:`<div class="ph3">${o.n}<br>Photo coming soon</div>`}<div class="sbody"><h3>${o.n}</h3><p>${o.d}</p><a class="sbtn" href="${gm(o.q)}" target="_blank" rel="noopener">View Location on Google Map</a></div></article>`;
 st.innerHTML=STAY.map(card).join('');document.getElementById('eatTrack').innerHTML=EAT.map(card).join('');
 [['stayMore','stay'],['eatMore','eat']].forEach(([b,s])=>{const more=document.getElementById(b),sec=document.getElementById(s);
  more.addEventListener('click',()=>{const o=sec.classList.toggle('open');more.innerHTML=o?'less &lsaquo;':'more &rsaquo;';});});
 document.querySelectorAll('.carousel').forEach(c=>{const t=c.querySelector('.track');
  c.querySelector('.l').onclick=()=>t.scrollBy({left:-182,behavior:'smooth'});c.querySelector('.r').onclick=()=>t.scrollBy({left:182,behavior:'smooth'});});
})();

/* ===== Contact ===== */
(function(){
 const f=document.getElementById('cform');if(!f)return;
 const ids=['cName','cEmail','cSubject','cMsg'],g=i=>document.getElementById(i);
 const ok=i=>{const e=g(i),v=e.value.trim();return i==='cEmail'?/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v):!!v;};
 const mark=i=>{const e=g(i);e.classList.toggle('valid',ok(i));};
 ids.forEach(i=>{g(i).addEventListener('input',()=>mark(i));g(i).addEventListener('change',()=>mark(i));});
 f.addEventListener('submit',e=>{
  e.preventDefault();const m=g('fmsg');let bad=ids.filter(i=>!ok(i));
  ids.forEach(i=>g(i).classList.toggle('invalid',bad.includes(i)));
  if(bad.length){m.textContent='Please complete all fields with a valid email address.';m.className='fmsg err';g(bad[0]).focus();return;}
  const btn=f.querySelector('.send');btn.disabled=true;m.textContent='Sending...';m.className='fmsg';
  const data=new FormData();data.append('name',g('cName').value.trim());data.append('email',g('cEmail').value.trim());data.append('_replyto',g('cEmail').value.trim());data.append('subject','Explore Salone: '+g('cSubject').value);data.append('message',g('cMsg').value.trim());
  fetch('https://formspree.io/f/xpprdloq',{method:'POST',body:data,headers:{'Accept':'application/json'}}).then(r=>{
   if(r.ok){m.textContent='Thank you! Your message has been sent. We will reply to your email soon.';m.className='fmsg okk';f.reset();ids.forEach(i=>g(i).classList.remove('valid','invalid'));}
   else{throw new Error('bad');}
  }).catch(()=>{m.textContent='Sorry, your message could not be sent. Please try again or email ibit@exploresalone.com.';m.className='fmsg err';}).finally(()=>{btn.disabled=false;});
 });
 /* estimate: indicative rate, stored in this browser only */
 const RATE=85,G=g('eGuests'),D=g('eDays'),R=g('eres');
 for(let n=1;n<=10;n++)G.add(new Option(n+(n>1?' Guests':' Guest'),n));
 for(let n=1;n<=14;n++)D.add(new Option(n+(n>1?' Days':' Day'),n));
 try{const s=JSON.parse(localStorage.getItem('salone-estimate'));if(s){G.value=s.g;D.value=s.d;}else{G.value=2;D.value=5;}}catch(e){G.value=2;D.value=5;}
 function show(saved){const t=(+G.value)*(+D.value)*RATE;
  R.innerHTML=`<span class="r-d">Estimate Total: $${t.toLocaleString()}${saved?' (Saved to Browser)':''}</span><span class="r-m">Estimated Preview: ${G.value} Guests &times; ${D.value} Days &asymp; $${t.toLocaleString()} USD</span>`;return t;}
 g('calc').addEventListener('click',()=>{const t=show(true);try{localStorage.setItem('salone-estimate',JSON.stringify({g:G.value,d:D.value,t}));}catch(e){}});
 [G,D].forEach(s=>s.addEventListener('change',()=>show(false)));show(!!localStorage.getItem('salone-estimate'));
})();
