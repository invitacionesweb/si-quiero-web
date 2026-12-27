/* ============================================================
   CARPETAS DE IMÁGENES (igual que en la web anterior)
   modelos/<modelo>/portada.jpg  y  modelos/<modelo>/video.mp4
   modelos/<modelo>/ejemplos/1.jpg, 2.jpg, 3.jpg ...
   imprimibles/1.jpg, 2.jpg, 3.jpg ...
   fotos/<nombre>.jpg: fotos de fondo. Numerá sin saltear números.
   ============================================================ */
{
const $ = id => document.getElementById(id);
const TIENDA = 'https://si-quiero.com/productos/';
const MODELOS = [
  {id:'classic', n:'Classic', foto:'verde', d:'Se adapta a todo. La opción segura para cualquier estilo de boda.', demo:'https://camilayjuan.si-quiero.com.ar/', compra:TIENDA+'invitacion-web-clasic-green/'},
  {id:'relax', n:'Relax', foto:'brindis', d:'Ideal para una boda descontracturada.', demo:'https://demo-relax.si-quiero.com.ar/', compra:TIENDA+'invitacion-web-relax-green-black-17src/'},
  {id:'funny', n:'Funny', foto:'micro', d:'Relajada y divertida, para parejas que no se toman todo tan en serio.', demo:'https://demo-funny.si-quiero.com.ar/', compra:TIENDA+'invitacion-web-clasic-funny-vhtud/'},
  {id:'memories', n:'Memories', foto:'corazones', d:'Con fotos y elegante, para contar su historia con imágenes.', demo:'https://lucreymarto-memories.si-quiero.com.ar/', compra:TIENDA+'invitacion-web-memories-green-mscrg/'}
];
const PREGUNTAS = [
  ['¿Puedo ver cómo queda antes de comprar?','Sí. Cada modelo tiene un demo que podés abrir desde el celular y recorrer como si fueras un invitado.'],
  ['¿Cuánto tarda en estar lista?','Depende del modelo que elijas y de los turnos disponibles: trabajamos por agenda para dedicarle a cada invitación el tiempo que merece. Por eso te recomendamos reservar la tuya con anticipación y llegar sin apuros al momento de compartirla. Cada detalle lo hacemos con mucho amor.'],
  ['¿Cómo puedo pagar?','Tenés dos opciones: pagar el total a través de la tienda, o abonar una seña por transferencia y el resto cuando recibís tu invitación. Si abonás por transferencia, tenés 20% OFF.'],
  ['¿Cómo veo quién confirmó?','Las respuestas llegan a una planilla de Google Sheets a la que tenés acceso inmediato. Ahí ves quién viene, cuántos son, si tienen alguna dieta especial, qué canción le recomiendan al DJ y los mensajes que les dejan. Fácil y rápido, sin anotar nada a mano.'],
  ['¿Puedo cambiar los colores?','Sí, cualquier diseño se adapta a la paleta de tu boda.'],
  ['Quiero algo que no está en la lista, ¿se puede?','Contanos qué necesitás y te lo presupuestamos aparte.'],
  ['¿Cómo se la mando a mis invitados?','Es un link. Lo mandás por WhatsApp, por mail o lo compartís en tus redes, y cada invitado lo abre desde su celular.']
];
const estrella = '<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#e"/></svg>';

$('grilla').innerHTML = MODELOS.map(m => `<article class="modelo">
  <div class="foto"><img src="fotos/${m.foto}.jpg" alt="" loading="lazy">
    <div class="cel" aria-hidden="true"><video src="modelos/${m.id}/video.mp4" poster="modelos/${m.id}/portada.jpg" autoplay muted loop playsinline preload="metadata"></video></div></div>
  <h3>${m.n}</h3><p>${m.d}</p>
  <div class="ctas"><a class="btn rosa" href="${m.demo}" target="_blank" rel="noopener" aria-label="Ver demo de ${m.n}">Ver demo</a><a class="btn" href="${m.compra}" target="_blank" rel="noopener" aria-label="Comprar ${m.n}">Comprar</a>
  <button type="button" class="btn link" data-ej="${m.id}">Ver ejemplos de ${m.n}</button></div>
</article>`).join('');

$('preg').innerHTML = PREGUNTAS.map(([p,r],i) => `<details${i?'':' open'}><summary>${p}${estrella}</summary><p>${r}</p></details>`).join('');

document.querySelectorAll('[data-cinta]').forEach(c => {
  const t = c.dataset.cinta.split('|'), una = t.map(x => `<span>${x}${estrella}</span>`).join('');
  c.innerHTML = una.repeat(t.length > 1 ? 4 : 10);
});

/* imágenes numeradas de una carpeta */
const existe = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(src); i.onerror = () => ok(null); i.src = src; });
const primera = async base => { for (const x of ['jpg','jpeg','png','webp']) { const s = await existe(base+'.'+x); if (s) return s; } return null; };
const carpeta = async dir => { const l = []; for (let n = 1; n <= 40; n++) { const s = await primera(dir+'/'+n); if (!s) break; l.push(s); } return l; };

/* ejemplos */
let boton = null;
const cerrar = () => { $('cat').hidden = true; document.body.style.overflow = ''; if (boton) boton.focus(); };
document.querySelectorAll('[data-ej]').forEach(b => b.addEventListener('click', async () => {
  const m = MODELOS.find(x => x.id === b.dataset.ej); boton = b;
  $('cat-t').textContent = 'ejemplos de ' + m.n;
  $('cat-l').textContent = 'Cargando ejemplos…';
  $('cat').hidden = false; document.body.style.overflow = 'hidden'; $('cat-x').focus();
  const l = await carpeta(`modelos/${m.id}/ejemplos`);
  if (boton !== b) return;
  $('cat-l').innerHTML = l.map((s,i) => `<div class="cel"><img src="${s}" alt="Invitación modelo ${m.n}, ejemplo ${i+1}"></div>`).join('') +
    `<div class="fin"><span>personalizalo con tus colores favoritos</span><a class="btn" href="${m.compra}" target="_blank" rel="noopener">Quiero la mía</a></div>`;
  $('cat-l').scrollLeft = 0;
}));
$('cat-x').addEventListener('click', cerrar);
$('cat').addEventListener('click', e => { if (e.target === $('cat')) cerrar(); });
document.addEventListener('keydown', e => {
  if ($('cat').hidden) return;
  if (e.key === 'Escape') cerrar();
  if (e.key === 'Tab') { const f = [...$('cat').querySelectorAll('button,a,[tabindex]')], a = f[0], z = f[f.length-1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
});

/* imprimibles, parallax y videos */
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const caja = document.querySelector('.slides');
carpeta('imprimibles').then(l => {
  if (l.length < 2) return;
  caja.innerHTML = l.map((s,i) => `<img src="${s}" alt="Imprimibles para tu boda, foto ${i+1}"${i?'':' class="on"'}>`).join('');
  const f = caja.children; let i = 0;
  if (!quieto) setInterval(() => { if (document.hidden) return; f[i].classList.remove('on'); i = (i+1) % f.length; f[i].classList.add('on'); }, 3500);
});
if (quieto) document.querySelectorAll('video').forEach(v => { v.autoplay = false; v.pause(); });
else {
  const sec = document.querySelector('.cierre'), fondo = sec.querySelector('.fondo'); let pide = false;
  const mover = () => { pide = false; const r = sec.getBoundingClientRect(), h = innerHeight; if (r.bottom < 0 || r.top > h) return;
    fondo.style.transform = `translate3d(0,${((r.top + r.height/2 - h/2) / (h/2 + r.height/2) * r.height * .12).toFixed(1)}px,0)`; };
  addEventListener('scroll', () => { if (!pide) { pide = true; requestAnimationFrame(mover); } }, {passive:true});
  addEventListener('resize', mover); mover();
}
}
