/* Percorso del giorno da GPX: mappa con zoom, profilo altimetrico, fondo stimato, benzina, download.
   Dati: andalusia-gps.js, generato da scripts/build_andalusia.py */
const gpsOf=(k,n)=>typeof dayGps!=='undefined'&&dayGps[k]?dayGps[k][n]:null;
const CALC='#157f9e';
const merc=(a,z)=>{const s=256*2**z,r=a[0]*Math.PI/180;return[(a[1]+180)/360*s,(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*s]};
const kmDist=(a,b)=>{const r=Math.PI/180,p=(b[0]-a[0])*r,l=(b[1]-a[1])*r,h=Math.sin(p/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(l/2)**2;return 12742*Math.asin(Math.sqrt(h))};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function tiles(layer,w,h,z,ox,oy){
 const want=new Map();for(let x=Math.floor(ox/256);x<=Math.floor((ox+w)/256);x++)for(let y=Math.floor(oy/256);y<=Math.floor((oy+h)/256);y++)if(x>=0&&y>=0&&x<2**z&&y<2**z)want.set(z+'/'+x+'/'+y,[x*256-ox,y*256-oy]);
 [...layer.children].forEach(i=>{if(!want.has(i.dataset.k))i.remove()});
 const have=new Map([...layer.children].map(i=>[i.dataset.k,i]));
 want.forEach((p,k)=>{let i=have.get(k);if(!i){i=new Image();i.alt='';i.draggable=false;i.dataset.k=k;i.src='https://tile.openstreetmap.org/'+k+'.png';i.onerror=()=>i.style.visibility='hidden';layer.append(i)}i.style.left=p[0]+'px';i.style.top=p[1]+'px'});
}
function stroke(ctx,pts,pr,color,width,dash){ctx.beginPath();pts.forEach((p,i)=>{const a=pr(p);i?ctx.lineTo(...a):ctx.moveTo(...a)});ctx.lineWidth=width;ctx.lineJoin=ctx.lineCap='round';ctx.setLineDash(dash||[]);ctx.strokeStyle=color;ctx.stroke();ctx.setLineDash([])}
/* mappa grande: trascina, +/−, tocco */
function dayMap(el,g,accent,ends){
 const layer=el.querySelector('.tilelayer'),cv=el.querySelector('canvas'),ctx=cv.getContext('2d');
 const all=g.parts.flatMap(p=>p.pts),lat=all.map(p=>p[0]),lon=all.map(p=>p[1]),lo=[Math.min(...lat),Math.min(...lon)],hi=[Math.max(...lat),Math.max(...lon)];
 let z=9,c=null,mark=null;
 const fit=()=>{const w=el.clientWidth,h=el.clientHeight;for(z=14;z>5;z--){const a=merc(lo,z),b=merc(hi,z);if(b[0]-a[0]<w-56&&a[1]-b[1]<h-70)break}const a=merc(lo,z),b=merc(hi,z);c=[(a[0]+b[0])/2/2**z,(a[1]+b[1])/2/2**z]};
 const draw=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;if(!c)fit();const ox=c[0]*2**z-w/2,oy=c[1]*2**z-h/2,pr=p=>{const m=merc(p,z);return[m[0]-ox,m[1]-oy]};
  tiles(layer,w,h,z,Math.round(ox),Math.round(oy));const s=Math.min(devicePixelRatio||1,2);if(cv.width!==w*s||cv.height!==h*s){cv.width=w*s;cv.height=h*s}ctx.setTransform(s,0,0,s,0,0);ctx.clearRect(0,0,w,h);
  g.parts.forEach(p=>stroke(ctx,p.pts,pr,'#ffffffd9',7));g.parts.forEach(p=>p.kind==='gpx'?stroke(ctx,p.pts,pr,accent,3.6):stroke(ctx,p.pts,pr,CALC,3.6,[7,6]));
  g.fuel.forEach(f=>{const[x,y]=pr([f.lat,f.lon]);ctx.beginPath();ctx.arc(x,y,8,0,7);ctx.fillStyle='#172d29';ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#fff';ctx.font='bold 10px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('B',x,y+.5)});
  const loop=kmDist(all[0],all.at(-1))<3;[[all[0],loop?'P/A':'P'],...(loop?[]:[[all.at(-1),'A']])].forEach(([p,t])=>{const[x,y]=pr(p);ctx.beginPath();ctx.arc(x,y,12,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle=accent;ctx.lineWidth=3;ctx.stroke();ctx.fillStyle='#172d29';ctx.font='bold '+(loop?8:11)+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t,x,y+.5)});
  if(mark){const[x,y]=pr(mark);ctx.beginPath();ctx.arc(x,y,7,0,7);ctx.fillStyle=accent;ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.stroke()}};
 const zoom=(d,x,y)=>{const n=Math.max(6,Math.min(16,z+d));if(n===z)return;const w=el.clientWidth,h=el.clientHeight,dx=(x??w/2)-w/2,dy=(y??h/2)-h/2;c=[c[0]+dx/2**z-dx/2**n,c[1]+dy/2**z-dy/2**n];z=n;draw()};
 el.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>{b.dataset.zoom==='reset'?(fit(),draw()):zoom(+b.dataset.zoom)});
 /* col mouse un dito/tasto trascina; su touch servono due dita, così la pagina scorre */
 const pt=new Map();let pinch=0;const stage=el.querySelector('.stage');
 stage.onpointerdown=e=>{pt.set(e.pointerId,[e.clientX,e.clientY]);if(e.pointerType==='mouse'||pt.size>1)stage.setPointerCapture(e.pointerId);pinch=0};
 stage.onpointermove=e=>{const o=pt.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY];
  if(e.pointerType==='mouse'){c=[c[0]-(n[0]-o[0])/2**z,c[1]-(n[1]-o[1])/2**z];pt.set(e.pointerId,n);draw();return}
  if(pt.size===2){const[q]=[...pt].filter(a=>a[0]!==e.pointerId).map(a=>a[1]);const d0=Math.hypot(o[0]-q[0],o[1]-q[1]),d1=Math.hypot(n[0]-q[0],n[1]-q[1]);c=[c[0]-(n[0]-o[0])/2/2**z,c[1]-(n[1]-o[1])/2/2**z];pinch+=Math.log2(d1/d0);pt.set(e.pointerId,n);const r=el.getBoundingClientRect(),mx=(n[0]+q[0])/2-r.left,my=(n[1]+q[1])/2-r.top;if(pinch>.6){pinch=0;zoom(1,mx,my)}else if(pinch<-.6){pinch=0;zoom(-1,mx,my)}else draw()}};
 stage.onpointerup=stage.onpointercancel=e=>pt.delete(e.pointerId);
 stage.ondblclick=e=>{const r=el.getBoundingClientRect();zoom(1,e.clientX-r.left,e.clientY-r.top)};
 draw();const ob=new ResizeObserver(()=>el.isConnected?draw():ob.disconnect());ob.observe(el);
 const cum=[0];for(let i=1;i<all.length;i++)cum.push(cum[i-1]+kmDist(all[i-1],all[i]));
 return f=>{if(f==null)mark=null;else{const t=f*cum.at(-1);let i=cum.findIndex(v=>v>=t);mark=all[Math.max(0,i)]}draw()};
}
/* profilo altimetrico: una sola serie, cursore collegato alla mappa */
function profile(el,g,accent,onMove){
 const draw=()=>{const W=Math.max(300,el.clientWidth),H=190,L=46,R=12,T=16,B=26,e=g.profile,n=e.length-1,top=Math.ceil((Math.max(...e)+60)/500)*500,x=i=>L+(W-L-R)*i/n,y=v=>T+(H-T-B)*(1-v/top),step=top>1500?500:250;
  let s='';for(let v=0;v<=top;v+=step)s+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="#dce4dc"/><text x="'+(L-7)+'" y="'+(y(v)+4)+'" text-anchor="end">'+v.toLocaleString('it-IT',{useGrouping:'always'})+'</text>';
  const ks=g.km>150?50:25;for(let k=0;k<=g.km;k+=ks)s+='<text x="'+x(k/g.km*n)+'" y="'+(H-7)+'" text-anchor="'+(k?'middle':'start')+'">'+k+(k?'':' km')+'</text>';
  const d=e.map((v,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1)).join('');
  s+='<path d="'+d+'L'+x(n)+' '+y(0)+'L'+x(0)+' '+y(0)+'Z" fill="'+accent+'" opacity=".14"/><path d="'+d+'" fill="none" stroke="'+accent+'" stroke-width="2" stroke-linejoin="round"/>';
  if(g.max>1500)s+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y(1500)+'" y2="'+y(1500)+'" stroke="#60716a" stroke-dasharray="4 4"/>';
  el.innerHTML='<svg width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Profilo altimetrico: '+g.km+' km, da '+g.min+' a '+g.max+' metri">'+s+'<g class="cur" style="display:none"><line y1="'+T+'" y2="'+(H-B)+'" stroke="#172d29"/><circle r="5" fill="'+accent+'" stroke="#fff" stroke-width="2"/></g></svg><div class="tip" hidden></div>';
  const svg=el.firstChild,cur=svg.querySelector('.cur'),tip=el.lastChild;
  const move=ev=>{const r=svg.getBoundingClientRect(),i=Math.max(0,Math.min(n,Math.round((ev.clientX-r.left-L)/(W-L-R)*n)));cur.style.display='';cur.firstChild.setAttribute('x1',x(i));cur.firstChild.setAttribute('x2',x(i));cur.lastChild.setAttribute('cx',x(i));cur.lastChild.setAttribute('cy',y(e[i]));tip.hidden=false;tip.textContent='km '+Math.round(g.km*i/n)+' · '+e[i].toLocaleString('it-IT',{useGrouping:'always'})+' m';tip.style.left=Math.max(0,Math.min(W-tip.offsetWidth,x(i)-tip.offsetWidth/2))+'px';onMove(i/n)};
  svg.onpointermove=svg.onpointerdown=move;svg.onpointerleave=()=>{cur.style.display='none';tip.hidden=true;onMove(null)}};
 let w=el.clientWidth;draw();const ob=new ResizeObserver(()=>{if(!el.isConnected)return ob.disconnect();if(el.clientWidth!==w){w=el.clientWidth;draw()}});ob.observe(el);
}
const surfBar=(s,a)=>{const it=[['sterrato','Sterrato',a],['asfalto','Asfalto',CALC],['incerto','Non classificato','#c9d1ca']];return '<div class="surf" role="img" aria-label="'+it.map(i=>i[1]+' '+s[i[0]]+'%').join(', ')+'">'+it.filter(i=>s[i[0]]>0).map(i=>'<i style="flex:'+s[i[0]]+';background:'+i[2]+'"></i>').join('')+'</div><div class="surf-key">'+it.map(i=>'<span><i style="background:'+i[2]+'"></i>'+i[1]+' <strong>'+s[i[0]]+'%</strong></span>').join('')+'</div>'};
const FLAG={private:'privato',no:'vietato',forestry:'solo forestale',agricultural:'solo agricolo',permit:'con permesso',delivery:'solo consegne',customers:'solo clienti'};
function flagText(f){const o={};Object.entries(f).forEach(([k,v])=>{const[a,b]=k.split('=');const t=a==='highway'?'pedonale o ciclabile':(FLAG[b]||b);o[t]=(o[t]||0)+v});return Object.entries(o).map(([t,v])=>'<strong>'+(v<1?'meno di 1':Math.round(v))+' km</strong> '+t).join(', ')}
function routeBody(g,t){
 const seg=g.parts.some(p=>p.kind==='calc');
 return '<div class="geo-map route-map"><div class="tilelayer"></div><canvas class="overlay"></canvas><div class="stage" title="Trascina per spostare, doppio clic per ingrandire"></div><div class="map-controls"><button type="button" data-zoom="1" aria-label="Ingrandisci">+</button><button type="button" data-zoom="-1" aria-label="Riduci">−</button><button type="button" data-zoom="reset">Tutto</button></div><div class="map-note">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> '+(t.calc&&!(t.calc==='parte'&&g.parts.some(p=>p.kind==='gpx'))?'':'· GPX Wikiloc')+'</div></div>'
 +'<div class="legend">'+(g.parts.some(p=>p.kind==='gpx')?'<span><i class="solid" style="border-color:'+t.accent+'"></i> '+(t.ridden||'Traccia Wikiloc')+'</span>':'')+(seg?'<span><i class="solid calc"></i> Tratto calcolato, non percorso ('+g.calcKm+' km)</span>':'')+'<span><i class="fuel-dot">B</i> Benzina</span></div>'
 +'<div class="route-inner"><div class="route-facts"><div><strong>'+g.km+' km</strong><span>lunghezza</span></div><div><strong>+'+g.up.toLocaleString('it-IT',{useGrouping:'always'})+' m</strong><span>salita</span></div><div><strong>'+g.max.toLocaleString('it-IT',{useGrouping:'always'})+' m</strong><span>quota massima</span></div><div><strong>'+(t.calc?(g.asfKm<1?'meno di 1':g.asfKm):(g.hi||0))+' km</strong><span>'+(t.calc?'asfalto stimato':'sopra 1.500 m')+'</span></div></div>'
 +'<h3>Altimetria</h3><div class="profile"></div>'+(g.max>1500?'<p class="local-note">Linea tratteggiata: 1.500 m, quota oltre la quale in dicembre può esserci neve o ghiaccio.</p>':'')
 +'<h3>Fondo stimato</h3>'+surfBar(g.surf,t.accent)+'<p class="local-note">Stima automatica da OpenStreetMap, non rilevata sul posto.</p>'
 +(Object.keys(g.flags).length?'<div class="access-note"><strong>Accessi da verificare.</strong> OpenStreetMap segnala '+flagText(g.flags)+'. Sono indicazioni della mappa: controllare i cartelli sul posto e usare la viabilità pubblica se il passaggio è chiuso.</div>':'')
 +(Object.keys(g.parks||{}).length?'<div class="access-note"><strong>Aree protette.</strong> '+(t.calc?'Il percorso passa in':'La traccia registrata passa in')+': '+Object.entries(g.parks).map(([n,k])=>esc(n)+' (circa '+k+' km)').join(', ')+'. Verificare prima quali piste sono aperte alle moto.</div>':'')
 +(g.jumps.length?'<p class="local-note">La registrazione ha '+(g.jumps.length===1?'un salto':g.jumps.length+' salti')+' GPS di oltre 1 km ('+g.jumps.map(j=>String(j).replace('.',',')).join(' e ')+' km): in quei punti la linea è retta.</p>':'')
 +'<div class="buttons"><a class="btn" href="'+g.gpx+'" download>Scarica GPX del giorno</a></div></div>';
}
function routePanel(k,t,d){const g=gpsOf(k,d.n);if(!g)return '';
 return '<section class="panel map-panel route-panel"><div class="map-header"><h2>Percorso del giorno</h2><p>'+(d.cut||'')+'</p></div>'+(g.alt||g.rec?'<div class="map-tabs"><button type="button" class="active" data-v="main">Percorso previsto</button>'+['alt','rec'].filter(v=>g[v]).map(v=>'<button type="button" data-v="'+v+'">'+g[v].name+'</button>').join('')+'</div>':'')+'<div id="routeBody"></div></section>'}
function bindRoute(k,t,d){const g=gpsOf(k,d.n),b=document.getElementById('routeBody');if(!g||!b)return;
 const note=v=>v==='alt'?d.altNote:v==='rec'?'Segue solo tracce già registrate su Wikiloc'+(g.rec.calcKm?', salvo '+g.rec.calcKm+' km calcolati per Granada':'')+'. Ha più asfalto: '+g.rec.surf.asfalto+'% contro '+g.main.surf.asfalto+'%.':'';
 const show=v=>{const r=g[v];b.innerHTML=(note(v)?'<p class="alt-note">'+note(v)+'</p>':'')+routeBody(r,t);const m=dayMap(b.querySelector('.route-map'),r,t.accent);profile(b.querySelector('.profile'),r,t.accent,m)};show('main');
 document.querySelectorAll('.route-panel [data-v]').forEach(x=>x.onclick=()=>{document.querySelectorAll('.route-panel [data-v]').forEach(y=>y.classList.toggle('active',y===x));show(x.dataset.v)});
}
const RANGE=161; /* 15 L, 7 L/100 km, riserva 25% */
function fuelStops(k,d){const g=gpsOf(k,d.n);if(!g||(!g.main.fuel.length&&!trips[k].calc))return '';if(!g.main.fuel.length)return '<div class="access-note"><strong>Nessun distributore sulla mappa in questa tappa ('+g.main.km+' km).</strong> L’ultimo del giorno prima è a '+g.main.fuelTail+' km dall’arrivo di ieri: '+esc(g.main.fuelLast)+'.</div>'+(d.fuelTip?'<p>'+d.fuelTip+'</p>':'');const m=g.main,big=Math.max(m.fuelGap,m.fuelFirst||0),carry=(m.fuelFirst||0)>=m.fuelGap&&m.fuelTail>5;
 const li=m.fuel.map(f=>'<li><a href="https://www.google.com/maps/search/?api=1&query='+f.lat+','+f.lon+'" target="_blank" rel="noopener noreferrer">km '+f.km+' · '+esc(f.name)+'</a><small>'+(f.off<.3?'sulla traccia':'a circa '+String(f.off).replace('.',',')+' km dalla traccia')+(f.hours?' · '+esc(f.hours):'')+'</small></li>').join('');
 return '<p>Tratto più lungo tra due distributori: <strong>circa '+big+' km</strong>'+(carry?', contando i '+m.fuelTail+' km fatti il giorno prima dopo '+esc(m.fuelLast):'')+'.</p>'+(big>=RANGE?'<div class="access-note"><strong>'+(big>RANGE+10?'Oltre l’':'Al limite dell’')+'autonomia prudente di '+RANGE+' km</strong> (15 L, 7 L/100 km, riserva 25%). Serve un pieno in più.</div>':'')+(d.fuelTip?'<p>'+d.fuelTip+'</p>':'')+(m.fuel.length>5?'<details class="fuel-all"><summary>'+m.fuel.length+' distributori lungo la tappa</summary><ul class="fuel-list">'+li+'</ul></details>':'<ul class="fuel-list">'+li+'</ul>')+'<p class="local-note">'+(trips[k].calc?'Distributori entro 2 km dal percorso segnati su OpenStreetMap (22/12/2026). Non è confermato che siano aperti o che abbiano Super: chiedere conferma prima di partire.':'Distributori con benzina 95 entro 2 km dalla traccia, dal registro ufficiale spagnolo (23/12/2026). Ricontrollare aperture e orari prima di partire. L = lunedì, D = domenica.')+'</p>'}
