// Exploded technical illustrations. Dimensions in drawing units, not to scale.
(() => {
  const panel = document.querySelector('#service .blueprint');
  const stage = panel.querySelector('.assembly');
  const legend = panel.querySelector('.legend');
  const note = panel.querySelector('.component-note');
  const repeat = (count, draw) => Array.from({length:count}, (_, i) => draw(i)).join('');
  const steel = 'url(#bp-steel)', dark = '#061e49', face = 'url(#face)', cut = 'url(#section)';
  const path = (d,fill='none',w=1.3) => `<path d="${d}" fill="${fill}" stroke-width="${w}"/>`;
  const oval = (x,y,r,h,fill=dark) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${fill}"/>`;
  const group = (x,y,content,t='') => `<g transform="translate(${x} ${y}) ${t}">${content}</g>`;
  const guides = d => `<path class="guides" d="${d}"/>`;
  // Cylinders parallel to the driveline, and upright sleeves.
  function shaft(x,y,r,len,end=r) {
    return group(x,y,oval(len,0,end*.43,end,face)+
      path(`M0 -${r} L${len} -${end} V${end} L0 ${r}`,steel)+
      oval(0,0,r*.43,r,face)+oval(0,0,r*.34,r*.8,'none'));
  }
  function sleeve(x,y,r,h) {
    return group(x,y,path(`M-${r} 0v${h}a${r} ${r*.32} 0 0 0 ${2*r} 0V0`,steel)+oval(0,0,r,r*.32,face));
  }
  function casting(x,y,w,h,d){
    return group(x,y,path(`M0 0l-${d} -${d*.66}v${h}l${d} ${d*.66}Z`,cut)+
      path(`M0 0h${w}v${h}H0Z`,face)+path(`M0 0l-${d} -${d*.66}h${w}l${d} ${d*.66}Z`,steel));
  }
  const bolts=(x,y,n,gap)=>repeat(n,i=>oval(x+i*gap,y,2.4,2.4));
  const ring=(x,y,n,r,size)=>repeat(n,i=>{
    const a=2*Math.PI*i/n;
    return oval(x+Math.cos(a)*r*.43,y+Math.sin(a)*r,size*.54,size);
  });
  const wheel=(r,w,n)=>shaft(0,0,r,w)+ring(0,0,n,r*.69,r*.065)+oval(0,0,r*.2,r*.46);
  const tilt='skewY(-12)';
  function engine(){
    const piston=path('M-6 14L-4 60H4L6 14Z',face)+oval(0,60,10,10,cut)+oval(0,60,6,6)+
      sleeve(0,0,20,24)+repeat(3,i=>path(`M-20 ${3+i*3}a20 6 0 0 0 40 0`,'none',1))+oval(0,19,4,4);
    const head=casting(0,0,249,42,38)+casting(-4,-2,257,6,40)+bolts(6,35,9,29)+
      repeat(4,i=>group(23+i*59,18,oval(0,0,10,9)+oval(25,0,10,9)+bolts(-13,-6,3,25)))+
      repeat(8,i=>sleeve(i*30,-23,8,7))+repeat(4,i=>group(i*59+22,18,
        oval(0,0,7,6,cut)+oval(25,0,7,6,cut)+sleeve(12,-7,3,15)));
    const cover=casting(0,0,248,7,39)+
      path('M7 0L-23 -20L-18 -35Q-18 -42 -8 -42H193L238 -22V0Z',steel)+
      path('M7 0V-15Q7 -22 18 -22H230Q238 -22 238 -13V0Z',face)+
      repeat(3,i=>path('M42 '+(-27-4*i)+'h154'))+bolts(9,4,8,33)+
      sleeve(23,-44,15,11)+oval(23,-44,11,3,cut)+repeat(4,i=>path(`M${31+i*52} -21v19h8v-19`,cut));
    const block=casting(0,0,248,78,43)+casting(-4,74,256,7,46)+casting(-3,-2,254,6,45)+
      repeat(4,i=>group(i*60+10,-16,oval(0,0,24,10)+oval(0,0,21,8)+
        path('M-20 1Q0 -10 20 1M-5 24v45h6V24M42 24v45h5V24',cut)+oval(21,46,13,13,face)+oval(21,46,10,10,cut)))+
      bolts(6,70,10,26)+bolts(4,11,10,26);
    const crank=shaft(224,0,33,10)+ring(224,0,6,25,3)+repeat(4,i=>{
      const y=i===0||i===3?-19:19;
      return group(168-i*56,0,shaft(38,0,12,17)+shaft(30,y/2,24,8)+shaft(8,y,10,22)+shaft(0,y/2,24,8));
    })+shaft(-26,0,10,26)+shaft(-35,0,16,10);
    const intake=repeat(4,i=>group(52*i,0,path('M0 0v28q0 17 20 17h17V30H24q-7 0-7-10V0Z',steel)+oval(35,37,6,10)))+
      shaft(-12,-7,22,195)+shaft(-32,-7,15,20)+shaft(-42,-7,19,9)+
      shaft(22,53,4,158)+repeat(4,i=>group(30+49*i,44,sleeve(0,0,5,21)));
    return ['Инжекторный двигатель',guides('M138 130L328 220M366 82L556 172M269 344L387 414M495 297L613 367M272 202L324 230M448 165L503 192'),[
      ['Крышка ГБЦ','Закрывает клапанный механизм и удерживает масло внутри головки.',139,108,cover,87,83],
      ['Головка блока','В головке находятся впускные и выпускные клапаны четырёх цилиндров.',162,159,head,66,34],
      ['Впуск и форсунки','Ресивер распределяет воздух, а форсунки подают бензин во впускные каналы.',480,91,intake,-97,26],
      ['Поршни','Четыре поршня передают усилие через шатуны на коленвал.',267,230,repeat(4,i=>group(i*59,0,piston)),32,22],
      ['Блок цилиндров','В цилиндрах блока перемещаются поршни. Вокруг них проходят каналы охлаждения.',301,329,block,-34,-40],
      ['Коленвал','Преобразует движение поршней во вращение, которое передаётся на маховик.',391,423,crank,-102,-71]
    ]];
  }
  function suspension(){
    const arm=path('M0 0L32 -27L175 -6L186 4L174 15L48 7L114 66L90 78Z',face)+
      path('M0 0v10L90 88v-10ZM90 78l24 -12v10L90 88M48 7l126 8v9L60 16',cut)+
      shaft(95,69,14,24)+shaft(169,4,14,24)+sleeve(18,-12,16,17)+oval(18,-12,7,3);
    const ball=sleeve(0,0,18,10)+sleeve(0,-11,13,11)+sleeve(0,-31,6,20);
    const spring=repeat(9,i=>group(0,i*16,path('M-39 6C-39 -10 39 -10 39 0S-39 10 -39 22', 'none',7)+
      path('M-39 6C-39 -10 39 -10 39 0S-39 10 -39 22','none',4).replace('<path','<path stroke="#386eb0"')));
    const shock=sleeve(0,12,14,89)+sleeve(0,-62,6,74)+sleeve(0,-67,13,5)+shaft(-7,116,12,14)+oval(-7,116,3,6);
    const joint=path('M10 -62h22L15 -16l4 44 14 29H9L-8 26V-22Z',face)+
      shaft(-24,0,29,25)+shaft(-69,0,11,43)+shaft(-79,0,8,11)+group(20,-78,ball,'scale(1 -1)')+group(20,73,ball);
    return ['Передняя подвеска',guides('M60 283L633 161M280 117V354M381 87V339M530 69V307'),[
      ['Верхний рычаг','Через верхнюю шаровую опору задаёт положение поворотного кулака.',274,82,arm,0,48],
      ['Амортизатор','На ВАЗ‑2107 стоит внутри пружины и гасит колебания кузова.',531,171,shock,-150,22],
      ['Пружина','Опирается на нижний рычаг и смягчает удары от неровностей.',381,140,spring,0,0],
      ['Нижний рычаг','Несёт чашку пружины и соединяет нижнюю шаровую опору с поперечиной.',264,353,arm+group(98,18,sleeve(0,0,46,8)+oval(0,0,33,12)+oval(0,0,12,5)) ,0,-39],
      ['Поворотный кулак','Соединяет верхнюю и нижнюю шаровые опоры. На его цапфе установлена ступица.',255,242,joint,30,0],
      ['Ступица','Вращается на двух конических подшипниках и служит для крепления колеса.',87,278,shaft(30,0,35,42)+wheel(67,14,4)+shaft(-17,0,29,21),105,-22]
    ]];
  }
  function transmission(){
    const box=shaft(165,0,19,32)+shaft(130,0,32,36)+casting(51,-35,87,87,18)+
      repeat(6,i=>casting(58+14*i,-34,5,85,18))+bolts(60,42,6,14)+path('M52 -22h87v4H52ZM52 23h87v4H52Z',face)+
      casting(67,-2,56,13,4)+bolts(72,4,4,15)+
      shaft(0,0,76,54,41)+repeat(9,i=>path(`M0 ${i*16-64}L54 ${i*8-32}`))+
      shaft(-6,0,79,6)+oval(-6,0,26,60,cut)+oval(-6,0,23,54)+ring(-6,0,10,69,4)+shaft(-34,0,9,29)+
      path('M130 -41l14 -66h6l-12 66Z',steel)+oval(148,-109,10,12,face);
    const diff=group(0,0,shaft(79,0,36,9)+shaft(70,0,20,9)+shaft(-94,0,14,164)+
      shaft(-79,0,20,10)+shaft(-90,0,36,9)+shaft(-46,0,22,10)+shaft(39,0,22,10)+
      shaft(-14,0,44,28)+shaft(-18,0,48,8)+ring(-18,0,10,39,3),'rotate(72)')+
      shaft(-29,0,32,33,49)+shaft(-47,0,15,18,32)+shaft(-53,0,22,6)+ring(-53,0,4,15,3)+
      repeat(5,i=>path('M-25 '+(i*12-24)+'L0 '+(i*17-34)));
    return ['Задний привод',guides('M28 331L699 189M620 107L694 302'),[
      ['Сцепление','Ведомый диск передаёт момент от маховика на первичный вал коробки.',49,324,wheel(81,11,14)+ring(0,0,6,48,8)+shaft(-10,0,15,18)+group(76,0,wheel(83,27,9)+repeat(18,i=>{
        const a=i*Math.PI/9;
        return path(`M${Math.cos(a)*20} ${Math.sin(a)*47}L${Math.cos(a)*8} ${Math.sin(a)*19}`);
      })),46,-10],
      ['Коробка передач','Передаточные числа меняют соотношение скорости и крутящего момента.',227,288,box,5,0],
      ['Эластичная муфта','Смягчает толчки между коробкой и передним карданным валом.',454,240,wheel(32,14,6),-27,6],
      ['Карданная передача','Передний и задний валы с промежуточной опорой передают вращение к мосту.',492,232,shaft(83,0,9,34)+shaft(77,0,15,10)+shaft(67,0,10,9)+shaft(56,0,15,10)+shaft(0,0,9,56)+shaft(0,0,22,6)+shaft(41,0,23,10)+casting(40,21,24,7,9),-27,6],
      ['Редуктор моста','Главная передача и дифференциал передают момент на полуоси задних колёс.',663,196,diff,-28,6]
    ]];
  }
  function body(){
    const arch=path('M-87 0A87 87 0 0 1 87 0L60 -19A73 73 0 0 0 -86 -25Z',cut)+
      path('M-87 0A87 87 0 0 1 87 0H66A66 66 0 0 0 -66 0Z',face)+path('M-78 0A78 78 0 0 1 78 0');
    const door=path('M0 0L74 -98H204L208 130H0Z M15 -5L80 -89H191V-5Z',face).replace('<path','<path fill-rule="evenodd"')+
      path('M2 5H206M3 109H207M9 115H199M60 -5L95 -89M160 20h30v10h-30Z')+bolts(18,122,6,33);
    const floor=path('M-53 -39L246 -39L342 29L15 29Z',face)+path('M-53 -39v10L15 39H342V29H15Z',cut)+
      repeat(8,i=>path(`M${-30+35*i} -32l75 55h10l-75 -55Z`,dark))+casting(0,-2,293,8,19)+casting(37,23,270,6,5);
    return ['Зоны защиты кузова',guides('M75 328L601 216M217 231V400M471 176V350M70 282L206 380M492 186L654 302'),[
      ['Дверь','Внутри двери влага скапливается вдоль нижней завальцовки панели.',196,150,door,0,30],
      ['Арка','Зона между задним крылом и колёсной аркой подвержена воздействию воды и грязи.',562,226,arch,-22,30],
      ['Днище','Обрабатываем нижнюю поверхность пола, уделяя внимание швам и стыкам.',199,332,floor,0,-36],
      ['Лонжерон','Защитный состав наносят и внутри закрытого профиля силового элемента.',98,402,casting(0,0,337,17,18)+bolts(12,9,13,26),54,-49],
      ['Порог','Внутренний усилитель и наружная панель образуют скрытые полости порога.',273,435,casting(0,0,311,23,28)+path('M0 0v-8h311v8M-22 -13v12l15 10v8M0 16h310')+bolts(17,9,10,31),-5,-84]
    ]];
  }
  function brake(){
    const shoe=path('M-29 -98A104 104 0 0 0 -29 98L-19 76A78 78 0 0 1 -19 -76Z',face)+
      path('M-45 -94A104 104 0 0 0 -45 94L-52 103A115 115 0 0 1 -52 -103Z',cut)+
      oval(-91,0,5,5)+oval(-62,-66,4,4)+oval(-62,66,4,4);
    const spring=path('M-47 -5q-7 12 0 5H47q6 -8 0 -6')+repeat(14,i=>shaft(i*4-26,0,5,3));
    const drum=shaft(0,0,122,77)+repeat(5,i=>shaft(29+i*10,0,125,4))+shaft(-7,0,119,9)+
      shaft(-19,0,68,12,93)+oval(-19,0,13,31)+ring(-19,0,4,49,9)+ring(-19,0,4,57,3);
    return ['Задний барабанный тормоз',guides('M37 307L690 168M120 159L615 54M120 407L615 302'),[
      ['Щит тормоза','К щиту крепятся рабочий цилиндр и элементы механизма заднего тормоза.',592,189,wheel(122,13,8)+oval(0,0,42,103,'none')+casting(-19,88,36,14,12),-55,12],
      ['Колёсный цилиндр','При торможении два поршня раздвигают верхние концы колодок.',446,96,shaft(-56,0,13,112)+shaft(-38,0,19,76)+shaft(-45,0,17,7)+shaft(38,0,17,7)+sleeve(2,-31,6,14),50,4],
      ['Колодки','Фрикционные накладки прижимаются к внутренней поверхности барабана.',393,232,group(0,0,shoe+group(0,0,shoe,'scale(-1 1)'),'scale(.72 1)'),76,-13],
      ['Стяжные пружины','После отпускания педали возвращают колодки в исходное положение.',255,260,group(0,-77,spring)+group(0,77,spring),133,-28],
      ['Барабан','Вращается вместе с задним колесом. При торможении колодки прижимаются к нему изнутри.',96,296,drum,216,-45]
    ]];
  }
  const diagrams=[engine,suspension,transmission,body,brake];
  function select(index){
    const layers=stage.querySelectorAll('[data-layer]');
    layers.forEach((g,i)=>g.classList.toggle('picked',i===index));
    legend.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    note.textContent=layers[index].dataset.note;
  }
  function show(index){
    const [title,lines,items]=diagrams[index]();
    stage.ownerSVGElement.setAttribute('viewBox',index===2?'0 0 760 470':'0 0 720 470');
    panel.querySelector('.replay').hidden = matchMedia('(prefers-reduced-motion: reduce)').matches;
    panel.querySelector('.assembly-title').textContent=title;
    stage.innerHTML=lines+items.map(([name,description,x,y,art,dx,dy],i)=>
      `<g data-layer="${i}" data-note="${description}" style="--dx:${dx}px;--dy:${dy}px"><title>${name}</title>${group(x,y,art,tilt)}</g>`).join('');
    legend.innerHTML=items.map(([name],i)=>`<button type="button" data-layer="${i}">${name}</button>`).join('');
    select(0);
  }
  panel.addEventListener('click',e=>{
    const target=e.target.closest('[data-layer]');
    if(target)select(Number(target.dataset.layer));
  });
  panel.querySelector('.replay').onclick=()=>{
    stage.classList.remove('play');
    stage.getBoundingClientRect();
    stage.classList.add('play');
  };
  document.querySelectorAll('[data-part]').forEach(button=>{
    button.addEventListener('click',()=>show(+button.dataset.part));
  });
})();
