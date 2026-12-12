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
let ranked = true, changed = false;
function renderDemo() {
  el('rank').setAttribute('aria-pressed',ranked);
  el('normal').setAttribute('aria-pressed',!ranked);
  el('state').textContent = ranked
    ? '왼쪽 미아  /  오른쪽 시바  ·  ' + (changed?'아이작 밴':'밴 전')
    : '아군 휴톤  /  웨슬리 ' + (changed?'2궁 · 컨트롤러':'1궁 · 레인저');
  const picks = ranked
    ? changed ? [['휴톤','전방 보강'],['리사','제어 지원']] : [['아이작','전방 보강'],['휴톤','전방 보강']]
    : changed ? [['미아','원거리 공성']] : [['리사','제어 지원']];
  el('picks').replaceChildren(...picks.map(([name,reason],i)=>{
    const row = document.createElement('div');
    row.className = 'pick';
    const label = document.createElement('strong');
    label.textContent = name+' 1궁';
    const tag = document.createElement('span');
    tag.textContent = (i && changed?'대안 · ':'') + reason;
    row.append(portrait(name),label,tag);
    return row;
  }));
  el('why').textContent = ranked
    ? changed ? '아이작이 밴돼 휴톤이 남았어요. 제어가 필요하면 리사도 고려하세요.' : '양쪽 모두 전방을 보강할 수 있어요. 두 후보는 동급입니다.'
    : changed ? '웨슬리가 제어를 맡으니 미아로 원거리 공성을 보완해 보세요.' : '웨슬리가 원거리 화력을 맡으니 리사로 제어를 더해 보세요.';
  el('change').textContent = ranked ? changed?'밴 전으로 돌아가기':'아이작 밴 적용' : changed?'웨슬리 1궁으로 변경':'웨슬리 2궁으로 변경';
}
el('rank').onclick = ()=>{ranked=true; changed=false; renderDemo()};
el('normal').onclick = ()=>{ranked=false; changed=false; renderDemo()};
el('change').onclick = ()=>{changed=!changed; renderDemo()};
renderDemo();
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
