const $=s=>document.querySelector(s),E=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const KW='abstract|assert|boolean|break|byte|case|catch|char|class|continue|default|do|double|else|enum|extends|final|finally|float|for|if|implements|import|instanceof|int|interface|long|new|package|private|protected|public|record|return|short|static|super|switch|this|throw|throws|try|var|void|volatile|while|null|true|false|String|SELECT|FROM|WHERE|INSERT|INTO|CREATE|TABLE|DATABASE|VALUES|PRIMARY|KEY|NOT|AUTO_INCREMENT|VARCHAR|USE';
const RX=new RegExp('(\\/\\*[\\s\\S]*?\\*\\/|\\/\\/[^\\n]*|--[^\\n]*|<!--[\\s\\S]*?-->)|("(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\')|(@\\w+)|\\b('+KW+')\\b|\\b(\\d+(?:\\.\\d+)?)\\b','g');
function hl(code){let o='',i=0,m;RX.lastIndex=0;while((m=RX.exec(code))){o+=E(code.slice(i,m.index));const c=m[1]?'cm':m[2]?'s':m[3]?'a':m[4]?'k':'n';o+=`<span class="${c}">${E(m[0])}</span>`;i=RX.lastIndex}return o+E(code.slice(i))}
let timer;
function type(el,text,fast){clearInterval(timer);el.textContent='';if(reduce){el.textContent=text;return}
 const lines=text.split('\n');let n=0;timer=setInterval(()=>{el.textContent+=(n?'\n':'')+lines[n++];el.scrollTop=el.scrollHeight;if(n>=lines.length)clearInterval(timer)},fast?60:90)}
// Hero
const poo=DATA.projects[0];
setTimeout(()=>{const t=$('#heroTerm');t.textContent='';const full='$ javac *.java && java Main\n'+poo.runs[0].out;type(t,full,true)},500);
// Proyectos
let cur=0,pf=0;
const tabs=$('#projTabs');
DATA.projects.forEach((p,i)=>{const b=document.createElement('button');b.textContent=p.icon+' '+p.title;b.onclick=()=>pick(i);tabs.append(b)});
function pick(i){cur=i;const p=DATA.projects[i];[...tabs.children].forEach((b,k)=>b.classList.toggle('on',k===i));
 $('#projDesc').textContent=p.sub+' — '+p.desc;
 $('#files').innerHTML='';p.files.forEach((f,k)=>{const b=document.createElement('button');b.textContent=f.name.split('/').pop();b.title=f.name;b.onclick=()=>file(k);$('#files').append(b)});
 file(0);
 const rb=$('#runbar');rb.innerHTML='';
 $('#mvcFrame').hidden=true;$('#screenOut').hidden=false;
 if(p.id==='mvc'){[['lista','Lista de estudiantes'],['form','Formulario nuevo']].forEach(([k,l],j)=>{const b=document.createElement('button');b.textContent=l;b.className=j?'':'on';b.onclick=()=>{[...rb.children].forEach(x=>x.classList.remove('on'));b.classList.add('on');mvc(k)};rb.append(b)});mvc('lista');return}
 p.runs.forEach((r,k)=>{const b=document.createElement('button');b.className=k?'':'on';b.textContent=r.label;b.onclick=()=>{[...rb.querySelectorAll('button:not(.go)')].forEach(x=>x.classList.remove('on'));b.classList.add('on');run(k)};rb.append(b)});
 const go=document.createElement('button');go.className='go';go.textContent='▶ Ejecutar';go.onclick=()=>run(rb.querySelector('.on')?[...rb.querySelectorAll('button:not(.go)')].findIndex(x=>x.classList.contains('on')):0);rb.append(go);
 $('#screenOut').textContent='Pulsa ▶ Ejecutar para ver la pantalla real.'}
function mvc(k){$('#screenOut').hidden=true;const f=$('#mvcFrame');f.hidden=false;f.srcdoc=SCREENS[k]}
addEventListener('message',e=>{if(e.data&&e.data.go&&DATA.projects[cur].id==='mvc'){const bs=$('#runbar').children;bs[e.data.go==='form'?1:0].click()}});
function file(k){pf=k;const f=DATA.projects[cur].files[k];[...$('#files').children].forEach((b,j)=>b.classList.toggle('on',j===k));$('#fname').textContent=f.name;$('#codeView').innerHTML=hl(f.code)}
function run(k){const r=DATA.projects[cur].runs[k];const el=$('#screenOut');type(el,'$ '+r.cmd+'\n\n'+r.out,false)}
pick(0);
// Postman
const pm=DATA.postman;let pi=0,rt='body',qt='body',last=null;
pm.forEach((r,i)=>{const b=document.createElement('button');b.innerHTML=`<span class="m ${r.method}">${r.method}</span><span>${E(r.name)}</span>`;b.onclick=()=>sel(i);$('#pmList').append(b)});
function showReq(){const r=pm[pi];$('#reqPane').textContent=qt==='body'?(r.body||'(esta petición no lleva cuerpo)'):Object.entries(r.headers).map(([k,v])=>k+': '+v).join('\n')||'(sin encabezados)'}
function showRes(){const el=$('#resPane');if(!last){el.textContent='Pulsa Send para enviar la petición.';return}const r=pm[pi];el.innerHTML=rt==='body'?hl(r.resp||'(sin cuerpo · 204 No Content)'):E(Object.entries(r.rheaders).map(([k,v])=>k+': '+v).join('\n'))}
function sel(i){pi=i;last=null;[...$('#pmList').children].forEach((b,k)=>b.classList.toggle('on',k===i));const r=pm[i];$('#pmMeth').textContent=r.method;$('#pmMeth').className='meth '+r.method;$('#pmUrl').textContent=r.url;$('#pmStat').textContent='';$('#pmTime').textContent='';showReq();showRes()}
$('#pmSend').onclick=()=>{const r=pm[pi];$('#pmStat').textContent='…';$('#resPane').textContent='Enviando…';setTimeout(()=>{last=1;const s=$('#pmStat');s.textContent=r.status+' '+({200:'OK',201:'Created',204:'No Content',400:'Bad Request',401:'Unauthorized',404:'Not Found',409:'Conflict'}[r.status]||'');s.className='stat '+(r.status<300?'s2':'s4');$('#pmTime').textContent=r.ms+' ms';showRes()},reduce?0:350)};
$('#reqTabs').onclick=e=>{if(!e.target.dataset.t)return;qt=e.target.dataset.t;[...$('#reqTabs').children].forEach(b=>b.classList.toggle('on',b===e.target));showReq()};
$('#resTabs').onclick=e=>{if(!e.target.dataset.t)return;rt=e.target.dataset.t;[...$('#resTabs').children].forEach(b=>b.classList.toggle('on',b===e.target));showRes()};
sel(0);
$('#t9 tbody').innerHTML=DATA.lab9.map(r=>`<tr><td class="m ${r[0]}">${r[0]}</td><td><code>${E(r[1])}</code></td><td>${r[2]}</td><td>${r[3]}</td><td class="ok">✓ Coincide</td></tr>`).join('');
// Labs
const pg=(n,k)=>`assets/pages/lab${n}-${k}.jpg`;
DATA.labs.forEach(([n,t,f,p,d])=>{const b=document.createElement('button');b.className='card';b.innerHTML=`<img loading="lazy" src="${pg(n,1)}" alt="Portada del laboratorio ${n}"><div><b>Lab ${n}</b><h4>${E(t)}</h4><p>${E(d)}</p></div>`;b.onclick=()=>openLab(n,t,f,p,d);$('#labGrid').append(b)});
function openLab(n,t,f,p,d){$('#mt').textContent='Lab '+n+' · '+t;$('#md').textContent=f+' · '+p+' páginas. '+d;$('#mdl').href=`assets/pdf/lab${n}.pdf`;$('#mp').innerHTML=Array.from({length:p},(_,k)=>`<img loading="lazy" src="${pg(n,k+1)}" alt="Página ${k+1}">`).join('');$('#modal').hidden=false;document.body.style.overflow='hidden'}
const close=()=>{$('#modal').hidden=true;$('#lb').hidden=true;document.body.style.overflow=''};
$('#mx').onclick=()=>{$('#modal').hidden=true;document.body.style.overflow=''};
$('#mp').onclick=e=>{if(e.target.tagName==='IMG'){$('#lbi').src=e.target.src.replace('lab','lab');$('#lb').hidden=false}};
$('#lb').onclick=()=>$('#lb').hidden=true;
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('#lb').hidden)$('#lb').hidden=true;else close()}});
