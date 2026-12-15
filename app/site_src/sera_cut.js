/* 세라핌 부록 만화 — guide27/sera/cut3/make.py가 만듦. 직접 고치지 말고 guide27/sera/cut3/days.js를 고친 뒤 다시 만드세요.
   SERACUT["s1215"] = {P:[svg 조각…], CAP:[[설명, 장절]…]} · 색은 감싼 요소의 --main을 따름 */
const SERACUT=(function(){

const M='#4a4a4a', L='color-mix(in srgb,var(--main) 13%,#fff)', L2='color-mix(in srgb,var(--main) 26%,#fff)';
const S=`fill="none" stroke="${M}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"`;
const F=(f)=>`fill="${f}" stroke="${M}" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"`;
const ROBE='M-8 30 L-6 10 Q0 5 6 10 L8 30 Z';
// 사람: o={arm, robe, beard(기본 1), veil(여자), fill}
const man=(x,y,s,o)=>{o=o||{};const beard=o.beard!==0&&!o.veil;return `<g transform="translate(${x} ${y}) scale(${s||1})">
${o.veil?`<path d="M-8.5 -2 Q-9 -10 0 -10 Q9 -10 8.5 -2 L10 14 Q0 9 -10 14Z" ${F(L2)}/>`:''}
${o.robe===''?'':`<path d="${o.robe||ROBE}" ${F(o.fill||L2)}/>`}
<circle cx="0" cy="0" r="7" ${F('#fff')}/>
${beard?`<path d="M-6.6 1.5 Q0 15 6.6 1.5 Q0 5.5 -6.6 1.5Z" fill="${M}"/>`:`<path d="M-2 3.2 Q0 4.6 2 3.2" ${S}/>`}
${o.veil?`<path d="M-7 -1 Q0 -8 7 -1" ${S}/>`:`<path d="M-7 -1.5 Q0 -10.5 7 -1.5 Q0 -5 -7 -1.5Z" fill="${M}"/>`}
<circle cx="-2.4" cy="-.6" r=".8" fill="${M}"/><circle cx="2.4" cy="-.6" r=".8" fill="${M}"/>
${o.arm||''}</g>`};
const noah=(x,y,s,arm,rob,nb)=>man(x,y,s,{arm,robe:rob==='M0 0'?'':rob,beard:nb?0:1});
const ark=(x,y,s,win)=>`<g transform="translate(${x} ${y}) scale(${s||1})">
<path d="M-27 0 Q0 2 27 0 Q25 13 13 13 H-13 Q-25 13 -27 0Z" ${F(L2)}/>
<path d="M-17 0 V-8 Q-17 -9 -16 -9 H16 Q17 -9 17 -8 V0" ${F('#fff')}/>
<path d="M-21 -9 Q0 -21 21 -9 Z" ${F(L2)}/>
${win===0?'':`<rect x="-3" y="-7" width="6" height="5" rx="1" fill="${L}" stroke="${M}" stroke-width=".8"/>`}
<path d="M-22 5 Q0 7 22 5" stroke="${M}" stroke-width=".6" fill="none"/></g>`;
const waves=(y,f)=>`<path d="M-2 ${y} q6 -4 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 V70 H-2Z" fill="${f||L}" stroke="${M}" stroke-width="1"/>`;
const ground=`<path d="M3 54 q24 -1.5 47 0 t47 0" ${S}/>`;
const rain=(n,dy)=>Array.from({length:n},(_,i)=>`<path d="M${6+i*(92/n)} ${14+(i%3)*6+(dy||0)} l-3 8" ${S}/>`).join('');
const cloud=(x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M-22 6 q-8 -2 -4 -9 q4 -6 12 -3 q5 -8 14 -4 q9 -5 15 2 q9 1 7 8 q-1 6 -8 6 Z" ${F(f||L2)}/></g>`;
// 네발짐승: kind 'sheep' | 'long'(목 긴) | 'ram' | 'camel'
const beast=(x,y,s,kind)=>{ const legs=`<path d="M-6 0 V7 M-2 0 V7 M3 0 V7 M7 0 V7" ${S}/>`;
  if(kind==='camel') return `<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M-8 2 V13 M-4 2 V13 M4 2 V13 M8 2 V13" ${S}/><path d="M-11 2 Q-12 -6 -5 -6 Q-2 -14 2 -6 Q10 -8 11 0 Q11 4 6 4 H-7 Q-11 5 -11 2Z" ${F(L2)}/><path d="M9 -3 Q13 -10 13 -17 L17 -17 Q17 -7 12 1Z" ${F(L2)}/><path d="M11 -21 Q11 -24 15 -23 L21 -21 Q23 -19 20 -17 H13 Q11 -18 11 -21Z" ${F(L2)}/><circle cx="15" cy="-20.5" r=".7" fill="${M}"/><path d="M-11 0 q-3 2 -2 6" ${S}/></g>`;
  if(kind==='ram') return `<g transform="translate(${x} ${y}) scale(${s||1})">${legs}<path d="M-9 -1 q-3 -5 2 -7 q2 -4 7 -2 q5 -2 7 2 q4 2 2 6 q1 4 -4 4 h-10 q-5 0 -4 -3Z" ${F('#fff')}/><ellipse cx="11" cy="-6" rx="4" ry="3.4" ${F(L2)}/><path d="M9 -9 q-5 -2 -5 3 q0 4 4 3 q3 -1 1 -3" ${S}/><circle cx="12.4" cy="-6.6" r=".7" fill="${M}"/></g>`;
  return `<g transform="translate(${x} ${y}) scale(${s||1})">${legs}<ellipse cx="0" cy="-2" rx="9" ry="5" ${F('#fff')}/>${kind==='long'?`<path d="M6 -5 L10 -17 L14 -16 L11 -3Z" ${F('#fff')}/><circle cx="12.5" cy="-18" r="3" ${F('#fff')}/>`:`<circle cx="10" cy="-5" r="3.6" ${F(L2)}/>`}</g>` };
const dove=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M-10 2 Q-4 -6 4 -2 L11 -5 L7 1 Q4 8 -6 6 Z" ${F('#fff')}/><path d="M-3 0 Q-2 -12 8 -13 Q6 -5 2 -1" ${F(L)}/><circle cx="-6" cy="1" r=".8" fill="${M}"/><path d="M-10 3 l-4 3" ${S}/><path d="M-14 6 q-6 -2 -8 4 q6 2 8 -4Z" fill="${M}"/></g>`;
const altar=(x,y,s,fire)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M-11 0 V-6 H11 V0 Z M-13 -6 H13 V-11 H-13 Z" ${F(L)}/><path d="M-5 -6 V0 M3 -6 V0" ${S}/>${fire===0?`<path d="M-10 -11 h20 M-9 -13.5 h18 M-7 -16 h14" stroke="${M}" stroke-width="2" stroke-linecap="round"/>`:`<path d="M-5 -11 q-5 -8 2 -12 q-1 5 3 6 q1 -6 -1 -10 q9 6 5 16Z" ${F(L2)}/><path d="M2 -29 q-4 -4 0 -8 q4 -4 0 -7" ${S} stroke-dasharray="2 2"/>`}</g>`;
const bow=(cx,cy,r)=>`<path d="M${cx-r} ${cy} A${r} ${r} 0 0 1 ${cx+r} ${cy}" fill="none" stroke="${M}" stroke-width="2"/><path d="M${cx-r+6} ${cy} A${r-6} ${r-6} 0 0 1 ${cx+r-6} ${cy}" fill="none" stroke="${L2}" stroke-width="3.4"/><path d="M${cx-r+12} ${cy} A${r-12} ${r-12} 0 0 1 ${cx+r-12} ${cy}" fill="none" stroke="${M}" stroke-width="1"/>`;
const rays=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M0 0 L-14 12 M0 0 L-6 16 M0 0 L-18 5 M0 0 L3 17" stroke="${M}" stroke-width="1.1" stroke-linecap="round" stroke-dasharray="3 2.4"/><circle r="5.5" ${F(L2)}/></g>`;
const hill=(d)=>`<path d="${d}" ${F(L)}/>`;
const well=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M-10 0 V-9 H10 V0 Z" ${F(L)}/><ellipse cx="0" cy="-9" rx="10" ry="3" ${F('#fff')}/><path d="M-10 -4.5 H10 M-4 -4.5 V0 M4 -9 V-4.5" ${S}/></g>`;
const jar=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M-2 -7 H2 L2 -5 Q6 -2 4 4 Q0 6 -4 4 Q-6 -2 -2 -5Z" ${F('#fff')}/></g>`;
const tent=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M-24 0 L0 -26 L24 0Z" ${F(L2)}/><path d="M-7 0 L0 -15 L7 0Z" fill="${M}"/><path d="M0 -26 L0 -31" ${S}/></g>`;
const bush=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M-14 0 q-5 -6 1 -10 q-1 -7 7 -7 q4 -6 10 -1 q8 -1 7 7 q6 4 0 11Z" ${F(L2)}/><path d="M-6 -6 l4 4 M3 -10 l-3 5 M8 -4 l-4 3" ${S}/></g>`;
const tree=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M0 0 V-12" stroke="${M}" stroke-width="2.2" stroke-linecap="round"/><path d="M-9 -12 q-4 -8 4 -10 q5 -6 10 0 q8 3 3 10Z" ${F(L2)}/></g>`;

const horse=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M-7 2 L-9 12 M-3 2 V12 M5 2 V12 M9 2 L11 12" ${S}/><path d="M-11 -4 Q-11 -8 -6 -8 H7 Q12 -9 13 -16 L18 -19 L21 -12 L17 -10 Q15 -2 11 2 H-8 Q-11 2 -11 -4Z" ${F(L2)}/><path d="M12 -15 Q8 -13 7 -8" ${S}/><circle cx="17.4" cy="-15" r=".8" fill="${M}"/><path d="M-11 -5 q-5 2 -4 8" ${S}/></g>`;
const chariot=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M-9 -3 V-14 Q-9 -16 -6 -15 L7 -10 V-3Z" ${F(L)}/><circle cx="-1" cy="2" r="7" ${F('#fff')}/><path d="M-1 -5 V9 M-8 2 H6 M-6 -3 L4 7 M4 -3 L-6 7" stroke="${M}" stroke-width=".8"/><path d="M7 -5 H20" ${S}/></g>`;
const wall=(x,dir)=>`<path d="M${x} 62 V20 q${6*dir} -8 ${12*dir} -2 q${5*dir} -6 ${10*dir} 0 V62Z" ${F(L2)}/><path d="M${x+5*dir} 30 q${4*dir} 3 ${8*dir} 0 M${x+8*dir} 42 q${4*dir} 3 ${8*dir} 0 M${x+4*dir} 52 q${4*dir} 3 ${8*dir} 0" ${S}/>`;
const staffArm=`<path d="M5 12 L14 4" ${S}/><path d="M15 -12 V26" stroke="${M}" stroke-width="1.8" stroke-linecap="round"/>`;
const wheat=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M0 0 V-14" ${S}/><path d="M0 -14 q-4 -3 0 -8 q4 5 0 8 M0 -9 q-5 0 -5 -5 M0 -9 q5 0 5 -5" ${F(L2)}/></g>`;
const scale=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M0 0 V-30 M-20 -26 H20 M-8 0 H8" stroke="${M}" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M-20 -26 L-27 -10 M-20 -26 L-13 -10 M20 -26 L13 -10 M20 -26 L27 -10" ${S}/><path d="M-28 -10 H-12 Q-20 -2 -28 -10Z M12 -10 H28 Q20 -2 12 -10Z" ${F(L2)}/><circle cx="0" cy="-30" r="2" fill="${M}"/></g>`;
const heart=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M0 4 q-9 -6 -6 -10 q3 -4 6 1 q3 -5 6 -1 q3 4 -6 10Z" ${F(L2)}/></g>`;
const elder=(x,y,s,o)=>`<g transform="translate(${x} ${y}) scale(${s||1})">${man(0,0,1,Object.assign({arm:`<path d="M6 13 L12 16" ${S}/><path d="M13 12 V30" stroke="${M}" stroke-width="1.6" stroke-linecap="round"/>`},o||{}))}<path d="M-6.6 1.5 Q0 17 6.6 1.5 Q0 5.5 -6.6 1.5Z" ${F('#fff')}/><path d="M-7 -1.5 Q0 -10.5 7 -1.5 Q0 -5 -7 -1.5Z" ${F('#fff')}/></g>`;
const tamb=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><circle r="5.5" ${F('#fff')}/><circle r="3" ${F(L2)}/><path d="M7 -6 l3 -3 M9 0 h4 M7 6 l3 3" ${S}/></g>`;


const K={M,L,L2,S,F,man,ark,waves,ground,rain,cloud,beast,dove,altar,bow,rays,hill,well,jar,tent,bush,tree,horse,chariot,wall,wheat,scale,heart,elder,tamb};
return (function(K){
const {M,L,L2,S,F,man,ark,waves,ground,rain,cloud,beast,dove,altar,bow,rays,hill,well,jar,tent,bush,tree,horse,chariot,wall,wheat,scale,heart,elder,tamb}=K;
const g=ground, G=(x,y,s,b,r)=>`<g transform="translate(${x} ${y}) scale(${s||1})${r?` rotate(${r})`:''}">${b}</g>`;
const ln=(d,w,dash)=>`<path d="${d}" fill="none" stroke="${M}" stroke-width="${w||1.3}" stroke-linecap="round" stroke-linejoin="round"${dash?` stroke-dasharray="${dash}"`:''}/>`;
const sh=(d,f)=>`<path d="${d}" ${F(f||L2)}/>`;
// ── 사람: p(x, 갈래, 몸짓, 크기)  갈래 m 남자 · w 여자 · k 아이 · y 젊은이 · e 노인 · K 왕 · p 제사장 · s 군인 · a 천사
const ARM={u:'M-5 12 L-13 2 M5 12 L13 2',r:'M5 12 L15 6',l:'M-5 12 L-15 6',d:'M-5 12 L-2 20 M5 12 L2 20',g:'M5 12 L16 12',G:'M-5 12 L-16 12',h:'M5 12 L12 1',H:'M-5 12 L-12 1',c:'M-5 12 L-3 4 M5 12 L3 4'};
const SZ={m:.9,w:.86,k:.6,y:.85,e:.9,K:.9,p:.9,s:.85,a:.9};
const arm=(a)=>{ if(!a) return ''; if(a==='s') return ln('M5 12 L14 5')+ln('M15 -10 V28',1.8); if(a==='S') return ln('M-5 12 L-14 5')+ln('M-15 -10 V28',1.8); return ln(ARM[a]||a) };
const p=(x,k,a,s,o)=>{ k=k||'m'; s=s||SZ[k]; let ex=arm(a), opt={};
  if(k==='w') opt.veil=1; if(k==='k'||k==='y'||k==='a'||k==='s') opt.beard=0;
  if(k==='K') ex+=`<path d="M-5 -6 L-6 -13 L-2 -9 L0 -14 L2 -9 L6 -13 L5 -6Z" ${F(L2)}/>`;
  if(k==='p') ex+=`<path d="M-7.2 -3 Q-7 -12 0 -12 Q7 -12 7.2 -3 Q0 -6 -7.2 -3Z" ${F('#fff')}/><rect x="-3" y="14" width="6" height="6" fill="#fff" stroke="${M}" stroke-width=".9"/>`;
  if(k==='s') ex+=`<path d="M-7.6 -2 Q-7 -12 0 -12 Q7 -12 7.6 -2 Q0 -5 -7.6 -2Z" fill="${M}"/>`+(a?'':ln('M5 12 L11 8')+ln('M12 -12 V28',1.5)+`<path d="M12 -17 L9.5 -11 H14.5Z" fill="${M}"/>`);
  if(k==='a') ex+=`<path d="M-7 10 Q-24 -2 -17 22Z M7 10 Q24 -2 17 22Z" ${F('#fff')}/>`;
  if(k==='e') return elder(x,53-30*s,s,a?{arm:ex}:(o||{}));
  return man(x,53-30*s,s,Object.assign(opt,{arm:ex},o||{})) };
const tilt=(x,k,deg,a,s)=>`<g transform="rotate(${deg} ${x} 53)">${p(x,k,a,s)}</g>`;   // 숙임(40쯤)
const lie=(x,k,s,y)=>`<g transform="rotate(90 ${x} ${y||46})">${p(x,k,'',s)}</g>`;       // 누움(머리가 오른쪽)
const crowd=(x,n,s,gap)=>Array.from({length:n},(_,i)=>p(x+i*(gap||12),['m','w','y'][i%3],'',(s||.55)*(i%3===2?.9:1))).join('');
// ── 말·기호
const say=(x,y,s)=>G(x,y,s||1,ln('M-5 -3 q5 -4 10 0 M-6 4 q6 -4 12 0'));
const txt=(x,y,t,z,f)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Noto Sans KR,sans-serif" font-weight="700" font-size="${z||10}" fill="${f||M}">${t}</text>`;
const zz=(x,y)=>txt(x,y,'z',7)+txt(x+5,y-5,'z',9);
const note=(x,y)=>G(x,y,1,`<path d="M0 0 V-9 L6 -11 V-2" fill="none" stroke="${M}" stroke-width="1.2"/><ellipse cx="-2" cy="0" rx="2.4" ry="1.8" fill="${M}"/><ellipse cx="4" cy="-2" rx="2.4" ry="1.8" fill="${M}"/>`);
const xm=(x,y,s)=>G(x,y,s||1,ln('M-5 -5 L5 5 M5 -5 L-5 5',2.2));
const arr=(x1,y1,x2,y2)=>{const a=Math.atan2(y2-y1,x2-x1),c=Math.cos,n=Math.sin;return ln(`M${x1} ${y1} L${x2} ${y2} M${x2} ${y2} L${(x2-5*c(a-.5)).toFixed(1)} ${(y2-5*n(a-.5)).toFixed(1)} M${x2} ${y2} L${(x2-5*c(a+.5)).toFixed(1)} ${(y2-5*n(a+.5)).toFixed(1)}`,1.4)};
const tear=(x,y)=>`<path d="M${x} ${y} q-2.4 4 0 5.4 q2.4 -1.4 0 -5.4Z" ${F('#fff')}/>`;
const dots=(n,x,y,w,h,r,f)=>Array.from({length:n},(_,i)=>`<circle cx="${(x+((i*37)%100)/100*w).toFixed(1)}" cy="${(y+((i*53+17)%100)/100*h).toFixed(1)}" r="${r||1.2}" fill="${f||M}"/>`).join('');
const bub=(x,y,s,b)=>G(x,y,s||1,`<ellipse rx="17" ry="11" ${F('#fff')}/><circle cx="-14" cy="13" r="2.4" ${F('#fff')}/><circle cx="-19" cy="18" r="1.4" ${F('#fff')}/>${b||''}`);
// ── 하늘
const star=(x,y,s)=>G(x,y,s||1,`<path d="M0 -4 L1.2 -1.2 L4 0 L1.2 1.2 L0 4 L-1.2 1.2 L-4 0 L-1.2 -1.2Z" fill="${M}"/>`);
const stars=(n,dy)=>Array.from({length:n},(_,i)=>star(8+i*(86/n)+(i%2)*3,8+((i*7)%5)*4+(dy||0),.55+(i%3)*.2)).join('');
const moon=(x,y)=>`<path d="M${x} ${y-6} a6 6 0 1 0 5 9 a5 5 0 1 1 -5 -9Z" ${F('#fff')}/>`;
const sun=(x,y,s)=>G(x,y,s||1,`<circle r="6" ${F(L2)}/>`+ln('M0 -9 V-12 M0 9 V12 M-9 0 H-12 M9 0 H12 M-6.5 -6.5 L-8.6 -8.6 M6.5 -6.5 L8.6 -8.6 M-6.5 6.5 L-8.6 8.6 M6.5 6.5 L8.6 8.6'));
const night=`<rect x="0" y="3" width="100" height="60" fill="${L}"/>`;
const dark=`<rect x="0" y="3" width="100" height="60" fill="${L2}"/>`;
const pil=(x,fire)=>`<path d="M${x-7} 54 q-5 -10 2 -18 q-7 -8 2 -16 q-3 -8 5 -12 q8 3 4 12 q9 8 1 17 q7 9 1 17Z" ${F(fire?L2:'#fff')}/>`+(fire?ln(`M${x-2} 46 q3 -6 0 -12 M${x+2} 30 q-3 -5 1 -10`):ln(`M${x-3} 44 q4 -2 7 0 M${x-3} 28 q4 -2 6 0`));
// ── 땅·물·집
const mt=(x,w,h,smoke)=>`<path d="M${x-w/2} 54 L${x-3} ${54-h} Q${x} ${52-h} ${x+3} ${54-h} L${x+w/2} 54Z" ${F(L2)}/>`+(smoke?ln(`M${x} ${50-h} q-4 -4 0 -8 q4 -4 0 -8`,1.2,'2 2')+ln(`M${x-6} ${56-h} l-3 -5 M${x+6} ${56-h} l3 -5`):'');
const river=(y)=>waves(y||46);
const rock=(x,s,water)=>G(x,54,s||1,`<path d="M-12 0 Q-13 -14 -4 -16 Q6 -20 11 -10 Q14 -4 12 0Z" ${F(L2)}/>`+ln('M-5 -8 l4 3 M4 -11 l-2 5')+(water?ln('M11 -8 q8 0 9 8 M12 -5 q5 1 5 5',1.2):''));
const stone=(x,y,s)=>G(x,(y==null?54:y),s||1,`<path d="M-6 0 Q-7 -7 0 -7 Q7 -7 6 0Z" ${F(L2)}/>`);
const heap=(x,n,s)=>G(x,54,s||1,Array.from({length:n||6},(_,i)=>{const r=Math.floor((Math.sqrt(8*i+1)-1)/2),c=i-r*(r+1)/2;return ''}).join('')+`<path d="M-15 0 Q-16 -6 -10 -6 Q-9 -12 -3 -11 Q0 -17 5 -11 Q11 -12 11 -6 Q17 -6 15 0Z" ${F(L2)}/>`+ln('M-10 -6 Q-4 -3 -3 0 M-3 -11 Q0 -6 5 -11 M11 -6 Q5 -4 4 0'));
const house=(x,s)=>G(x,54,s||1,`<path d="M-12 0 V-14 H12 V0Z" ${F('#fff')}/><path d="M-14 -14 H14 V-17 H-14Z" ${F(L2)}/><path d="M-3 0 V-9 H3 V0Z" fill="${M}"/>`);
const door=(x,s,blood)=>G(x,54,s||1,`<path d="M-11 0 V-24 H11 V0" ${F('#fff')}/><path d="M-6 0 V-17 H6 V0Z" ${F(L)}/>`+(blood?`<path d="M-8.5 -3 V-20 M8.5 -3 V-20 M-7 -21.5 H7" stroke="${M}" stroke-width="2.6" stroke-linecap="round" fill="none"/>`:''));
const city=(x,s,open)=>G(x,54,s||1,`<path d="M-22 0 V-16 h4 v-3 h4 v3 h5 v-3 h4 v3 h10 v-3 h4 v3 h5 v-3 h4 v3 h4 V0Z" ${F(L2)}/><path d="M-4 0 V-9 Q0 -13 4 -9 V0Z" fill="${open?'#fff':M}" stroke="${M}" stroke-width="1"/>`+ln('M-16 -8 h5 M10 -8 h5 M-14 -3 h4 M12 -4 h4',.9));
const ruin=(x,s)=>G(x,54,s||1,`<path d="M-22 0 V-7 l5 -4 l4 5 l5 -6 l5 7 l6 -4 l5 5 l5 -6 l5 4 l4 -2 V0Z" ${F(L2)}/>`+ln('M-26 -14 l-4 -5 M0 -18 v-6 M24 -14 l4 -5')+stone(-28,0,.6)+stone(29,0,.6));
const tower=(x,s)=>G(x,54,s||1,`<path d="M-14 0 V-9 H14 V0Z M-11 -9 V-18 H11 V-9Z M-8 -18 V-27 H8 V-18Z M-5 -27 V-35 H5 V-27Z" ${F(L2)}/>`+ln('M-7 0 V-9 M0 0 V-9 M7 0 V-9 M-4 -9 V-18 M4 -9 V-18 M0 -18 V-27'));
const pyr=(x,s)=>G(x,54,s||1,`<path d="M-18 0 L0 -24 L18 0Z" ${F(L2)}/>`+ln('M0 -24 L5 0'));
const brick=(x,y,n)=>Array.from({length:n||3},(_,i)=>`<rect x="${x+i*9-(i>2?22.5:0)}" y="${(y==null?54:y)-5-(i>2?5:0)}" width="8" height="5" ${F('#fff')}/>`).join('');
const pit=(x,s)=>G(x,54,s||1,`<ellipse cx="0" cy="0" rx="14" ry="4.5" fill="${M}"/>`+ln('M-16 0 q-2 -3 2 -4 M16 0 q2 -3 -2 -4'));
const bars=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" ${F('#fff')}/>`+Array.from({length:Math.floor(w/5)-1},(_,i)=>ln(`M${x+5+i*5} ${y} V${y+h}`,1.4)).join('');
const cave=(x,s)=>G(x,54,s||1,`<path d="M-30 0 Q-26 -36 4 -36 Q32 -36 32 0Z" ${F(L)}/><path d="M-8 0 Q-8 -18 2 -18 Q12 -18 12 0Z" fill="${M}"/>`);
const ladder=(x,s)=>G(x,54,s||1,ln('M-6 0 L2 -46 M6 0 L12 -46',1.5)+ln('M-4 -9 H8 M-2.5 -18 H9 M-1 -27 H10 M.5 -36 H11'));
const bed=(x,s)=>G(x,54,s||1,`<path d="M-18 -6 H18 V-2 H-18Z" ${F('#fff')}/>`+ln('M-18 -12 V0 M18 -6 V0')+`<path d="M-17 -6 q3 -5 8 0Z" ${F(L2)}/>`);
const throne=(x,s)=>G(x,54,s||1,`<path d="M-9 0 V-26 H9 V0Z" ${F(L2)}/><path d="M-12 0 V-10 H12 V0Z" ${F('#fff')}/>`);
const gate=(x,s)=>G(x,54,s||1,`<path d="M-14 0 V-22 Q0 -34 14 -22 V0 H8 V-18 Q0 -25 -8 -18 V0Z" ${F(L2)}/>`);
const pillar2=(x,s,broken)=>G(x,54,s||1,broken?`<path d="M-4 0 V-14 l3 3 l3 -4 l2 3 V0Z" ${F('#fff')}/><g transform="rotate(${broken*24} 0 -16)"><path d="M-4 -18 V-34 H4 V-19 l-3 -3 l-2 4Z" ${F('#fff')}/></g>`:`<path d="M-4 0 V-34 H4 V0Z M-6 -34 H6 V-37 H-6Z" ${F('#fff')}/>`);
// ── 성막·예배
const tab=(x,s)=>G(x,54,s||1,`<path d="M-22 0 V-12 H22 V0" ${F('#fff')}/><path d="M-9 0 V-20 H12 V0Z" ${F(L2)}/><path d="M-11 -20 H14 V-23 H-11Z" fill="${M}"/><path d="M-1 0 V-10 H4 V0Z" fill="${M}"/>`+ln('M-22 -12 V-15 M-14 -12 V-15 M22 -12 V-15 M17 -12 V-15'));
const arkc=(x,y,s)=>G(x,(y==null?54:y),s||1,`<path d="M-10 0 V-9 H10 V0Z" ${F(L2)}/><path d="M-11 -9 H11 V-11.5 H-11Z" ${F('#fff')}/><path d="M-8 -11.5 q1 -7 7 -5 q-4 1 -3 5Z M8 -11.5 q-1 -7 -7 -5 q4 1 3 5Z" ${F('#fff')}/>`+ln('M-17 -4 H17',1.6));
const lamp=(x,s)=>G(x,54,s||1,ln('M0 0 V-22 M-4 0 H4 M-12 -22 Q-12 -8 0 -8 Q12 -8 12 -22 M-8 -22 Q-8 -12 0 -12 Q8 -12 8 -22 M-4 -22 Q-4 -16 0 -16 Q4 -16 4 -22',1.3)+[-12,-8,-4,0,4,8,12].map(a=>`<path d="M${a} -23 q-2 -3 0 -6 q2 3 0 6Z" ${F(L2)}/>`).join(''));
const table=(x,s,b)=>G(x,54,s||1,`<path d="M-12 -12 H12 V-9 H-12Z" ${F('#fff')}/>`+ln('M-10 -9 V0 M10 -9 V0')+(b===0?'':`<ellipse cx="-5" cy="-14" rx="4" ry="2" ${F(L2)}/><ellipse cx="5" cy="-14" rx="4" ry="2" ${F(L2)}/>`));
const tabl=(x,y,s)=>G(x,y,s||1,`<path d="M-9 8 V-4 Q-9 -9 -4.5 -9 Q0 -9 0 -4 V8Z M0 8 V-4 Q0 -9 4.5 -9 Q9 -9 9 -4 V8Z" ${F('#fff')}/>`+ln('M-7 -2 h5 M-7 1.5 h5 M-7 5 h5 M2 -2 h5 M2 1.5 h5 M2 5 h5',.8));
const scroll=(x,y,s)=>G(x,y,s||1,`<path d="M-7 -6 H7 V6 H-7Z" ${F('#fff')}/><ellipse cx="-7" cy="0" rx="1.8" ry="6.5" ${F(L2)}/><ellipse cx="7" cy="0" rx="1.8" ry="6.5" ${F(L2)}/>`+ln('M-4 -3 h8 M-4 0 h8 M-4 3 h6',.8));
const fire=(x,y,s)=>G(x,(y==null?54:y),s||1,`<path d="M-5 0 q-5 -8 2 -12 q-1 5 3 6 q1 -6 -1 -10 q9 6 5 16Z" ${F(L2)}/>`);
const smoke=(x,y)=>ln(`M${x} ${y} q-4 -4 0 -8 q4 -4 0 -8`,1.2,'2 2');
const horn=(x,y,s,r)=>G(x,y,s||1,`<path d="M-8 3 Q0 5 6 -1 Q9 -4 9 -8 L12 -7 Q12 -1 8 3 Q2 8 -8 5Z" ${F('#fff')}/>`,r);
const censer=(x,y,s)=>G(x,y,s||1,`<path d="M-4 0 Q-5 -5 0 -5 Q5 -5 4 0Z" ${F(L2)}/>`+smoke(0,-6));
const basin=(x,s)=>G(x,54,s||1,`<path d="M-9 -10 Q0 -3 9 -10Z" ${F('#fff')}/>`+ln('M0 -6 V0 M-5 0 H5',1.5));
const calf=(x,s)=>G(x,54,s||1,`<path d="M-9 0 H9 V-4 H-9Z" ${F('#fff')}/>`+ln('M-5 -4 V-9 M-2 -4 V-9 M3 -4 V-9 M6 -4 V-9')+`<path d="M-8 -9 Q-9 -15 -3 -15 H5 L8 -20 L10 -15 Q12 -11 8 -10 Q6 -8 4 -9Z" ${F(L2)}/>`+ln('M6 -19 q-3 -3 -5 0'));
// ── 짐승(발이 땅에 닿게)
const A=(k,x,s,y)=>{ s=s||.9; const b=(y==null?54:y); if(k==='camel') return beast(x,b-13*s,s,'camel'); if(k==='horse') return horse(x,b-12*s,s); if(k==='donkey') return horse(x,b-12*s*.72,s*.72)+ln(`M${x+12*s*.72} ${b-12*s*.72-17*s*.72} l-1 -5 M${x+14.5*s*.72} ${b-12*s*.72-18*s*.72} l1 -5`,1.6);
  if(k==='cow') return G(x,b-7*s,s,ln('M-7 0 V7 M-3 0 V7 M4 0 V7 M8 0 V7')+`<path d="M-11 -2 Q-11 -9 -5 -9 H7 Q11 -9 11 -3 Q11 2 6 2 H-7 Q-11 2 -11 -2Z" ${F('#fff')}/><path d="M9 -8 Q16 -10 16 -4 Q16 0 11 0Z" ${F(L2)}/>`+ln('M11 -9 q0 -4 3 -5 M14 -9 q2 -3 5 -3')+`<circle cx="13.6" cy="-5" r=".7" fill="${M}"/>`);
  if(k==='goat') return G(x,b-7*s,s,ln('M-6 0 V7 M-2 0 V7 M3 0 V7 M7 0 V7')+`<ellipse cx="0" cy="-2" rx="9" ry="4.6" ${F('#fff')}/><path d="M7 -7 Q13 -10 15 -5 Q14 -1 9 -1Z" ${F(L2)}/>`+ln('M9 -8 l-4 -6 M11 -9 l-2 -7 M13 -1 l1 4 M-9 -4 l-3 -4')+`<circle cx="12" cy="-5.6" r=".7" fill="${M}"/>`);   // 염소(곧은 뿔, 수염)
  return beast(x,b-7*s,s,k==='sheep'?'':k) };
const flock=(x,n,s)=>Array.from({length:n},(_,i)=>A('sheep',x+i*14*(s||.6)/.6,(s||.6))).join('');
const snake=(x,y,s)=>G(x,y,s||1,`<path d="M-12 4 q4 -8 8 0 t8 0 q3 -5 6 -8" fill="none" stroke="${M}" stroke-width="2.4" stroke-linecap="round"/><circle cx="10.6" cy="-4.6" r="2.2" fill="${M}"/>`+ln('M12.5 -5.5 l3 -1.5',.9));
const frog=(x,y,s)=>G(x,y,s||1,`<path d="M-5 0 Q-5 -6 0 -6 Q5 -6 5 0Z" ${F(L2)}/><circle cx="-2.4" cy="-6" r="1.5" ${F('#fff')}/><circle cx="2.4" cy="-6" r="1.5" ${F('#fff')}/>`+ln('M-5 0 l-3 1 M5 0 l3 1'));
const bird=(x,y,s)=>dove(x,y,s||.6).replace(/<path d="M-10 3 l-4 3"[^>]*\/><path d="M-14 6[^>]*\/>/,'');
const fish=(x,y,s)=>G(x,y,s||1,`<path d="M-7 0 Q0 -5 6 0 Q0 5 -7 0Z M6 0 L10 -3 V3Z" ${F('#fff')}/><circle cx="-3.5" cy="-.6" r=".7" fill="${M}"/>`);
const lion=(x,s)=>G(x,54-7*(s||1),s||1,ln('M-7 0 V7 M-3 0 V7 M4 0 V7 M8 0 V7')+`<path d="M-11 -2 Q-11 -8 -5 -8 H6 Q10 -8 10 -3 Q10 2 6 2 H-7 Q-11 2 -11 -2Z" ${F('#fff')}/><circle cx="11" cy="-7" r="6" ${F(L2)}/><circle cx="11" cy="-7" r="3.2" ${F('#fff')}/>`+ln('M-11 -4 q-5 -2 -5 -7'));
// ── 물건
const sack=(x,y,s)=>G(x,(y==null?54:y),s||1,`<path d="M-6 0 Q-9 -8 -3 -12 L-4 -15 H4 L3 -12 Q9 -8 6 0Z" ${F('#fff')}/>`+ln('M-3 -12 H3'));
const coin=(x,y,n)=>Array.from({length:n||3},(_,i)=>`<circle cx="${x+i*5}" cy="${y-(i%2)*3}" r="2.8" ${F(i%2?'#fff':L2)}/>`).join('');
const cup=(x,y,s)=>G(x,y,s||1,`<path d="M-4 -6 H4 Q4 0 0 1 Q-4 0 -4 -6Z" ${F(L2)}/>`+ln('M0 1 V5 M-3 5 H3',1.4));
const crown=(x,y,s)=>G(x,y,s||1,`<path d="M-6 3 L-7 -5 L-3 -1 L0 -6 L3 -1 L7 -5 L6 3Z" ${F(L2)}/>`);
const sword=(x,y,s,r)=>G(x,y,s||1,`<path d="M-1.4 4 V-12 L0 -15 L1.4 -12 V4Z" ${F('#fff')}/>`+ln('M-4 4 H4 M0 4 V9',1.8),r);
const spear=(x,y,s,r)=>G(x,y,s||1,ln('M0 14 V-12',1.5)+`<path d="M0 -17 L-2.5 -11 H2.5Z" fill="${M}"/>`,r);
const shield=(x,y,s)=>G(x,y,s||1,`<circle r="6" ${F(L2)}/><circle r="1.6" fill="${M}"/>`);
const grape=(x,y,s)=>G(x,y,s||1,[[-3,0],[1,0],[5,0],[-1,3.4],[3,3.4],[1,6.8]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="2.2" ${F(L2)}/>`).join('')+ln('M1 -2 V-6'));
const fruit=(x,y,s)=>G(x,y,s||1,`<circle r="3.4" ${F('#fff')}/>`+ln('M0 -3.4 q1 -3 3 -3'));
const ftree=(x,s)=>tree(x,54,s||1.5)+dots(4,x-9*(s||1.5)/1.5,54-34*(s||1.5)/1.5*1,16,9,1.8,'#fff').replace(/fill="#fff"/g,`fill="#fff" stroke="${M}" stroke-width=".8"`);
const palm=(x,s)=>G(x,54,s||1,ln('M0 0 Q2 -12 0 -24',2)+`<path d="M0 -24 q-10 -6 -14 2 q8 -3 14 -2 q-4 -10 -12 -9 q8 1 12 9 q2 -10 10 -10 q-6 3 -10 10 q8 -6 14 0 q-8 -2 -14 0Z" ${F(L2)}/>`);
const reed=(x,n)=>Array.from({length:n||4},(_,i)=>ln(`M${x+i*5} 56 q${i%2?2:-2} -10 0 -${16+(i%3)*3}`)+`<ellipse cx="${x+i*5}" cy="${38-(i%3)*3}" rx="1.3" ry="3" fill="${M}"/>`).join('');
const bask=(x,y,s,baby)=>G(x,y,s||1,`<path d="M-9 0 Q-8 7 0 7 Q8 7 9 0Z" ${F(L2)}/>`+ln('M-6 3 H6')+(baby?`<circle cx="0" cy="-2" r="3.4" ${F('#fff')}/><circle cx="-1.1" cy="-2.4" r=".5" fill="${M}"/><circle cx="1.1" cy="-2.4" r=".5" fill="${M}"/>`:''));
const baby=(x,y,s)=>G(x,y,s||1,`<path d="M-6 0 Q-6 6 0 6 Q7 6 8 1 Q4 -3 -6 0Z" ${F('#fff')}/><circle cx="-5" cy="-2" r="3.4" ${F('#fff')}/><circle cx="-6" cy="-2.4" r=".5" fill="${M}"/><circle cx="-3.8" cy="-2.4" r=".5" fill="${M}"/>`);
const bread=(x,y,s)=>G(x,y,s||1,`<ellipse rx="5" ry="2.6" ${F(L2)}/>`);
const bowl=(x,y,s)=>G(x,y,s||1,`<path d="M-6 -3 H6 Q5 3 0 3 Q-5 3 -6 -3Z" ${F(L2)}/>`+ln('M-2 -5 q1 -2 0 -4 M2 -5 q1 -2 0 -4',.9));
const coat=(x,y,s)=>G(x,y,s||1,`<path d="M-7 -8 L-13 -3 L-10 2 L-7 0 V10 H7 V0 L10 2 L13 -3 L7 -8 Q0 -4 -7 -8Z" ${F('#fff')}/>`+ln('M-3.5 -5 V10 M0 -4.5 V10 M3.5 -5 V10',1));
const rope=(x1,y1,x2,y2)=>ln(`M${x1} ${y1} Q${(x1+x2)/2+3} ${(y1+y2)/2} ${x2} ${y2}`,1.6,'2.2 1.6');
const ring=(x,y,s)=>G(x,y,s||1,`<circle r="3.6" fill="none" stroke="${M}" stroke-width="1.6"/><circle cx="0" cy="-4" r="1.8" ${F(L2)}/>`);
const sandal=(x,y,s)=>G(x,y,s||1,`<path d="M-6 0 Q-6 -3 0 -3 H5 Q8 -3 8 0Z" ${F(L2)}/>`+ln('M-2 -3 q2 -4 5 0'));
const pole=(x,s)=>G(x,54,s||1,ln('M0 0 V-34 M-7 -27 H7',1.8)+`<path d="M-6 -20 q4 -6 8 -2 t-4 -8 q4 -2 5 -6" fill="none" stroke="${M}" stroke-width="2.2" stroke-linecap="round"/><circle cx="3" cy="-36" r="2" fill="${M}"/>`);
const rod=(x,y,s,bud)=>G(x,y,s||1,ln('M0 14 V-12',1.8)+(bud?`<path d="M0 -12 q-5 -1 -5 -6 q5 0 5 6 M0 -6 q5 -1 5 -6 q-5 0 -5 6 M0 -1 q-5 -1 -5 -6 q5 0 5 6" ${F(L2)}/><circle cx="0" cy="-14" r="2" ${F('#fff')}/>`:''));
const plot=(x,y,w,h,n)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" ${F('#fff')}/>`+Array.from({length:(n||3)-1},(_,i)=>ln(`M${x+(i+1)*w/(n||3)} ${y} V${y+h}`,1,'2 2')).join('')+ln(`M${x} ${y+h/2} H${x+w}`,1,'2 2');
const sheaf=(x,s)=>G(x,54,s||1,`<path d="M-5 0 L-2 -8 L-7 -17 H7 L2 -8 L5 0Z" ${F(L2)}/>`+ln('M-3 -8 H3 M-3 -17 v-3 M0 -17 v-4 M3 -17 v-3'));
const bone=(x,y,s)=>G(x,y,s||1,ln('M-6 0 H6',2.4)+`<circle cx="-7" cy="-1.5" r="1.8" fill="${M}"/><circle cx="-7" cy="1.5" r="1.8" fill="${M}"/><circle cx="7" cy="-1.5" r="1.8" fill="${M}"/><circle cx="7" cy="1.5" r="1.8" fill="${M}"/>`);
const jawb=(x,y,s)=>G(x,y,s||1,`<path d="M-8 -4 Q0 -6 8 -2 L9 2 Q0 -1 -6 3Z" ${F('#fff')}/>`+ln('M-4 -1 v2 M0 -1.6 v2 M4 -1 v2',.8));
const fox=(x,s)=>G(x,54-5*(s||1),s||1,ln('M-5 0 V5 M4 0 V5')+`<path d="M-8 0 Q-8 -5 -2 -5 H5 L9 -9 L9 -4 L12 -2 L7 1 H-5Z" ${F(L2)}/>`+ln('M-8 -2 q-6 -1 -8 -6',2)+fire(-16,-8,.5));
const hair=(x,y,s)=>G(x,y,s||1,ln('M-4 0 q-3 8 0 16 M0 0 q-2 8 1 17 M4 0 q-1 8 3 15',1.6));
const mill=(x,s)=>G(x,54,s||1,`<ellipse cx="0" cy="-4" rx="11" ry="4" ${F(L2)}/><ellipse cx="0" cy="-9" rx="9" ry="3.4" ${F('#fff')}/>`+ln('M0 -9 V-16 H10',1.6));
const fleece=(x,y,s)=>G(x,(y==null?54:y),s||1,`<path d="M-9 0 q-4 -4 1 -6 q1 -5 6 -3 q4 -4 8 0 q5 0 4 5 q3 3 -2 4Z" ${F('#fff')}/>`);
const torch=(x,y,s)=>G(x,y,s||1,ln('M0 0 V10',1.8)+fire(0,0,.6));
const nail=(x,y,s,r)=>G(x,y,s||1,ln('M0 -8 V8',1.8)+ln('M-3 -8 H3',2),r);
const hammer=(x,y,s,r)=>G(x,y,s||1,ln('M0 -4 V10',1.6)+`<rect x="-5" y="-9" width="10" height="5" ${F(L2)}/>`,r);
const thorn=(x,s)=>G(x,54,s||1,ln('M0 0 V-16 M0 -6 l-8 -6 M0 -9 l8 -6 M0 -16 l-5 -6 M0 -16 l5 -6 M-4 -9 l-1 -4 M4 -12 l1 -4 M-3 -19 l-3 0 M3 -19 l3 0',1.5));
const olive=(x,s)=>tree(x,54,s||1.3);
const vine=(x,s)=>G(x,54,s||1,ln('M0 0 Q-4 -10 2 -18 Q6 -24 0 -28',1.6)+grape(6,-14,.8)+grape(-7,-9,.7));
const wine=(x,s)=>G(x,54,s||1,`<path d="M-14 0 V-9 H14 V0Z" ${F(L)}/>`+ln('M-14 -9 q14 5 28 0')+grape(-4,-12,.7)+grape(5,-12,.7));
const hand=(x,y,s,r)=>G(x,y,s||1,`<path d="M-4 6 V-2 Q-4 -4 -2.6 -4 V-8 q1.2 -1.5 2.4 0 V-9 q1.2 -1.5 2.4 0 V-8 q1.2 -1.5 2.4 0 V2 Q5 6 2 6Z" ${F('#fff')}/>`,r);
const eph=(x,y,s)=>G(x,y,s||1,`<path d="M-6 -8 H-3 Q0 -5 3 -8 H6 V8 H-6Z" ${F(L2)}/>`+ln('M-6 2 H6'));
const idol=(x,s)=>G(x,54,s||1,`<path d="M-6 0 H6 V-3 H-6Z" ${F('#fff')}/><path d="M-4 -3 V-14 Q-4 -19 0 -19 Q4 -19 4 -14 V-3Z" ${F(L2)}/><circle cx="-1.5" cy="-14" r=".7" fill="${M}"/><circle cx="1.5" cy="-14" r=".7" fill="${M}"/>`+ln('M-2 -10 h4',.9));
const lot=(x,y)=>`<rect x="${x-3.5}" y="${y-3.5}" width="7" height="7" rx="1.2" ${F('#fff')}/><circle cx="${x}" cy="${y}" r=".9" fill="${M}"/>`;
const map=(x,y,w,h)=>`<path d="M${x} ${y} H${x+w} V${y+h} H${x}Z" ${F('#fff')}/>`+ln(`M${x+w*.3} ${y} q4 ${h*.5} -2 ${h} M${x+w*.62} ${y} q-5 ${h*.4} 3 ${h} M${x} ${y+h*.5} q${w*.5} -4 ${w} 2`,1,'2 2');
const way=(d)=>ln(d,1.2,'2.4 2.4');

// ── 2026-12-15 감수 반영으로 더한 조각
const bros=(x,n,s,gap)=>Array.from({length:n},(_,i)=>p(x+i*(gap||12),['m','y'][i%2],'',(s||.55)*(i%2?.92:1))).join('');   // 남자만의 무리(형들·아들들)
const burst=(x,y,s)=>G(x,y,s||1,ln('M0 -6 V-22 M0 6 V22 M-6 0 H-24 M6 0 H24 M-4.5 -4.5 L-16 -16 M4.5 -4.5 L16 -16 M-4.5 4.5 L-16 16 M4.5 4.5 L16 16',1.4,'3 2.4'));   // 해 없는 빛
const seal=(x,y,s)=>G(x,y,s||1,ln('M0 -3 q-8 -9 0 -12 q8 3 0 12',1.1)+`<rect x="-2.6" y="-3" width="5.2" height="7.5" rx="1.2" ${F(L2)}/>`);   // 도장과 끈
const skin=(x,y,s)=>G(x,y,s||1,`<path d="M-2 -7 H2 L3 -4 Q8 2 4 8 Q0 10 -4 8 Q-8 2 -3 -4Z" ${F(L2)}/>`+ln('M-2 -5 H2'));   // 가죽부대
const sitw=(x,s)=>man(x,54-22*(s||.85),s||.85,{veil:1,robe:'M-9 22 L-6 10 Q0 5 6 10 L15 22 Z',arm:`<path d="M-7.2 .5 Q0 3 7.2 .5 Q7 8 0 8.6 Q-7 8 -7.2 .5Z" ${F(L2)}/>`});   // 얼굴을 가리고 앉은 여자
// ── 2026-12-15 출애굽기 감수 반영으로 더한 조각
const fly=(x,y,s)=>G(x,y,s||1,`<ellipse cx="-2.6" cy="-2" rx="3" ry="1.6" ${F('#fff')} transform="rotate(-30 -2.6 -2)"/><ellipse cx="2.6" cy="-2" rx="3" ry="1.6" ${F('#fff')} transform="rotate(30 2.6 -2)"/><ellipse rx="1.8" ry="2.6" fill="${M}"/>`);
const locust=(x,y,s)=>G(x,y,s||1,`<path d="M-8 0 Q-2 -4 8 -1 Q2 3 -8 0Z" ${F(L2)}/><circle cx="8" cy="-1.4" r="1.6" fill="${M}"/>`+ln('M-2 1 L-6 -6 L-10 2 M3 1 l1 4 M6 0 l2 4 M8 -3 l3 -4',1.1));
const hyssop=(x,y,s)=>G(x,y,s||1,ln('M0 10 V0 M0 0 L-5 -8 M0 0 L-2 -10 M0 0 L2 -10 M0 0 L5 -8 M-2 2 H2',1.3)+ln('M-5 -8 l-2 1 M-5 -8 l1 -2 M5 -8 l2 1 M5 -8 l-1 -2 M-2 -10 l-2 -1 M2 -10 l2 -1',1));
const balt=(x,s)=>G(x,54,s||1,`<path d="M-11 0 V-13 H11 V0Z" ${F(L2)}/><path d="M-11 -13 L-13 -18 L-8 -13Z M11 -13 L13 -18 L8 -13Z" ${F('#fff')}/>`+ln('M-11 -6 H11 M-6 -6 V0 M0 -6 V0 M6 -6 V0',.9)+fire(0,-13,.8));   // 번제단(네모 몸, 모퉁이 뿔)
const ialt=(x,s)=>G(x,54,s||1,`<path d="M-5 0 V-20 H5 V0Z" ${F(L2)}/><path d="M-5 -20 L-6.5 -24 L-2.5 -20Z M5 -20 L6.5 -24 L2.5 -20Z" ${F('#fff')}/>`+ln('M-5 -16 H5',.9)+smoke(0,-22));   // 분향단(높고 좁은 몸)
// ── 2026-12-15 민수기 감수 반영으로 더한 조각
const cov=(x,y,s)=>G(x,y,s||1,`<path d="M-11 9 V-3 Q0 -12 11 -3 V9Z" ${F(L2)}/>`+ln('M-6 -6 V9 M0 -7.5 V9 M6 -6 V9',.9));   // 보로 덮은 성물(멜 때)
const wag=(x,s)=>G(x,54,s||1,`<path d="M-12 -6 V-14 Q0 -25 12 -14 V-6Z" ${F('#fff')}/><path d="M-13 -6 H13 V-3 H-13Z" ${F(L2)}/><circle cx="-7" cy="-3" r="3.6" ${F('#fff')}/><circle cx="7" cy="-3" r="3.6" ${F('#fff')}/>`+ln('M13 -5 H21',1.4));   // 덮개 있는 수레
const trump=(x,y,s,r)=>G(x,y,s||1,`<path d="M-14 -1 H6 L14 -5 V5 L6 1 H-14Z" ${F('#fff')}/>`,r);   // 곧은 은 나팔
const D={};
const day=(n,a)=>{ D[n]={P:a.map(c=>c[0]),CAP:a.map(c=>[c[1],c[2]])} };

/* 세라핌 부록 만화(12-15 목사님: 12/15부터 3단계 틀, 2쪽 만화). 고친 뒤 python3 guide27/sera/cut3/make.py
   12-15 목사님 "만화를 보니 단순한 나열에 불과해 보입니다. 만화도 플롯을 따라 만드세요."
   → 한 회 = 다섯 줄. 줄마다 이야기의 한 걸음(처음 → 깊어짐 → 꺾임 → 달라짐 → 끝, 본문 구조가 있으면 A·B·X·B′·A′와 겹침)이고
     한 줄 세 칸이 그 걸음 안에서 '문제 → 일 → 결과'로 이어진다. 같은 주인공(야곱, 딸 시온, 요셉, 시온)이 줄을 건너 이어진다.
   sday(키, [[줄 이름, [[그림, 설명(12자 안팎), 장절] ×3]] ×5]). 장절·글은 개역개정과 대조함.
   하나님은 사람 모습으로 그리지 않음(빛 rays·burst, 말씀 줄 say).
   12-15 GPT 감수(34건) 반영: 인물 이름표(tg), 설명을 그 장면의 사건으로, 12/22 끝 두 줄 다시 짬. 거른 것: A·B·X 줄 이름, 조각만 남는 인용. */
const sday=(n,rows)=>{ const a=[].concat(...rows.map(r=>r[1])); D[n]={P:a.map(c=>c[0]),CAP:a.map(c=>[c[1],c[2]]),R:rows.map(r=>r[0])} };
const magi=(x,s,a)=>p(x,'m',a||'',s||.8,{fill:'#fff'})+crown(x,54-30*(s||.8)-12*(s||.8),.55*(s||.8)/.8);
const bt=(x,y,t,s)=>bub(x,y,s||.8,txt(0,2.6,t,7));   // 말풍선(글 짧게)
const Y=(x,a,s,o)=>p(x,'y',a||'',s||.8,o);            // 1215 주인공 야곱
const W=(x,a,s,o)=>p(x,'w',a||'',s||.8,o);            // 1222·1229 주인공 딸 시온·시온
const tg=(x,y,t)=>txt(x,y,t,6.5);                       // 이름표
const up=(dy,b)=>`<g transform="translate(0 ${dy})">${b}</g>`;   // 위로 올림(성벽 위)
const bent=(x)=>ln(`M${x} 56 q-1 -8 1 -14 l8 -5`,1.3)+ln(`M${x+6} 56 q2 -10 0 -19`)+ln(`M${x+12} 56 q-2 -9 0 -17`);   // 꺾일 듯 상한 갈대

// ── 12/15 이사야 40–43장: 지친 야곱 → 열방과 다른 야곱 → 종의 사명과 야곱의 현실 → 함께하신다는 약속 → 새 일
sday('s1215',[
 ['처음 · 40장 지친 야곱',[
  [night+ground+city(80,.8)+tilt(36,'y',28,'',.8)+tear(48,30)+bt(66,16,'숨겨졌어'),'야곱이 탄식했어요','40:27'],
  [night+stars(8)+ground+Y(40,'h')+rays(92,6),'눈을 높이 들어 보라','40:26'],
  [g+bird(72,16,1.2)+Y(36,'u')+ln('M54 30 q6 -4 12 0 M50 38 q6 -4 12 0',1,'2 2'),'새 힘을 얻으리니','40:31']]],
 ['깊어짐 · 41장 열방과 다른 야곱',[
  [g+idol(62,1.3)+p(32,'m','r',.75)+hammer(78,28,.9,30)+tg(32,10,'열방'),'열방은 우상을 세웠어요','41:7'],
  [g+rays(90,8)+say(72,22)+tilt(40,'y',-10,'',.8)+tear(50,30)+tg(24,14,'야곱'),'두려워하지 말라','41:10'],
  [g+rays(90,8)+say(72,22)+Y(44)+heart(60,30,.7)+tg(44,12,'야곱'),'내가 너를 도울 것이라','41:14']]],
 ['꺾임 · 42장 종의 사명과 야곱의 현실',[
  [g+bent(8)+p(48,'m','',.85)+ln('M70 50 Q78 56 86 50 Z',1.3)+fire(78,50,.35)+tg(48,10,'종'),'상한 갈대를 꺾지 아니하며','42:3'],
  [g+burst(50,14,.6)+p(50,'m','',.8)+crowd(6,2,.5,11)+crowd(74,2,.5,11)+tg(50,38,'종'),'이방의 빛이 되게','42:6'],
  [g+tilt(46,'y',-20,'',.8)+bt(74,16,'안 보여')+xm(26,20,.6)+tg(14,40,'야곱'),'보아도 유의하지 않아요','42:20']]],
 ['달라짐 · 43:1–2 함께하신다는 약속',[
  [g+rays(90,8)+say(72,22)+Y(42)+heart(60,24,1),'너는 내 것이라','43:1'],
  [waves(42)+Y(50)+rays(90,6),'물 가운데로 지날 때','43:2'],
  [g+fire(26,54,1.4)+fire(74,54,1.4)+Y(50)+rays(90,6),'함께하겠다고 하셨어요','43:2']]],
 ['끝 · 43:5–21 새 일의 약속',[
  [g+crowd(2,2,.5,10)+crowd(78,2,.5,10)+arr(24,36,36,36)+arr(76,36,64,36)+Y(50),'동쪽에서, 서쪽에서','43:5'],
  [g+Y(28,'r')+say(44,22)+crowd(56,3,.5,12),'너희는 나의 증인','43:10'],
  [g+palm(88,.9)+way('M4 52 Q40 46 70 44')+ln('M4 58 Q40 52 96 50',1.4)+Y(40,'r'),'내가 새 일을 행하리니','43:19']]],
]);

// ── 12/22 미가 4–7장 (A 4장 · B 5장 · X 6장 · B′ 7:1–14 · A′ 7:18–20): 고통 속 구원의 약속 → 다스릴 자 → 주께서 구하시는 삶 → 주를 바라봄 → 언약을 지키심
sday('s1222',[
 ['A · 4장 고통 속 구원의 약속',[
  [g+mt(72,56,34)+crowd(6,4,.5,10)+arr(50,40,58,32)+tg(72,12,'끝날'),'여호와의 산에 올라가서','4:1–2'],
  [night+ground+W(40)+tear(50,30)+bt(70,16,'왕이 없어')+tg(20,14,'이제'),'어찌하여 부르짖느냐','4:9'],
  [g+city(80,.8)+way('M6 52 Q30 50 60 48')+W(38,'r')+rays(14,6),'거기서 구원을 얻으리니','4:10']]],
 ['B · 5장 다스릴 자의 약속',[
  [g+city(50,1.1)+W(50,'',.4)+p(12,'s','',.7)+p(88,'s','',.7)+p(26,'s','',.6)+p(74,'s','',.6),'우리를 에워쌌으니','5:1'],
  [g+hill('M0 54 Q20 44 40 54')+hill('M60 54 Q80 44 100 54')+house(50,.7)+txt(50,32,'작을지라도',7)+tg(50,16,'베들레헴')+arr(62,46,80,46),'작은 베들레헴에서','5:2'],
  [g+p(30,'m','r',.85)+rod(42,36,.8)+flock(52,2,.6)+W(86,'',.6)+tg(30,10,'다스릴 자'),'서서 목축하니','5:4']]],
 ['X · 6장 주께서 구하시는 삶',[
  [g+mt(30,50,30)+mt(72,44,24)+W(56,'',.62)+say(72,14)+rays(92,6),'변론을 들으라','6:2–4'],
  [g+W(34)+A('cow',68,.8)+txt(50,20,'?',16),'무엇을 가지고 나아갈까','6:6'],
  [g+way('M4 56 Q40 52 96 50')+scale(24,46,.55)+heart(50,30,.9)+W(76,'',.72)+rays(96,4),'정의·인자·겸손','6:8']]],
 ['B′ · 7:1–14 주를 바라보는 시온',[
  [g+W(30)+tear(40,30)+vine(66,1.1)+xm(80,22,.6),'경건한 자가 끊어졌어요','7:1–2'],
  [g+W(40,'h')+rays(88,8)+ln('M50 26 L70 16',1,'2 2')+tg(30,12,'오직 나는'),'여호와를 우러러보며','7:7'],
  [g+rays(90,6)+flock(40,3,.6)+W(22,'u',.75),'양 떼를 먹이시되','7:14']]],
 ['A′ · 7:18–20 언약을 지키시는 하나님',[
  [g+W(44,'u')+heart(66,20,1)+rays(90,6),'주와 같은 신이 어디','7:18'],
  [waves(30)+stone(50,52,1.4)+txt(50,51,'죄',6)+arr(50,34,50,44)+fish(80,48,1),'죄를 깊은 바다에','7:19'],
  [g+rays(90,6)+scroll(62,28,1.2)+W(34,'u'),'맹세하신 대로','7:20']]],
]);

// ── 12/25 마태복음 1–3장 (A 계보 · B 요셉 · X 두 왕 · B′ 피하심 · A′ 아들): 다윗의 자손 → 하나님의 아들
sday('s1225',[
 ['A · 1:1–17 예수께 이어진 계보',[
  [g+p(30,'e','',.82)+p(62,'K','',.82)+scroll(84,26,1),'아브라함과 다윗의 자손','1:1'],
  [dark+ground+city(80,.8)+crowd(8,3,.5,11)+arr(44,40,58,40),'바벨론으로 사로잡혀','1:11'],
  [g+burst(56,18,.6)+W(30)+baby(56,44,1),'그리스도라 칭하는 예수','1:16']]],
 ['B · 1:18–25 탄생 전, 요셉의 순종',[
  [g+tilt(34,'m',12,'',.82)+W(74,'',.78)+tg(74,10,'잉태')+bt(50,12,'어떻게…',.7),'가만히 헤어지려 했어요','1:18–19'],
  [night+lie(40,'m',.8,47)+zz(58,30)+p(80,'a','l',.8),'성령으로 된 것이라','1:20'],
  [g+p(30,'m','r',.85)+arr(46,36,60,36)+W(76),'일어나 데려왔어요','1:24']]],
 ['X · 2:1–12 왕을 찾는 이와 두려워하는 왕',[
  [night+star(50,12,1.6)+ground+A('camel',22,.75)+p(54,'m','h',.72,{fill:'#fff'})+p(76,'m','',.72,{fill:'#fff'}),'경배하러 왔노라','2:2'],
  [g+throne(26,1)+p(26,'K','',.8)+xm(44,18,.6)+tilt(64,'m',-12,'u',.66)+tilt(82,'w',12,'u',.62),'헤롯이 소동했어요','2:3'],
  [g+W(78,'',.8)+baby(64,44,.9)+tilt(24,'m',40,'',.72)+coin(38,52,3),'엎드려 경배했어요','2:11']]],
 ['B′ · 2:13–23 아기를 지키고 돌아옴',[
  [night+ground+A('donkey',42,1)+W(42,'',.62)+baby(48,30,.55)+p(68,'m','r',.78)+arr(80,40,96,40)+tg(88,14,'애굽'),'애굽으로 피했어요','2:13–14'],
  [g+throne(16,.8)+p(16,'K','u',.7)+p(38,'s','',.66)+lie(54,'k',.5,52)+tilt(80,'w',22,'',.7)+tear(76,26),'사내아이들을 죽였어요','2:16–18'],
  [g+A('donkey',40,1)+W(40,'',.62)+baby(46,30,.55)+p(64,'m','r',.78)+house(88,.7),'헤롯이 죽자 돌아왔어요','2:19–21']]],
 ['A′ · 3장 예수의 세례',[
  [g+palm(14,1)+p(40,'m','u',.85,{fill:'#fff'})+say(56,18)+way('M60 54 Q80 48 98 46')+tg(40,10,'요한'),'주의 길을 준비하라','3:3'],
  [waves(48)+p(30,'m','',.8,{fill:'#fff'})+p(66,'m','',.8)+tg(30,12,'요한')+tg(66,12,'예수'),'세례를 받으셨어요','3:13–16'],
  [rays(50,4)+dove(62,20,.55)+waves(48)+p(46,'m','',.8)+say(74,18)+say(26,18),'내 사랑하는 아들','3:16–17']]],
]);

// ── 12/29 이사야 60–62장: 버림받았던 시온 → 돌아옴 → 회복을 선포하는 이 → 새 옷과 새 이름 → 버림받지 않은 성읍
sday('s1229',[
 ['처음 · 버림받았던 시온',[
  [dark+ground+ruin(76,.8)+tilt(34,'w',20,'',.8)+tear(44,30),'전에는 버림받았어요','60:15'],
  [dark+ground+burst(50,14,.6)+W(50),'어둠이 땅을 덮을 것이며','60:2'],
  [g+burst(80,16,.8)+W(40,'u'),'일어나라 빛을 발하라','60:1']]],
 ['모여듦 · 60장 시온으로 돌아옴',[
  [g+burst(86,14,.6)+p(20,'K','',.7)+p(38,'K','',.7)+crowd(54,2,.5,11)+arr(76,34,90,34),'나라들은 네 빛으로','60:3'],
  [g+W(74)+p(56,'k','h',.6)+crowd(6,3,.45,10)+arr(38,36,48,36),'먼 곳에서 오겠고','60:4'],
  [g+city(50,1.6,1)+burst(50,12,.5)+crowd(10,2,.4,8),'네 성문이 항상 열려','60:11']]],
 ['꺾임 · 61장 회복을 선포하는 이',[
  [g+p(30,'m','r',.85)+scroll(44,30,1)+crowd(60,3,.5,11),'아름다운 소식을 전하게','61:1'],
  [g+bars(56,20,30,34)+W(36,'u')+arr(54,40,40,40),'갇힌 자에게 놓임을','61:1'],
  [g+heap(24,5,.7)+tg(24,36,'재')+arr(40,40,56,40)+W(76)+crown(76,19,.9),'재 대신 화관을','61:3']]],
 ['달라짐 · 61:10–62:5 새 옷과 새 이름',[
  [g+W(44,'u',.8,{fill:'#fff'})+burst(78,16,.6),'구원의 옷을 내게 입히시며','61:10'],
  [g+W(30)+rays(92,6)+ln('M80 14 Q70 18 66 24',1,'2 2')+txt(62,32,'새 이름',8),'새 이름으로 일컬음','62:2'],
  [g+W(28)+tg(28,10,'헵시바')+heart(46,22,.7)+city(74,.8)+txt(74,30,'쁄라',8),'헵시바라 하며','62:4']]],
 ['끝 · 62:6–12 버림받지 않은 성읍',[
  [g+city(50,1.6)+up(-30,p(30,'m','h',.45)+p(70,'m','h',.45)),'너희는 쉬지 말며','62:6–7'],
  [g+way('M4 54 Q50 44 96 40')+stone(20,54,.7)+p(42,'m','d',.8)+ln('M80 54 V16',1.6)+`<path d="M80 16 L96 21 L80 26Z" ${F(L2)}/>`,'백성이 올 길을 닦으라','62:10'],
  [g+W(50,'u')+crowd(6,2,.45,10)+crowd(74,2,.45,10)+heart(50,12,.8),'찾은 바 된 자','62:12']]],
]);

return D })(K) })();
