/* Armador de muestras: portada, editor a pantalla completa, link para compartir y medición */
(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const TEL='5491160374306',BASE='https://innovasmart.net/paginas-web/',QUIETO=matchMedia('(prefers-reduced-motion:reduce)').matches;
const wa=t=>`https://wa.me/${TEL}?text=${encodeURIComponent(t)}`;
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const foto=window.__f||(u=>u);
const op=(l,i,n)=>`<div class="op" data-g="${n}">${l.map((x,k)=>`<button type="button" aria-pressed="${k===i}">${x}</button>`).join('')}</div>`,ok=t=>`<button type="button" class="ok">${t}</button>`;
const min=t=>t.charAt(0).toLowerCase()+t.slice(1);
const CLASES={Lun:'8 h Funcional, 19 h Boxeo',Mar:'9 h Pilates, 20 h Spinning',Mié:'8 h Funcional, 19 h Boxeo',Jue:'9 h Pilates, 20 h Spinning',Vie:'18 h Fuerza, 19 h Yoga',Sáb:'10 h Clase abierta'};
const DIA={Lun:'lunes',Mar:'martes',Mié:'miércoles',Jue:'jueves',Vie:'viernes',Sáb:'sábado'};
/* d, m y q: [tamaño máximo del nombre, ancho útil, alto útil] en cqw. h: horarios de domingo a sábado */
const HC=['',[9,19],[9,19],[9,19],[9,19],[9,19],[9,13]];
const R={
 restaurante:{b:'Parrilla',n:'Tu Parrilla',u:'mi parrilla',nav:[['La carta','serv'],['Reservas','cub'],['Dónde estamos','lugar']],bj:'Carne a las brasas y mesa larga.',d:[10,52,21],m:[21,87,60],
  w:`<div class="cu"><span>Mesa para</span><button type="button" data-n="-1" aria-label="Menos personas">−</button><b>4</b><button type="button" data-n="1" aria-label="Más personas">+</button></div>${op(['Jueves','Viernes','Sábado'],1,'día')}${ok('Reservar mesa')}`,
  ms:(a,n)=>`Hola, quiero reservar una mesa para ${n}, el ${min(a[0])}.`,pr:1,st:'La carta',sv:[['Vacío a las brasas','Con papas o ensalada'],['Asado de tira','Cocción lenta, a la leña'],['Provoleta','Con orégano y tomate asado'],['Entraña','Para compartir entre dos'],['Achuras','Chorizo, morcilla y chinchulines'],['Flan casero','Con dulce de leche o crema']],qt:'Mesa larga, sin apuro',q:'Contá quién está en la parrilla, hace cuánto abrieron y qué plato piden siempre los que vuelven.',fin:'¿Venís el viernes?',h:[[12,16],'',[20,24],[20,24],[20,24],[20,24],[12,24]]},
 taller:{b:'Taller mecánico',n:'Tu Taller',u:'mi taller',nav:[['Servicios','serv'],['Turnos','cub'],['Ubicación','lugar']],bj:'Mecánica general. Elegí qué necesita tu auto.',d:[12.5,58,23],m:[26,87,50],
  w:`${op(['Frenos','Aceite y filtros','Tren delantero','Diagnóstico'],0,'servicio')}${ok('Pedir turno')}`,ms:a=>`Hola, necesito un turno por ${min(a[0])}. ¿Qué día puedo llevar el auto?`,
  st:'Qué hacemos',sv:[['Frenos','Pastillas, discos y líquido'],['Aceite y filtros','Con el repuesto que lleva tu auto'],['Tren delantero','Alineación, balanceo y rótulas'],['Diagnóstico','Lectura de fallas con escáner'],['Distribución','Correa, tensores y bomba'],['Embrague','Cambio de kit completo']],qt:'Te mostramos la pieza que cambiamos',q:'Contá cuántos años llevás en el oficio, qué marcas trabajás y cómo avisás antes de tocar algo que no estaba en el presupuesto.',fin:'¿Qué le pasa al auto?',h:['',[8,18],[8,18],[8,18],[8,18],[8,18],[8,13]]},
 belleza:{b:'Peluquería y estética',n:'Tu Salón',u:'mi salón',nav:[['Servicios','serv'],['Turnos','cub'],['El salón','sobre']],bj:'Color, corte y un rato para vos.',d:[11,46,24],m:[20,87,40],
  w:`${op(['Corte','Color','Lavado y brushing','Uñas'],1,'servicio')}${ok('Sacar turno')}`,ms:a=>`Hola, quiero un turno para ${min(a[0])}. ¿Qué horarios tenés esta semana?`,pr:1,
  st:'Servicios',sv:[['Corte','Con lavado y secado'],['Color','Raíces, mechas y baño de color'],['Tratamientos','Hidratación y nutrición'],['Peinados','Para eventos y fiestas'],['Uñas','Semipermanente y esculpidas'],['Depilación','Cera y perfilado de cejas']],qt:'Un lugar para bajar un cambio',q:'Contá quién atiende, con qué productos trabajan y qué diferencia a tu salón de los demás del barrio.',fin:'Reservá tu lugar',h:['','',[10,19],[10,19],[10,19],[10,20],[9,18]]},
 barberia:{b:'Barbería',n:'Tu Barbería',u:'mi barbería',nav:[['Cortes','serv'],['Turnos','cub'],['El local','sobre']],bj:'Corte, barba y navaja.',d:[8.8,40,28],m:[18,87,56],
  w:`<p class="wt">Turnos de hoy</p>${op(['10:00','10:45','11:30','15:00','16:30','18:15'],2,'hora')}${ok('Sacar turno')}`,ms:a=>`Hola, quiero el turno de hoy a las ${a[0]}.`,pr:1,
  st:'Cortes',sv:[['Corte clásico','Tijera y máquina'],['Degradado','Bajo, medio o alto'],['Barba','Perfilado con navaja'],['Corte y barba','El combo completo'],['Cejas','Perfilado rápido'],['Corte infantil','Hasta 12 años']],qt:'Sillón, música y buena charla',q:'Contá quiénes cortan, si trabajan con turno o por orden de llegada y qué se escucha en el local.',fin:'¿Cuándo pasás?',h:['','',[10,20],[10,20],[10,20],[10,20],[10,20]]},
 inmobiliaria:{b:'Inmobiliaria',n:'Tu Inmobiliaria',u:'mi inmobiliaria',nav:[['Propiedades','cub'],['Servicios','serv'],['Contacto','fin']],bj:'Casas y departamentos para mudarte bien.',d:[8.4,90,17],m:[15.5,87,46],
  w:`${op(['Comprar','Alquilar'],0,'operación')}${op(['1 amb.','2 amb.','3 amb.'],1,'ambientes')}${ok('Buscar')}`,ms:a=>`Hola, quiero ${min(a[0])} algo de ${a[1].replace('amb.',a[1][0]==='1'?'ambiente':'ambientes')}. ¿Qué tenés disponible?`,
  st:'En qué te ayudamos',sv:[['Venta','Publicación, visitas y firma'],['Alquiler','Contrato claro para las dos partes'],['Tasación','Visita y valor por escrito'],['Administración','Cobros, reclamos y ajustes'],['Emprendimientos','Pozo y obra en construcción'],['Asesoramiento legal','Papeles revisados antes de señar']],qt:'Conocemos cada cuadra',q:'Contá en qué barrios trabajan, desde cuándo y quién acompaña al cliente desde la visita hasta la escritura.',fin:'¿Buscás o vendés?',h:HC},
 indumentaria:{b:'Ropa',n:'Tu Marca',u:'mi local de ropa',nav:[['Colección','serv'],['Pedidos','cub'],['El local','lugar']],bj:'Prendas pensadas para usarse mucho.',d:[13,92,14],m:[19,87,34],
  w:`${op(['Vestidos','Abrigos','Jeans'],0,'prenda')}${op(['S','M','L','XL'],1,'talle')}${ok('Consultar stock')}`,ms:a=>`Hola, ¿qué ${min(a[0])} tenés en talle ${a[1]}?`,pr:1,
  st:'La colección',sv:[['Vestidos','Para el día y para salir'],['Abrigos','Lana y paño'],['Jeans','Rectos, anchos y tiro alto'],['Remeras','Algodón pesado'],['Accesorios','Cintos, carteras y pañuelos'],['Últimas prendas','Talles sueltos que quedan']],qt:'Probate sin apuro',q:'Contá de dónde sale la ropa, qué talles manejan y cómo son los cambios. Son las tres cosas que todos preguntan.',fin:'¿Qué talle buscás?',h:['',[10,19],[10,19],[10,19],[10,19],[10,19],[10,14]]},
 panaderia:{b:'Panadería y café',n:'Tu Panadería',u:'mi panadería',nav:[['Qué horneamos','serv'],['Encargos','cub'],['Dónde estamos','lugar']],bj:'Pan de masa madre, desde temprano.',d:[11,92,15],m:[20,87,42],
  w:`${op(['Pan','Facturas','Torta'],1,'producto')}${op(['Hoy','Mañana','Sábado'],1,'día')}${ok('Encargar')}`,ms:a=>`Hola, quiero encargar ${{Pan:'pan',Facturas:'facturas',Torta:'una torta'}[a[0]]} para ${a[1]==='Sábado'?'el sábado':min(a[1])}.`,pr:1,
  st:'Qué horneamos',sv:[['Pan de campo','Masa madre, corteza crocante'],['Medialunas','De manteca y de grasa'],['Facturas','Surtidas, por docena'],['Tortas','Por encargo, con dos días'],['Sándwiches de miga','Triples y simples'],['Café','Para tomar acá o llevar']],qt:'El horno se prende a las cinco',q:'Contá quién amasa, qué sale primero y a qué hora conviene venir para encontrar todo.',fin:'¿Te guardamos algo?',h:[[8,13],'',[7,20],[7,20],[7,20],[7,20],[7,20]]},
 odontologia:{b:'Consultorio',n:'Tu Consultorio',u:'mi consultorio',nav:[['Tratamientos','serv'],['Turnos','cub'],['Dónde atendemos','lugar']],bj:'Odontología para toda la familia.',d:[6.6,40,15],m:[13.5,87,27],
  w:`${op(['Control','Limpieza','Ortodoncia','Urgencia'],0,'motivo')}${op(['Mañana','Tarde'],1,'horario')}${ok('Pedir turno')}`,ms:a=>`Hola, quiero un turno por ${min(a[0])}, por la ${min(a[1])}.`,
  st:'Tratamientos',sv:[['Control y limpieza','Cada seis meses'],['Ortodoncia','Fija y alineadores'],['Implantes','Con estudio previo'],['Blanqueamiento','En consultorio'],['Niños','Primera visita sin apuro'],['Urgencias','Dolor, golpe o arreglo caído']],qt:'Te explicamos antes de empezar',q:'Contá quiénes atienden, con qué matrícula, qué obras sociales reciben y cómo es la primera visita.',fin:'Pedí tu turno',h:HC},
 gimnasio:{b:'Gimnasio',n:'Tu Gimnasio',u:'mi gimnasio',nav:[['Clases','cub'],['Horarios','lugar'],['Actividades','serv']],bj:'Entrená con quien te corrige la técnica.',d:[15,92,17],m:[25,87,50],
  w:`${op(Object.keys(CLASES),0,'dia')}<p class="cl">${CLASES.Lun}</p>${ok('Probar una clase')}`,ms:a=>`Hola, quiero probar una clase el ${DIA[a[0]]}. ¿Tengo que llevar algo?`,
  st:'Actividades',sv:[['Musculación','Con rutina y seguimiento'],['Funcional','Grupos de hasta doce'],['Boxeo','Con y sin experiencia'],['Pilates','Colchoneta y accesorios'],['Spinning','Cuarenta y cinco minutos'],['Yoga','Para cerrar la semana']],qt:'Nadie entrena solo',q:'Contá quiénes dan las clases, qué formación tienen y qué pasa el primer día de alguien que nunca pisó un gimnasio.',fin:'Vení a probar',h:['',[7,22],[7,22],[7,22],[7,22],[7,22],[9,14]]},
 veterinaria:{b:'Veterinaria',n:'Tu Veterinaria',u:'mi veterinaria',nav:[['Servicios','serv'],['Turnos','cub'],['Contacto','lugar']],bj:'Consultas, vacunas y baño.',d:[7.4,38,23],m:[15,87,33],
  w:`<p class="wt">¿Quién viene hoy?</p>${op(['Perro','Gato','Otro'],0,'mascota')}${op(['Consulta','Vacuna','Baño'],0,'motivo')}${ok('Pedir turno')}`,ms:a=>`Hola, quiero un turno de ${min(a[1])} para mi ${a[0]==='Otro'?'mascota':min(a[0])}.`,
  st:'Servicios',sv:[['Consulta clínica','Perros, gatos y animales chicos'],['Vacunas','Con recordatorio del refuerzo'],['Baño y corte','Con turno'],['Cirugías','Castración y otras'],['Análisis','Sangre, orina y ecografía'],['Alimentos','Entrega en el barrio']],qt:'La misma persona, cada vez',q:'Contá quién atiende, desde cuándo y cómo siguen a cada paciente después de la consulta.',fin:'¿Cómo está tu mascota?',h:['',[9,20],[9,20],[9,20],[9,20],[9,20],[9,14]]},
 estudio:{b:'Estudio contable o jurídico',n:'Tu Estudio',u:'mi estudio',nav:[['Servicios','serv'],['Consultas','cub'],['El estudio','sobre']],bj:'Tus papeles al día, explicados en castellano.',d:[9,48,24],m:[18,87,44],
  w:`${op(['Impuestos','Sueldos','Sociedades','Otro tema'],0,'tema')}${ok('Pedir una consulta')}`,ms:a=>a[0]==='Otro tema'?'Hola, tengo una consulta. ¿Cuándo podemos hablar?':`Hola, quiero hacer una consulta sobre ${min(a[0])}. ¿Cuándo podemos hablar?`,
  st:'En qué trabajamos',sv:[['Impuestos','Monotributo y responsables inscriptos'],['Sueldos','Recibos, altas y bajas'],['Sociedades','Armado y balances'],['Contratos','Redacción y revisión'],['Reclamos','Cartas y mediaciones'],['Asesoría mensual','Una persona fija para tu empresa']],qt:'Vas a hablar siempre con la misma persona',q:'Contá quiénes firman, con qué matrícula, y qué tipo de clientes atienden. Un nombre y una cara dan más confianza que cualquier frase.',fin:'Contanos tu caso',h:['',[9,18],[9,18],[9,18],[9,18],[9,18],'']},
 construccion:{b:'Construcción y oficios',n:'Tu Empresa',u:'mi empresa',nav:[['Trabajos','serv'],['Presupuesto','cub'],['Quiénes somos','sobre']],bj:'Obras chicas y grandes, con fecha de entrega.',d:[14,54,17],m:[24,87,40],
  w:`${op(['Reforma','Techos','Electricidad','Plomería'],0,'trabajo')}${ok('Pedir presupuesto')}`,ms:a=>`Hola, necesito un presupuesto de ${min(a[0])}. ¿Cuándo pueden venir a ver?`,
  st:'Trabajos',sv:[['Reformas','Cocinas, baños y ambientes'],['Techos','Chapa, tejas y membrana'],['Electricidad','Instalación completa y arreglos'],['Plomería y gas','Con matrícula'],['Pintura','Interior y exterior'],['Obra nueva','Desde el plano']],qt:'Llegamos el día que dijimos',q:'Mostrá fotos de obras terminadas, contá cuántos son en el equipo y cómo presupuestan. Es lo primero que mira quien te va a abrir la puerta.',fin:'¿Qué hay que hacer?',h:['',[8,17],[8,17],[8,17],[8,17],[8,17],[8,12]]},
 otro:{b:'Otro',n:'Tu Negocio',u:'mi negocio',nav:[['Servicios','serv'],['Consultas','cub'],['Dónde estamos','lugar']],bj:'Contá acá, en una línea, qué hacés.',d:[12,56,26],m:[22,87,56],
  w:`${op(['Precio','Turno','Ubicación'],0,'consulta')}${ok('Consultar')}`,ms:a=>({Precio:'Hola, quiero saber un precio.',Turno:'Hola, quiero pedir un turno.',Ubicación:'Hola, ¿dónde están y en qué horario atienden?'}[a[0]]),
  st:'Qué ofrecemos',sv:[['Tu servicio principal','El que más te piden'],['Otro servicio','Contalo en una línea'],['Algo que haces distinto','Eso que no hace nadie más'],['Un trabajo especial','Con turno o por encargo'],['Lo que preguntan siempre','Y la respuesta, clara'],['Formas de pago','Efectivo, transferencia o tarjeta']],qt:'Quién está del otro lado',q:'Contá quién sos, hace cuánto trabajás en esto y por qué te eligen los que vuelven.',fin:'¿Hablamos?',h:HC}
};
const EST=[['Del rubro','Pensado para lo tuyo'],['Elegante','Aire y letra fina'],['Fuerte','Color y letra grande']],GE=[0,{d:[9.5,84,19],m:[18.5,86,44]},{d:[13.5,47,26],m:[22,87,38]}],Q=[14.5,87,29];
const COL=[['Original',''],['Naranja','#ff6b1a'],['Rojo','#cf2a22'],['Rosa','#e2588f'],['Violeta','#6b45cf'],['Azul','#2360df'],['Turquesa','#0f8f93'],['Verde','#1f7d4c'],['Dorado','#c39a4f']];
/* color base del estilo Fuerte cuando no eligió ninguno */
const BASEC={restaurante:'#b3321c',taller:'#ffd21f',belleza:'#c9674f',barberia:'#c4221d',inmobiliaria:'#2f2a6b',indumentaria:'#e9b8a4',panaderia:'#e08a2c',odontologia:'#16898e',gimnasio:'#d6ff3d',veterinaria:'#ffc12e',estudio:'#1d4a43',construccion:'#ffb400',otro:'#ff6b1a'};
const E={k:'restaurante',n:'',e:0,c:'',o:'',foto:'',logo:'',lc:'',m:'d'};
const hexOk=c=>/^#[0-9a-f]{6}$/i.test(c),lum=h=>{const v=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(x=>x<=.03928?x/12.92:((x+.055)/1.055)**2.4);return .2126*v[0]+.7152*v[1]+.0722*v[2]},sobre=h=>lum(h)>.27?'#15110d':'#ffffff';
const dat=()=>{const r=R[E.k];return E.k==='otro'&&E.o?{...r,bj:`${E.o}. Escribinos y te contestamos.`}:r},nom=()=>E.n||R[E.k].n,rub=()=>E.k==='otro'?(E.o||'otro rubro'):R[E.k].b;
const slug=n=>n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,30)||'tunegocio';
const est=(e=E.e,c=E.c)=>{const x=c||(e===2?BASEC[E.k]:'');return x?`--ac:${x};--acx:${sobre(x)};--co:${x};--acn:${lum(x)<.2?'#fff':x}`:''};
const marca=n=>E.logo?`<span class="lo lg"><img src="${E.logo}" alt="${esc(n)}"></span>`:`<span class="lo">${esc(n)}</span>`;
const inic=n=>esc((n.match(/[\p{L}\d]+/gu)||['T']).filter((x,i,a)=>a.length<2||!/^(el|la|los|las|de|del|tu|don|doña|y)$/i.test(x)).slice(0,2).map(x=>x[0]).join('').toUpperCase()||'T');
/* t: d computadora, m celular, q tarjeta de la portada. x: dentro de la página completa */
const tapa=(t,x)=>{const r=dat(),k=E.k,n=nom(),sin=k==='otro'&&!E.foto,cl=`s ${E.e===0?'s-'+k:'g-'+k} ${t} e${E.e+1}${E.foto?' pf':''}${sin?' sf':''}${E.c?' cc':''}`;
 const nav=x?(t==='m'?`<button type="button" class="na" aria-label="Menú de la muestra" aria-expanded="false"><i></i><i></i></button><div class="men">${r.nav.map(([a,b])=>`<button type="button" data-ir="${b}">${a}</button>`).join('')}</div>`:`<div class="na">${r.nav.map(([a,b])=>`<button type="button" data-ir="${b}">${a}</button>`).join('')}</div>`):`<div class="na">${t==='m'?'<i></i><i></i>':r.nav.map(([a])=>`<span>${a}</span>`).join('')}</div>`;
 return `<div class="${cl}" data-k="${k}" data-e="${E.e}" style="${est()}"><div class="fo" style="${sin?'':`background-image:url('${E.foto||foto(`media/${k}-${t==='q'?'d':t}.webp`)}')`}">${sin?`<b>${inic(n)}</b>`:''}</div>${k==='restaurante'&&!E.foto?'<canvas aria-hidden="true"></canvas>':''}<div class="ca">${marca(n)}${nav}</div><div class="tx"><div class="nom">${esc(n)}</div><p class="bj">${esc(r.bj)}</p></div><div class="wi">${t==='q'?ok(r.w.match(/class="ok">([^<]+)/)[1]):r.w}</div></div>`};
const ajustar=s=>{if(!s)return;const e=$('.nom',s),t=['q','m','d'].find(x=>s.classList.contains(x)),[mx,an,al]=t==='q'?Q:+s.dataset.e?GE[s.dataset.e][t]:R[s.dataset.k][t],c=s.clientWidth/100;if(!c)return;let f=mx;
 e.style.width=an+'cqw';e.style.fontSize=f+'cqw';while(f>3&&(e.scrollWidth>an*c+1||e.offsetHeight>al*c)){f*=.94;e.style.fontSize=f+'cqw'}};
const fuentes=s=>document.fonts.load(`24px ${getComputedStyle($('.nom',s)).fontFamily.split(',')[0]}`).then(()=>ajustar(s)).catch(()=>{});
const brasas=c=>{if(QUIETO)return;const x=c.getContext('2d'),P=[];let vis=true;const io=new IntersectionObserver(e=>vis=e[0].isIntersecting);io.observe(c);const m=c.closest('.m');
 const paso=()=>{if(!c.isConnected){io.disconnect();return}requestAnimationFrame(paso);if(!vis||document.hidden)return;const w=c.clientWidth,h=c.clientHeight;if(c.width!==w||c.height!==h){c.width=w;c.height=h}x.clearRect(0,0,w,h);
  if(P.length<34&&Math.random()<.5)P.push({x:(m?.45:.6)+Math.random()*.16,y:.8,v:.0022+Math.random()*.0034,d:Math.random()*6,l:1,r:.5+Math.random()*1.1});
  for(let i=P.length;i--;){const p=P[i];p.y-=p.v;p.d+=.05;p.x+=Math.sin(p.d)*.0009;p.l-=.0062;if(p.l<=0){P.splice(i,1);continue}x.fillStyle=`rgba(255,${120+p.l*110|0},${40+p.l*60|0},${p.l})`;x.beginPath();x.arc(p.x*w,p.y*h,p.r*Math.max(1,w/600)*(m?1.5:1),0,7);x.fill()}};paso()};
const montar=(v,t,entra)=>{const vieja=$('.s',v);v.insertAdjacentHTML('beforeend',tapa(t));const s=v.lastElementChild;if(entra&&!QUIETO)s.classList.add('en');ajustar(s);fuentes(s);
 if(vieja){vieja.inert=true;setTimeout(()=>vieja.remove(),entra&&!QUIETO?850:0)}const c=$('canvas',s);if(c)brasas(c);if(v.dataset.mudo!==undefined)s.inert=true};
/* página completa */
const hora=x=>x===24?'0 h':x+' h',DD=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
const pagina=t=>{const r=dat(),n=esc(nom()),ah=new Date(window.__hoy||Date.now()),hd=ah.getDay(),hh=ah.getHours()+ah.getMinutes()/60,hoy=r.h[hd],ab=hoy&&hh>=hoy[0]&&hh<hoy[1],sin=E.k==='otro';
 return `<div class="pg ${t} r-${E.k} e${E.e+1}" style="${est()}"><div class="cub" data-s="cub">${tapa(t,1)}</div>
<section class="p-serv" data-s="serv"><h3>${r.st}</h3><ul>${r.sv.map(([a,b])=>`<li><b>${a}</b><span>${b}</span>${r.pr?'<i>tu precio</i>':''}</li>`).join('')}</ul></section>
<section class="p-sob${sin?' sf':''}" data-s="sobre">${sin?`<div class="fp"><b>${inic(nom())}</b></div>`:`<div class="fp" style="background-image:url('${foto(`media/${E.k}-2.webp`)}')"></div>`}<div class="p-t"><h3>${r.qt}</h3><p>${r.q}</p></div></section>
<section class="p-res" data-s="res"><h3>Lo que dicen los clientes</h3><div class="rr">${[92,70,84].map(w=>`<div class="re"><u></u><u></u><u style="width:${w-20}%"></u><b>Nombre del cliente</b></div>`).join('')}</div><p class="nt">Acá van tus reseñas de Google, las reales, con nombre y fecha.</p></section>
<section class="p-lug" data-s="lugar"><div><h3>Horarios</h3><p class="ab${ab?' si':''}">${ab?`Abierto ahora, hasta las ${hora(hoy[1])}`:'Cerrado en este momento'}</p><dl>${[1,2,3,4,5,6,0].map(i=>`<div${i===hd?' class="hoy"':''}><dt>${DD[i]}</dt><dd>${r.h[i]?`${hora(r.h[i][0])} a ${hora(r.h[i][1])}`:'Cerrado'}</dd></div>`).join('')}</dl><p class="nt">Horario de ejemplo. Se cambia por el tuyo.</p></div>
 <div class="mp" role="img" aria-label="Mapa de ejemplo con la ubicación del negocio"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g class="ca1"><path d="M-10 70 410 30M-10 160 410 120M-10 250 410 210M60-10 90 310M170-10 200 310M290-10 320 310"/></g><g class="ca2"><path d="M-10 290 230 150 410-20"/></g></svg><span class="pin"><b>${n}</b></span></div></section>
<section class="p-fin" data-s="fin"><h3>${r.fin}</h3><button type="button" class="ok">Escribir por WhatsApp</button></section>
<div class="p-pie"><span>${n}</span><span>Muestra de diseño de InnovaSmart. Los textos y los datos son de ejemplo.</span></div></div>`};
/* así le llega el pedido al dueño */
const aviso=(caja,txt)=>{$('.avi',caja)?.remove();caja.insertAdjacentHTML('beforeend',`<div class="avi" role="status"><i aria-hidden="true"></i><div><b>Así te llega a tu WhatsApp</b><p>${esc(txt)}</p></div></div>`);const a=caja.lastElementChild;clearTimeout(caja.__t);caja.__t=setTimeout(()=>a.remove(),5200)};
const tocar=(e,caja)=>{const b=e.target.closest('button');if(!b)return false;const s=b.closest('.s')||b.closest('.pg');if(!s)return false;
 if(b.dataset.n){const o=$('.cu b',s);o.textContent=Math.min(12,Math.max(1,+o.textContent+ +b.dataset.n));return true}
 if(b.classList.contains('ok')){const w=b.closest('.wi'),v=w?$$('.op button[aria-pressed=true]',w).map(x=>x.textContent):[];aviso(caja,v.length?R[E.k].ms(v,$('.cu b',w)?.textContent):s.classList.contains('q')?R[E.k].ms(ini(),4):`Hola, vi la página de ${nom()} y quiero hacer una consulta.`);return true}
 const g=b.closest('.op');if(!g)return false;$$('button',g).forEach(x=>x.setAttribute('aria-pressed',x===b));const cl=$('.cl',s);if(cl&&CLASES[b.textContent])cl.textContent=CLASES[b.textContent];return true};
const ini=()=>[...R[E.k].w.matchAll(/aria-pressed="true">([^<]+)/g)].map(x=>x[1]);
/* medición: nunca se manda el nombre del negocio ni la foto */
const dicho=new Set();let recibida=false;
const med=(ev,p={},una=true)=>{if(una&&dicho.has(ev))return;dicho.add(ev);const d={content_name:'paginas-web',content_category:R[E.k].b,...p};(window.__ev=window.__ev||[]).push([ev,d]);if(window.fbq)fbq(['CustomizeProduct','Contact'].includes(ev)?'track':'trackCustom',ev,d)};
const armo=como=>{if(!recibida||como!=='nombre'||E.n!==recibida)med('CustomizeProduct',{como})};
/* link: todo va después del numeral, así no llega a ningún servidor */
const enlace=()=>`${BASE}#m=${E.k}~${E.e}~${E.c.replace('#','')}~${encodeURIComponent(E.n)}${E.k==='otro'&&E.o?'~'+encodeURIComponent(E.o):''}`;
const leer=h=>{const m=/^#m=(.+)$/.exec(h||'');if(!m)return false;const p=m[1].split('~'),d=x=>{try{return decodeURIComponent(x||'')}catch{return''}};if(!Object.hasOwn(R,p[0]))return false;E.k=p[0];E.e=[0,1,2].includes(+p[1])?+p[1]:0;E.c=hexOk('#'+p[2])?'#'+p[2]:'';E.n=d(p[3]).slice(0,26);E.o=d(p[4]).slice(0,40);return true};
const PR=$('.promo'),PROMO=!!PR&&+PR.dataset.libres>0&&(window.__hoy||Date.now())<Date.parse(PR.dataset.fin);
const hecha=()=>!!(E.n||E.foto||E.logo||E.c||E.e||(E.k==='otro'&&E.o));
const colNom=()=>{if(!E.c)return'con sus colores originales';const c=COL.find(x=>x[1]===E.c);return c?`en ${min(c[0])}`:E.c===E.lc?'con el color de mi logo':`en el color ${E.c}`};
const msg=()=>!hecha()?`Hola Matías, vi la muestra de ${R[E.k].b.toLowerCase()}. Quiero una página para ${R[E.k].u}.`:['Hola Matías, armé la muestra de mi página y la quiero.',E.n&&`Negocio: ${E.n}`,`Rubro: ${rub()}`,`Estilo: ${EST[E.e][0]}, ${colNom()}`,`Mi muestra: ${enlace()}`,(E.logo||E.foto)&&`Tengo ${[E.logo&&'mi logo',E.foto&&'mi foto'].filter(Boolean).join(' y ')} para pasarte.`,PROMO&&`Me interesa el lanzamiento de ${PR.dataset.precio}.`].filter(Boolean).join('\n');
/* botón final de la muestra: pide la portada, no la compra */
const msgPortada=()=>[E.n?`Hola Matías, armé la muestra de ${E.n} en tu página. Quiero ver la portada antes de decidir.`:'Hola Matías, armé una muestra en tu página. Quiero ver la portada de mi negocio antes de decidir.',`Rubro: ${rub()}`,(E.logo||E.foto)&&`Tengo ${[E.logo&&'mi logo',E.foto&&'mi foto'].filter(Boolean).join(' y ')} para pasarte.`,`Mi muestra: ${enlace()}`].filter(Boolean).join('\n');
const guardar=()=>{try{localStorage.setItem('is-muestra',JSON.stringify([E.k,E.e,E.c,E.n,E.o]))}catch{}};
/* logo y foto: se achican acá mismo y no salen del aparato */
const achicar=async(f,mx,tipo)=>{const b=await createImageBitmap(f),r=Math.min(1,mx/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.max(1,b.width*r);c.height=Math.max(1,b.height*r);c.getContext('2d').drawImage(b,0,0,c.width,c.height);const o=await new Promise(z=>c.toBlob(z,tipo,.86));return[URL.createObjectURL(o),c]};
const dominante=c=>{const p=document.createElement('canvas');p.width=p.height=40;const x=p.getContext('2d');x.drawImage(c,0,0,40,40);const d=x.getImageData(0,0,40,40).data,H={};for(let i=0;i<d.length;i+=4){if(d[i+3]<160)continue;const a=[d[i],d[i+1],d[i+2]],M=Math.max(...a),m=Math.min(...a),s=M?(M-m)/M:0;if(s<.28||M<50)continue;const k=a.map(v=>v>>5).join();(H[k]=H[k]||[0,0,0,0]);H[k][0]+=s;a.forEach((v,j)=>H[k][j+1]+=v*s)}const g=Object.values(H).sort((a,b)=>b[0]-a[0])[0];return g?'#'+[1,2,3].map(j=>Math.round(g[j]/g[0]).toString(16).padStart(2,'0')).join(''):''};
window.MU={$,$$,E,R,EST,COL,QUIETO,wa,esc,nom,rub,slug,tapa,ajustar,fuentes,montar,pagina,brasas,aviso,tocar,med,armo,enlace,leer,msg,msgPortada,guardar,achicar,dominante,hexOk,sobre,hecha,PR,PROMO,recibio:v=>recibida=v};
})();
(()=>{
const {$,$$,E,R,EST,COL,QUIETO,wa,esc,nom,rub,slug,ajustar,montar,pagina,brasas,fuentes,aviso,tocar,med,armo,enlace,leer,msg,msgPortada,guardar,achicar,dominante,hexOk,sobre,PR,PROMO,recibio}=MU;
$$('[data-promo]').forEach(e=>{if(PROMO)e.hidden=false;else e.remove()});if(PROMO)$('.prec').classList.add('pa');
const chico=matchMedia('(max-width:899px)'),vd=$('#vd'),vm=$('#vm'),vq=$('#vq'),ca=$('#ca'),cb=$('#cb');
const suave=QUIETO?'auto':'smooth';
/* si llegó con el link de una muestra, esa es la que ve */
let guardada=null;try{guardada=JSON.parse(localStorage.getItem('is-muestra')||'null')}catch{}
const llego=leer(window.__m||location.hash);
if(!llego&&Array.isArray(guardada)&&Object.hasOwn(R,guardada[0])&&guardada[3]){E.k=guardada[0];E.e=[0,1,2].includes(guardada[1])?guardada[1]:0;E.c=hexOk(guardada[2])?guardada[2]:'';E.n=String(guardada[3]).slice(0,26);E.o=String(guardada[4]||'').slice(0,40)}
if(llego)recibio(E.n);
/* controles: los mismos en la portada y en la pantalla completa */
const chips=Object.entries(R).map(([k,r])=>`<button type="button" data-k="${k}">${r.b}</button>`).join('');
$$('.rubros').forEach(g=>g.innerHTML=chips);$('#rubros2 [data-k=otro]').remove();$$('.rubros.cor').forEach(g=>g.insertAdjacentHTML('beforeend','<button type="button" class="mas">Más rubros</button>'));
$('#estilos').innerHTML=EST.map(([a,b],i)=>`<button type="button" data-e="${i}"><i class="mi mi${i+1}" aria-hidden="true"><u></u><u></u></i><b>${a}</b><small>${b}</small></button>`).join('');
const pintarCol=()=>{$('#colores').innerHTML=[...COL,...(E.lc?[['De tu logo',E.lc]]:[])].map(([n,c])=>`<button type="button" data-c="${c}" title="${n}" aria-label="${n}" aria-pressed="${c===E.c}"${c?` style="--x:${c}"`:' class="or"'}></button>`).join('')+`<label class="cua" title="Elegir otro color"><input type="color" id="colo" value="${E.c||'#ff6b1a'}" aria-label="Elegir otro color"></label>`};
const plantilla=t=>`<div class="pla ${t}"><div class="b1"><b>${esc(nom())}</b><span>Inicio&nbsp;&nbsp; Nosotros&nbsp;&nbsp; Servicios&nbsp;&nbsp; Contacto</span></div><div class="b2"><b>Bienvenidos a nuestra página web</b><em>Leer más</em></div><div class="b3">${['Calidad','Experiencia','Compromiso'].map(x=>`<div><i></i><b>${x}</b>Somos una empresa líder en el rubro.</div>`).join('')}</div></div>`;
const comparar=()=>{const t=chico.matches?'m':'d';ca.innerHTML=plantilla(t);cb.innerHTML='';montar(cb,t,false)};
/* portada: en el celular una tarjeta grande, en la computadora la notebook y el teléfono */
let heroV=true,cmpV=false,cmpViejo=true;
const portada=entra=>{if(chico.matches){vd.innerHTML='';vm.innerHTML='';montar(vq,'q',entra)}else{vq.innerHTML='';montar(vd,'d',entra);montar(vm,'m',entra)}cmpViejo=true;if(cmpV){comparar();cmpViejo=false}};
const textos=()=>{const n=E.n,q=wa(msg());$$('.dir-m').forEach(x=>x.textContent=slug(nom())+'.com.ar');
 $('#abrir').textContent=n?`Ver la página de ${n}`:'Ver la página completa';$('#v-tit').textContent=n?`Muestra de ${n}`:'Tu página de muestra';
 $$('.quiero').forEach(a=>a.href=wa(msgPortada()));$('#flot').href=q;const pb=$('#pr-bt');if(pb)pb.href=E.n||E.e||E.c?q:wa(`Hola Matías, quiero uno de los lugares del lanzamiento: web premium con ficha de Google a ${PR.dataset.precio}.`)};
const marcar=()=>{$$('.rubros [data-k]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===E.k));$$('#estilos button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.e===E.e));$$('#colores button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===E.c));$$('.cotro').forEach(x=>x.hidden=E.k!=='otro');$$('.nombre').forEach(x=>{if(x.value.trim()!==E.n&&x!==document.activeElement)x.value=E.n});$$('.otro').forEach(x=>{if(x.value.trim()!==E.o&&x!==document.activeElement)x.value=E.o})};
const abierto=()=>!ver.hidden;
const todo=(entra=true)=>{if(abierto())lienzo();else portada(entra);marcar();textos();guardar();armar()};
let solo=!QUIETO&&!llego&&!E.n;const parar=()=>{solo=false};
$$('.rubros').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.classList.contains('mas')){g.classList.add('ab');b.remove();return}parar();if(b.dataset.k!==E.k){E.k=b.dataset.k;todo()}if(chico.matches)b.scrollIntoView({block:'nearest',inline:'center',behavior:suave});if(E.k==='otro')$('.otro',g.parentElement)?.focus()}));
/* escribir cambia los textos al instante, sin rearmar la foto */
let tn;const escribir=()=>{$$('.s .lo:not(.lg),.s .nom').forEach(x=>x.textContent=nom());$$('.vista>.s,.cub>.s').forEach(ajustar);const p=$('.pla .b1 b');if(p)p.textContent=nom();textos();armar();clearTimeout(tn);tn=setTimeout(()=>{if(E.n.length>1)armo('nombre');guardar();marcar();if(abierto()||E.k==='otro'){const y=roll.scrollTop;abierto()?lienzo(y):portada(false)}},900)};
$$('.nombre').forEach(i=>{i.addEventListener('input',()=>{parar();E.n=i.value.trim().replace(/\s+/g,' ');escribir()});i.addEventListener('focus',parar);i.addEventListener('keydown',e=>{if(e.key==='Enter')i.blur()})});
$$('.otro').forEach(i=>i.addEventListener('input',()=>{E.o=i.value.trim().replace(/\s+/g,' ');E.o=E.o.charAt(0).toUpperCase()+E.o.slice(1);$$('.s .bj').forEach(x=>x.textContent=E.o?`${E.o}. Escribinos y te contestamos.`:R.otro.bj);textos();guardar()}));
$$('.vista').forEach(v=>v.addEventListener('click',e=>{if(v===ca||v===cb)return;if(tocar(e,v)){parar();return}if(v===vq||v===vm||v===vd)abrir()}));
/* recorre los rubros solo mientras nadie toca nada */
const K=Object.keys(R).filter(k=>k!=='otro');new IntersectionObserver(e=>heroV=e[0].isIntersecting).observe($('#escena'));
setInterval(()=>{if(solo&&heroV&&!document.hidden&&!window.__quieto&&!abierto()){E.k=K[(K.indexOf(E.k)+1)%K.length];portada(true);marcar();textos()}},5200);

/* pantalla completa */
const ver=$('#ver'),roll=$('#roll'),marco=$('#marco');let antes=null,mio=false;
const lienzo=y=>{const t=chico.matches?'m':E.m,b=y??roll.scrollTop;marco.className='marco '+t;roll.innerHTML=pagina(t);const s=$('.cub>.s',roll);ajustar(s);fuentes(s);const c=$('canvas',s);if(c)brasas(c);roll.scrollTop=b};
const abrir=(como='toque')=>{if(abierto())return;parar();antes=document.activeElement;ver.hidden=false;document.documentElement.classList.add('fija');$$('body>.plazo,body>header,body>main,body>footer,body>.flot').forEach(x=>x.inert=true);pintarCol();marcar();grupo(chico.matches?(E.n?'':'nombre'):'');lienzo(0);$('#v-x').focus({preventScroll:true});
 if(como==='link')med('MuestraRecibida');else{med('MuestraCompleta');armo('completa');try{history.pushState({ver:1},'');mio=true}catch{}}};
const cerrar=()=>{if(!abierto())return;ver.hidden=true;document.documentElement.classList.remove('fija');$$('[inert]').forEach(x=>{if(x.matches('.plazo,header,main,footer,.flot'))x.inert=false});roll.innerHTML='';$('.avi',marco)?.remove();portada(false);marcar();textos();(antes&&antes!==document.body?antes:$('#abrir')).focus({preventScroll:true})};
const salir=()=>{if(mio){mio=false;history.back()}else cerrar()};
addEventListener('popstate',()=>{mio=false;cerrar()});
$('#abrir').addEventListener('click',()=>abrir());$('#v-x').addEventListener('click',salir);
addEventListener('keydown',e=>{if(!abierto())return;if(e.key==='Escape')salir();if(e.key==='Tab'){const f=$$('button,a[href],input',ver).filter(x=>x.offsetParent&&!x.disabled),a=f[0],z=f.at(-1);if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
roll.addEventListener('click',e=>{const h=e.target.closest('.na[aria-expanded]');if(h){const v=h.getAttribute('aria-expanded')!=='true';h.setAttribute('aria-expanded',v);h.nextElementSibling.classList.toggle('ab',v);return}
 const i=e.target.closest('[data-ir]');if(i){$('.men',roll)?.classList.remove('ab');$('.na[aria-expanded]',roll)?.setAttribute('aria-expanded',false);const d=$(`[data-s=${i.dataset.ir}]`,roll);roll.scrollTo({top:d.offsetTop,behavior:suave});return}tocar(e,marco)});
/* en el celular se abre un control por vez, arriba del pulgar */
const grupo=g=>{$$('#v-tabs button').forEach(b=>b.setAttribute('aria-expanded',b.dataset.g===g));$$('.gr').forEach(x=>x.classList.toggle('on',x.dataset.g===g));$('#v-con').classList.toggle('ab',!!g)};
$('#v-tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;grupo(b.getAttribute('aria-expanded')==='true'?'':b.dataset.g);if(b.dataset.g==='rubro')$('#v-con .rubros [aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'center'})});
$('#estilos').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;E.e=+b.dataset.e;roll.scrollTop=0;todo();armo('estilo')});
const color=c=>{E.c=c;todo();armo('color')};
$('#colores').addEventListener('click',e=>{const b=e.target.closest('button');if(b)color(b.dataset.c)});$('#colores').addEventListener('change',e=>{if(e.target.id==='colo')color(e.target.value)});
$('#v-dev').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;E.m=b.dataset.d;$$('#v-dev button').forEach(x=>x.setAttribute('aria-pressed',x===b));roll.scrollTop=0;lienzo(0)});
const error=t=>{$('#f-err').textContent=t};
const subir=(id,que)=>$(id).addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;error('');try{const[u,c]=await achicar(f,que==='foto'?1600:500,que==='foto'?'image/jpeg':'image/png');if(E[que])URL.revokeObjectURL(E[que]);E[que]=u;if(que==='logo'){E.lc=dominante(c);if(E.lc)E.c=E.lc;pintarCol()}roll.scrollTop=0;todo();quitar();armo(que)}catch{error('No pude abrir esa imagen. Probá con un JPG o un PNG.')}});
const quitar=()=>{$('#q-foto').hidden=!E.foto;$('#q-logo').hidden=!E.logo;$('#l-foto').textContent=E.foto?'Cambiar la foto':'Poner mi foto';$('#l-logo').textContent=E.logo?'Cambiar el logo':'Poner mi logo'};
subir('#i-foto','foto');subir('#i-logo','logo');
['foto','logo'].forEach(q=>$('#q-'+q).addEventListener('click',()=>{URL.revokeObjectURL(E[q]);E[q]='';if(q==='logo'){if(E.c===E.lc)E.c='';E.lc='';pintarCol()}todo();quitar()}));
/* compartir */
$('#v-comp').addEventListener('click',async()=>{const u=enlace(),b=$('#v-comp'),d={title:'Muestra de '+nom(),text:`Mirá cómo quedaría la página de ${nom()}`,url:u};
 if(navigator.share&&chico.matches){try{await navigator.share(d);med('MuestraCompartida');return}catch(x){if(x.name==='AbortError')return}}
 try{await navigator.clipboard.writeText(u)}catch{const t=document.createElement('textarea');t.value=u;ver.append(t);t.select();document.execCommand('copy');t.remove()}
 med('MuestraCompartida');b.textContent='Link copiado';clearTimeout(b.t);b.t=setTimeout(()=>b.textContent='Compartir',2400)});
new ResizeObserver(()=>$$('.vista>.s').forEach(ajustar)).observe($('#escena'));new ResizeObserver(()=>{const s=$('.cub>.s',roll);if(s)ajustar(s)}).observe(roll);
chico.addEventListener('change',()=>{portada(false);comparar();if(abierto()){grupo('');lienzo(0)}});
new IntersectionObserver(e=>{cmpV=e[0].isIntersecting;if(cmpV&&cmpViejo){comparar();cmpViejo=false}},{rootMargin:'300px'}).observe($('#cmp'));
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
 const md=n.some(x=>x[1]),m=['Hola Matías, quiero una página web'+(E.n?` para ${E.n}`:' para mi negocio')+'.',r&&`Rubro: ${r}.`,n.length&&`Necesito ${unir(n.map(x=>x[2]))}.`,t.length?`Ya tengo ${unir(t)}.`:'Arranco de cero.',PROMO&&!md&&`Me interesa el lanzamiento de ${PR.dataset.precio}.`,MU.hecha()&&`Mi muestra: ${enlace()}`].filter(Boolean).join('\n');
 $('#globo').textContent=m;$('#enviar').href=wa(m);$('#cual').innerHTML=md?'Con lo que marcaste es un <b>proyecto a medida</b>. Te pasamos el presupuesto y la fecha por WhatsApp.':`Con lo que marcaste alcanza la <b>Web premium</b>${PROMO?`: ${PR.dataset.precio} de lanzamiento`:`, ${PRECIO}`}.`};
$('#armar').addEventListener('input',armar);armar();
/* enlaces, menú y barra */
$$('.wa').forEach(a=>{if(a.dataset.msg&&a.id!=='flot')a.href=wa(a.dataset.msg);a.target='_blank';a.rel='noopener';a.addEventListener('click',()=>med('Contact',{origen:a.dataset.o||'pagina',con_muestra:MU.hecha()?'si':'no'},false))});
const ham=$('#hamb'),men=$('#menu'),ab=v=>{ham.setAttribute('aria-expanded',v);ham.setAttribute('aria-label',v?'Cerrar el menú':'Abrir el menú');men.classList.toggle('ab',v);$('#cab').classList.toggle('f',v||scrollY>30)};
ham.addEventListener('click',()=>ab(ham.getAttribute('aria-expanded')!=='true'));men.addEventListener('click',e=>{if(e.target.closest('a'))ab(false)});addEventListener('keydown',e=>{if(e.key==='Escape'&&men.classList.contains('ab')){ab(false);ham.focus()}});
const al=()=>{const y=scrollY;$('#cab').classList.toggle('f',y>30||men.classList.contains('ab'));$('#flot').classList.toggle('vis',y>innerHeight*.9&&!finV)};let finV=false;new IntersectionObserver(e=>{finV=e.some(x=>x.isIntersecting);al()},{threshold:.1}).observe($('.fin'));addEventListener('scroll',al,{passive:true});al();
/* arranque */
portada(false);marcar();textos();quitar();if(llego)abrir('link');
})();
