const departments = {
  pr: { title: 'PR', label: 'КОММУНИКАЦИИ', intro: 'Рассказываем о команде и проектах, чтобы важные идеи находили свою аудиторию.', work: ['Социальные сети и публикации', 'Фото, видео и дизайн', 'Истории участников и проектов'] },
  hr: { title: 'HR', label: 'ЛЮДИ И КУЛЬТУРА', intro: 'Помогаем участникам становиться командой, находить своё направление и расти вместе.', work: ['Знакомство и адаптация', 'Встречи и командные активности', 'Обратная связь и развитие'] },
  fundraising: { title: 'Fundraising', label: 'ПАРТНЁРСТВА И РЕСУРСЫ', intro: 'Ищем партнёров и ресурсы, чтобы воплощать идеи команды в жизнь.', work: ['Поиск партнёров', 'Предложения и презентации', 'Поддержка проектных инициатив'] },
  projects: { title: 'Проектный отдел', label: 'ИДЕИ В ДЕЙСТВИИ', intro: 'Изучаем задачи вокруг нас и превращаем перспективные идеи в проекты.', work: ['Исследование проблемы', 'Разработка и проверка решений', 'Планирование следующих шагов'] }
};
const projects = ['Проект 01','Проект 02','Проект 03','Проект 04'].map((name,i)=>({id:['one','two','three','four'][i],name,symbol:['↗','✳','⌁','◒'][i],intro:'Описание идеи, цели и пользы проекта добавим по вашим материалам.'}));
const app = document.querySelector('#app');
const route = () => location.hash.replace(/^#\/?/, '').replace(/\/$/, '');
const link = (path,label,cls='') => `<a class="${cls}" href="#/${path}">${label}</a>`;
function header(active='') { const nav=[['team','Команда'],['departments','Отделы'],['projects','Проекты']]; return `<header class="header"><div class="container header-inner"><a class="brand" href="#/" aria-label="Enactus EC — главная"><span class="brand-mark">EC<span>✳</span></span><span class="brand-name">ENACTUS EC<small>ENGINEERING COLLEGE</small></span></a><button class="menu-toggle" aria-expanded="false" aria-label="Открыть меню">☰</button><nav class="nav">${nav.map(([id,n])=>link(id,n,`nav-link ${active===id?'is-active':''}`)).join('')}${link('contacts','Связаться','nav-link nav-contact')}</nav></div></header>`; }
function footer(){return `<footer class="footer"><div class="container footer-inner"><a class="brand" href="#/"><span class="brand-mark">EC<span>✳</span></span><span class="brand-name">ENACTUS EC<small>ENGINEERING COLLEGE</small></span></a><p>Инициатива студентов. Идеи для сообщества.</p><a class="to-top" href="#/">Наверх ↑</a></div></footer>`;}
function banner(kicker,title,description,crumb='Главная'){return `<section class="page-banner"><canvas class="network-canvas" aria-hidden="true"></canvas><div class="container"><div class="crumb">${link('',crumb)} <span>/</span> ${kicker}</div><span class="eyebrow">${kicker}</span><h1>${title}</h1><p>${description}</p></div></section>`;}
function projectCard(p,i){return `<a class="project-card" href="#/project/${p.id}"><span class="project-index">0${i+1}<b>${p.symbol}</b></span><span class="eyebrow">ПРОЕКТ ENACTUS EC</span><h3>${p.name}</h3><p>${p.intro}</p><span class="card-link">Подробнее <b>↗</b></span></a>`;}
function home(){return `${header()}<main id="main"><section class="hero"><canvas class="network-canvas" aria-hidden="true"></canvas><div class="container hero-grid"><div class="hero-copy"><span class="eyebrow"><i></i> ENACTUS · ENGINEERING COLLEGE</span><h1>Идеи обретают<br><em>смысл в деле.</em></h1><p class="lead">Мы — команда студентов инженерного колледжа. Учимся видеть возможности и вместе создавать полезные решения.</p><div class="actions">${link('projects','Наши проекты <b>↗</b>','button button-primary')}${link('team','Познакомиться с командой','button button-quiet')}</div><div class="hero-note"><span>01</span> Командная работа <i></i> Реальные инициативы</div></div><div class="hero-art"><div class="orbit orbit-a"></div><div class="orbit orbit-b"></div><div class="orbit orbit-c"></div><div class="idea-card"><span>ИДЕЯ</span><b>↘</b><span>ДЕЙСТВИЕ</span></div><span class="art-note art-note-a">ДУМАЕМ СМЕЛО</span><span class="art-note art-note-b">ДЕЛАЕМ ВМЕСТЕ</span><span class="art-star">✳</span></div></div></section><section class="impact"><div class="container impact-grid"><div><strong>04</strong><span>проекта команды</span></div><div><strong>04</strong><span>направления</span></div><div><strong>∞</strong><span>возможностей действовать</span></div></div></section><section class="section"><div class="container two-col"><div><span class="eyebrow">01 / О НАС</span><h2>Учимся менять<br>мир <em>к лучшему.</em></h2></div><div class="section-copy"><p>Enactus Engineering College объединяет студентов, которым интересно работать над идеями и создавать полезные проекты.</p><p class="placeholder">Здесь добавим историю команды, её миссию и достижения.</p>${link('team','Узнать о команде ↗','inline-link')}</div></div></section><section class="section dark-section"><div class="container"><div class="section-heading"><div><span class="eyebrow">02 / КАК МЫ РАБОТАЕМ</span><h2>Разные роли.<br><em>Общее движение.</em></h2></div><p>У каждого отдела своя задача — вместе они помогают идеям становиться проектами.</p></div><div class="direction-list">${Object.entries(departments).map(([id,d],i)=>`<a class="direction-row" href="#/department/${id}"><span class="row-num">0${i+1}</span><strong>${d.title}</strong><span class="row-desc">${d.intro}</span><span class="row-arrow">↗</span></a>`).join('')}</div></div></section><section class="section"><div class="container"><div class="section-heading"><div><span class="eyebrow">03 / НАШИ ИНИЦИАТИВЫ</span><h2>Четыре идеи.<br><em>Четыре пути.</em></h2></div><p>Откройте страницу проекта, чтобы узнать больше о его цели и работе команды.</p></div><div class="project-grid">${projects.map(projectCard).join('')}</div><div class="all-projects">${link('projects','Все проекты команды ↗','inline-link')}</div></div></section><section class="join"><div class="container"><span class="eyebrow">04 / ДАВАЙТЕ ЗНАКОМИТЬСЯ</span><h2>Большие идеи<br>начинаются <em>вместе.</em></h2><p>Хотите присоединиться к команде или обсудить сотрудничество?</p>${link('contacts','Связаться с нами ↗','button button-light')}</div></section></main>${footer()}`;}
function teamPage(){return `${header('team')}${banner('КОМАНДА','Люди, которые<br><em>двигают идеи.</em>','Познакомьтесь с участниками Enactus EC и их ролями.')}<main id="main"><section class="section"><div class="container"><div class="section-heading"><div><span class="eyebrow">СОСТАВ КОМАНДЫ</span><h2>Знакомство <em>впереди.</em></h2></div><p>Добавим имена, фотографии, роли и рассказы участников.</p></div><div class="people-grid">${['Руководство команды','Советники','Участники'].map((n,i)=>`<article class="people-card"><span class="eyebrow">0${i+1} / ENACTUS EC</span><div class="avatar-mark">${['✳','◉','↗'][i]}</div><h3>${n}</h3><p class="placeholder">Состав и информация появятся здесь.</p></article>`).join('')}</div></div></section></main>${footer()}`;}
function departmentsPage(){return `${header('departments')}${banner('ОТДЕЛЫ','Одна команда.<br><em>Много талантов.</em>','Откройте направление, чтобы узнать о его работе и участниках.')}<main id="main"><section class="section"><div class="container direction-cards">${Object.entries(departments).map(([id,d],i)=>`<a class="direction-card" href="#/department/${id}"><span class="eyebrow">0${i+1} / ${d.label}</span><span class="card-symbol">${['✳','◉','↗','⌁'][i]}</span><h2>${d.title}</h2><p>${d.intro}</p><span class="card-link">Открыть отдел <b>↗</b></span></a>`).join('')}</div></section></main>${footer()}`;}
function departmentPage(id){const d=departments[id];if(!d)return missing();return `${header('departments')}${banner(d.label,d.title,d.intro,'Отделы')}<main id="main"><section class="section"><div class="container two-col"><div><span class="eyebrow">ЧЕМ ЗАНИМАЕТСЯ ОТДЕЛ</span><h2>От идеи<br>к <em>результату.</em></h2></div><div class="task-list">${d.work.map((w,i)=>`<div><span>0${i+1}</span><p>${w}</p></div>`).join('')}</div></div></section><section class="section dark-section"><div class="container"><div class="section-heading"><div><span class="eyebrow">ЗНАКОМСТВО С КОМАНДОЙ</span><h2>Люди в <em>${d.title}.</em></h2></div><p>Имена, фото и информацию об участниках добавим по вашим материалам.</p></div><div class="people-grid">${['Руководитель отдела','Участник команды'].map((n,i)=>`<article class="people-card"><span class="eyebrow">0${i+1} / ${d.title.toUpperCase()}</span><div class="avatar-mark">${i?'◉':'✳'}</div><h3>${n}</h3><p class="placeholder">Информация об участнике появится здесь.</p></article>`).join('')}</div></div></section><section class="other-link container">${link('departments','← Все отделы','inline-link')}</section></main>${footer()}`;}
function projectsPage(){return `${header('projects')}${banner('ПРОЕКТЫ','От наблюдения<br><em>к решению.</em>','Четыре страницы для идей, целей, участников и результатов.')}<main id="main"><section class="section"><div class="container project-grid project-grid-page">${projects.map(projectCard).join('')}</div></section></main>${footer()}`;}
function projectPage(id){const p=projects.find(x=>x.id===id);if(!p)return missing();return `${header('projects')}${banner(`ПРОЕКТ · 0${projects.indexOf(p)+1}`,p.name,p.intro,'Проекты')}<main id="main"><section class="section"><div class="container project-detail"><div><span class="eyebrow">ИДЕЯ ПРОЕКТА</span><h2>Решение, которое<br><em>имеет значение.</em></h2><p class="placeholder">Подробности о проблеме и решении добавим по вашему описанию.</p></div><div class="detail-facts">${[['ЦЕЛЬ','Цель проекта будет добавлена.'],['ДЛЯ КОГО','Описание аудитории появится здесь.'],['КОМАНДА','Участники проекта будут представлены здесь.'],['ЭТАП','Текущий этап уточним вместе.']].map(([a,b],i)=>`<div><span>0${i+1} / ${a}</span><p>${b}</p></div>`).join('')}</div></div></section></main>${footer()}`;}
function contactsPage(){return `${header()}${banner('КОНТАКТЫ','Давайте начнём<br><em>разговор.</em>','Новые участники, партнёры и хорошие идеи всегда welcome.')}<main id="main"><section class="section"><div class="container contact-panel"><span class="eyebrow">ENACTUS ENGINEERING COLLEGE</span><h2>Как с нами <em>связаться?</em></h2><p class="placeholder">Добавим официальную почту и ссылки на соцсети.</p></div></section></main>${footer()}`;}
function missing(){return `${header()}${banner('НАВИГАЦИЯ','Такой страницы<br><em>пока нет.</em>','Вернитесь к знакомству с Enactus EC.')}<main id="main" class="container section">${link('','На главную ↗','button button-primary')}</main>${footer()}`;}
function render(){const p=route().split('/');let html;if(!p[0])html=home();else if(p[0]==='team')html=teamPage();else if(p[0]==='departments')html=departmentsPage();else if(p[0]==='department')html=departmentPage(p[1]);else if(p[0]==='projects')html=projectsPage();else if(p[0]==='project')html=projectPage(p[1]);else if(p[0]==='contacts')html=contactsPage();else html=missing();app.innerHTML=html;initReveal();initCardGlow();const b=document.querySelector('.menu-toggle');b?.addEventListener('click',()=>{const open=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',String(!open));document.querySelector('.nav')?.classList.toggle('nav-open',!open);});document.title=p[0]?`${p[0]} — Enactus EC`:'Enactus EC — идеи становятся делом';}
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)});render();

// Gentle pointer parallax makes the hero artwork feel like a live presentation.
const hero = document.querySelector('.hero');
if (hero && matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const setOffset = (name, x, y) => {
    hero.style.setProperty(`--${name}-x`, `${x.toFixed(1)}px`);
    hero.style.setProperty(`--${name}-y`, `${y.toFixed(1)}px`);
  };
  hero.addEventListener('pointermove', (event) => {
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width * 2 - 1;
    const y = (event.clientY - rect.top) / rect.height * 2 - 1;
    hero.style.setProperty('--spot-x', `calc(78% + ${(x * 24).toFixed(1)}px)`);
    hero.style.setProperty('--spot-y', `calc(48% + ${(y * 18).toFixed(1)}px)`);
    setOffset('grid', -x * 10, -y * 8);
    setOffset('orbit-a', x * 5, y * 4);
    setOffset('orbit-b', x * -9, y * -6);
    setOffset('orbit-c', x * 13, y * 9);
    setOffset('card', x * 18, y * 13);
    setOffset('star', x * 22, y * -15);
  });
  hero.addEventListener('pointerleave', () => {
    hero.style.setProperty('--spot-x', '78%');
    hero.style.setProperty('--spot-y', '48%');
    ['grid','orbit-a','orbit-b','orbit-c','card','star'].forEach(name => setOffset(name, 0, 0));
  });
}


let networkFrame = 0;
function initNetworkCanvas() {
  cancelAnimationFrame(networkFrame);
  const canvas = document.querySelector('.network-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const hero = canvas.parentElement;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nodes = [];
  let width = 0, height = 0, pointer = { x: -1000, y: -1000 };
  function resize() {
    const rect = hero.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    width = rect.width; height = rect.height;
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(78, Math.max(34, Math.round(width / 20)));
    nodes.length = 0;
    for (let i = 0; i < count; i++) nodes.push({ x: Math.random()*width, y: Math.random()*height, vx: (Math.random()-.5)*.24, vy: (Math.random()-.5)*.2, r: Math.random()<.12?2.2:1.1, phase: Math.random()*6, warm: i%17===0 });
    paint(false);
  }
  function paint(animate) {
    ctx.clearRect(0, 0, width, height);
    const glow = ctx.createRadialGradient(width*.73, height*.48, 4, width*.73, height*.48, width*.47);
    glow.addColorStop(0, 'rgba(214,94,36,.16)'); glow.addColorStop(.52, 'rgba(135,58,35,.07)'); glow.addColorStop(1, 'rgba(8,15,26,0)');
    ctx.fillStyle = glow; ctx.fillRect(0,0,width,height);
    ctx.save(); ctx.translate(width*.73,height*.49); ctx.rotate(-.22); ctx.setLineDash([3,12]);
    [125,190,260].forEach((radius,i)=>{ctx.beginPath();ctx.ellipse(0,0,radius*1.38,radius*.68,0,0,Math.PI*2);ctx.strokeStyle=`rgba(244,150,84,${.12-i*.026})`;ctx.lineWidth=1;ctx.stroke();});
    ctx.restore(); ctx.setLineDash([]);
    nodes.forEach((n,i)=>{
      if(animate){n.x+=n.vx;n.y+=n.vy;n.phase+=.008;if(n.x<0||n.x>width)n.vx*=-1;if(n.y<0||n.y>height)n.vy*=-1;}
      const dx=n.x-pointer.x,dy=n.y-pointer.y,dist=Math.hypot(dx,dy),near=Math.max(0,1-dist/180);
      const px=n.x+(pointer.x>-500?-dx*near*.055:0), py=n.y+(pointer.y>-500?-dy*near*.055:0);
      for(let j=i+1;j<nodes.length;j++){
        const other=nodes[j],d=Math.hypot(n.x-other.x,n.y-other.y);
        if(d<142){ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(other.x,other.y);ctx.strokeStyle=`rgba(241,165,104,${(.18*(1-d/142)+near*.13).toFixed(3)})`;ctx.lineWidth=.7;ctx.stroke();}
      }
      const pulse=.78+.22*Math.sin(n.phase);
      ctx.beginPath();ctx.arc(px,py,n.r*(1+near*.55),0,Math.PI*2);ctx.fillStyle=near>.15?'rgba(255,225,186,.92)':`rgba(241,169,113,${(.56*pulse).toFixed(2)})`;ctx.fill();
      if(n.r>2){ctx.beginPath();ctx.arc(px,py,9+near*9,0,Math.PI*2);ctx.fillStyle=`rgba(255,111,45,${.10+near*.08})`;ctx.fill();}
    });
    if(animate) networkFrame=requestAnimationFrame(()=>paint(true));
  }
  const onMove=e=>{const rect=canvas.getBoundingClientRect();pointer={x:e.clientX-rect.left,y:e.clientY-rect.top};};
  const onLeave=()=>{pointer={x:-1000,y:-1000};};
  hero.addEventListener('pointermove',onMove);hero.addEventListener('pointerleave',onLeave);
  new ResizeObserver(resize).observe(hero); resize();
  if(!reducedMotion) networkFrame=requestAnimationFrame(()=>paint(true));
}
window.addEventListener('hashchange', initNetworkCanvas);
initNetworkCanvas();





let revealObserver;
function initReveal(){
  if(revealObserver) revealObserver.disconnect();
  const items=app.querySelectorAll('.section-heading,.direction-row,.project-card,.people-card,.direction-card,.impact-grid>div,.join-inner,.page-banner .container');
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){items.forEach(item=>item.classList.add('is-visible'));return;}
  if(!('IntersectionObserver' in window)){items.forEach(item=>item.classList.add('is-visible'));return;}
  revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target);}}),{threshold:.12,rootMargin:'0px 0px -24px 0px'});
  items.forEach((item,i)=>{item.classList.add('reveal');item.style.setProperty('--reveal-delay',`${(i%4)*75}ms`);revealObserver.observe(item);});
}
function initCardGlow(){
  if(matchMedia('(pointer: coarse)').matches)return;
  app.querySelectorAll('.project-card,.direction-row,.direction-card,.people-card').forEach(card=>{
    card.addEventListener('pointermove',event=>{const rect=card.getBoundingClientRect();card.style.setProperty('--glow-x',`${event.clientX-rect.left}px`);card.style.setProperty('--glow-y',`${event.clientY-rect.top}px`);});
  });
}
