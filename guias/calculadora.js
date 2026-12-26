(function(){
  var $=function(i){return document.getElementById(i);};
  if(!$('c-fob'))return;
  var usd=function(n){return 'USD '+n.toLocaleString('es-AR',{minimumFractionDigits:2,maximumFractionDigits:2});};
  var num=function(i){var v=parseFloat($(i).value);return isFinite(v)&&v>0?v:0;};
  function tope(b){return b<=10000?180:b<=100000?3000:b<=1000000?30000:150000;}
  function calc(){
    var uso=$('c-uso').value,fob=num('c-fob'),fle=num('c-fle'),u=num('c-uni')||1,ara=num('c-ara'),iv=parseFloat($('c-iva').value),gas=num('c-gas'),dol=num('c-dol');
    var cif=fob+fle,di,te,exc=Math.max(0,fob-400);
    if(uso==='uso'){di=exc*ara/100;te=exc*.03;}
    else{di=cif*ara/100;te=Math.min(cif*.03,tope(cif));}
    var base=cif+di+te,iva=base*iv/100,perc=uso==='uso'?0:base*(iv===21?.2:.1),gan=uso==='general'?base*.06:0;
    var imp=di+te+iva+perc+gan,tot=cif+imp+gas;
    $('r-uni').textContent=usd(tot/u)+' por unidad';
    $('r-tot').textContent='Total puesto: '+usd(tot)+(fob?' ('+(tot/fob).toLocaleString('es-AR',{maximumFractionDigits:2})+' veces la mercadería)':'')+(dol?'. En pesos: $'+Math.round(tot*dol).toLocaleString('es-AR')+', o $'+Math.round(tot/u*dol).toLocaleString('es-AR')+' cada una.':'.');
    var f=[['Mercadería, flete y seguro',cif],['Arancel',di],['Tasa de estadística',te],['IVA',iva]];
    if(perc)f.push(['Percepción de IVA',perc]);
    if(gan)f.push(['Percepción de Ganancias',gan]);
    f.push(['Gestión',gas]);
    var d=$('r-det');d.textContent='';
    f.forEach(function(x){var a=document.createElement('dt'),b=document.createElement('dd');a.textContent=x[0];b.textContent=usd(x[1]);d.appendChild(a);d.appendChild(b);});
    var av='';
    if(uso!=='general'&&fob>3000)av='Por courier el límite es USD 3.000 por envío. Con este monto va por despacho general.';
    else if(uso==='uso'&&u>3)av='En un pequeño envío podés traer hasta 3 unidades iguales y no puede ser para vender.';
    else if(fob&&tot/fob>3)av='El costo pasa de 3 veces la mercadería. Revisá el flete: suele ser la señal de que no conviene por avión.';
    $('r-av').textContent=av;
  }
  ['c-uso','c-fob','c-uni','c-fle','c-ara','c-iva','c-gas','c-dol'].forEach(function(i){$(i).addEventListener('input',calc);$(i).addEventListener('change',calc);});
  calc();
  /* mismo servicio de cotización que ya usa la portada; si no responde, se escribe a mano */
  fetch('https://dolarapi.com/v1/dolares/oficial').then(function(r){return r.json();}).then(function(j){if(j&&j.venta&&!$('c-dol').value){$('c-dol').value=j.venta;calc();}}).catch(function(){});
})();
