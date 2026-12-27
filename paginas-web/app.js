(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const TEL='5491160374306',QUIETO=matchMedia('(prefers-reduced-motion:reduce)').matches;
const wa=t=>`https://wa.me/${TEL}?text=${encodeURIComponent(t)}`;
const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const bot=(l,i=0)=>l.map((x,k)=>`<button type="button" aria-pressed="${k===i}">${x}</button>`).join('');
const op=(l,i,n)=>`<div class="op" data-g="${n}">${bot(l,i)}</div>`,ok=t=>`<button type="button" class="ok" data-t="${t}">${t}</button>`;
const CLASES={Lun:'8 h Funcional, 19 h Boxeo',Mar:'9 h Pilates, 20 h Spinning',Mié:'8 h Funcional, 19 h Boxeo',Jue:'9 h Pilates, 20 h Spinning',Vie:'18 h Fuerza, 19 h Yoga',Sáb:'10 h Clase abierta'};
/* a: ancho medio de letra en em; d y m: [tamaño máximo, ancho útil, alto útil] en cqw */
const R={
 restaurante:{b:'Parrilla',n:'Tu Parrilla',u:'mi parrilla',nav:['La carta','Reservas','Dónde estamos'],bj:'Carne a las brasas y mesa larga.',d:[10,52,21],m:[21,87,60],
  w:`<div class="cu"><span>Mesa para</span><button type="button" data-n="-1" aria-label="Menos personas">−</button><b>4</b><button type="button" data-n="1" aria-label="Más personas">+</button></div>${op(['Jueves','Viernes','Sábado'],1,'día')}${ok('Reservar mesa')}`},
 taller:{b:'Taller',n:'Tu Taller',u:'mi taller',nav:['Servicios','Turnos','Ubicación'],bj:'Mecánica general. Elegí qué necesita tu auto.',d:[12.5,58,23],m:[26,87,50],
  w:`${op(['Frenos','Aceite y filtros','Tren delantero','Diagnóstico'],0,'servicio')}${ok('Pedir turno')}`},
 inmobiliaria:{b:'Inmobiliaria',n:'Tu Inmobiliaria',u:'mi inmobiliaria',nav:['Propiedades','Tasaciones','Contacto'],bj:'Casas y departamentos para mudarte bien.',d:[8.4,90,17],m:[15.5,87,46],
  w:`${op(['Comprar','Alquilar'],0,'operación')}${op(['1 amb.','2 amb.','3 amb.'],1,'ambientes')}${ok('Buscar')}`},
 barberia:{b:'Barbería',n:'Tu Barbería',u:'mi barbería',nav:['Cortes','Turnos','El local'],bj:'Corte, barba y navaja.',d:[8.8,40,28],m:[18,87,56],
  w:`<p class="wt">Turnos de hoy</p>${op(['10:00','10:45','11:30','15:00','16:30','18:15'],2,'hora')}${ok('Sacar turno')}`},
 gimnasio:{b:'Gimnasio',n:'Tu Gimnasio',u:'mi gimnasio',nav:['Clases','Horarios','Planes'],bj:'Entrená con quien te corrige la técnica.',d:[15,92,17],m:[25,87,50],
  w:`${op(Object.keys(CLASES),0,'dia')}<p class="cl">${CLASES.Lun}</p>${ok('Probar una clase')}`},
 veterinaria:{b:'Veterinaria',n:'Tu Veterinaria',u:'mi veterinaria',nav:['Servicios','Turnos','Contacto'],bj:'Consultas, vacunas y baño.',d:[7.4,38,23],m:[15,87,33],
  w:`<p class="wt">¿Quién viene hoy?</p>${op(['Perro','Gato','Otro'],0,'mascota')}${op(['Consulta','Vacuna','Baño'],0,'motivo')}${ok('Pedir turno')}`}
};
/* lanzamiento: se muestra solo si quedan lugares y no pasó la fecha. Se cambia en construir.py */
const PR=$('.promo'),PROMO=!!PR&&+PR.dataset.libres>0&&(window.__hoy||Date.now())<Date.parse(PR.dataset.fin);
$$('[data-promo]').forEach(e=>{if(PROMO)e.hidden=false;else e.remove()});if(PROMO)$('.prec').classList.add('pa');
let rubro='restaurante',nombre='';
const nom=()=>nombre||R[rubro].n;
const html=(k,t,n)=>{const r=R[k];return `<div class="s s-${k} ${t}"><div class="fo" data-f="media/${k}-${t}.webp"></div>${k==='restaurante'?'<canvas aria-hidden="true"></canvas>':''}<div class="ca"><span class="lo">${esc(n)}</span><div class="na">${r.nav.map(x=>`<span>${x}</span>`).join('')}</div></div><div class="tx"><div class="nom">${esc(n)}</div><p class="bj">${r.bj}</p></div><div class="wi">${r.w}</div></div>`};
const foto=window.__f||(u=>u);
/* ajusta el nombre para que entre siempre entero */
const ajustar=s=>{const e=$('.nom',s),k=s.classList[1].slice(2),t=s.classList.contains('m')?'m':'d',[mx,an,al]=R[k][t],c=s.clientWidth/100;if(!c)return;let f=mx;
 e.style.width=an+'cqw';e.style.overflowWrap='normal';e.style.fontSize=f+'cqw';
 while(f>3&&(e.scrollWidth>an*c+1||e.offsetHeight>al*c)){f*=.94;e.style.fontSize=f+'cqw'}};
const montar=(v,t,entra)=>{const vieja=$('.s',v);v.insertAdjacentHTML('beforeend',html(rubro,t,nom()));const s=v.lastElementChild,fo=$('.fo',s);fo.style.backgroundImage=`url(${foto(fo.dataset.f)})`;
 if(entra&&!QUIETO)s.classList.add('e');ajustar(s);document.fonts.load(`20px ${getComputedStyle($('.nom',s)).fontFamily.split(',')[0]}`).then(()=>ajustar(s)).catch(()=>{});
 if(vieja){vieja.inert=true;setTimeout(()=>vieja.remove(),entra&&!QUIETO?850:0)}const c=$('canvas',s);if(c)brasas(c)};
const slug=n=>n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'')||'tunegocio';
/* chispas de la parrilla */
const brasas=c=>{if(QUIETO)return;const x=c.getContext('2d'),P=[];let vis=true;const io=new IntersectionObserver(e=>vis=e[0].isIntersecting);io.observe(c);const m=c.closest('.m');
 const paso=()=>{if(!c.isConnected){io.disconnect();return}requestAnimationFrame(paso);if(!vis||document.hidden)return;const w=c.clientWidth,h=c.clientHeight;if(c.width!==w||c.height!==h){c.width=w;c.height=h}x.clearRect(0,0,w,h);
  if(P.length<34&&Math.random()<.5)P.push({x:(m?.45:.6)+Math.random()*.16,y:.8,v:.0022+Math.random()*.0034,d:Math.random()*6,l:1,r:.5+Math.random()*1.1});
  for(let i=P.length;i--;){const p=P[i];p.y-=p.v;p.d+=.05;p.x+=Math.sin(p.d)*.0009;p.l-=.0062;if(p.l<=0){P.splice(i,1);continue}x.fillStyle=`rgba(255,${120+p.l*110|0},${40+p.l*60|0},${p.l})`;x.beginPath();x.arc(p.x*w,p.y*h,p.r*Math.max(1,w/600)*(m?1.5:1),0,7);x.fill()}};paso()};
const vd=$('#vd'),vm=$('#vm'),ca=$('#ca'),cb=$('#cb'),chico=matchMedia('(max-width:899px)');
const plantilla=t=>`<div class="pla ${t}"><div class="b1"><b>${esc(nom())}</b><span>Inicio&nbsp;&nbsp; Nosotros&nbsp;&nbsp; Servicios&nbsp;&nbsp; Contacto</span></div><div class="b2"><b>Bienvenidos a nuestra página web</b><em>Leer más</em></div><div class="b3">${['Calidad','Experiencia','Compromiso'].map(x=>`<div><i></i><b>${x}</b>Somos una empresa líder en el rubro.</div>`).join('')}</div></div>`;
const comparar=()=>{const t=chico.matches?'m':'d';ca.innerHTML=plantilla(t);cb.innerHTML='';montar(cb,t,false)};
const textos=()=>{const n=nombre;$('#dir').textContent=slug(nom())+'.com.ar';const q=$('#quiero');q.textContent=n?`Quiero una así para ${n}`:`Quiero una para ${R[rubro].u}`;
 const m=n?`Hola Matías, vi la muestra con el nombre de mi negocio, ${n} (${R[rubro].b.toLowerCase()}). Quiero una página así.`:`Hola Matías, vi la muestra de ${R[rubro].b.toLowerCase()}. Quiero una página para ${R[rubro].u}.`;q.href=wa(m);const pb=$('#pr-bt');if(pb)pb.href=wa(`Hola Matías, quiero uno de los lugares del lanzamiento: web premium con ficha de Google a ${PR.dataset.precio}.${n?` Mi negocio es ${n}.`:''}`);$('#flot').href=wa(m)};
const poner=(k,entra=true)=>{const igual=k===rubro;rubro=k;$$('#rubros button,#rubros2 button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));if(!igual||!vd.firstChild){montar(vd,'d',entra);montar(vm,'m',entra);comparar()}textos()};
const botones=Object.entries(R).map(([k,r])=>`<button type="button" data-k="${k}" aria-pressed="${k===rubro}">${r.b}</button>`).join('');
$('#rubros').innerHTML=botones;$('#rubros2').innerHTML=botones;
let solo=!QUIETO;const parar=()=>{solo=false};
$$('#rubros,#rubros2').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;parar();poner(b.dataset.k);b.scrollIntoView({block:'nearest',inline:'center',behavior:QUIETO?'auto':'smooth'})}));
$('#nombre').addEventListener('input',e=>{parar();nombre=e.target.value.trim().replace(/\s+/g,' ');$$('.s .lo,.s .nom').forEach(x=>x.textContent=nom());$$('.vista>.s').forEach(ajustar);const p=$('.pla .b1 b');if(p)p.textContent=nom();textos()});
$('#nombre').addEventListener('keydown',e=>{if(e.key==='Enter'){e.target.blur();if(chico.matches)$('#cel').scrollIntoView({block:'center',behavior:QUIETO?'auto':'smooth'})}});
$('#nombre').addEventListener('focus',parar);
/* las muestras funcionan de verdad */
$('#escena').addEventListener('click',e=>{const b=e.target.closest('.s button');if(!b)return;parar();const s=b.closest('.s');
 if(b.dataset.n){const o=$('.cu b',s);o.textContent=Math.min(12,Math.max(1,+o.textContent+ +b.dataset.n));return}
 if(b.classList.contains('ok')){clearTimeout(b.t);b.textContent='Te llega por WhatsApp';b.t=setTimeout(()=>b.textContent=b.dataset.t,2200);return}
 const g=b.closest('.op');$$('button',g).forEach(x=>x.setAttribute('aria-pressed',x===b));const cl=$('.cl',s);if(cl)cl.textContent=CLASES[b.textContent]});
/* recorre los rubros solo mientras nadie toca nada */
const K=Object.keys(R);let heroV=true;new IntersectionObserver(e=>heroV=e[0].isIntersecting).observe($('#escena'));
setInterval(()=>{if(solo&&heroV&&!document.hidden&&!window.__quieto)poner(K[(K.indexOf(rubro)+1)%K.length])},5200);
poner('restaurante',false);
new ResizeObserver(()=>$$('.vista>.s').forEach(ajustar)).observe($('#escena'));chico.addEventListener('change',comparar);
const cel=()=>{$('#cel').toggleAttribute('inert',!chico.matches);$('#cel').setAttribute('aria-hidden',!chico.matches)};cel();chico.addEventListener('change',cel);
/* trabajos */
$$('.obra').forEach(o=>{const T=$$('.tabs button',o),D=$$('.pan img',o),M=$$('.tel img',o),ir=i=>{T.forEach((t,j)=>{t.setAttribute('aria-selected',j===i);t.tabIndex=j===i?0:-1});const act=D[i];if(!act.classList.contains('on')){D.forEach(d=>d.style.zIndex=d.classList.contains('on')?1:'');D.forEach(d=>d.classList.toggle('on',d===act))}const mi=+T[i].dataset.m||0;M.forEach((m,j)=>m.classList.toggle('on',j===mi))};
 let au=!QUIETO,ve=false,i=0;T.forEach((t,j)=>{t.addEventListener('click',()=>{au=false;i=j;ir(j)});t.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();au=false;i=(j+d+T.length)%T.length;ir(i);T[i].focus()}})});
 new IntersectionObserver(e=>{ve=e[0].isIntersecting;if(ve)[...D,...M].forEach(x=>x.loading='eager')},{threshold:.4}).observe($('.apar',o));
 setInterval(()=>{if(au&&ve&&!document.hidden&&!window.__quieto){i=(i+1)%T.length;ir(i)}},3600)});
/* comparador */
const cmp=$('#cmp'),des=$('#desl');const mover=()=>{const v=+des.value;cmp.style.setProperty('--x',v+'%')};des.addEventListener('input',mover);mover();
/* armador */
const NEC=[['Mostrar servicios',0,'mostrar mis servicios'],['Mostrar horarios y ubicación',0,'mostrar horarios y ubicación'],['Recibir consultas por WhatsApp',0,'recibir consultas por WhatsApp'],['Dar turnos o reservas',1,'dar turnos o reservas'],['Mostrar un catálogo',1,'mostrar un catálogo'],['Cotizar en el momento',1,'cotizar en el momento']],TEN=[['Logo','logo'],['Fotos propias','fotos propias'],['Dominio','dominio'],['Una página vieja','una página vieja']];
const fic=(id,l,pre)=>{$(id).insertAdjacentHTML('beforeend',`<div class="fic">${l.map((x,i)=>`<label><input type="checkbox" value="${i}"${pre.includes(i)?' checked':''}>${x[0]}</label>`).join('')}</div>`)};
fic('#a-nec',NEC,[0,2]);fic('#a-ten',TEN,[]);
const unir=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+(/^(i|hi)[^ae]/i.test(l.at(-1))?' e ':' y ')+l.at(-1);
const PRECIO=document.querySelector('.p-a .monto').textContent;
const armar=()=>{const r=$('#a-rubro').value.trim(),n=$$('#a-nec :checked').map(x=>NEC[x.value]),t=$$('#a-ten :checked').map(x=>TEN[x.value][1]);
 const med=n.some(x=>x[1]),m=['Hola Matías, quiero una página web'+(nombre?` para ${nombre}`:' para mi negocio')+'.',r&&`Rubro: ${r}.`,n.length&&`Necesito ${unir(n.map(x=>x[2]))}.`,t.length?`Ya tengo ${unir(t)}.`:'Arranco de cero.',PROMO&&!med&&`Me interesa el lanzamiento de ${PR.dataset.precio}.`].filter(Boolean).join('\n');
 $('#globo').textContent=m;$('#enviar').href=wa(m);$('#cual').innerHTML=med?'Con lo que marcaste es un <b>proyecto a medida</b>. Te pasamos el presupuesto por WhatsApp.':`Con lo que marcaste alcanza la <b>Web premium</b>${PROMO?`: ${PR.dataset.precio} de lanzamiento`:`, ${PRECIO}`}.`};
$('#armar').addEventListener('input',armar);$('#nombre').addEventListener('input',armar);armar();
/* enlaces, menú y barra */
$$('.wa').forEach(a=>{if(a.dataset.msg&&a.id!=='flot')a.href=wa(a.dataset.msg);a.target='_blank';a.rel='noopener';a.addEventListener('click',()=>{if(window.fbq)fbq('track','Contact')})});
const ham=$('#hamb'),men=$('#menu'),ab=v=>{ham.setAttribute('aria-expanded',v);ham.setAttribute('aria-label',v?'Cerrar el menú':'Abrir el menú');men.classList.toggle('ab',v);$('#cab').classList.toggle('f',v||scrollY>30)};
ham.addEventListener('click',()=>ab(ham.getAttribute('aria-expanded')!=='true'));men.addEventListener('click',e=>{if(e.target.closest('a'))ab(false)});addEventListener('keydown',e=>{if(e.key==='Escape'&&men.classList.contains('ab')){ab(false);ham.focus()}});
const al=()=>{const y=scrollY;$('#cab').classList.toggle('f',y>30||men.classList.contains('ab'));$('#flot').classList.toggle('vis',y>innerHeight*.9&&!finV)};let finV=false;new IntersectionObserver(e=>{finV=e.some(x=>x.isIntersecting);al()},{threshold:.1}).observe($('.fin'));addEventListener('scroll',al,{passive:true});al();
})();
