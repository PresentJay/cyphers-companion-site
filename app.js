'use strict';
const el = id => document.getElementById(id);
const names = Object.keys(roster).sort((a,b)=>a.localeCompare(b,'ko'));
function portrait(name) {
  const box = document.createElement('span');
  box.className = 'pic';
  box.setAttribute('aria-hidden','true');
  box.textContent = name.slice(0,1);
  const img = new Image();
  img.alt = '';
  img.loading = 'lazy';
  img.referrerPolicy = 'no-referrer';
  img.onerror = () => img.remove();
  img.src = 'https://img-api.neople.co.kr/cy/characters/' + roster[name][0] + '?zoom=2';
  box.append(img);
  return box;
}
let role='전체',page=0;
const size=12;
const normalize = text=>text.replace(/\s/g,'').toLowerCase().replace('시바포','시바').replace(/^j$/,'제이');
function renderGrid() {
  const q = normalize(el('search').value);
  const matches=names.filter(name=>{
    const roles=roster[name].slice(1);
    return (role==='전체'||roles.includes(role)) && [name,...roles].some(v=>normalize(v).includes(q));
  });
  const pages=Math.ceil(matches.length/size);
  el('count').textContent=matches.length ? matches.length+'명 · '+(page*size+1)+'–'+Math.min((page+1)*size,matches.length)+'번째' : '일치하는 캐릭터가 없습니다. 검색어나 역할을 바꿔 보세요.';
  el('grid').replaceChildren(...matches.slice(page*size,(page+1)*size).map(name=>{
    const card=document.createElement('article');
    card.className='hero';
    const body=document.createElement('div');
    const title=document.createElement('strong');
    title.textContent=name;
    body.append(title);
    roster[name].slice(1).forEach((r,i)=>{
      const line=document.createElement('p');
      const text=document.createElement(r===role?'mark':'span');
      text.textContent=(i+1)+'궁 · '+r;
      line.append(text);body.append(line);
    });
    card.append(portrait(name),body);
    return card;
  }));
  el('page').textContent=(pages?page+1:0)+' / '+pages;
  el('prev').disabled=page===0;
  el('next').disabled=page+1>=pages;
  for(const b of el('filters').children)b.setAttribute('aria-pressed',role===b.textContent);
}
for(const r of ['전체','뱅가드','스트라이커','스커미셔','리퍼','레인저','아틸러리','컨트롤러']){
  const b=document.createElement('button');
  b.textContent=r;
  b.onclick=()=>{role=r;page=0;renderGrid()};
  el('filters').append(b);
}
el('search').oninput=()=>{page=0;renderGrid()};
for(const [id,delta] of [['prev',-1],['next',1]])el(id).onclick=()=>{page+=delta;renderGrid();el('heroes').scrollIntoView()};
renderGrid();
