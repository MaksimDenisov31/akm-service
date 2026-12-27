'use strict';

const $ = selector => document.querySelector(selector);
const services = [
  {
    title: 'Ремонт двигателя',
    text: 'Мотор работает неровно, стал хуже тянуть или расходует больше масла? Проверим двигатель и обсудим, какие работы действительно нужны.',
    tip: 'При записи уточните, на холодном или прогретом двигателе появляется проблема.'
  },
  {
    title: 'Ходовая часть',
    text: 'Стук на неровностях, вибрация в руле или увод машины в сторону — повод проверить подвеску и рулевое управление.',
    tip: 'Расскажите, с какой стороны слышен стук и когда он возникает.'
  },
  {
    title: 'Ремонт трансмиссии',
    text: 'Проверим, откуда взялись рывки при переключении передач, гул под нагрузкой или вибрация при разгоне. После осмотра согласуем ремонт.',
    tip: 'Назовите тип коробки передач и скорость, на которой замечаете проблему.'
  },
  {
    title: 'Антикор кузова',
    text: 'Полная антикоррозионная обработка помогает защитить днище, арки и скрытые полости кузова от влаги и дорожных реагентов.',
    tip: 'Сообщите год выпуска машины и уточните, проводилась ли обработка раньше.'
  },
  {
    title: 'Слесарные работы',
    text: 'Выполняем слесарные работы, меняем масло и ремень ГРМ, ремонтируем тормозную систему. Обсудим вашу задачу и подберём время для визита.',
    tip: 'Для уточнения объёма работ назовите марку, модель и пробег автомобиля.'
  }
];

const menu = $('.menu');
const nav = $('#navigation');
function setMenu(open) {
  if (nav.classList.contains('open') === open) return;
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  if (open) nav.querySelector('a').focus({preventScroll:true});
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('.masthead')) setMenu(false);
});
matchMedia('(max-width: 860px)').addEventListener('change', () => setMenu(false));

// Hand-drawn racing numerals in a shared 30 × 40 grid.
const numerals = [
  'M8 0H26L30 4V32L22 40H4L0 36V8Z',
  'M6 9L17 0H19V40',
  'M0 5L5 0H26L30 4V14L24 20H7L0 27V40H30',
  'M0 0H26L30 4V13L23 20H9M23 20L30 26V34L24 40H0',
  'M17 0L0 21V26H32M25 9V40',
  'M30 0H0V19H25L30 24V33L23 40H0',
  'M29 0H9L0 9V36L4 40H23L30 33V23L26 19H6L0 25',
  'M0 0H30V5L8 40',
  'M7 20L0 14V6L6 0H26L30 4V14L23 20H7L0 27V36L4 40H24L30 34V26L23 20'
];
const scale = $('.scale');
function dialElement(type, attributes) {
  const part = document.createElementNS(scale.namespaceURI, type);
  for (const [name,value] of Object.entries(attributes)) part.setAttribute(name,value);
  scale.append(part);
  return part;
}
const angleAt = value => (value - 4) * 19;
for (let tick = 0; tick <= 80; tick++) {
  const major = tick % 10 === 0;
  const half = tick % 5 === 0;
  const line = dialElement('path', {
    class:'tick', d:'M902 5v-' + (major ? 30 : half ? 19 : 10),
    stroke:tick >= 65 ? '#ff501b' : major ? '#fffaf2' : '#888784',
    'stroke-width':major ? 6 : half ? 3 : 2,
    transform:'rotate(' + angleAt(tick / 10) + ' 902 473)'
  });
  line.style.setProperty('--tick',tick);
}
numerals.forEach((d, value) => {
  const angle = angleAt(value) * Math.PI / 180;
  const x = 902 + Math.sin(angle) * 408;
  const y = 473 - Math.cos(angle) * 408;
  dialElement('path', {d, class:value >= 7 ? 'numeral hot' : 'numeral',transform:
    'translate(' + x + ' ' + y + ') skewX(-10) translate(-15 -20)'});
});
dialElement('text',{class:'rpm-units',x:902,y:239}).textContent='×1000 ОБ/МИН';

const poster = $('.poster');
// Keep the same headlining and mirror in both views without duplicating image data.
const cutaway = $('.cutaway');
const cabin = cutaway.cloneNode(false);
cabin.className = 'cabin';
cutaway.before(cabin);
const toggle = $('.scan-toggle');
let scanEnd, scanFrame;
toggle.addEventListener('click', () => {
  const on = poster.classList.toggle('xray');
  toggle.setAttribute('aria-checked', String(on));
  $('.nodes').hidden = !on;
  if (!on) document.querySelectorAll('.choices .lit').forEach(el => el.classList.remove('lit'));
  $('.hint').textContent = on ? 'Выберите узел на машине' : '';
  poster.classList.remove('scanning');
  cancelAnimationFrame(scanFrame);
  scanFrame = requestAnimationFrame(() => poster.classList.add('scanning'));
  clearTimeout(scanEnd);
  scanEnd = setTimeout(() => poster.classList.remove('scanning'), 900);
});

// Match a marker to the service on the strip for mouse and keyboard users.
document.querySelectorAll('.nodes button').forEach(marker => {
  const item = document.querySelector('.choices [data-part="' + marker.dataset.part + '"]');
  const highlight = () => item.classList.toggle('lit', marker.matches(':hover, :focus-visible'));
  ['mouseenter','mouseleave','focus','blur'].forEach(event => marker.addEventListener(event, highlight));
});

const service = $('#service');
const booking = $('#booking');
document.querySelectorAll('[data-part]').forEach(button => {
  button.setAttribute('aria-haspopup', 'dialog');
  button.addEventListener('click', () => {
    const index = Number(button.dataset.part);
    const data = services[index];
    $('#part-title').textContent = data.title;
    $('#part-info').textContent = data.text;
    $('#part-tip').textContent = data.tip;
    $('#part-index').textContent = 'Услуга 0' + (index + 1) + ' / 05';
    service.dispatchEvent(new CustomEvent('assembly', {detail:index}));
    service.showModal();
    service.scrollTop = 0;
  });
});

document.querySelectorAll('[data-book]').forEach(button => {
  button.setAttribute('aria-haspopup', 'dialog');
  button.addEventListener('click', () => {
    const fromService = service.open;
    if (fromService) service.close();
    $('#reason').hidden = !fromService;
    $('#reason').textContent = fromService ? $('#part-title').textContent : '';
    booking.showModal();
    booking.scrollTop = 0;
  });
});

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right ||
        e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
  });
});

// The map is opt-in.
function showMap(active) {
  const area = $('.location-view');
  let frame = area.querySelector('iframe');
  if (active && !frame) {
    frame = document.createElement('iframe');
    frame.title = 'АКМ Сервис на Яндекс Картах, Старый Оскол';
    frame.src = 'https://yandex.ru/map-widget/v1/?ll=37.877875%2C51.295232&pt=37.877875%2C51.295232%2Cpm2rdm&z=17&l=map';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'no-referrer';
    area.prepend(frame);
  }
  if (frame) frame.hidden = !active;
  area.querySelector('img').hidden = active;
  $('#photo').setAttribute('aria-pressed', String(!active));
  $('#map').setAttribute('aria-pressed', String(active));
}
$('#photo').addEventListener('click', () => showMap(false));
$('#map').addEventListener('click', () => showMap(true));
$('#year').textContent = new Date().getFullYear();

const gallery = $('#gallery');
const frame = $('.job-frame');
let shots, shot;
function showShot(step) {
  shot = (shot + step + shots.length) % shots.length;
  const image = shots[shot].cloneNode();
  image.loading = 'eager';
  frame.replaceChildren(image);
  $('.job-controls span').textContent = (shot + 1) + ' / ' + shots.length + ' · ' + image.alt;
}
document.querySelectorAll('.job').forEach(button => {
  button.addEventListener('click', () => {
    const more = button.nextElementSibling;
    shots = [button.querySelector('img'), ...more.content.querySelectorAll('img')];
    shot = 0;
    $('#jobTitle').textContent = button.querySelector('strong').textContent;
    $('.job-more a').href = more.dataset.source;
    showShot(0);
    gallery.showModal();
    gallery.scrollTop = 0;
  });
});
$('.job-controls button:first-child').onclick = () => showShot(-1);
$('.job-controls button:last-child').onclick = () => showShot(1);
gallery.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') showShot(1);
  if (e.key === 'ArrowLeft') showShot(-1);
});
let gesture;
frame.addEventListener('touchstart', e => {
  gesture = e.touches.length === 1 ? e.touches[0] : null;
}, {passive:true});
frame.addEventListener('touchcancel', () => { gesture = null; });
frame.addEventListener('touchend', e => {
  if (!gesture) return;
  const end = e.changedTouches[0];
  const dx = end.clientX - gesture.clientX;
  const dy = end.clientY - gesture.clientY;
  gesture = null;
  if (Math.abs(dx) > Math.max(55, Math.abs(dy))) showShot(dx < 0 ? 1 : -1);
});

// Release the previous image and reset scroll when reopening a short screen.
gallery.addEventListener('close', () => frame.replaceChildren());

// Cache irregular, feathered vapour textures. Only the small area behind the bumper is repainted.
function vapourTexture() {
  const tile = document.createElement('canvas');
  tile.width = tile.height = 128;
  const brush = tile.getContext('2d');
  for (let i=0; i<65; i++) {
    const angle=Math.random()*Math.PI*2, distance=35*Math.sqrt(Math.random());
    const x=64+Math.cos(angle)*distance, y=64+Math.sin(angle)*distance;
    const r=7+Math.random()*22;
    const gradient=brush.createRadialGradient(x,y,0,x,y,r);
    gradient.addColorStop(0,'rgba(212,216,221,.22)');
    gradient.addColorStop(1,'rgba(169,175,185,0)');
    brush.fillStyle=gradient;
    brush.fillRect(x-r,y-r,2*r,2*r);
  }
  return tile;
}
let plumes;
const smoke = [];
const smokeContext = $('.exhaust').getContext('2d');
let exhaustPower=0, exhaustFrame=0, smokeTime=0, smokeBudget=0;
function drawExhaust(now) {
  const dt=Math.max(0,Math.min(.055,(now-smokeTime)/1000));
  smokeTime=now;
  const ctx=smokeContext;
  ctx.clearRect(0,0,480,400);
  const power=exhaustPower;
  if (power) smokeBudget+=dt*(22+34*power);
  while (smokeBudget>=1) {
    smokeBudget--;
    const phase=now*.013+Math.random();
    smoke.push({
      x:64, y:253+Math.random()*5-2.5, age:0, life:1.55+Math.random()*.95,
      vx:58+93*power+Math.random()*55, vy:-9+21*Math.sin(phase)+Math.random()*13,
      alpha:(.073+.042*power)*(.85+.15*Math.sin(now*.043)),
      spin:Math.random()*2.2-1.1, phase,
      texture:plumes[Math.floor(Math.random()*plumes.length)]
    });
  }
  for (let i=smoke.length-1;i>=0;i--) {
    const v=smoke[i];
    v.age+=dt;
    if(v.age>=v.life){smoke.splice(i,1);continue;}
    const age=v.age/v.life;
    v.vx*=Math.exp(-.93*dt);
    v.x+=dt*(v.vx+9);
    v.vy-=dt*(36+14*Math.cos(v.phase+v.age*4));
    v.y+=dt*v.vy;
    const width=18+v.age*87;
    ctx.save();
    ctx.translate(v.x,v.y);
    ctx.rotate(v.phase+v.spin*v.age);
    ctx.globalAlpha=v.alpha*(1-age)**1.55*Math.min(1,.4+v.age*10);
    ctx.drawImage(v.texture,-width/2,-width/2,width,width);
    ctx.restore();
  }
  exhaustFrame=power || smoke.length ? requestAnimationFrame(drawExhaust) : 0;
}
function emitExhaust(power) {
  exhaustPower=power;
  if (!power) smokeBudget=0;
  if(power && !exhaustFrame && smokeContext) {
    plumes ??= Array.from({length:5},vapourTexture);
    smokeTime=performance.now();
    exhaustFrame=requestAnimationFrame(drawExhaust);
  }
}
document.addEventListener('visibilitychange',()=>{
  if (!document.hidden) return;
  emitExhaust(0);
  smoke.length=0;
  cancelAnimationFrame(exhaustFrame);
  exhaustFrame=0;
  smokeContext?.clearRect(0,0,480,400);
});

// The recording and the needle share the same acceleration and coast-down curve.
const engineSound = $('#engine-rev');
const revButton = $('.rev');
const needle = $('.needle');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let revFrame, run = 0;
function easeRPM(x) {
  x = Math.max(0, Math.min(1, x));
  return x*x*(3-2*x);
}
function rpmAt(t) {
  return 950*easeRPM(t/.18) + 7050*easeRPM((t-.18)/1.44) - 6900*easeRPM((t-1.68)/1.52);
}
const soundToggle = $('.intro-sound');
const soundKey = 'akm.introSound';
let introSound = true;
try { introSound = localStorage.getItem(soundKey) !== 'off'; } catch {}
function soundState(on, save = false) {
  introSound = on;
  soundToggle.setAttribute('aria-pressed', String(on));
  soundToggle.title = on ? 'Выключить звук при открытии' : 'Включить звук при открытии';
  if (save) {
    try { localStorage.setItem(soundKey, on ? 'on' : 'off'); } catch {}
  }
}
soundState(introSound);
function revState(playing) {
  revButton.classList.toggle('playing', playing);
  revButton.querySelector('span').textContent = playing ? 'STOP' : 'START';
  revButton.setAttribute('aria-label', playing ? 'Stop engine — остановить двигатель' : 'Start engine — запустить двигатель');
}
function stopRev() {
  emitExhaust(0);
  run++;
  cancelAnimationFrame(revFrame);
  if (!engineSound.ended) engineSound.pause();
  needle.style.removeProperty('transform');
  poster.classList.remove('revving');
  revState(false);
}
async function startRev(audible, remember = false) {
  stopRev();
  const id = run;
  if (audible) {
    engineSound.currentTime = 0;
    try {
      await engineSound.play();
      if (id === run) soundState(true, remember);
    } catch {
      if (id !== run) return;
      soundState(false);
      audible = false;
    }
  }
  if (id !== run) return;
  revState(audible);
  if (reducedMotion.matches) return;
  const start = performance.now();
  poster.classList.add('revving');
  function draw() {
    const t = audible ? engineSound.currentTime : (performance.now() - start)/1000;
    if (!audible && t >= 3.25) return stopRev();
    const rpm = rpmAt(t);
    emitExhaust(Math.max(.06,rpm/8000));
    needle.style.transform = 'rotate(' + angleAt(rpm/1000) + 'deg)';
    revFrame = requestAnimationFrame(draw);
  }
  draw();
}
engineSound.addEventListener('ended', stopRev);
revButton.addEventListener('click', () => {
  if (engineSound.paused) startRev(true, true);
  else stopRev();
});
soundToggle.addEventListener('click', () => {
  if (!introSound) return startRev(true, true);
  soundState(false, true);
  stopRev();
});
let pendingIntro = true;
function handleVisibility() {
  if (document.hidden) stopRev();
  else if (pendingIntro) {
    pendingIntro = false;
    startRev(introSound);
  }
}
document.addEventListener('visibilitychange', handleVisibility);
handleVisibility();
