const files = [
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.45 PM (1).jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.45 PM (2).jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.44 PM.jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.45 PM.jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.46 PM (1).jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.46 PM (2).jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.46 PM (3).jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.46 PM (4).jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.46 PM (5).jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.46 PM.jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.47 PM (1).jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.47 PM (2).jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.47 PM (3).jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.47 PM (4).jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.47 PM (5).jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.47 PM.jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.48 PM (1).jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.48 PM (2).jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.48 PM (3).jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.48 PM (4).jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.48 PM (5).jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.48 PM.jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.49 PM (1).jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.49 PM (2).jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.49 PM (3).jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.49 PM (4).jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.49 PM (5).jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.49 PM.jpeg",
  "imagenes/WhatsApp Image 2026-12-14 at 12.48.50 PM.jpeg",
  "videos/WhatsApp Video 2026-12-14 at 1.00.03 PM.mp4",
  "videos/WhatsApp Video 2026-12-14 at 1.00.18 PM.mp4",
  "videos/WhatsApp Video 2026-12-14 at 1.00.30 PM.mp4",
  "videos/WhatsApp Video 2026-12-14 at 1.01.05 PM.mp4",
  "videos/WhatsApp Video 2026-12-14 at 1.01.53 PM.mp4",
  "videos/WhatsApp Video 2026-12-14 at 12.48.50 PM.mp4",
  "videos/WhatsApp Video 2026-12-14 at 12.59.27 PM.mp4",
  "videos/WhatsApp Video 2026-12-14 at 12.59.43 PM.mp4"
]
const phrases = [
"No importa cuántos caminos recorra, siempre terminaré deseando que el mío se encuentre con el tuyo",
"Entre todas las posibilidades que me ofrece la vida, tú eres mi favorita",
"No quiero cambiar nada de ti, porque incluso tu manera de ver el mundo es una de las razones por las que te amo",
"Podría recorrer el mundo entero y aun así sentir que mi hogar está donde tú estés",
"Si las estrellas pudieran hablar, te contarían cuántas noches he pensado en ti",
"Desde que te conocí, hasta los días más ordinarios tienen algo extraordinario",
"Eres esa hermosa casualidad que quisiera convertir en mi destino",
"Si tuviera que elegir entre todos los sueños del mundo, elegiría despertar cada mañana a tu lado",
"No necesito que renuncies a tus sueños para estar conmigo. Quiero estar a tu lado mientras los cumples",
"Te elegiría en esta vida y en todas las vidas que pudieran existir",
"Me enamoré de tu inteligencia, de tu imaginación y de esa maravillosa forma que tienes de ser diferente",
"Quizás tardé demasiado en decirlo, pero mi corazón siempre supo que eras tú",
"No sé qué me deparará el futuro, pero si tengo la fortuna de compartirlo contigo, sé que será maravilloso",
"No busco una historia de amor perfecta, solo una historia en la que tú y yo nunca dejemos de elegirnos",
"De todas las cosas hermosas que he descubierto en este mundo, ninguna se compara con la fortuna de haberte conocido",
"Quiero estar contigo cuando la vida sea extraordinaria, pero también cuando no tenga nada extraordinario que ofrecer",
"No te prometo una vida sin dificultades, pero sí un corazón que desee permanecer a tu lado",
"Si pudiera guardar un instante para toda la eternidad, sería aquel en el que nuestras miradas se encuentran y el mundo parece detenerse",
"Hay algo en tu sonrisa que hace que hasta el invierno más frío parezca primavera",
"Si cada pensamiento que tengo de ti se convirtiera en una flor, podría regalarte un jardín infinito",
"Ni la distancia de los océanos ni el paso de los años podrían borrar lo que has despertado en mi corazón",
"Me gustaría envejecer contigo y descubrir que, después de tantos años, todavía encuentro nuevas razones para enamorarme de ti",
"Nunca quisiera ser la razón por la que abandones tus sueños, sino la persona con quien puedas celebrarlos",
"Admiro tanto a la mujer que eres como a la mujer en la que sueñas convertirte",
"No quiero ser dueño de tu corazón, quiero merecer un lugar en él",
"Antes de conocerte, tenía muchos planes para mi vida. Ahora tengo la ilusión de compartirlos contigo",
"Podría escuchar tus pensamientos, tus historias y tus sueños durante horas, y aun así desearía que el día fuera un poco más largo",
"Hay sentimientos que ni el más talentoso de los poetas podría describir, y eso es precisamente lo que me sucede cuando intento explicar cuánto te amo",
"Si pudiera regresar al día en que te conocí, no cambiaría nada, excepto haber tenido el valor de decirte antes lo que sentía",
"Me resulta curioso que, entre tantas voces en el mundo, sea la tuya la que mi corazón siempre desea escuchar",
"Cuando la noche guarda silencio, mis pensamientos encuentran la manera de regresar a ti",
"No necesito grandes declaraciones de amor; me basta con la ternura de tu mirada y la delicadeza con la que sostienes mi mano",
"Qué privilegio tan maravilloso es coincidir contigo en este mundo, en este siglo y en esta pequeña parte de la eternidad",
"Si la vida fuera un libro, subrayaría cada página en la que apareces, para volver a leerla cuando te extrañe",
"Me enamoré de ti sin darme cuenta, como quien contempla el amanecer y descubre que, poco a poco, todo se ha llenado de luz",
"Deseo que jamás dudes de lo extraordinaria que eres, incluso en aquellos días en los que te resulte difícil reconocerlo",
"Si algún día mis palabras no fueran suficientes para expresarte mi amor, espero que cada uno de mis actos te recuerde lo mucho que significas para mí"
]
const phraseIcons = {
  1:'🛤️',2:'💘',3:'🌎',4:'🏡',5:'🌟',6:'🌈',7:'💫',
  8:'🌅',9:'🤝',10:'♾️',11:'💡',12:'💓',13:'🔮',14:'💞',
  15:'🌍',16:'☀️',17:'🫶',18:'⏳',19:'😊',20:'💐',21:'🌊',
  22:'💑',23:'🎉',24:'👑',25:'🗝️',26:'💝',27:'💬',28:'🖋️',
  29:'❤️',30:'🍃',31:'🌙',32:'💌',33:'🌷',34:'✨',35:'🦋',36:'🕊️',37:'💖'
}
const $ = s=>document.querySelector(s)
const stage=$('#stage'), audio=$('audio'), album=$('#album'), zoom=$('#zoom')
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const video=i=>files[i].endsWith('.mp4')
const number=i=>String(i+1).padStart(2,'0')
let current=0,running=false,sound=null,timer,active,paused=false
function media(i){
  const m=document.createElement(video(i)?'video':'img')
  m.src=files[i]+(video(i)?'#t=0.1':'')
  m.alt='Foto '+number(i)
  m.playsInline=true
  m.preload='metadata'
  return m
}
let screenLock,requestingLock=false
async function keepAwake(){
  if(!navigator.wakeLock)return
  if(!running||document.hidden){
    const previous=screenLock
    screenLock=null
    await previous?.release().catch(()=>{})
    return
  }
  if(screenLock||requestingLock)return
  requestingLock=true
  try{
    const lock=await navigator.wakeLock.request('screen')
    screenLock=lock
    lock.onrelease=()=>{if(screenLock===lock)screenLock=null}
    if(!running||document.hidden)await keepAwake()
  }catch{/* El dispositivo puede denegar la solicitud por ahorro de energía. */}
  finally{requestingLock=false}
}
document.addEventListener('visibilitychange',keepAwake)
function sync(){
  keepAwake()
  clearTimeout(timer)
  $('#play').textContent=running?'Ⅱ   Pausar exposición':'▶   Iniciar exposición'
  $('#music').setAttribute('aria-pressed',!!sound&&!paused)
  const volume=video(current) ? .22 : .45
  if(audio.volume!==volume)audio.volume=volume
  if(!sound||paused)audio.pause()
  else if(audio.paused)audio.play().catch(()=>$('#music').setAttribute('aria-pressed',false))
  if(running&&!video(current))timer=setTimeout(()=>move(1),8500)
}
async function playVideo(v){
  v.muted=false
  try{await v.play()}catch(error){
    if(active!==v||error.name==='AbortError')return
    v.muted=true
    try{await v.play()}catch{
      if(active===v)stop()
    }
  }
}
function stop(){
  running=false
  paused=true
  active.pause?.()
  sync()
}
// Las máscaras se aplican al marco, sin duplicar los videos.
function reveal(from,to='inset(0%)'){
  return {clipPath:[from,to]}
}
function blinds(vertical,stagger=false){
  const polygon=progress=>{
    const points=[]
    for(let n=0;n<10;n++){
      const start=n*10
      const width=10*Math.min(1,Math.max(0,stagger?2*progress-(n*7%10)/10:progress))
      for(const [x,y] of [[start,0],[start,100],[start+width,100],[start+width,0]])
        points.push(vertical?x+'% '+y+'%':y+'% '+x+'%')
    }
    return 'polygon('+points.join(',')+')'
  }
  return {clipPath:[0,.25,.5,.75,1].map(polygon)}
}
const effects=[
  {filter:['blur(9px) brightness(1.5)','none'],scale:['.7','1']},
  reveal('circle(0% at 50% 50%)','circle(75% at 50% 50%)'),
  {rotate:['y -85deg','y 0deg'],transformOrigin:['left center','left center']},
  blinds(false),
  {translate:['0 -55%','0 3%','0 0'],rotate:['-10deg','2deg','0deg']},
  reveal('inset(0% 50%)'),
  {scale:['.18','1'],rotate:['-145deg','0deg']},
  reveal('polygon(0% 0%,0% 0%,0% 0%)','polygon(0% 0%,210% 0%,0% 210%)'),
  {rotate:['x 84deg','x 0deg'],transformOrigin:['center bottom','center bottom']},
  blinds(true,true),
  {translate:['-60% 0','0 0'],filter:['blur(12px)','none']},
  reveal('inset(49% round 50%)','inset(0% round 0%)'),
  {rotate:['1 1 0 100deg','1 1 0 0deg'],scale:['.5','1']},
  reveal('inset(100% 0% 0% 0%)'),
  {filter:['grayscale(1) brightness(2)','none'],scale:['1.16','1']},
  reveal('polygon(50% 50%,50% 50%,50% 50%,50% 50%)','polygon(50% -55%,155% 50%,50% 155%,-55% 50%)'),
  {translate:['45% -30%','0 0'],rotate:['28deg','0deg']},
  blinds(true),
  {scale:['1 .04','1 1.02','1 1']},
  reveal('circle(0% at 0% 100%)','circle(145% at 0% 100%)'),
  {rotate:['y 92deg','y 0deg'],transformOrigin:['right center','right center']},
  reveal('inset(0% 100% 0% 0%)'),
  {translate:['0 45%','0 0'],rotate:['x -50deg','x 0deg']},
  blinds(false,true),
  {scale:['.1 1','.85 .85','1 1'],rotate:['12deg','-3deg','0deg']},
  reveal('ellipse(0% 75% at center)','ellipse(80% 75% at center)'),
  {rotate:['58deg','0deg'],transformOrigin:['left top','left top']},
  reveal('inset(0% 0% 100% 0%)'),
  {translate:['50% 0','0 0'],rotate:['y -65deg','y 0deg']},
  reveal('inset(50% 0%)'),
  {rotate:['x -88deg','x 0deg'],transformOrigin:['center top','center top']},
  reveal('circle(0% at 100% 0%)','circle(145% at 100% 0%)'),
  {scale:['.3','1'],rotate:['80deg','0deg'],filter:['blur(6px)','none']},
  reveal('inset(0% 0% 0% 100%)'),
  {translate:['-40% 35%','0 0'],rotate:['-22deg','0deg']},
  reveal('polygon(100% 100%,100% 100%,100% 100%)','polygon(100% 100%,-110% 100%,100% -110%)'),
  {scale:['.55','1.02','1'],filter:['brightness(2)','brightness(1.1)','none']}
]

function animateMemory(paper,i){
  if(reduced)return
  paper.animate({opacity:[0,1,1],...effects[i%effects.length]},{
    duration:1450,easing:'cubic-bezier(.32,.65,.25,1)'
  })
  // Movimiento suave tras la entrada, sin recortar la imagen.
  paper.firstChild.animate({
    scale:['.97','1'],translate:[(i%3-1)*.7+'% 0%','0% 0%']
  },{duration:video(i)?2600:7200,easing:'ease-in-out'})
}

const frameColors=[
  ['#512334','#ffd9ab'],['#fff3dd','#ad7439'],['#193e3a','#edcf91'],
  ['#f5d6d6','#973d55'],['#172339','#eac788'],['#493150','#ffdacc'],
  ['#39251e','#ffcd88']
]
function frameMemory(paper,i){
  const [base,trim]=frameColors[i%frameColors.length]
  paper.style.setProperty('--base',base)
  paper.style.setProperty('--trim',trim)
  paper.dataset.frame=['classic','pearls','corners','ribbon','film','gilt'][i%6]
  const media=paper.firstChild
  function fit(){
    const ratio=video(i)?media.videoWidth/media.videoHeight:media.naturalWidth/media.naturalHeight
    if(ratio>0)paper.style.setProperty('--ratio',ratio)
  }
  media.addEventListener(video(i)?'loadedmetadata':'load',fit,{once:true})
  fit()
}
function show(index){
  active?.pause?.()
  current=(index+files.length)%files.length
  $('#count').textContent=(video(current)?'Video':'Foto')+'   '+number(current)+' / '+files.length
  const quote=$('blockquote')
  const [base,trim]=frameColors[current%frameColors.length]
  document.body.style.setProperty('--letter-accent',current%7===1||current%7===3?trim:base)
  document.body.style.setProperty('--letter-gold',current%7===1||current%7===3?base:trim)
  document.body.dataset.letter=['heart','lace','petals','love'][current%4]
  quote.hidden=!phrases[current]
  const icon=phraseIcons[current+1]
  quote.textContent=quote.hidden?'':(icon?icon+' ':'')+'«'+phrases[current]+'».'
  if(!reduced)quote.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1}],650)
  for(const c of [...stage.children]){
    c.firstChild.vanillaTilt?.destroy()
    if(Math.min(Math.abs(c.dataset.i-current),files.length-Math.abs(c.dataset.i-current))>2)c.remove()
  }
  for(let d=-2;d<=2;d++){
    const i=(current+d+files.length)%files.length
    let c=stage.querySelector('[data-i="'+i+'"]')
    if(!c){
      c=document.createElement('div')
      c.dataset.i=i
      c.innerHTML='<div class="paper"></div>'
      c.firstChild.append(media(i))
      frameMemory(c.firstChild,i)
      stage.append(c)
      if(!reduced)c.animate([{opacity:0},{opacity:1}],600)
    }
    const paper=c.firstChild,m=paper.firstChild
    paper.getAnimations({subtree:true}).forEach(animation=>animation.cancel())
    c.className=d?'card side':'card'
    const shift=innerWidth<701?41:Math.min(27,innerHeight/innerWidth*49)
    c.style.cssText='--x:'+d*shift+'vw;--z:'+(-Math.abs(d)*220)+'px;--r:'+d*6+'deg;--y:'+(-d*10)+'deg;z-index:'+(3-Math.abs(d))
    m.controls=false
    paper.onclick=()=>{if(d)show(i);else if(video(i)){
      if(m.muted)m.muted=false
      else if(!m.paused)stop()
      else {paused=false;sync();playVideo(m)}
    }else{
      stop()
      $('#zoom img').src=m.src
      $('#zoom p').textContent=quote.textContent
      zoom.showModal()
    }}
    if(!d){
      active=m
      animateMemory(paper,i)
      if(video(i)){
        m.onended=()=>{if(running&&active===m)move(1)}
        // Una pausa del reproductor al cambiar de archivo no debe detener la música.
        m.onplaying=()=>{
          if(active===m&&sound&&!paused&&audio.paused)audio.play().catch(()=>{})
        }
      }
      if(!reduced&&window.VanillaTilt&&matchMedia('(pointer:fine)').matches)
        VanillaTilt.init(paper,{max:5,perspective:1200,gyroscope:false})
    }else if(video(i)&&m.currentTime>0.2)m.currentTime=0
  }
  if(video(current)){
    sound??=true
    paused=false
    playVideo(active)
  }
  sync()
}
function move(d){show(current+d)}
$('#prev').onclick=()=>move(-1)
$('#next').onclick=()=>move(1)
$('#play').onclick=()=>{
  if(running)return stop()
  running=true
  paused=false
  sound??=true
  sync()
  if(video(current))playVideo(active)
}
$('#music').onclick=()=>{sound=paused||!sound;paused=false;sync()}
function expand(on){
  document.body.classList.toggle('expanded',on)
  $('#full').setAttribute('aria-label',on?'Salir de pantalla completa':'Pantalla completa')
  $('#full').setAttribute('aria-pressed',on)
}
$('#full').onclick=async()=>{
  const on=!document.body.classList.contains('expanded')
  expand(on)
  if(!on&&document.fullscreenElement)await document.exitFullscreen()
  if(on&&document.fullscreenEnabled){
    try{await document.documentElement.requestFullscreen()}catch{/* Mantener la vista ampliada */}
  }
}
document.onfullscreenchange=()=>expand(!!document.fullscreenElement)
function filter(mode){
  const tiles=$('#tiles')
  tiles.replaceChildren()
  Array.from(album.querySelectorAll('button.pill')).forEach((b,i)=>b.setAttribute('aria-pressed',i===mode))
  files.forEach((f,i)=>{
    if(mode&&mode!==(video(i)?2:1))return
    const b=document.createElement('button')
    b.innerHTML='<span>'+(video(i)?'▶ ':'')+number(i)+'</span>'
    b.prepend(media(i))
    b.onclick=()=>{album.close();show(i)}
    tiles.append(b)
  })
}
$('#gallery').onclick=()=>{stop();filter(0);album.showModal()}
album.querySelectorAll('nav button').forEach((b,i)=>b.onclick=()=>i===3?album.close():filter(i))
$('#zoom button').onclick=()=>zoom.close()
document.onkeydown=e=>{
  if(album.open||zoom.open||e.target.tagName==='VIDEO')return
  if(e.key==='Escape')expand(false)
  if(e.key==='ArrowLeft')move(-1)
  if(e.key==='ArrowRight')move(1)
}
let start
stage.ontouchstart=e=>start=e.touches[0].clientX
stage.ontouchend=e=>{
  const delta=start-e.changedTouches[0].clientX
  if(Math.abs(delta)>60&&e.target.tagName!=='VIDEO')move(Math.sign(delta))
}
if(navigator.standalone || matchMedia('(display-mode: standalone)').matches ||
   new URLSearchParams(location.search).get('presentar')==='1')expand(true)
show(0)
