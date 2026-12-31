/* 2027 가이드북 1권 이야기 그림(하루 여덟 컷). guide.html의 CUT27이 그림 조각(K)을 넘겨주면 날마다의 그림을 돌려준다.
   3, 9, 24, 38일은 guide.html 안에 있고, 여기에는 나머지 날이 있다. 그림 칸은 가로 100 세로 60(위 3–63), 땅은 y=54.
   하나님은 사람 모습으로 그리지 않고 빛(rays)·구름·말씀 줄(say)로만 나타낸다. */
window.CUT27X=function(K){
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
// ── 2026-12-22 사무엘상–열왕기하(4월)를 그리며 더한 조각
const mv=(dx,dy,b)=>`<g transform="translate(${dx} ${dy})">${b}</g>`;   // 지붕·짐승·산 위로 옮김
const wall6=(x)=>`<rect x="${x-14}" y="14" width="28" height="40" ${F(L2)}/>`+ln(`M${x-14} 24 h28 M${x-14} 34 h28 M${x-14} 44 h28 M${x} 14 v10 M${x-7} 24 v10 M${x+7} 24 v10 M${x} 34 v10 M${x-7} 44 v10 M${x+7} 44 v10`,.8);   // 벽
const zz1=(x)=>ln(`M${x} 12 l-5 12 h9 l-6 14`,2);   // 다툼·노여움(번개 꼴)
const bow1=(x,y)=>G(x,y,1,ln('M-4 -12 Q10 0 -4 12',1.8)+ln('M-4 -12 L-4 12',.8)+ln('M-12 0 H10 M10 0 l-4 -2.6 M10 0 l-4 2.6',1.2));   // 활과 화살
const temple=(x,s)=>G(x,54,s||1,`<rect x="-17" y="-26" width="34" height="26" ${F('#fff')}/><rect x="-20" y="-31" width="40" height="5" ${F(L2)}/><rect x="-5" y="-17" width="10" height="17" ${F(L2)}/><rect x="-13" y="-22" width="4" height="22" ${F(L2)}/><rect x="9" y="-22" width="4" height="22" ${F(L2)}/>`);   // 솔로몬 성전(앞면, 두 기둥)
const chb=(x)=>G(x,54,1,`<path d="M-4 -26 Q-20 -36 -15 -8 Q-9 -14 -4 -14Z M4 -26 Q20 -36 15 -8 Q9 -14 4 -14Z" ${F('#fff')}/><path d="M-5 0 L-4 -26 H4 L5 0Z" ${F(L2)}/><circle cx="0" cy="-31" r="5" ${F('#fff')}/>`);   // 그룹(날개)
const eph1=(x)=>`<g transform="translate(${x} 34)">${[0,60,120,180,240,300].map(a=>`<ellipse cx="0" cy="-7" rx="3" ry="5" ${F('#fff')} transform="rotate(${a})"/>`).join('')}<circle r="3" ${F(L2)}/></g>`;   // 핀 꽃
const sea1=(x)=>A('cow',x-22,.6)+A('cow',x+20,.6)+A('cow',x,.6)+`<path d="M${x-24} 22 H${x+24} Q${x+22} 42 ${x+12} 43 H${x-12} Q${x-22} 42 ${x-24} 22Z" ${F(L2)}/>`+ln(`M${x-20} 27 q5 -3 10 0 t10 0 t10 0 t10 0`,1);   // 놋 바다(소 위)
const ship=(x)=>`<path d="M${x-26} 38 H${x+26} L${x+18} 52 H${x-18}Z" ${F('#fff')}/>`+ln(`M${x-12} 38 V10`,1.6)+`<path d="M${x-12} 11 Q${x-32} 22 ${x-14} 33Z" ${F(L2)}/>`;   // 돛배
const logs=(x,y)=>[0,1,2].map(i=>`<rect x="${x-24}" y="${y+i*5-5}" width="48" height="5" rx="2.5" ${F(i%2?'#fff':L2)}/>`).join('')+ln(`M${x-12} ${y-6} v17 M${x+12} ${y-6} v17`,1.4);   // 뗏목
const rag6=(x)=>[[-22,16],[-10,13],[2,17],[14,14],[-21,29],[-9,27],[3,30],[15,28],[-20,42],[-8,41],[4,43],[16,41]].map(([a,b])=>`<path d="M${x+a} ${b} l8 1 l1 8 l-4 -1.5 l-5 2Z" ${F(L2)}/>`).join('');   // 찢은 옷 조각
const tear1=(x)=>ln(`M${x} 10 l-4 9 l7 8 l-6 9 l5 10`,2);   // 갈라진 금
const cave1=()=>`<path d="M0 54 V14 Q14 2 40 4 L62 12 Q72 34 66 54Z" ${F(L2)}/><path d="M18 54 Q18 18 38 18 Q58 18 58 54Z" ${F('#fff')}/>`+ground;   // 큰 굴 어귀
const split1=()=>`<path d="M66 54 Q70 40 66 26 Q80 22 98 26 V54Z M0 54 Q8 44 4 32 H0Z" ${F(L)}/>`+ln('M72 34 q4 -3 8 0 t8 0 t8 0 M72 44 q4 -3 8 0 t8 0 t8 0',1);   // 갈라진 물
const axe1=(x,y)=>G(x,y,1,ln('M-14 6 L8 -4',2)+`<path d="M4 -8 L14 -11 L16 0 L8 0Z" ${F(L2)}/>`)+ln(`M${x-16} ${y+16} q5 -3 10 0 t10 0 t10 0`,1);   // 떠오른 도끼
const chest1=(x)=>`<rect x="${x-14}" y="34" width="28" height="20" ${F('#fff')}/><rect x="${x-16}" y="29" width="32" height="6" ${F(L2)}/>`+ln(`M${x-4} 32 h8`,2)+arr(x,16,x,27);   // 뚜껑에 구멍 뚫은 궤
// ── 2026-12-22 열왕기하 끝–느헤미야(5월)를 그리며 더한 조각
const Atent=(x)=>tent(x,54,1);   // 진영의 장막
const ark1=()=>ark(50,46,1);
const chest2=(x)=>`<rect x="${x-14}" y="36" width="28" height="18" ${F('#fff')}/><path d="M${x-15} 36 Q${x-14} 27 ${x} 27 Q${x+14} 27 ${x+15} 36Z" ${F(L2)}/>`+ln(`M${x} 36 v5`,2);   // 보물 상자
const barl=(x,y,w,h)=>Array.from({length:Math.floor(w/5)-1},(_,i)=>ln(`M${x+5+i*5} ${y} V${y+h}`,1.4)).join('');   // 사람 앞에 놓는 창살
const fox1=()=>G(0,47,1,ln('M-5 2 V7 M4 2 V7')+`<path d="M-8 2 Q-8 -3 -2 -3 H5 L9 -7 L9 -2 L12 0 L7 3 H-5Z M-8 0 q-9 -1 -10 -9 q7 1 11 6Z" ${F(L2)}/>`);   // 여우
const table1=(x)=>`<path d="M${x-15} 54 V40 H${x+15} V54Z" ${F('#fff')}/>`+ln(`M${x-15} 46 h30 M${x-5} 40 v6 M${x+5} 46 v8`,.9);   // 나무 강단
const booth1=(x,s)=>G(x,54,s||1,ln('M-13 0 V-22 M13 0 V-22',1.8)+`<path d="M-17 -20 q3 -8 8 -4 q3 -7 9 -3 q5 -6 9 1 q7 -2 8 6Z" ${F(L2)}/>`+ln('M-9 -20 l-2 6 M1 -20 l1 6 M9 -20 l2 6',1));   // 초막
// ── 2026-12-22 느헤미야 끝–시편(6월)을 그리며 더한 조각
const rays2=(x)=>burst(x,24,.4);
const hammer1=(x)=>`<path d="M${x} 46 l8 -4 l5 6 l-7 5 l-6 -2Z" ${F(L2)}/>`;   // 질그릇 조각
const hairs=(x)=>ln(`M${x-8} 14 l-3 -6 M${x} 12 v-7 M${x+8} 14 l3 -6`,1.4);   // 털이 쭈뼛
const loom1=(x)=>ln(`M${x-26} 54 V10 M${x+26} 54 V10 M${x-28} 12 H${x+28} M${x-28} 48 H${x+28}`,2)+Array.from({length:9},(_,i)=>ln(`M${x-20+i*5} 12 V48`,.8)).join('')+`<path d="M${x-14} 32 q14 -7 28 0 q-14 7 -28 0Z" ${F(L2)}/>`+ln(`M${x-22} 24 h10 M${x-22} 40 h10`,1.2,'2 2');   // 베틀과 북
const reedx=(x)=>reed(x-10,5)+ln(`M${x-22} 54 l6 -3 l5 3 l6 -3 l5 3`,1);
const leaf1=(x,y)=>`<path d="M${x-6} ${y+3} Q${x-2} ${y-7} ${x+7} ${y-4} Q${x+4} ${y+6} ${x-6} ${y+3}Z" ${F(L2)}/>`+ln(`M${x-9} ${y+5} L${x+4} ${y-2}`,.9);
const stump1=(x)=>`<path d="M${x-9} 54 L${x-7} 40 H${x+7} L${x+9} 54Z" ${F(L2)}/><ellipse cx="${x}" cy="40" rx="7" ry="2.4" ${F('#fff')}/>`;   // 그루터기
const net1=(x)=>ln(`M${x-28} 14 Q${x} 26 ${x+28} 14 M${x-28} 14 L${x-20} 54 M${x+28} 14 L${x+20} 54 M${x-14} 19 L${x-10} 54 M${x} 20 V54 M${x+14} 19 L${x+10} 54 M${x-26} 27 Q${x} 36 ${x+26} 27 M${x-23} 40 Q${x} 47 ${x+23} 40`,1);   // 그물
const net1s=(x)=>ln(`M${x-22} 46 Q${x} 36 ${x+22} 46 M${x-16} 43 L${x-10} 54 M${x-6} 40 L${x-2} 54 M${x+6} 40 L${x+2} 54 M${x+16} 43 L${x+10} 54`,1);
const harp1=(x)=>`<path d="M${x-12} 54 L${x-14} 26 Q${x-14} 18 ${x-6} 22 Q${x+2} 28 ${x+12} 20 L${x+4} 54Z" ${F(L2)}/><path d="M${x-7} 48 L${x-9} 30 Q${x} 33 ${x+5} 30 L${x+1} 48Z" ${F('#fff')}/>`+ln(`M${x-6} 31 V48 M${x-3} 32 V48 M${x} 32 V48`,.8);   // 수금
const wineskin1=(x)=>`<path d="M${x-4} 26 H${x+4} L${x+5} 31 Q${x+17} 40 ${x+10} 54 H${x-10} Q${x-17} 40 ${x-5} 31Z" ${F(L2)}/>`+ln(`M${x-5} 29 H${x+5}`,1.4);
const storm1=()=>ln('M34 10 q30 -8 44 2 q8 8 -14 10 q-26 0 -24 7 q4 6 26 3 q14 -2 6 7 q-14 5 -20 3 q4 6 10 5 q-2 5 -8 6',2)+rays(56,4);
const baby1=(x)=>ln(`M${x-10} 50 q10 6 20 0`,2)+bird(x-3,42,.5)+bird(x+5,40,.45)+ln(`M${x-8} 47 h16`,1);   // 둥지
const behe1=(x)=>`<path d="M${x-26} 46 Q${x-30} 20 ${x-4} 18 Q${x+16} 18 ${x+20} 26 Q${x+34} 24 ${x+34} 34 Q${x+32} 42 ${x+20} 40 L${x+16} 48 H${x-24}Z" ${F(L2)}/>`+ln(`M${x+22} 26 l-1 -5 M${x-26} 34 q-8 2 -8 12 M${x+30} 38 h4`,1.8)+`<circle cx="${x+24}" cy="30" r="1" fill="${M}"/>`+waves(48);   // 베헤못
const wind1=(x)=>ln(`M${x} 18 h22 q6 0 6 -5 M${x} 26 h30 q6 0 6 6 M${x} 34 h18`,1.4);
const throne1=(x)=>mv(0,-14,throne(x,.8));
const potbr1=(x)=>`<path d="M${x-12} 54 L${x-15} 36 L${x-8} 40 L${x-3} 32 L${x+3} 41 L${x+9} 35 L${x+14} 40 L${x+11} 54Z" ${F(L2)}/><path d="M${x+18} 54 l4 -8 l7 5 l-2 3Z M${x-26} 54 l3 -6 l5 6Z" ${F('#fff')}/>`+ln(`M${x} 44 l-3 5 l4 4`,1);   // 깨진 그릇
const wing1=()=>`<path d="M8 40 Q10 8 50 10 Q90 8 92 40 Q84 32 76 38 Q68 28 60 34 Q50 26 40 34 Q32 28 24 38 Q16 32 8 40Z" ${F('#fff')}/>`+ln('M24 36 Q28 22 50 14 Q72 22 76 36',.9);   // 덮는 날개
const wing2=(x)=>`<path d="M${x-16} 34 Q${x-14} 12 ${x+14} 10 Q${x+16} 28 ${x+2} 34 Q${x-4} 30 ${x-16} 34Z" ${F('#fff')}/>`+ln(`M${x-8} 31 Q${x-4} 20 ${x+12} 13`,.9);
const hourg1=(x)=>`<path d="M${x-9} 22 H${x+9} L${x+1.5} 37 L${x+9} 52 H${x-9} L${x-1.5} 37Z" ${F('#fff')}/><path d="M${x-7} 52 Q${x} 42 ${x+7} 52Z M${x-5} 29 H${x+5} L${x+1} 36 H${x-1}Z" ${F(L2)}/>`+ln(`M${x-11} 21 H${x+11} M${x-11} 53 H${x+11}`,2);   // 모래시계
const deer1=(x)=>G(x,46,1.2,ln('M-9 0 V8 M-5 0 V8 M5 0 V8 M9 0 V8')+`<path d="M-12 -3 Q-11 -9 -4 -9 H6 L12 -16 L16 -14 L20 -9 L14 -8 L10 -1 Q6 2 -6 1 Q-12 1 -12 -3Z" ${F('#fff')}/>`+ln('M13 -16 l-2 -7 l-4 -3 M11 -23 l3 -4 M15 -15 l3 -7 l4 -2 M18 -22 l-1 -5',1.3)+`<circle cx="15.5" cy="-11.5" r=".8" fill="${M}"/>`);
const tear1s=(x)=>ln(`M${x} 26 l-3 5 l5 4 l-4 6`,1.8);
const bottle1=(x)=>`<path d="M${x-4} 26 H${x+4} V32 Q${x+13} 36 ${x+12} 54 H${x-12} Q${x-13} 36 ${x-4} 32Z" ${F('#fff')}/><path d="M${x-11.6} 46 Q${x} 42 ${x+11.6} 46 L${x+12} 54 H${x-12}Z" ${F(L2)}/>`;
const dog1=(x)=>G(x,47,1,ln('M-6 1 V7 M-3 1 V7 M4 1 V7 M7 1 V7')+`<path d="M-9 -2 Q-8 -6 -3 -6 H5 L8 -11 L10 -8 L15 -6 L12 -3 L9 0 Q4 3 -6 2 Q-9 1 -9 -2Z" ${F(L2)}/>`+ln('M-9 -3 q-5 -2 -5 -8'));
const boar1=(x)=>G(x,46,1.3,ln('M-8 1 V6 M-4 1 V6 M4 1 V6 M8 1 V6')+`<path d="M-13 -3 Q-12 -11 0 -11 Q9 -12 13 -6 L20 -3 V1 L12 2 H-10 Q-13 1 -13 -3Z" ${F(L2)}/>`+ln('M15 -1 q3 -1 3 -5 M8 -10 l1 -5 l3 4 M-13 -4 q-5 -1 -4 -5 M-6 -11 l1 -3 M-1 -12 l1 -3 M4 -12 l1 -3')+`<circle cx="12" cy="-5" r=".9" fill="${M}"/>`);
const runn1=()=>tilt(36,'y',18,'u')+ln('M14 30 h10 M10 38 h12 M14 46 h8',1.4)+arr(56,34,72,34);
const eye1=(x)=>'';
// ── 2026-12-22 시편–아가(7월)를 그리며 더한 조각
const torch1=(x)=>ln(`M${x} 48 V32`,2.4)+fire(x,33,.8);
const lamp1=(x)=>`<path d="M${x-10} 46 Q${x-10} 38 ${x} 38 L${x+11} 35 L${x+9} 41 Q${x+8} 48 ${x} 48 Q${x-9} 48 ${x-10} 46Z" ${F(L2)}/>`+fire(x+11,36,.7);   // 기름 등잔
const hill1=()=>`<path d="M10 54 Q50 26 90 54Z" ${F(L)}/>`;
const willow1=(x)=>ln(`M${x} 54 V22`,3)+`<path d="M${x-30} 26 Q${x} -6 ${x+30} 26 Q${x+20} 20 ${x+12} 26 Q${x} 18 ${x-12} 26 Q${x-20} 20 ${x-30} 26Z" ${F(L2)}/>`+ln(`M${x-24} 24 v16 M${x+24} 24 v16 M${x-8} 24 v14 M${x+8} 24 v14`,1);   // 버드나무
const ant1=(x)=>`<circle cx="${x-6}" cy="48" r="4" fill="${M}"/><circle cx="${x}" cy="47" r="2.6" fill="${M}"/><circle cx="${x+5}" cy="46" r="3" fill="${M}"/>`+ln(`M${x-3} 49 l-3 5 M${x} 49 v5 M${x+2} 49 l3 5 M${x+6} 44 l3 -4 M${x+4} 43 l1 -4`,1);   // 개미
const house1=(x)=>`<path d="M${x-18} 54 V22 H${x+18} V54Z" ${F('#fff')}/><path d="M${x-21} 22 H${x+21} V17 H${x-21}Z" ${F(L2)}/><rect x="${x-9}" y="27" width="18" height="17" fill="${L}" stroke="${M}"/>`+G(x,38,.5,mv(-50,-34,p(50,'e','')))+ln(`M${x-9} 27 h18 v17 h-18Z M${x-3} 27 v17 M${x+3} 27 v17`,1);   // 살창으로 내다봄
const bowl1=(x)=>`<path d="M${x-24} 38 H${x+24} Q${x+18} 47 ${x} 47 Q${x-18} 47 ${x-24} 38Z" ${F(L2)}/>`+ln(`M${x} 47 V54 M${x-9} 54 H${x+9}`,2);
const rope1=(x)=>`<ellipse cx="${x}" cy="46" rx="13" ry="5" fill="none" stroke="${M}" stroke-width="1.8" stroke-dasharray="3 1.6"/>`+ln(`M${x+13} 46 Q${x+18} 36 ${x+14} 22`,1.8,'3 1.6');   // 올무
const rab1=(x)=>`<path d="M${x-7} ${x<60?21:54} q-2 -9 6 -9 q3 -5 6 -1 q5 1 3 5 q1 5 -3 5Z" ${F('#fff')}/><circle cx="${x+4}" cy="${x<60?14:47}" r=".8" fill="${M}"/>`;   // 사반
const deer2=(x)=>G(x,38,.9,mv(-40,-46,deer1(40)));
// ── 신약: 예수님은 흰옷에 어깨띠를 두른 사람으로 그린다
const J=(x,a,z)=>{ z=z||.95; return p(x,'m',a,z,{fill:'#fff'})+G(x,53-30*z,z,ln('M-4.5 9 L6 25',2.2)) };
const Jt=(x,deg,a,z)=>`<g transform="rotate(${deg} ${x} 53)">${J(x,a,z)}</g>`;   // 엎드리신 예수님
const cross1=(x,s,f)=>G(x,54,s||1,ln('M0 0 V-46',3.4)+ln('M-15 -35 H15',3.4)+(f?man(0,-37,.62,{fill:'#fff',arm:ln('M-5 11 L-21 4 M5 11 L21 4')}):''));   // 십자가(f=1이면 달리신 예수님)
const tomb1=(x,open)=>cave(x,1)+(open?`<circle cx="${x+27}" cy="44" r="10" ${F('#fff')}/>`+ln(`M${x+22} 40 q4 -3 8 0`,.9):`<circle cx="${x+2}" cy="43.5" r="11.5" ${F('#fff')}/>`+ln(`M${x-3} 38 q5 -4 10 0`,.9));
const hull1=(x,y,s)=>G(x,y,s||1,`<path d="M-22 -8 Q0 -4 22 -8 Q17 6 0 6 Q-17 6 -22 -8Z" ${F(L2)}/>`+ln('M-16 -1 Q0 2 16 -1',.9));
const boat1=(x,b,y)=>mv(0,-9,b||'')+hull1(x,y||47,1)+waves(52,'#fff');   // 사람(b)을 태운 배
const mang1=(x,s,b)=>G(x,54,s||1,ln('M-10 0 L-5 -10 M10 0 L5 -10',2)+`<path d="M-13 -14 H13 L8 -5 H-8Z" ${F(L)}/>`+ln('M-11 -14 l-3 -3 M-6 -14 l-1 -4 M6 -14 l2 -4 M11 -14 l3 -3'))+(b===0?'':baby(x,54-17*(s||1),.9*(s||1)));   // 구유
const net2=(x,y,s,n)=>G(x,y,s||1,`<path d="M-15 -10 Q0 -14 15 -10 Q16 10 0 14 Q-16 10 -15 -10Z" ${F('#fff')}/>`+ln('M-10 -11 Q-8 4 0 14 M0 -12 V14 M10 -11 Q8 4 0 14 M-15 -4 Q0 -1 15 -4 M-13 4 Q0 7 13 4',.9)+Array.from({length:n||0},(_,i)=>fish(-6+(i%2)*12,-4+Math.floor(i/2)*8,.55)).join(''));
const meal1=(x,w,b)=>mv(0,-6,b||'')+`<path d="M${x-w/2} 42 H${x+w/2} V46 H${x-w/2}Z" ${F('#fff')}/>`+ln(`M${x-w/2+4} 46 V54 M${x+w/2-4} 46 V54`,1.8);   // 둘러앉은 상(b=뒤의 사람)
const mat1=(x,k)=>lie(x,k||'m',.8,46)+`<path d="M${x-26} 52 H${x+26} V55 H${x-26}Z" ${F(L)}/>`;   // 자리에 누운 이
const flam1=(x,y,s)=>G(x,y,s||1,`<path d="M0 4 Q-5 0 -2 -5 Q-1 -2 1 -8 Q6 -1 3 2 Q2 4 0 4Z" ${F(L2)}/>`);
const let1=(x,y,s,t)=>G(x,y,s||1,`<path d="M-11 -7 H11 V7 H-11Z" ${F('#fff')}/>`+ln('M-11 -7 L0 2 L11 -7',1.2)+`<circle cx="0" cy="2.5" r="2.6" fill="${M}"/>`);   // 편지
const chain1=(x,y,s)=>G(x,y,s||1,`<circle cx="-12" cy="0" r="5" fill="none" stroke="${M}" stroke-width="2"/><circle cx="12" cy="0" r="5" fill="none" stroke="${M}" stroke-width="2"/>`+[-5,0,5].map(a=>`<ellipse cx="${a}" cy="0" rx="3" ry="1.8" fill="none" stroke="${M}" stroke-width="1.3"/>`).join(''));   // 쇠사슬
const key1=(x,y,s,r)=>G(x,y,s||1,`<circle cx="-8" cy="0" r="4.5" fill="none" stroke="${M}" stroke-width="2"/>`+ln('M-3.5 0 H10 M6 0 V4 M10 0 V5',2),r);
const thcr1=(x,y,s)=>G(x,y,s||1,`<ellipse rx="10" ry="4" fill="none" stroke="${M}" stroke-width="2"/>`+ln('M-10 0 l-3 -4 M-5 -3 l-1 -5 M0 -4 l2 -5 M5 -3 l3 -4 M10 0 l4 -2 M-5 3 l-2 4 M5 3 l2 4',1.3));   // 가시관
const alab1=(x,y,s)=>G(x,y,s||1,`<path d="M-3 -10 H3 V-6 Q8 -3 7 4 Q5 8 0 8 Q-5 8 -7 4 Q-8 -3 -3 -6Z" ${F('#fff')}/><path d="M-4 -10 H4 V-12.5 H-4Z" fill="${M}"/>`);   // 옥합
const lamp2=(x,y,s,on)=>G(x,y,s||1,`<path d="M-9 0 Q-8 6 0 6 Q7 6 10 0 L15 -3 Q12 -1 8 -2 H-9Z" ${F(L2)}/>`+(on===0?'':`<path d="M15 -4 q-3 -4 0 -9 q3 5 0 9Z" ${F('#fff')}/>`));   // 등
const stairs1=(x)=>`<path d="M${x-20} 54 V49 H${x-14} V44 H${x-8} V38 H${x+8} V44 H${x+14} V49 H${x+20} V54Z" ${F('#fff')}/>`;   // 층대
const worm1=(x)=>ln(`M${x} 52 q3 -5 6 0 t6 0`,2);
const wreath1=(x)=>`<ellipse cx="${x+8}" cy="38" rx="6" ry="3.4" fill="none" stroke="${M}" stroke-width="2.4" stroke-dasharray="2.4 1.4"/>`;
const needle1=(x)=>ln(`M${x-5} 22 L${x+8} 14 M${x-5} 22 q-6 4 -2 8 t2 8`,1.3);
const wreathc1=(x)=>`<circle cx="${x}" cy="24" r="9" fill="none" stroke="${M}" stroke-width="3" stroke-dasharray="3.4 1.6"/>`;   // 월계관
const drag1=(x,s)=>G(x,54,s||1,ln('M-26 -4 Q-14 -16 -4 -6 Q4 2 12 -8 Q18 -16 10 -22',4.5)+ln('M10 -20 Q4 -28 -3 -30 M11 -21 Q12 -32 8 -38 M12 -20 Q20 -28 25 -32',2.6)+[[-5,-31],[7,-40],[27,-33]].map(a=>`<ellipse cx="${a[0]}" cy="${a[1]}" rx="4.6" ry="3" ${F(L2)}/><circle cx="${a[0]+1.5}" cy="${a[1]-.8}" r=".8" fill="${M}"/>`+ln(`M${a[0]-2} ${a[1]-3} l-1 -4 M${a[0]+1.5} ${a[1]-3} l1 -4`,1.2)).join(''));   // 용(머리 여럿)
const lamb1=(x,s,y)=>A('sheep',x,s||1.3,y)+ln(`M${x-3} ${(y||54)-13*(s||1.3)} l6 5`,1.8);   // 죽임을 당한 어린 양(옆구리 상처)
const newj1=(x,s)=>rays(x,2)+G(x,54,s||1,`<path d="M-30 0 V-16 H30 V0Z" ${F('#fff')}/>`+[-20,0,20].map(a=>`<path d="M${a-4.5} 0 V-7 Q${a} -13 ${a+4.5} -7 V0Z" ${F(L)}/>`).join('')+`<path d="M-24 -16 V-24 H-14 V-16Z M-6 -16 V-30 H6 V-16Z M14 -16 V-24 H24 V-16Z" ${F('#fff')}/>`+ln('M-30 -12 H30',.8));   // 새 예루살렘(열린 문)
const anch1=(x,y,s)=>G(x,y,s||1,`<circle cx="0" cy="-15" r="3.4" fill="none" stroke="${M}" stroke-width="2"/>`+ln('M0 -11 V12 M-7 -6 H7 M-12 3 Q-10 12 0 13 Q10 12 12 3 M-12 3 l-3 4 M12 3 l3 4',2.4));   // 닻
const mirr1=(x,y,s)=>G(x,y,s||1,`<ellipse cx="0" cy="-6" rx="8" ry="11" ${F('#fff')}/>`+ln('M0 5 V15',2.6)+ln('M-4 -4 L3 -12 M-1 -1 L5 -8',.9));   // 거울
const sick1=(x,y,s,r)=>G(x,y,s||1,`<path d="M0 0 Q-16 -4 -14 -18 Q-8 -6 2 -5Z" ${F('#fff')}/>`+ln('M1 -2 L8 8',2.8),r);   // 낫
const harp2=(x,y,s)=>G(x,y,s||1,`<path d="M-7 8 Q-10 -8 -4 -12 M7 8 Q10 -8 4 -12 M-7 8 Q0 13 7 8" fill="none" stroke="${M}" stroke-width="2.2"/>`+ln('M-5 -9 H5 M-3 -9 V9 M0 -9 V10 M3 -9 V9',.9));   // 거문고
const D={};
const day=(n,a)=>{ D[n]={P:a.map(c=>c[0]),CAP:a.map(c=>[c[1],c[2]])} };
/*DAYS*/
day(1,[
 [`<rect x="0" y="3" width="46" height="60" fill="${L2}"/>`+burst(72,30,1)+say(30,28,1.2),'빛이 있으라 하셨어요','1:3'],
 [cloud(28,16,1)+cloud(72,20,.9)+waves(44)+ln('M0 33 H100',1,'3 3'),'물을 둘로 나누셨어요','1:7'],
 [g+tree(18,54,1.5)+wheat(40,54,1.2)+wheat(50,54,1)+bush(74,54,1.1)+fruit(14,22,.9)+fruit(23,25,.9),'풀과 나무가 났어요','1:12'],
 [sun(22,30,1.6)+moon(62,24)+star(82,14)+star(90,34,.7)+star(74,42,.8)+star(52,46,.6),'해와 달과 별을 두셨어요','1:16'],
 [bird(26,16,.9)+bird(66,24,.7)+waves(40)+fish(30,53,1.3)+fish(66,56,1.1),'새와 물고기를 내셨어요','1:21'],
 [g+rays(86,10)+p(36,'y')+p(58,'w')+A('sheep',84,.6),'사람을 지으셨어요','1:27'],
 [g+txt(50,40,'7',30)+tree(14,54,1.3)+sun(84,16,1.2)+A('sheep',82,.6),'일곱째 날에 쉬셨어요','2:2'],
 [g+tree(14,54,1.6)+p(42,'y','g')+p(66,'w','G')+heart(54,14,1.2),'돕는 배필을 주셨어요','2:22'],
]);
day(2,[
 [g+tree(26,54,2)+fruit(18,22)+fruit(30,18)+snake(46,30,1)+p(74,'w'),'뱀이 말을 걸었어요','3:1'],
 [g+tree(18,54,1.8)+p(46,'w','g')+fruit(62,29,1.1)+p(78,'y','G'),'열매를 따 먹었어요','3:6'],
 [g+p(34,'y','',.8)+p(58,'w','',.8)+bush(34,54,1.05)+bush(58,54,1.05)+rays(88,10)+say(74,22),'나무 사이에 숨었어요','3:8'],
 [g+rays(86,10)+p(36,'y','',.9,{fill:'#fff'})+p(58,'w','',.86,{fill:'#fff'})+ln('M30 36 l3 3 M40 40 l3 -3 M53 37 l3 3 M62 41 l3 -3',.9),'가죽옷을 입히셨어요','3:21'],
 [g+tree(12,54,1.5)+sword(34,30,1.6,20)+fire(34,20,.7)+p(62,'y','d',.8)+p(80,'w','d',.76),'동산에서 내보내셨어요','3:24'],
 [g+altar(30,54,1)+altar(72,54,1,0)+p(12,'y','u',.7)+p(90,'y','d',.7)+A('sheep',46,.5)+wheat(58,54,.8),'제물을 드렸어요','4:4'],
 [g+p(30,'y','h')+lie(56,'y',.8)+wheat(86,54,1)+wheat(94,54,1.1),'가인이 아우를 죽였어요','4:8'],
 [g+rays(84,10)+p(40,'m','s')+way('M52 50 Q70 40 80 18'),'에녹이 하나님과 걸었어요','5:24'],
]);
day(4,[
 [g+p(50,'e','',.8)+crowd(8,3,.5)+crowd(66,3,.5)+arr(40,30,22,30)+arr(60,30,78,30),'자손이 퍼져 나갔어요','10:32'],
 [g+crowd(22,5,.62,14)+say(50,12,1.4),'말이 하나였어요','11:1'],
 [g+tower(58,1.2)+brick(8,54,3)+p(32,'m','h',.8)+p(88,'y','H',.6),'탑을 쌓았어요','11:4–5'],
 [g+tower(50,.9)+cloud(50,10,1.2,'#fff')+rays(50,8)+arr(50,14,50,22),'하나님이 내려오셨어요','11:5'],
 [g+p(24,'m','r',.8)+p(74,'y','l',.8)+txt(38,18,'?',12)+txt(60,18,'?',12)+ln('M44 30 l4 3 l-4 3 l4 3 M56 30 l-4 3 l4 3 l-4 3'),'말이 뒤섞였어요','11:9'],
 [g+tower(50,.8)+p(12,'m','',.55)+p(88,'w','',.55)+arr(34,40,20,40)+arr(66,40,80,40)+arr(40,20,28,10)+arr(60,20,72,10),'온 땅으로 흩어졌어요','11:8'],
 [g+p(30,'m','',.9)+p(52,'w','d',.86)+`<g opacity=".45">${baby(76,34,1.3)}</g>`+xm(76,34,1)+txt(52,14,'사래',7),'자식이 없었어요','11:30'],
 [g+p(20,'e','',.8)+p(38,'m','',.8)+p(54,'w','',.74)+A('camel',80,.8)+way('M4 58 H96'),'데라가 길을 떠났어요','11:31'],
]);
day(5,[ /* 12-25 다시 짬: 롯이 고른 땅에서 잡혀가고, 아브람은 하나님만 믿고 소돔 왕의 것을 받지 않음 */
 [g+rays(86,10)+say(66,18)+p(30,'m','h')+tent(70,54,.6),'떠나라고 하셨어요','12:1'],
 [g+pyr(76,1.1)+p(20,'m','s',.8)+p(40,'w','',.76)+wheat(56,54,.6)+xm(56,36,.7),'기근에 애굽으로 갔어요','12:10'],
 [g+p(24,'m','r')+p(46,'w')+p(78,'K','l')+txt(36,14,'누이',7),'아내를 누이라 했어요','12:19'],
 [g+flock(10,2,.5)+flock(80,2,.5)+p(38,'m','r',.8)+p(62,'y','l',.8)+txt(50,18,'!',13),'가축이 늘어 다퉜어요','13:6–7'],
 [hill('M50 54 Q70 30 100 40 V54Z')+g+p(22,'m')+p(46,'y','r')+river(58)+tree(80,46,1)+tree(92,48,.9),'롯이 먼저 골랐어요','13:11'],
 [g+rays(14,10)+p(50,'m','u')+arr(40,44,14,44)+arr(60,44,86,44)+arr(50,16,50,6),'땅을 주겠다 하셨어요','13:15'],
 [g+p(22,'s','',.8)+p(40,'m','g')+p(70,'y','u',.8)+sack(88,54,.9),'잡혀간 롯을 구했어요','14:16'],
 [g+p(18,'K','r')+sack(38,54,1.1)+sack(50,54,.9)+xm(44,28,.9)+p(78,'m','h'),'소돔 왕 것은 안 받았어요','14:23'],
]);
day(6,[
 [night+g+stars(9)+p(40,'m','h')+tent(80,54,.6),'별을 보이셨어요','15:5'],
 [night+g+stars(6)+p(50,'m','u')+heart(50,12,.9),'아브람이 믿었어요','15:6'],
 [dark+g+sh('M10 54 q0 -8 12 -8 q10 0 10 8Z','#fff')+ln('M15 47 l-2 -6 M20 46 l-1 -6')+sh('M68 54 q0 -8 12 -8 q10 0 10 8Z','#fff')+ln('M80 46 l1 -6 M85 47 l2 -6')+way('M50 60 V50')+torch(50,32,1.6)+smoke(50,20),'횃불이 지나갔어요','15:17'],
 [g+tent(20,54,.8)+p(46,'w','g')+p(66,'w','',.8,{fill:'#fff'})+p(86,'m'),'하갈을 첩으로 줬어요','16:3'],
 [g+tent(14,54,.6)+p(30,'w','r',.7)+p(72,'w','d',.8,{fill:'#fff'})+way('M46 50 H96'),'하갈이 도망쳤어요','16:6'],
 [g+well(24,54,1)+p(52,'w','d',.86,{fill:'#fff'})+p(80,'a','G'),'샘에서 만나 주셨어요','16:7'],
 [g+rays(92,8)+tilt(20,'e',50)+txt(22,27,'아브라함',8)+p(60,'w','',.8)+txt(58,21,'사라',8),'새 이름을 주셨어요','17:5, 15'],
 [g+rays(86,10)+tilt(40,'e',60)+txt(40,16,'100',9)+txt(66,24,'하하',8),'엎드려 웃었어요','17:17'],
]);
day(7,[
 [g+tent(16,54,.7)+tree(36,54,1)+p(54,'a','',.7)+p(74,'a','',.7)+rays(92,12),'세 손님이 왔어요','18:2'],
 [g+tent(30,54,1.2)+p(34,'w','',.6)+bub(58,18,.8,txt(0,3,'하하',8))+p(82,'a','l',.8),'속으로 웃었어요','18:12'],
 [g+rays(86,10)+say(66,20)+p(32,'m')+city(74,.6),'숨기지 않으셨어요','18:17'],
 [g+rays(86,10)+p(30,'m','u')+txt(56,22,'50',8)+txt(66,32,'40',8)+txt(76,42,'10',10),'열 명까지 간구했어요','18:32'],
 [g+gate(22,1)+tilt(48,'m',40,'',.8)+p(72,'a','',.75)+p(86,'a','',.75),'롯이 손님을 맞았어요','19:1'],
 [g+city(14,.6)+p(38,'a','g',.8)+p(54,'m','G',.8)+p(68,'w','',.74)+p(80,'w','',.6)+p(91,'w','',.6),'손을 잡아 이끌었어요','19:16'],
 [ruin(50,1.5)+g+fire(30,50,1.4)+fire(66,48,1.6)+dots(14,10,8,80,22,1.4),'유황과 불이 내렸어요','19:24'],
 [g+smoke(20,40)+smoke(30,44)+ruin(24,.7)+mt(74,44,30)+p(70,'m','',.5)+rays(92,10)+heart(54,16,.9),'롯을 건져 내셨어요','19:29'],
]);
day(8,[
 [g+p(24,'m','r')+p(46,'w')+p(78,'K','l')+txt(36,14,'누이',7),'또 누이라 했어요','20:2'],
 [night+bed(50,1.4)+lie(40,'K',.7,40)+rays(86,10)+say(70,22)+zz(22,24),'꿈에 말씀하셨어요','20:3'],
 [g+p(22,'K','g')+p(48,'w')+p(70,'m')+flock(82,2,.45),'사라를 돌려보냈어요','20:14'],
 [g+tent(20,54,.8)+p(50,'w')+baby(64,34,1.2)+p(82,'e'),'이삭이 태어났어요','21:2'],
 [g+p(40,'w','u')+baby(64,40,1.2)+txt(64,18,'하하',9)+heart(20,18,.9),'사라가 웃었어요','21:6'],
 [g+tent(14,54,.6)+p(32,'e','',.8)+p(62,'w','d',.86,{fill:'#fff'})+skin(52,40,.8)+ln('M54 34 L58 36')+p(80,'k'),'하갈을 내보냈어요','21:14'],
 [g+bush(18,54,1)+lie(14,'k',.5,50)+p(48,'w','r',.86,{fill:'#fff'})+well(78,54,1)+rays(90,10),'샘물을 보이셨어요','21:19'],
 [g+well(50,54,1)+p(22,'e','g')+p(78,'K','G')+flock(40,1,.4)+tree(94,54,1),'우물에서 맹세했어요','21:31'],
]);
day(10,[
 [g+tent(18,54,.8)+p(46,'w')+baby(62,40,1.1)+baby(78,44,1.1)+txt(70,24,'2',10),'쌍둥이가 태어났어요','25:24–26'],
 [g+tent(14,54,.6)+p(40,'y','g')+bowl(58,36,1.5)+fire(58,54,.8)+p(82,'m','d',.9),'팥죽을 끓였어요','25:29, 34'],
 [g+p(26,'y','g')+bowl(46,34,1.4)+p(72,'m','G')+arr(60,18,40,18)+txt(50,14,'장자권',6),'장자권을 팔았어요','25:33'],
 [g+sun(80,16,1.4)+wheat(20,54,.7)+wheat(30,54,.6)+xm(26,34,.8)+p(56,'m','d')+ln('M40 54 l4 -3 l3 3 M66 54 l4 -3 l3 3'),'흉년이 들었어요','26:1'],
 [g+p(18,'m','u')+sheaf(44,1.1)+sheaf(60,1.3)+sheaf(78,1.1)+txt(62,16,'100배',8),'100배를 거뒀어요','26:12'],
 [g+well(34,54,1.1)+sh('M25 44.5 q9 -10 18 0Z')+dots(7,27,39,14,4,.9)+p(64,'s','l',.8)+p(84,'s','l',.8),'우물을 메워 버렸어요','26:15'],
 [g+well(30,54,1)+well(56,54,1)+well(82,54,1)+p(12,'m','r',.7),'다시 우물을 팠어요','26:18'],
 [night+g+stars(5)+rays(86,10)+say(66,22)+p(34,'m','u')+altar(70,54,.9),'함께하겠다 하셨어요','26:24'],
]);
day(11,[
 [g+tent(16,54,.7)+p(42,'e','',.8)+p(70,'m','r')+ln('M82 20 q8 10 0 20 M82 20 V40'),'에서가 사냥을 나갔어요','27:5'],
 [g+tent(14,54,.6)+p(40,'w','g')+coat(56,34,1.2)+p(76,'y'),'형의 옷을 입혔어요','27:15'],
 [g+bed(26,1.3)+p(26,'e','',.7)+p(64,'y','G')+bowl(48,38,1.2)+txt(80,16,'에서?',7),'아버지를 속였어요','27:19'],
 [g+p(26,'e','',.8)+p(60,'m','c')+tear(54,24)+tear(67,25)+tear(60,14),'에서가 소리 내 울었어요','27:38'],
 [g+tent(14,54,.6)+p(30,'w','r',.7)+p(64,'y','s')+way('M74 56 H98'),'야곱이 집을 떠났어요','28:5'],
 [night+g+stars(6)+stone(62,55,1.5)+lie(40,'y',.8)+zz(76,30),'돌을 베고 잤어요','28:11'],
 [night+g+ladder(50,1)+p(40,'a','',.5)+rays(62,8)+lie(8,'y',.6)+G(60,24,1,p(0,'a','',.5).replace(/translate\([^)]*\)/,'translate(0 0)')),'사닥다리를 보았어요','28:12'],
 [g+pillar2(58,.9)+jar(70,26,1,)+ln('M66 30 q-4 2 -6 6')+p(28,'y','h'),'돌기둥을 세웠어요','28:18'],
]);
day(12,[
 [g+well(50,54,1.1)+p(24,'y','g')+p(78,'w')+flock(88,1,.4)+heart(50,16,.9),'우물가에서 만났어요','29:10'],
 [g+flock(50,3,.6)+p(24,'y','s')+txt(70,20,'7년',10),'7년을 일했어요','29:20'],
 [g+tent(22,54,.9)+p(54,'y','u')+txt(54,12,'!',12)+p(80,'w'),'아침에 보니 레아였어요','29:25'],
 [g+p(14,'w','',.7)+p(34,'k','',.5)+p(47,'k','',.5)+p(60,'k','',.5)+p(73,'k','',.5),'아들들이 태어났어요','29:32–35'],
 [g+p(14,'y','s',.8)+flock(34,4,.6)+A('camel',90,.5)+A('ram',46,.5,44)+A('sheep',64,.5,44),'양 떼가 불어났어요','30:43'],
 [night+g+moon(84,14)+p(16,'y','s',.7)+p(32,'w','',.66)+p(44,'w','',.66)+A('camel',70,.7)+way('M4 58 H96'),'몰래 길을 떠났어요','31:21'],
 [mt(70,60,34)+g+p(20,'e','r',.8)+p(36,'s','',.7)+p(70,'y','',.6)+tent(86,54,.4),'라반이 쫓아왔어요','31:25'],
 [g+heap(50,6,1.2)+p(20,'e','g')+p(80,'y','G'),'돌무더기로 약속했어요','31:44–48'],
]);
day(13,[
 [g+p(14,'y','c',.8)+p(50,'m','',.8)+bros(62,4,.5,9)+txt(74,18,'400',10),'형의 소식을 들었어요','32:6'],
 [g+flock(8,2,.5)+p(40,'w','',.5)+p(50,'y','u',.7)+flock(66,2,.5)+ln('M50 8 V20',1.2,'2 2')+arr(40,46,30,46)+arr(60,46,70,46),'떼를 둘로 나눴어요','32:7'],
 [night+g+stars(5)+tilt(40,'y',35,'u')+rays(88,10),'야곱이 기도했어요','32:9'],
 [g+p(12,'y','r',.7)+A('sheep',36,.6)+A('camel',56,.6)+A('cow',78,.6)+arr(60,16,90,16),'예물을 앞세웠어요','32:20'],
 [night+river(56)+moon(86,12)+tilt(38,'y',14,'g')+tilt(60,'m',-14,'G'),'밤새 씨름했어요','32:24'],
 [g+sun(84,16,1.3)+p(34,'y','s')+txt(64,36,'이스라엘',8)+ln('M44 44 l-4 8',2),'새 이름을 받았어요','32:28'],
 [g+tilt(24,'y',55)+txt(26,14,'7번',8)+p(74,'m','',.9)+crowd(84,2,.45),'일곱 번 넘어졌어요','33:3'], // 목사님이 정하신 말(12-15, 12-25). 감수에서 지적해도 바꾸지 않음
 [g+p(42,'m','g')+p(58,'y','G')+heart(50,12,1.2)+tear(34,24)+tear(66,24),'형이 달려와 안았어요','33:4'],
]);
day(14,[ // 12-25 이야기로 이어지게 다시 짬
 [g+p(24,'w','c',.8)+tear(15,32)+p(52,'m','',.85)+city(82,.7,1),'세겜이 디나를 해쳤어요','34:2'],
 [g+city(72,.8)+p(22,'y','',.8)+sword(34,26,1.2,20)+p(44,'y','',.8)+sword(56,26,1.2,20),'형제들이 성을 쳤어요','34:25'],
 [g+p(26,'m','c')+tear(18,24)+ln('M22 40 q-3 2 0 4 M32 40 q3 2 0 4',1)+p(64,'m','',.62)+p(81,'m','',.62)+spear(56,36,.9)+spear(73,36,.9)+spear(90,36,.9),'야곱이 겁을 냈어요','34:30'],
 [g+rays(86,10)+say(66,22)+p(30,'m','h')+way('M44 54 Q70 40 84 30')+txt(70,52,'벧엘',7),'벧엘로 가라 하셨어요','35:1'],
 [g+tree(26,54,1.8)+`<rect x="46" y="52" width="30" height="4" fill="#fff"/>`+ln('M46 54 V62 H76 V54')+G(0,8,1,idol(54,.42)+idol(62,.36))+ring(70,59,.6)+arr(61,36,61,48)+p(90,'m','G',.8),'이방 신상을 묻었어요','35:4'],
 [g+way('M4 57 H96')+p(66,'m','r',.8)+crowd(80,2,.5,10)+p(14,'s','',.6)+p(28,'s','',.6)+xm(42,36,.9),'아무도 못 쫓아왔어요','35:5'],
 [g+altar(62,54,1.2)+p(26,'m','u')+rays(90,10),'제단을 쌓았어요','35:7'],
 [g+rays(88,10)+say(70,22)+p(28,'m','u')+txt(66,46,'이스라엘',9),'새 이름을 또 주셨어요','35:10'],
]);
day(15,[
 [g+p(26,'e')+coat(50,30,1.5)+p(76,'y','u',.8),'채색옷을 입혔어요','37:3'],
 [g+p(18,'y','h',.8)+bub(52,20,1.1,sun(-9,-1,.55)+moon(0,2)+star(9,-5,.6)+txt(9,6,'11',7))+bros(64,3,.5,11),'꿈 이야기를 했어요','37:9'],
 [g+pit(50,1.3)+p(50,'y','u',.5)+p(18,'m','r',.8)+p(84,'m','l',.8),'구덩이에 던졌어요','37:24'],
 [g+p(16,'m','g',.8)+coin(30,36,4)+p(54,'y','d',.7)+p(72,'m','',.8)+A('camel',90,.5),'은 20에 팔았어요','37:28'],
 [g+p(34,'e','c')+tear(28,26)+tear(40,26)+coat(66,34,1.3)+dots(6,60,29,12,13,1.3),'옷을 보고 울었어요','37:32–34'],
 [g+gate(20,.9)+sitw(48,.85)+p(80,'m','s'),'다말이 길가에 앉았어요','38:14'],
 [g+p(28,'m','g')+seal(46,36,1.2)+rod(56,34,.9)+p(76,'w','G'),'도장을 맡겼어요','38:18'],
 [g+p(24,'m','d')+txt(24,12,'!',12)+seal(48,36,1.2)+rod(58,34,.9)+p(80,'w','G')+arr(44,48,34,48),'잘못을 인정했어요','38:25–26'],
]);
day(16,[
 [g+house(22,1.5)+p(56,'y')+p(82,'m','H',.9)+arr(70,16,44,22),'보디발 집을 맡았어요','39:4'],
 [g+house(16,1.3)+p(42,'w','r')+coat(58,34,1)+p(84,'y','u',.8)+way('M70 58 H98'),'옷을 두고 달아났어요','39:12'],
 [bars(20,10,60,46)+p(50,'y','d'),'옥에 갇혔어요','39:20'],
 [bars(4,10,92,46)+p(24,'y','h',.8)+p(52,'m','',.8)+p(76,'m','',.8)+bub(64,14,.6,cup(0,0,.9)),'꿈을 풀어 줬어요','40:12, 18'],
 [g+p(24,'K')+p(48,'m','G')+cup(38,34,1)+bub(74,20,.9,txt(0,4,'?',12)),'요셉을 잊었어요','40:23'],
 [night+bed(30,1.4)+lie(20,'K',.7,40)+bub(68,22,1.3,A('cow',-6,.5,8)+wheat(10,8,.6)),'바로가 꿈을 꿨어요','41:1–7'],
 [g+throne(80,1)+p(80,'K','',.8)+p(36,'y','h')+rays(12,10),'꿈을 풀어 드렸어요','41:25'],
 [g+p(30,'K','g')+ring(48,34,1.2)+p(66,'y')+sheaf(88,.9),'애굽의 총리가 됐어요','41:41'],
]);
day(17,[
 [g+bros(8,4,.55,11)+A('donkey',64,.8)+sack(84,54,1)+pyr(96,.5),'양식을 사러 갔어요','42:3'],
 [g+p(20,'y','',.9,)+txt(20,14,'총리',7)+tilt(48,'m',55,'',.7)+tilt(66,'m',55,'',.7)+tilt(84,'m',55,'',.7),'형들이 절했어요','42:6'],
 [g+p(16,'e','',.8)+p(44,'m','g')+p(62,'y','',.7)+txt(63,23,'베냐민',6)+A('donkey',84,.7),'베냐민과 다시 갔어요','43:15'],
 [g+sack(40,54,2)+cup(40,22,1.4)+arr(40,28,40,34)+p(76,'m','l',.8),'자루에 은잔을 넣었어요','44:2'],
 [g+p(18,'y','',.9)+txt(18,14,'총리',7)+tilt(46,'m',30,'u')+p(78,'y','',.7)+arr(60,20,72,26),'유다가 대신 나섰어요','44:33'],
 [g+p(26,'y','u')+tear(20,24)+tear(32,24)+bros(54,4,.55,11)+txt(70,14,'!',12),'나는 요셉이라 했어요','45:3'],
 [g+rays(50,8)+arr(50,16,50,26)+p(50,'y','',.8)+bros(6,2,.5)+bros(74,2,.5)+sheaf(92,.6),'하나님이 보내셨어요','45:7'],
 [g+p(42,'y','g')+p(58,'y','G',.8)+heart(50,12,1.2)+tear(34,24)+tear(66,26),'안고 울었어요','45:14'],
]);
day(18,[ // 12-25 이야기로 이어지게 다시 짬
 [night+g+stars(5)+rays(86,10)+say(66,22)+p(34,'e'),'두려워 말라 하셨어요','46:3'],
 [g+way('M4 58 H96')+chariot(74,48,1)+crowd(12,4,.6,12)+arr(84,20,96,20)+flock(58,1,.4),'온 가족이 떠났어요','46:6'],
 [g+p(40,'e')+p(60,'y','G')+tear(68,24)+heart(50,10,1.1)+chariot(88,50,.7),'요셉이 안고 울었어요','46:29'],
 [g+flock(14,3,.6)+p(64,'m','s',.8)+tent(86,54,.6)+txt(30,22,'고센',8),'좋은 땅을 얻었어요','47:6'],
 [g+throne(80,1)+p(80,'K','',.8)+p(36,'e')+ln('M44 34 L52 24'),'바로를 축복했어요','47:7'],
 [g+wheat(10,54,.7)+crowd(22,5,.5,10)+crowd(74,2,.36,8)+baby(92,46,.8)+tent(50,30,.4),'그 땅에서 번성했어요','47:27'],
 [g+bed(40,1.5)+p(30,'e','',.75)+p(70,'y','G',.85)+tear(64,24),'죽을 날이 가까웠어요','47:29'],
 [g+bed(34,1.5)+lie(22,'e',.7,40)+p(72,'y','d')+bub(84,14,.6,G(0,2,.3,cave(0,1).replace('translate(0 54)','translate(0 12)'))),'묻힐 곳을 부탁했어요','47:30'],
]);
day(19,[ // 12-25 이야기로 이어지게 다시 짬
 [g+p(33,'y','',.6)+p(67,'y','',.6)+p(50,'e','',1,{arm:ln('M6 17 L-17 7 M-6 17 L17 7',1.5)}),'두 손자를 축복했어요','48:14–16'],
 [g+bed(18,1.1)+p(16,'e','h',.75)+say(34,20,.8)+bros(44,5,.52,11),'아들마다 말을 남겼어요','49:28'],
 [g+bed(40,1.6)+lie(26,'e',.8,39)+p(80,'y','c')+tear(74,26),'야곱이 숨을 거뒀어요','49:33'],
 [cave(64,1)+g+p(16,'y','d',.8)+bros(26,2,.5),'가나안에 장사했어요','50:13'],
 [g+bros(16,4,.62,13)+tear(12,22)+bub(80,22,1,man(0,-1,.42,{beard:0}))+ln('M10 42 q-3 2 0 4 M62 42 q3 2 0 4',1),'형들이 겁을 냈어요','50:15'],
 [g+tilt(20,'m',38,'',.6)+tilt(38,'y',38,'',.6)+p(72,'y','c')+tear(63,22)+tear(81,22),'요셉이 울었어요','50:17'],
 [g+p(30,'y','g')+bros(52,4,.5,10)+rays(88,10)+heart(42,14,.9),'선으로 바꾸셨다 했어요','50:20'],
 [g+bed(30,1.4)+lie(18,'e',.7,40)+bros(58,3,.5,10)+bone(72,22,1)+arr(79,22,94,22)+txt(84,14,'가나안',7),'뼈를 가져가라 했어요','50:25'],
]);
day(20,[
 [g+crowd(4,8,.5,12)+crowd(10,7,.4,12).replace(/translate\((\S+) (\S+)\)/g,(m,a,b)=>`translate(${a} ${b-16})`),'자손이 크게 불어났어요','1:7'],
 [g+city(82,.8)+p(18,'m','d',.8)+brick(30,54,5)+p(58,'s','l',.7),'고된 일을 시켰어요','1:11'],
 [g+p(24,'w','g')+baby(42,36,1.1)+p(62,'w')+p(86,'K','l',.8)+xm(74,16,.6),'산파들이 살렸어요','1:17'],
 [river(48)+reed(6,4)+reed(78,4)+bask(46,46,1.6,1)+p(24,'w','r',.6).replace('translate(24','translate(24').replace(/53-30\*/,''),'갈대 상자에 뉘었어요','2:3'],
 [river(50)+reed(4,3)+bask(34,48,1.3,1)+p(66,'w','G',.8)+crown(66,22,.7)+p(86,'w','',.6),'공주가 건졌어요','2:5–6'],
 [g+pyr(12,.7)+p(42,'y','s')+way('M54 56 H78')+well(88,54,.8),'미디안으로 달아났어요','2:15'],
 [g+pyr(88,.6)+crowd(10,5,.6,13).replace(/<\/g>/g,'</g>')+tear(22,26)+tear(48,26)+say(40,10,1.3),'백성이 부르짖었어요','2:23'],
 [g+rays(50,8)+crowd(22,5,.5,13)+arr(30,30,44,16)+arr(70,30,56,16)+heart(50,24,.8),'하나님이 들으셨어요','2:24'],
]);
day(21,[ // 12-25 목사님: 장면의 나열이 아니라 플롯으로. 왼쪽 = 부르심에서 믿음까지, 오른쪽 = 막힘에서 다시 약속까지
 [g+bush(68,54,1.5)+fire(60,36,1)+fire(74,32,1.2)+say(46,26)+p(22,'m','s')+flock(34,1,.4),'모세를 부르셨어요','3:4'],
 [g+bush(84,54,1.1)+fire(84,38,.9)+tilt(42,'m',-16,'c')+arr(28,46,14,46)+txt(56,22,'제가요?',8),'못 간다고 물러섰어요','3:11'],
 [g+rays(84,10)+say(62,24,1.2)+p(34,'m','u')+rod(48,34,.9),'함께 있겠다 하셨어요','3:12'],
 [g+p(84,'m','u')+tilt(20,'m',40,'',.7)+tilt(38,'w',40,'',.7)+tilt(56,'m',40,'',.7)+heart(48,14,1),'백성이 믿고 절했어요','4:31'],
 [g+throne(78,1)+p(78,'K','',.8)+p(22,'m','s')+p(40,'p','',.8)+xm(58,22,.9),'바로가 거절했어요','5:2'],
 [g+p(84,'s','l',.8)+p(24,'m','d',.8)+brick(40,54,4)+wheat(60,54,.7)+xm(60,36,.6),'일이 더 힘들어졌어요','5:7–9'],
 [g+p(80,'m','d')+tear(70,24)+p(16,'m','r',.8)+p(34,'w','r',.75)+p(50,'m','r',.8)+txt(33,16,'너 때문이야!',8),'백성이 원망했어요','5:21'],
 [g+rays(84,10)+say(62,20,1.2)+pyr(12,.5)+crowd(26,3,.55)+arr(62,46,86,46),'건져 내겠다 하셨어요','6:6'],
]);
day(22,[ // 12-25 이야기로 이어지게 다시 짬
 [waves(40,L2)+p(20,'p','r',.8).replace(/translate\(20 [\d.]+\)/,'translate(20 12)')+fish(60,52,1.2)+xm(60,52,.5)+pyr(86,.5).replace('translate(86 54)','translate(86 40)'),'강물이 피가 됐어요','7:20'],
 [g+p(20,'m','s',.8)+p(56,'e','r',.75)+p(78,'e','r',.75)+ln('M84 24 V52',1.6)+ln('M62 24 V52',1.6)+jar(92,54,1)+txt(68,14,'우리도',8),'요술사도 따라 했어요','7:22'],
 [g+dots(26,8,36,84,16,1)+p(34,'e','u',.75)+p(66,'e','u',.75)+xm(50,20,1.1),'이는 못 따라 했어요','8:18'],
 [g+throne(74,1)+p(74,'K','G',.8)+p(22,'m','s')+xm(46,26,1),'바로는 안 보냈어요','8:32'],
 [g+cloud(24,12,.8)+cloud(78,12,.8)+dots(10,8,20,30,20,2,'#fff').replace(/fill="#fff"/g,`fill="#fff" stroke="${M}" stroke-width=".8"`)+p(56,'K','c',.85)+tear(66,28)+p(88,'m','',.8),'내가 잘못했다 했어요','9:27'],
 [g+sun(16,16,1)+throne(56,1.1)+p(56,'K','',.8)+G(82,26,2,heart(0,0,1).replace(L2,M)),'그치자 또 굳어졌어요','9:34'],
 [g+throne(80,1)+p(80,'K','',.8)+tilt(20,'m',14,'g',.75)+tilt(42,'y',14,'g',.75)+txt(34,14,'보내소서',8),'신하들도 말렸어요','10:7'],
 [g+throne(70,1.1)+p(70,'K','',.8)+G(88,26,2,heart(0,0,1).replace(L2,M))+p(24,'m','s'),'끝내 안 보냈어요','10:27'],
]);
day(23,[
 [g+house(20,1.2)+p(48,'m','g')+A('sheep',72,.9),'어린 양을 잡았어요','12:6'],
 [g+door(60,1.7,1)+p(24,'m','h')+hyssop(35,16,1),'문설주에 피를 발랐어요','12:7, 22'],
 [night+g+table(50,1.4)+p(22,'m','s',.8)+sandal(18,55,.55)+sandal(25,55,.55)+p(80,'w','',.76)+p(66,'k'),'서둘러 먹었어요','12:11'],
 [night+door(30,1.4,1)+door(72,1.4,1)+rays(50,8)+arr(20,14,84,14),'피를 보고 넘어가셨어요','12:13'],
 [night+pyr(16,.9)+p(48,'K','c')+tear(42,26)+tear(54,26)+p(76,'w','c',.8)+tear(82,28),'맏아들을 잃었어요','12:29–30'],
 [g+p(24,'m','',.8)+sack(33,42,.7)+ln('M27 37 L31 33 M31 33 l3 -2 M31 33 l4 1',1.2)+p(46,'w','',.76)+p(58,'k')+flock(74,2,.5)+way('M4 58 H96'),'반죽을 메고 나왔어요','12:34'],
 [g+p(30,'m','g')+p(58,'k','u')+bread(44,30,1.2)+say(44,16),'들려주라 하셨어요','13:8'],
 [g+pil(80)+crowd(12,5,.5,11)+way('M4 58 H96'),'구름 기둥이 이끌었어요','13:21'],
]);
day(25,[
 [g+crowd(14,5,.6,13)+say(40,10,1.3)+bread(84,30,1.2)+xm(84,30,.7),'백성이 원망했어요','16:2'],
 [g+bird(20,16,.7)+bird(48,22,.7)+bird(76,14,.7)+bird(34,48,.6)+bird(64,49,.6)+tent(90,54,.5),'메추라기가 날아왔어요','16:13'],
 [g+dots(18,6,48,60,6,1.4,'#fff').replace(/fill="#fff"/g,`fill="#fff" stroke="${M}" stroke-width=".7"`)+tilt(30,'w',35,'',.7)+jar(60,44,1.3)+p(84,'k'),'만나를 거뒀어요','16:17'],
 [g+jar(30,40,1.8)+jar(52,40,1.8)+txt(76,34,'×2',12)+txt(40,16,'6일째',7),'엿새째는 두 배였어요','16:22'],
 [g+rock(64,1.7,1)+p(26,'m','s')+crowd(84,1,.45),'반석에서 물이 났어요','17:6'],
 [mt(50,70,19)+p(50,'m','u',.8).replace(/translate\(50 [\d.]+\)/,'translate(50 12)')+p(14,'s','',.6)+p(86,'s','',.6)+sword(26,40,.8,30)+sword(74,40,.8,-30),'손을 들면 이겼어요','17:11'],
 [g+stone(50,54,1.4)+p(50,'m','u',.8).replace(/translate\(50 [\d.]+\)/,'translate(50 20)')+p(30,'p','M5 12 L12 -9',.8)+p(70,'m','M-5 12 L-12 -9',.8)+sun(90,12,1),'둘이 손을 받쳤어요','17:12'],
 [g+p(16,'e')+p(36,'m','r')+crowd(54,2,.55)+crowd(54,4,.4,10).replace(/translate\((\S+) (\S+)\)/g,(m,a,b)=>`translate(${a} ${b-18})`),'일을 나눠 맡겼어요','18:25'],
]);
day(26,[
 [mt(66,60,40)+g+crowd(6,3,.5)+tent(30,54,.5).replace('translate(30','translate(44'),'시내산에 이르렀어요','19:2'],
 [G(50,24,2.6,`<path d="M-16 -2 Q-8 -8 0 0 Q8 -8 16 -2 Q8 -3 4 4 L0 8 L-4 4 Q-8 -3 -16 -2Z" ${F(L2)}/>`)+crowd(40,2,.4,12).replace(/translate\((\S+) (\S+)\)/g,(m,a,b)=>`translate(${a} ${b-34})`)+mt(84,26,14),'독수리 날개로 업으셨어요','19:4'],
 [g+p(16,'m','h')+crowd(40,5,.6,12)+say(64,10,1.3),'다 행하겠다 했어요','19:8'],
 [g+jar(20,44,1.6)+coat(46,30,1.2)+coat(72,30,1.2)+ln('M32 20 H86')+txt(60,50,'3일째',8),'옷을 빨고 기다렸어요','19:14–15'],
 [mt(50,76,40,1)+fire(40,20,1)+fire(60,22,.9)+cloud(50,10,1.1)+g+ln('M4 50 H96',1,'2 2'),'산이 연기에 덮였어요','19:18'],
 [tabl(50,30,2.6)+rays(88,10)+txt(50,60,'10',9),'열 가지 말씀을 하셨어요','20:1'],
 [mt(80,44,40,1)+g+crowd(4,4,.5,11)+ln('M52 50 V30',1,'2 2')+txt(28,14,'!',10),'백성이 멀리 섰어요','20:18'],
 [mt(70,60,42,1)+cloud(70,14,1.2,L2)+p(40,'m','s',.8)+arr(48,30,60,22)+g,'모세가 가까이 갔어요','20:21'],
]);
day(27,[ // 12-25 이야기로 이어지게 다시 짬
 [g+rays(86,10)+say(66,20)+p(28,'m','g')+scroll(52,36,1.3),'법을 알려 주셨어요','21:1'],
 [g+p(24,'m','g')+p(64,'y','u')+txt(44,16,'7년',9)+arr(76,40,94,40),'종을 놓아주라 하셨어요','21:2'],
 [g+tent(16,54,.7)+p(42,'m','g')+p(72,'y','s')+heart(57,16,.9),'나그네를 지키셨어요','22:21'],
 [g+p(30,'a','r')+way('M42 54 Q64 46 92 30')+crowd(4,2,.45),'사자를 약속하셨어요','23:20'],
 [g+p(16,'m','g')+scroll(34,30,1)+crowd(48,5,.58,11)+txt(70,16,'한목소리로',8),'백성이 따르겠다 했어요','24:3'],
 [g+scroll(58,34,2)+p(24,'m','g')+ln('M41 34 L48 28',1.6),'모세가 다 적었어요','24:4'],
 [g+altar(16,54,.9)+scroll(34,26,1)+p(44,'m','g')+dots(9,58,24,12,16,1.2)+crowd(74,3,.5,10),'피로 언약을 맺었어요','24:8'],
 [mt(50,96,20)+rays(50,6)+table(50,1.2)+p(16,'e','',.7)+p(30,'m','',.7)+p(72,'p','',.7)+p(86,'e','',.7),'하나님을 뵙고 먹었어요','24:11'],
]);
day(28,[ // 12-25 이야기로 이어지게 다시 짬
 [g+crowd(8,3,.6,13)+ring(52,36,1.1)+coin(60,44,3)+jar(84,44,1.4),'예물을 가져오라 하셨어요','25:2'],
 [g+rays(14,10)+say(32,22)+tab(64,1.4),'함께 살겠다 하셨어요','25:8'],
 [g+rays(86,10)+say(70,24)+arkc(54,54,1.8)+p(16,'m','',.8),'궤에서 만나자 하셨어요','25:22'],
 [g+table(56,1.9)+p(18,'p','g',.8),'상에 떡을 두게 하셨어요','25:30'],
 [g+`<circle cx="50" cy="26" r="24" fill="${L}"/>`+lamp(50,1.5),'앞을 비추게 하셨어요','25:37'],
 [`<path d="M50 6 V58" stroke="${M}" stroke-width="1.3"/><path d="M50 6 q-6 8 0 16 q6 8 0 16 q-6 8 0 16 H46 V6Z" ${F(L2)}/>`+arkc(22,54,1.3)+lamp(70,.9)+table(88,.8),'휘장으로 나누셨어요','26:33'],
 [g+balt(60,1.6)+p(18,'p','g',.8),'제단을 세우게 하셨어요','27:1'],
 [night+g+moon(14,16)+lamp(56,1.3)+p(24,'p','g',.8)+jar(86,54,1),'등불을 늘 켜게 하셨어요','27:20'],
]);
day(29,[ // 12-25 이야기로 이어지게 다시 짬
 [g+rays(88,10)+say(70,22)+p(20,'m','g',.85)+p(48,'m','c',.9)+txt(48,14,'아론',8),'아론을 부르셨어요','28:1'],
 [g+p(50,'p','',1.1)+stone(41,32,.5)+stone(59,32,.5)+ln('M30 27 L37 29 M70 27 L63 29',1)+txt(20,26,'이름',7)+txt(80,26,'이름',7),'어깨에 메라 하셨어요','28:12'],
 [g+p(30,'p','',1.1)+ln('M38 36 L58 30',1,'2 2')+G(72,30,1,`<rect x="-12" y="-15" width="24" height="30" ${F('#fff')}/>`+[-9.5,-3.2,3.2,9.5].map(y=>[-6.5,0,6.5].map(x=>`<circle cx="${x}" cy="${y}" r="2.3" ${F(L2)}/>`).join('')).join('')),'가슴에 달라 하셨어요','28:29'],
 [g+basin(26,1.5)+p(54,'p')+p(74,'p','',.75)+p(90,'p','',.75),'씻기라 하셨어요','29:4'],
 [g+altar(50,54,1.1)+A('sheep',16,.65)+sun(14,16,1)+A('sheep',84,.65)+moon(86,16),'날마다 드리라 하셨어요','29:38'],
 [g+tab(50,1.3)+pil(50).replace(/54/,'30')+crowd(4,2,.45)+crowd(80,2,.45)+heart(50,8,.8),'함께 살겠다 하셨어요','29:45'],
 [g+rays(88,10)+say(70,22)+p(30,'m','g')+hammer(48,30,1.1,20)+p(66,'m','',.7),'만들 사람을 부르셨어요','31:2'],
 [mt(50,92,24)+rays(84,8)+p(34,'m','g',.8)+tabl(62,34,1.2),'돌판을 주셨어요','31:18'],
]);
day(30,[
 [mt(88,24,40)+g+calf(50,1.8)+p(18,'m','u',.7)+p(82,'w','u',.7),'금송아지를 만들었어요','32:4'],
 [mt(14,28,40)+g+p(40,'m','u')+G(68,45,1.5,tabl(0,0,1)+ln('M-9 -1 l3 2 l-2 2 l4 1 l-1 3 M9 -3 l-3 2 l2 3 l-4 2 l2 3',1.3),18)+stone(88,54,.4)+stone(52,54,.35)+ln('M58 26 l3 5 M68 22 l0 6 M78 26 l-3 5'),'돌판을 깨뜨렸어요','32:19'],
 [g+rays(86,10)+tilt(36,'m',35,'u')+crowd(4,2,.4),'모세가 빌었어요','32:32'],
 [g+tent(20,54,.8)+p(50,'m','u')+pil(82)+way('M60 58 H96'),'함께 가 달라 빌었어요','33:15'],
 [rock(40,2.6)+p(52,'m','',.6)+rays(90,12)+cloud(80,24,.8),'바위틈에 숨기셨어요','33:22'],
 [mt(50,90,30)+cloud(50,12,1.4,'#fff')+rays(50,10)+tilt(40,'m',40,'',.7)+say(72,22),'이름을 선포하셨어요','34:6'],
 [g+p(22,'m','u')+tabl(56,34,2)+rays(90,9)+say(76,16,.9),'돌판에 다시 쓰셨어요','34:28'],
 [g+p(40,'m','',1)+ln('M24 14 l-6 -4 M22 24 h-7 M56 14 l6 -4 M58 24 h7 M40 4 v-0 M30 8 l-3 -5 M50 8 l3 -5')+tabl(74,36,1.2)+crowd(84,1,.45),'얼굴에서 빛이 났어요','34:29'],
]);
day(31,[ // 12-25 이야기로 이어지게 다시 짬
 [g+p(18,'m','u')+crowd(36,5,.6,12),'모세가 백성을 모았어요','35:1'],
 [g+p(18,'m','g')+bub(56,24,1.4,ring(-6,1,.8)+coin(2,3,2))+crowd(74,2,.55,12),'드릴 것을 알렸어요','35:5'],
 [g+crowd(14,5,.6,14)+heart(28,12,.9)+heart(56,10,1.1)+heart(82,13,.9)+ring(88,42,.7),'마음이 움직였어요','35:21'],
 [g+sun(14,16,1)+way('M4 58 H60')+crowd(12,3,.6,13)+arr(50,36,64,36)+tent(84,54,.7)+sack(68,54,.7),'아침마다 가져왔어요','36:3'],
 [g+jar(20,44,1.4)+coin(34,48,5)+ring(64,44,1)+sack(78,54,1)+sack(90,54,.8)+txt(50,20,'넘쳐요',8),'예물이 넘쳤어요','36:5'],
 [g+p(26,'m','H')+hand(48,26,1.6)+crowd(64,3,.5,11),'그만 가져오게 했어요','36:6'],
 [g+arkc(60,54,2)+p(18,'m','g',.8)+hammer(32,34,.9,30),'궤를 만들었어요','37:1'],
 [g+tab(56,1.6)+p(10,'m','u',.6)+lamp(92,.5),'말씀대로 다 만들었어요','38:22'],
]);
day(32,[
 [g+tab(64,1.2)+p(18,'m','r',.8)+txt(40,16,'다 했어요',7),'명령대로 다 했어요','출 39:42'],
 [g+p(24,'m','u')+crowd(50,4,.55,11)+heart(36,10,.8),'모세가 축복했어요','출 39:43'],
 [g+tab(50,1.9),'성막을 세웠어요','출 40:17'],
 [g+tab(60,1.4)+cloud(60,18,1.3,'#fff')+rays(60,12)+p(14,'m','c',.7),'영광이 가득했어요','출 40:34'],
 [g+tab(66,1.2)+say(40,22)+p(18,'m','h',.8),'회막에서 부르셨어요','레 1:1'],
 [g+altar(10,54,.6)+A('cow',40,1)+p(76,'m','M-5 12 L-22 17'),'머리에 손을 얹어요','레 1:4'],
 [g+p(20,'m','g')+bowl(42,36,1.5)+txt(42,19,'가루',6)+jar(60,44,1.2)+txt(60,30,'기름',6)+altar(86,54,.8),'고운 가루를 드려요','레 2:1'],
 [g+A('cow',26,.8)+A('goat',50,.6)+p(70,'m','u',.85)+altar(90,54,.7)+heart(70,12,.8),'화목제를 드려요','레 3:1'],
]);
day(33,[
 [g+p(40,'m','d')+txt(60,22,'?',14)+ln('M70 54 q4 -6 10 -2',1.2,'2 2'),'모르고 죄를 지었어요','4:2'],
 [g+p(26,'m','u')+txt(26,10,'!',12)+A('goat',60,.9)+tab(88,.5),'깨달으면 제물을 가져와요','4:28'],
 [g+altar(10,54,.6)+A('goat',42,1)+p(76,'m','M-5 12 L-22 17'),'머리에 손을 얹어요','4:29'],
 [g+altar(26,54,1)+p(52,'p','h')+p(78,'m','u')+heart(66,12,1),'사함을 받아요','4:31'],
 [g+p(26,'m','g')+bird(52,30,.8)+bird(64,38,.8)+altar(86,54,.8),'가난하면 비둘기로 드려요','5:7'],
 [g+p(26,'m','g')+bowl(50,34,1.6)+altar(84,54,.8),'더 가난하면 가루를 내요','5:11'],
 [g+p(26,'m','g')+sack(46,44,.9)+txt(52,22,'+1/5',7)+p(76,'m','G'),'빼앗은 것을 돌려줘요','6:4–5'],
 [night+g+altar(50,54,1.7)+moon(86,12)+p(14,'p','',.7),'제단 불을 지켜요','6:13'],
]);
day(34,[
 [g+basin(30,1.6)+p(60,'p','d')+p(82,'p','d',.8)+dots(6,50,10,20,10,1),'물로 씻겼어요','8:6'],
 [g+p(26,'m','g')+eph(46,30,1.4)+p(72,'p'),'옷을 입혔어요','8:7'],
 [g+p(36,'m','M5 12 L15 -4')+G(54,18,1.3,jar(0,0,1),70)+ln('M60 17 q4 0 6 3',1.3,'2 2')+p(68,'p','d'),'기름을 부었어요','8:12'],
 [g+altar(60,54,1.4)+p(24,'p','u'),'첫 제사를 드렸어요','9:8'],
 [g+tab(62,1.3)+rays(62,10)+cloud(62,18,1.1,'#fff')+crowd(4,3,.45,10),'영광이 나타났어요','9:23'],
 [g+altar(50,54,1.2,0)+fire(50,30,2.6)+tilt(14,'m',50,'',.6)+tilt(84,'w',-50,'',.6),'불이 나와 살랐어요','9:24'],
 [g+p(30,'p','g',.85)+censer(46,34,1.2)+p(66,'p','G',.85)+censer(52,40,1.2)+xm(84,20,1),'다른 불을 드렸어요','10:1'],
 [g+p(50,'p','d')+txt(72,22,'…',14)+tab(14,.5),'아들을 잃고 잠잠했어요','10:3'],
]);
day(35,[
 [g+A('cow',26,.9)+A('sheep',58,.8)+A('ram',84,.7)+txt(50,16,'O',12),'짐승을 가려 주셨어요','11:3'],
 [g+A('camel',40,1.2)+xm(78,24,1.3),'낙타는 먹지 않아요','11:4'],
 [waves(20)+fish(30,36,1.8)+sh('M26 28 l5 -6 l4 6Z',L2)+ln('M26 34 q2 2 0 4 M31 33 q2 3 0 6 M36 34 q2 2 0 4',.9)+fish(66,48,1.5)+sh('M63 41.5 l4 -5 l3 5Z',L2)+ln('M63 46 q2 2 0 4 M68 46 q2 2 0 4',.9)+txt(86,34,'O',10),'지느러미와 비늘을 봐요','11:9'],
 [G(40,26,2.4,`<path d="M-16 -2 Q-8 -8 0 0 Q8 -8 16 -2 Q8 -3 4 4 L0 8 L-4 4 Q-8 -3 -16 -2Z" ${F(L2)}/>`)+xm(84,40,1.2),'이런 새도 먹지 않아요','11:13'],
 [g+G(40,44,2,`<path d="M-8 0 Q0 -5 8 0 Q0 3 -8 0Z" ${F(L2)}/>`+ln('M2 0 L6 -8 L10 2 M-8 -1 l-4 -3'))+txt(80,34,'O',12),'메뚜기는 먹어도 돼요','11:22'],
 [g+p(28,'m','d')+coat(58,28,1.2)+jar(84,44,1.5)+dots(5,52,44,14,6,1),'주검 옮기면 옷을 빨아요','11:25'],
 [g+rays(84,10)+say(64,22,1.2)+crowd(14,4,.55,11)+txt(64,44,'거룩',8),'거룩하라 하셨어요','11:45'],
 [g+p(22,'w')+baby(38,36,1)+A('sheep',58,.6)+bird(72,36,.7)+tab(90,.5),'아기 낳은 뒤에도 드려요','12:6'],
]);
day(36,[
 [g+p(28,'m','g')+dots(4,36,30,5,5,.9)+p(70,'p','l'),'제사장에게 보여요','13:2'],
 [g+p(62,'p','M-5 12 L-18 14',1.05)+p(26,'m','g',.9)+dots(4,38,34,5,5,.9),'제사장이 살펴봐요','13:3'],
 [g+house(40,1.6)+p(40,'m','',.5)+txt(78,30,'7일',11),'이레 뒤에 다시 살펴요','13:5'],
 [g+crowd(4,3,.45,10)+tent(22,54,.4).replace('translate(22','translate(40')+ln('M54 10 V58',1,'3 3')+p(80,'m','d',.8),'나병이면 진 밖에 살아요','13:46'],
 [g+ln('M30 10 V58',1,'3 3')+tent(12,54,.5)+p(52,'p','g')+p(80,'m','u',.8)+arr(34,30,44,30),'제사장이 나가 살펴요','14:3'],
 [g+p(26,'p','h')+bird(60,16,1)+way('M40 22 q8 -6 12 -4')+wheat(84,54,1),'새를 들에 놓아줘요','14:7'],
 [g+basin(60,1.8)+p(26,'m','g')+coat(86,30,.9)+dots(6,52,22,16,8,1),'몸을 씻고 돌아와요','14:8'],
 [g+tab(70,1.1)+xm(46,42,.9)+p(20,'m','d',.8)+txt(20,20,'부정',7),'부정에서 떠나게 해요','15:31'],
]);
day(37,[
 [`<path d="M50 6 q-6 8 0 16 q6 8 0 16 q-6 8 0 16 H46 V6Z" ${F(L2)}/>`+arkc(22,54,1.3)+cloud(22,22,.7,'#fff')+p(74,'p','',.9)+hand(60,30,1.2),'아무 때나 못 들어가요','16:2'],
 [g+p(40,'p','',1.1,{fill:'#fff'})+basin(78,1.2),'씻고 세마포를 입어요','16:4'],
 [g+A('goat',30,.9)+A('goat',64,.9)+tab(90,.5),'염소 둘을 세워요','16:7'],
 [g+A('goat',18,.8)+A('goat',76,.8)+lot(42,28)+lot(56,28)+p(50,'p','',.6),'제비를 뽑아요','16:8'],
 [g+p(20,'p','g',.9)+dots(9,40,26,22,12,1.2)+arkc(70,54,1.6),'한 마리 피를 뿌려요','16:15'],
 [g+A('goat',38,1.1)+p(76,'p','M-5 12 L-21 15 M5 12 L-19 19'),'다른 염소에 손을 얹어요','16:21'],
 [g+A('goat',70,.8)+way('M4 58 H96')+p(14,'m','r',.7)+mt(92,20,14)+sun(84,14,1),'죄를 지고 광야로 가요','16:22'],
 [g+altar(30,54,1.1,0)+G(68,30,2.4,`<path d="M0 -8 q-6 8 0 12 q6 -4 0 -12Z" ${F(L2)}/>`)+txt(88,34,'생명',8),'피는 생명이에요','17:11'],
]);
day(39,[
 [g+p(30,'p','H')+ln('M48 10 V58',1,'3 3')+cave(78,.6),'주검을 멀리해요','21:1'],
 [g+p(40,'p','',1.1)+tab(80,.7)+rays(14,10),'그래야 거룩하게 섬겨요','21:6'],
 [g+p(28,'p','s')+ln('M52 10 V58',1,'3 3')+altar(78,54,1),'흠 있으면 못 드려요','21:17'],
 [g+p(30,'p','s')+bread(54,34,1.5)+bread(62,40,1.5)+heart(80,22,1),'그래도 성물은 먹어요','21:22'],
 [g+p(28,'p','d')+bread(60,36,1.6)+xm(60,36,1)+txt(60,20,'성물',7),'부정할 때는 못 먹어요','22:4'],
 [g+table(50,1.5)+p(16,'p','',.8)+p(84,'w','',.76)+p(68,'k','',.5),'식구도 함께 먹어요','22:11'],
 [g+A('sheep',60,1.2)+p(22,'m','g')+txt(82,18,'O',12),'제물도 흠 없어야 해요','22:21'],
 [g+rays(50,10)+crowd(20,5,.55,13)+txt(50,30,'거룩',8),'이름을 거룩히 여겨요','22:32'],
]);
day(40,[
 [g+txt(26,40,'7',26)+tent(64,54,.9)+zz(84,22),'안식일에 쉬어요','23:3'],
 [night+door(30,1.4,1)+table(72,1.2)+moon(88,12),'유월절을 지켜요','23:5'],
 [g+p(34,'p','h')+sheaf(46,.7).replace('translate(46 54)','translate(46 28)')+altar(82,54,.8),'첫 이삭을 흔들어요','23:11'],
 [g+p(30,'p','g')+horn(52,26,1.6)+say(74,20,1.2),'나팔을 불어요','23:24'],
 [g+G(50,54,1,ln('M-22 0 V-26 M22 0 V-26 M-26 -26 H26',1.8)+`<path d="M-26 -26 q8 -8 14 -2 q6 -8 12 -1 q8 -7 14 1 q6 -5 12 2Z" ${F(L2)}/>`)+p(40,'m','',.6)+p(58,'k','',.45),'초막에서 지내요','23:42'],
 [night+g+lamp(50,1.5),'등불을 늘 켜 둬요','24:2'],
 [g+table(50,2,0)+[30,37,44,51,58,65].map(x=>bread(x+2,25,.8)+bread(x+2,20,.8)).join('')+txt(88,24,'12',9),'떡 열두 개를 놓아요','24:5–6'],
 [g+crowd(4,3,.5,10)+ln('M40 10 V58',1,'3 3')+lie(64,'m',.7,48)+stone(52,54,.5)+stone(80,54,.5)+stone(88,54,.4)+stone(72,36,.4),'이름을 모독해 죽었어요','24:23'],
]);
day(41,[
 [g+txt(20,30,'7년',10)+hill('M30 54 Q60 34 98 54Z')+zz(64,30)+wheat(50,48,.5)+wheat(76,49,.5),'7년째엔 땅도 쉬어요','25:4'],
 [g+p(28,'p','g')+horn(50,26,1.6)+txt(78,30,'50',16),'50년째 나팔을 불어요','25:9–10'],
 [g+p(24,'m','s')+way('M36 56 H66')+house(82,1.1)+heart(82,22,.8),'자기 땅으로 돌아가요','25:13'],
 [hill('M0 54 Q50 26 100 54Z')+g+rays(50,10)+txt(50,48,'내 것',8),'땅은 하나님의 것이에요','25:23'],
 [g+cloud(40,14,1.1)+rain(8,6)+wheat(20,54,1)+wheat(40,54,1.1)+wheat(60,54,1)+tree(86,54,1.1)+txt(80,16,'순종',7),'비를 약속하셨어요','26:3–4'],
 [ruin(50,.9)+g+p(14,'m','',.6)+p(86,'w','',.6)+arr(34,34,18,26)+arr(66,34,82,26)+arr(40,22,30,10)+arr(60,22,70,10),'거역하면 흩어져요','26:33'],
 [g+p(30,'m','d',.8)+p(46,'w','d',.76)+rays(86,10)+rope(54,34,80,16),'버리지 않겠다 하셨어요','26:44'],
 [g+sheaf(14,.8)+sheaf(26,.8)+sheaf(38,.8)+txt(60,36,'1/10',11)+tab(88,.5),'십일조는 여호와 것이에요','27:30'],
]);
day(42,[
 [mt(84,30,30)+g+tab(40,1)+rays(14,10)+say(40,14)+p(70,'m','',.6),'광야에서 말씀하셨어요','1:1'],
 [g+p(18,'m','g')+scroll(36,30,1.3)+bros(52,4,.55,11),'모두 세라 하셨어요','1:2'],
 [g+bros(10,6,.6,15)+txt(50,16,'대표',8),'지파 대표를 세웠어요','1:4'],
 [g+bros(4,8,.45,12)+txt(50,22,'603,550',12),'603,550명이었어요','1:46'],
 [g+p(30,'m')+p(48,'m','',.8)+txt(39,16,'레위',7)+txt(76,30,'세지 않음',7)+scroll(76,42,1),'레위인은 따로 두었어요','1:47'],
 [g+tab(50,1)+tent(12,54,.45)+tent(88,54,.45)+tent(26,54,.3).replace('translate(26 54)','translate(30 20)')+tent(70,20,.3)+p(30,'m','',.4)+p(70,'m','',.4)+txt(50,16,'레위',7),'성막 둘레에 진 쳤어요','1:50'],
 [g+ln('M30 54 V14',1.8)+sh('M30 14 H50 L44 20 L50 26 H30Z')+crowd(44,4,.5,11),'깃발 아래 모였어요','2:2'],
 [g+ln('M12 54 V20',1.6)+sh('M12 20 H26 L22 25 L26 30 H12Z')+crowd(24,5,.5,11)+arr(80,30,96,30),'명령대로 떠났어요','2:34'],
]);
day(43,[
 [g+p(26,'k','',.7)+arr(38,36,54,36)+p(72,'m')+txt(72,16,'레위',7)+txt(46,26,'대신',7),'레위인을 대신 받아요','3:12'],
 [g+tab(50,1.1)+tent(10,54,.45)+tent(90,54,.45)+p(24,'m','',.4)+p(76,'m','',.4)+txt(50,16,'레위',7),'성막 곁에 진을 쳐요','3:23'],
 [g+[8,20,32,44,56].map((x,i)=>p(x,i%2?'k':'m','',i%2?.45:.5)).join('')+scroll(80,30,1.4)+p(80,'m','',.4).replace(/./,'<')+txt(40,16,'22,273',9),'맏이도 세어 봤어요','3:43'],
 [g+p(24,'m','g')+coin(40,36,5)+p(76,'p','G')+txt(50,18,'273명',9),'맏이가 많아 속전을 냈어요','3:49'],
 [g+arkc(60,54,1.6)+`<path d="M38 34 Q60 18 82 34 V54 H38Z" ${F(L2)} opacity=".85"/>`+p(16,'p','g',.8),'떠날 때 성물부터 덮어요','4:5'],
 [g+p(20,'m','',.8)+p(80,'m','',.8)+ln('M12 37 H88',1.8)+cov(50,40,1.2),'다 덮으면 고핫이 메요','4:15'],
 [g+p(16,'m','g',.8)+wag(46,1.2)+txt(46,24,'휘장',7)+A('cow',82,.6),'게르손은 휘장을 옮겨요','4:25'],
 [g+p(16,'m','g',.8)+wag(46,1.2)+txt(46,24,'널판',7)+A('cow',82,.6),'므라리는 널판을 옮겨요','4:31'],
]);
day(44,[
 [g+tent(14,54,.5)+tent(30,54,.5)+ln('M48 10 V58',1,'3 3')+p(74,'m','d',.8),'부정한 이를 내보내요','5:2'],
 [g+p(30,'m','d')+say(48,20)+p(72,'m')+sack(52,54,.7),'지은 죄는 자복하고 갚아요','5:7'],
 [g+p(40,'y','u')+rays(86,10)+hair(40,20,.9)+txt(66,40,'서원',8),'스스로 서원한 이도 있어요','6:2'],
 [g+p(26,'y','H')+hair(19,23,.85)+hair(33,23,.85)+vine(60,1.3)+cup(80,36,1.3)+xm(72,22,.9),'그래서 포도주를 멀리해요','6:3'],
 [g+p(40,'y','',1.1)+hair(31,14,1.1)+hair(49,14,1.1)+G(74,30,1,ln('M-6 -6 L6 6 M-6 6 L6 -6',1.4)+`<circle cx="-7" cy="8" r="2.4" fill="none" stroke="${M}" stroke-width="1.2"/><circle cx="7" cy="8" r="2.4" fill="none" stroke="${M}" stroke-width="1.2"/>`)+xm(88,18,.7),'머리도 자르지 않아요','6:5'],
 [g+p(28,'y','H')+hair(21,23,.85)+hair(35,23,.85)+ln('M48 10 V58',1,'3 3')+cave(78,.6),'주검 곁에도 안 가요','6:6'],
 [g+p(24,'p','u')+crowd(48,4,.55,11)+heart(36,10,.9),'백성에게 복을 빌어요','6:24'],
 [g+rays(50,10)+ln('M36 20 L28 34 M50 22 V38 M64 20 L72 34',1,'3 3')+crowd(22,5,.55,13),'얼굴을 비추어 주세요','6:25'],
]);
day(45,[
 [g+wag(22,1.1)+A('cow',52,.7)+A('cow',74,.7)+tab(94,.4),'수레와 소를 드렸어요','7:3'],
 [g+p(18,'m','g')+wag(46,1)+p(78,'m','G')+txt(78,16,'레위',7),'레위인 일에 쓰게 줬어요','7:6'],
 [g+p(24,'m','g')+bowl(42,34,1.3)+altar(70,54,1)+txt(88,20,'1일',8),'이어서 날마다 드렸어요','7:11'],
 [g+[10,24,38,52,66,80].map(x=>bowl(x+4,30,1)+bowl(x+4,46,1)).join('')+txt(50,16,'12일',9),'열두 날 똑같이 드렸어요','7:12–83'],
 [arkc(50,50,2)+say(50,12,1.4)+p(86,'m','',.6),'다 드리자 말씀하셨어요','7:89'],
 [g+lamp(36,1.6)+ln('M50 22 H84 M50 30 H80 M50 14 H80',1,'3 3'),'등불을 앞으로 비춰요','8:2'],
 [g+p(20,'p','g')+bowl(36,42,.9)+dots(8,40,20,14,14,1)+p(62,'m','d')+p(80,'m','d',.8),'레위인도 정결하게 해요','8:7'],
 [g+p(20,'p','u')+p(48,'m','',.8)+p(64,'m','',.8)+tab(88,.5)+arr(74,22,84,28),'레위인을 주께 드렸어요','8:11'],
]);
day(46,[
 [night+mt(84,30,24)+tent(24,54,.9)+table(60,1.1)+moon(88,10),'유월절을 지켰어요','9:5'],
 [g+p(22,'m','d')+txt(22,16,'부정',7)+arr(38,36,62,36)+txt(52,28,'한 달 뒤',8)+table(82,1),'한 달 뒤에 지켜요','9:10–11'],
 [g+tab(50,1.5)+cloud(50,18,1.4,'#fff'),'구름이 성막을 덮었어요','9:15'],
 [g+tab(30,.9)+cloud(60,12,1.1,'#fff')+arr(46,22,56,16)+crowd(60,3,.5,11)+arr(84,40,96,40),'구름이 뜨면 떠났어요','9:17'],
 [g+cloud(50,16,1.2,'#fff')+tent(20,54,.6)+tent(50,54,.6)+tent(80,54,.6),'머물면 진을 쳤어요','9:18'],
 [g+trump(34,24,2,-12)+trump(62,42,2,-12),'은 나팔 둘을 만들어요','10:2'],
 [mt(14,30,34)+g+cloud(70,12,1,'#fff')+crowd(30,4,.5,11)+arr(80,40,96,40),'시내 광야를 떠났어요','10:12'],
 [g+p(52,'m','',.8)+p(84,'m','',.8)+ln('M45 37 H91',1.8)+cov(68,40,1.1)+crowd(6,3,.45,10)+way('M4 58 H96'),'궤가 앞서 갔어요','10:33'],
]);
day(47,[
 [g+crowd(20,5,.6,13)+say(48,10,1.3)+fire(8,54,.9)+fire(94,54,.9),'백성이 불평했어요','11:1'],
 [g+p(28,'m','c')+tear(22,26)+p(54,'w','c',.86)+tear(60,27)+bub(82,18,.8,fish(0,0,1)),'고기를 달라 울었어요','11:4'],
 [g+p(12,'m','d',.8)+cloud(58,12,1.2,'#fff')+p(38,'e','',.6)+p(54,'e','',.6)+p(70,'e','',.6)+ln('M38 22 V28 M54 22 V28 M70 22 V28',1,'2 2')+txt(90,30,'70',9),'장로도 영을 받았어요','11:25'],
 [g+bird(16,48,.6)+bird(30,44,.6)+bird(44,48,.6)+bird(58,44,.6)+bird(72,48,.6)+bird(86,44,.6)+bird(40,18,.7)+bird(66,24,.7)+ln('M4 10 q10 -4 20 0 M70 8 q10 -4 20 0',1),'메추라기가 내렸어요','11:31'],
 [g+bird(14,49,.6)+bird(28,46,.6)+bird(88,48,.6)+lie(50,'m',.6,48)+lie(74,'w',.5,49)+cloud(50,14,1,'#fff')+ln('M40 22 l-3 6 M50 23 v6 M60 22 l3 6',1,'2 2'),'욕심낸 이가 죽었어요','11:34'],
 [g+p(22,'w','r')+p(42,'p','r')+say(58,22)+p(80,'m','d'),'모세를 비방했어요','12:1'],
 [g+p(36,'w','d',.86,{fill:'#fff'})+dots(10,28,30,16,20,.9)+p(70,'p','c')+cloud(60,10,.9,'#fff'),'미리암이 병들었어요','12:10'],
 [g+tent(14,54,.5)+tent(30,54,.5)+ln('M46 10 V58',1,'3 3')+p(66,'w','d',.8)+txt(86,30,'7일',9),'이레를 기다렸어요','12:15'],
]);
day(48,[
 [g+p(14,'m','r',.8)+bros(32,6,.45,10)+arr(50,20,90,20)+txt(70,14,'12',8),'열두 명을 보냈어요','13:3'],
 [g+p(24,'m','',.8)+p(76,'m','',.8)+ln('M18 22 H82',1.8)+grape(48,28,2.6),'포도송이를 메고 왔어요','13:23–26'],
 [g+p(30,'m','h')+arr(44,24,60,14)+hill('M56 54 Q76 30 100 46 V54Z')+txt(30,10,'가자!',7),'갈렙은 가자 했어요','13:30'],
 [g+p(74,'s','',1.25)+p(24,'m','c',.45)+p(36,'m','c',.45)+txt(30,24,'메뚜기',6),'메뚜기 같다 했어요','13:33'],
 [night+g+moon(86,12)+crowd(14,5,.6,13)+tear(22,26)+tear(48,26)+tear(74,27),'밤새 울었어요','14:1'],
 [g+rays(86,10)+tilt(36,'m',35,'u')+crowd(4,2,.4),'모세가 빌었어요','14:19'],
 [g+way('M10 50 Q30 20 50 40 T90 30')+txt(50,22,'40년',11)+p(20,'m','s',.5)+mt(88,20,12),'40년을 떠돌게 됐어요','14:33'],
 [g+rays(14,10)+say(32,22)+hill('M50 54 Q74 28 100 44 V54Z')+arr(40,44,58,40)+altar(78,42,.6),'들어갈 땅을 말씀하셨어요','15:2'],
]);
day(49,[
 [g+p(22,'m','r')+p(38,'m','r',.8)+say(54,22)+p(72,'m','s')+p(88,'p','',.8),'고라가 대들었어요','16:3'],
 [g+`<path d="M30 54 L40 62 L50 56 L60 63 L72 54Z" fill="${M}"/>`+tilt(46,'m',25,'u',.6)+tilt(58,'m',-25,'u',.6)+tent(86,54,.5)+ln('M26 50 l-6 -6 M76 50 l6 -6'),'땅이 입을 벌렸어요','16:32'],
 [g+tilt(38,'p',10,'g')+censer(58,37,1.2)+arr(60,24,70,24)+way('M50 58 H96')+crowd(74,2,.45),'향로 들고 달려갔어요','16:47'],
 [g+lie(10,'m',.5)+p(48,'p','g',1)+censer(68,35,1)+crowd(80,2,.5,10),'죽음이 그쳤어요','16:48'],
 [g+tab(80,.6)+[10,15,20,25,30,35,40,45,50,55,60,65].map(x=>rod(x,40,.9)).join(''),'지팡이 열둘을 뒀어요','17:6–7'],
 [g+rod(50,34,1.6,1)+rod(26,38,1)+rod(74,38,1),'아론 지팡이에 싹 났어요','17:8'],
 [g+p(26,'m')+txt(26,16,'레위',7)+sheaf(52,.8)+txt(70,34,'1/10',10),'레위 몫은 십일조예요','18:21'],
 [g+jar(34,42,2)+txt(34,24,'재',7)+G(56,22,1.3,jar(0,0,1),-70)+ln('M50 24 q-8 2 -12 10',1.3,'2 2')+p(78,'m','M-5 12 L-18 -2',.8),'정결하게 하는 물이에요','19:17'],
]);
day(50,[
 [g+crowd(8,4,.55,11)+say(30,10,1.2)+p(70,'m','d')+p(86,'p','d',.8)+jar(56,46,1)+xm(56,44,.6),'물이 없다 다퉜어요','20:2–3'],
 [g+rock(64,1.7,1)+p(24,'m','h')+G(40,22,1,rod(0,0,.9,0),35)+txt(46,8,'×2',8),'말씀과 달리 쳤어요','20:8, 11'],
 [g+rays(14,10)+say(32,22)+p(54,'m','d')+p(72,'p','d',.8)+hill('M80 54 Q90 40 100 46 V54Z')+xm(90,32,.7),'못 들어간다 하셨어요','20:12'],
 [g+p(20,'m','s',.8)+way('M32 56 H50')+p(64,'s')+p(80,'s')+hand(50,30,1.2),'에돔이 길을 막았어요','20:18'],
 [mt(60,70,38)+g+lie(56,'p',.45,30)+p(14,'m','d',.7)+p(28,'p','d',.66)+tear(36,30)+txt(60,52,'호르 산',7,'#fff'),'아론이 죽었어요','20:28'],
 [g+snake(34,50,1.1)+snake(80,50,1)+p(52,'m','u',.8)+ln('M44 44 l-3 -3 M46 42 l-1 -4',1),'불뱀이 물었어요','21:6'],
 [g+pole(60,1.3)+p(24,'m','h',.8)+tilt(80,'w',-25,'',.6)+ln('M32 26 L54 14 M74 32 L66 16',1,'2 2'),'놋뱀을 보면 살았어요','21:9'],
 [g+well(50,54,1.3)+ln('M44 36 q-4 -10 2 -16 M56 36 q4 -10 -2 -16 M50 34 V16')+p(18,'m','u',.7)+p(84,'w','u',.7)+note(32,14)+note(72,14),'우물아 솟아라 노래했어요','21:17'],
]);
day(51,[
 [g+p(20,'K','g')+coin(36,36,3)+way('M46 56 H70')+p(84,'m','s'),'발락이 발람을 불렀어요','22:5'],
 [g+A('donkey',36,1.1)+p(34,'m','',.5).replace(/translate\(34 [\d.]+\)/,'translate(32 21)')+p(78,'a')+sword(92,26,1.2),'나귀가 천사를 봤어요','22:23'],
 [g+A('donkey',60,1.2)+say(82,16,1.2)+p(22,'m','u',.8)+txt(22,12,'?!',10),'나귀가 말을 했어요','22:28'],
 [mt(60,60,24)+p(60,'m','u',.6).replace(/translate\(60 [\d.]+\)/,'translate(60 12)')+p(20,'K','c',.8)+tent(84,54,.4)+tent(94,54,.4)+heart(84,30,.7),'저주 대신 축복했어요','23:11'],
 [g+altar(20,54,.7)+p(48,'m','u')+p(76,'K','d')+heart(60,12,.9)+txt(90,22,'또',8),'다시 축복했어요','23:20'],
 [night+g+star(60,16,2.4)+p(30,'m','h')+rod(80,36,1),'별이 나온다 했어요','24:17'],
 [g+idol(64,1.6)+tilt(30,'m',45,'',.7)+tilt(46,'w',45,'',.7)+xm(86,18,.9),'백성이 바알을 섬겼어요','25:3'],
 [g+p(24,'p','g',.9)+spear(40,30,1.2)+tent(74,54,.9)+lie(64,'m',.3,60)+lie(78,'w',.3,60),'염병이 그쳤어요','25:7–8'],
]);
day(52,[
 [mt(88,24,20)+g+p(16,'m','g')+p(32,'p','',.8)+scroll(48,26,1.1)+bros(58,3,.5,10),'다시 세었어요','26:2'],
 [g+bros(4,8,.45,12)+txt(50,22,'601,730',12),'601,730명이었어요','26:51'],
 [g+bros(10,3,.55,13).replace(/<g /g,'<g opacity=".3" ')+xm(26,20,.8)+bros(58,3,.55,13),'처음 센 이는 죽었어요','26:64'],
 [g+p(36,'e','',1)+p(62,'e','',1)+txt(50,10,'2',10),'두 사람만 남았어요','26:65'],
 [g+tab(14,.5)+p(34,'m','',.8)+p(52,'w','',.62)+p(62,'w','',.6)+p(72,'w','',.6)+p(82,'w','',.58)+p(92,'w','',.56),'딸들이 나아왔어요','27:2'],
 [g+rays(14,10)+say(32,20)+p(50,'w','u',.8)+p(64,'w','u',.76)+p(78,'w','u',.7)+plot(84,36,14,12,2),'딸들 말이 옳다 하셨어요','27:7'],
 [g+flock(50,3,.6)+p(24,'m','u')+rays(88,10),'목자를 구했어요','27:17'],
 [g+p(34,'m','M5 12 L24 -4',1)+p(60,'e','',.9)+p(84,'p','',.8),'여호수아에게 안수했어요','27:23'],
]);
day(53,[
 [g+altar(50,54,1.2)+A('sheep',18,.6)+A('sheep',84,.6)+sun(14,14,1)+moon(88,14),'아침저녁 양을 드려요','28:4'],
 [g+altar(30,54,1)+A('sheep',60,.6)+A('sheep',76,.6)+txt(70,24,'+2',10),'안식일엔 더 드려요','28:9–10'],
 [night+g+moon(84,14)+altar(40,54,1.2),'초하루에도 더 드려요','28:11'],
 [night+door(30,1.3,1)+A('sheep',64,.8)+moon(88,12),'유월절에도 드려요','28:16'],
 [g+sheaf(24,1)+sheaf(42,1.2)+bread(66,40,1.6)+bread(78,44,1.6),'첫 열매 날에도 드려요','28:26'],
 [g+p(30,'p','g')+horn(52,26,1.6)+say(74,20,1.2),'나팔 부는 날에도 드려요','29:1–2'],
 [g+G(50,54,1,ln('M-22 0 V-26 M22 0 V-26 M-26 -26 H26',1.8)+`<path d="M-26 -26 q8 -8 14 -2 q6 -8 12 -1 q8 -7 14 1 q6 -5 12 2Z" ${F(L2)}/>`)+p(42,'m','',.6)+p(58,'w','',.56)+txt(88,22,'7일',8),'초막절엔 이레를 드려요','29:12'],
 [g+p(40,'m','h')+say(58,18)+rays(88,10)+txt(66,42,'약속',8),'서원한 말도 지켜요','30:2'],
]);
day(54,[
 [g+p(18,'s')+p(34,'s')+p(50,'p','',.8)+horn(62,26,1)+tent(84,54,.6),'미디안과 싸웠어요','31:7'],
 [g+flock(8,2,.5)+ln('M50 14 V58',1,'3 3')+flock(62,2,.5)+p(34,'s','',.6)+p(88,'m','',.6),'전리품을 나눴어요','31:27'],
 [g+p(22,'s','g')+ring(40,36,1.1)+ring(50,40,.9)+p(72,'p','G')+tab(92,.4),'예물을 드렸어요','31:50'],
 [river(58)+g+flock(8,3,.5)+p(56,'m','h')+p(72,'m','',.8)+p(90,'m','s',.8),'이 땅을 달라 했어요','32:5'],
 [g+p(26,'m','r')+say(44,20)+p(66,'m','d')+p(84,'m','d'),'모세가 꾸짖었어요','32:6'],
 [g+p(24,'m','d')+bub(62,22,1.4,grape(-6,-2,.9)+txt(8,4,'40년',6)),'가데스를 떠올렸어요','32:8–13'],
 [river(58)+crowd(6,2,.4)+arr(30,30,46,30)+p(64,'s').replace(/translate\(64 [\d.]+\)/,'translate(64 20)')+p(82,'s').replace(/translate\(82 [\d.]+\)/,'translate(82 20)'),'앞장서겠다고 했어요','32:17'],
 [g+p(20,'m','g')+plot(40,24,40,24,3)+txt(60,20,'요단 동쪽',7),'요단 동쪽 땅을 줬어요','32:33'],
]);
day(55,[
 [g+p(26,'m','g')+scroll(52,32,2.2)+way('M70 50 q10 -10 20 -4'),'노정을 기록했어요','33:2'],
 [g+pyr(14,.9)+crowd(34,4,.5,11)+arr(80,40,96,40),'라암셋을 떠났어요','33:3'],
 [g+palm(14,1.1)+palm(86,1.1)+well(36,54,.7)+well(52,54,.7)+well(68,54,.7)+txt(52,22,'12',9),'엘림엔 샘이 열둘이에요','33:9'],
 [mt(50,80,38)+lie(46,'p',.45,30)+tear(70,24)+txt(50,52,'호르 산',7,'#fff'),'아론이 죽었어요','33:38'],
 [river(58)+tent(20,54,.6)+tent(42,54,.6)+p(66,'m','r',.8)+city(88,.4),'모압 평지에 왔어요','33:48'],
 [g+rays(14,10)+say(32,22)+idol(58,1.2)+idol(74,1)+xm(66,28,1.4),'우상을 깨라 하셨어요','33:52'],
 [g+map(18,14,64,38)+txt(50,36,'경계',8),'경계를 알려 주셨어요','34:2'],
 [g+p(26,'p')+p(46,'e')+bros(64,3,.5,11)+plot(68,10,24,12,3),'나눌 이를 알려 주셨어요','34:17'],
]);
day(56,[
 [g+p(16,'m','',.8)+txt(16,22,'레위',7)+city(50,.8)+city(84,.6)+arr(40,34,28,34),'레위인 성읍을 줘요','35:2'],
 [g+city(50,.8)+flock(4,2,.45)+flock(76,2,.45)+ln('M2 58 H98',1,'3 3'),'둘레의 들도 함께 줘요','35:3'],
 [g+[14,32,50,68,86].map((x,i)=>city(x,.34)).join('')+city(50,.34).replace('translate(50 54)','translate(50 30)')+txt(50,14,'6',10),'여섯은 도피성이에요','35:6'],
 [g+p(18,'m','c',.8)+way('M30 56 H58')+city(78,.8,1),'실수로 죽인 이가 피해요','35:11'],
 [g+crowd(8,4,.55,11)+scale(64,54,.8)+p(88,'m','d',.7),'회중이 판결해요','35:12'],
 [g+city(26,.8,1)+p(26,'m','',.4)+lie(70,'p',.7,46)+txt(74,24,'대제사장',6),'대제사장 죽기까지예요','35:25'],
 [hill('M0 54 Q50 30 100 54Z')+g+rays(50,10)+tab(50,.7)+heart(50,24,.7),'주님이 계시는 땅이에요','35:34'],
 [g+ln('M8 56 V26 Q8 18 16 18 H84 Q92 18 92 26 V56',1.1,'3 2.4')+p(30,'m','g',.85)+p(52,'w','G',.8)+heart(41,24,.8)+plot(66,36,20,14,2)+txt(76,30,'므낫세',6),'같은 지파끼리 결혼했어요','36:12'],
]);
const W3=(x,s)=>p(x,'w','',s||.7)+p(x+12,'w','',(s||.7)*.95)+p(x+24,'w','',(s||.7)*.9);
day(57,[
 [river(58)+p(24,'e','h').replace(/translate\(24 [\d.]+\)/,'translate(24 20)')+scroll(44,22,1.1)+crowd(58,4,.5,10).replace(/translate\((\S+) (\S+)\)/g,(m,a,b)=>`translate(${a} ${b-6})`),'모세가 말씀을 풀었어요','1:5'],
 [mt(20,36,40)+g+rays(88,10)+say(68,20)+crowd(40,3,.5,10)+arr(74,40,94,40),'호렙을 떠나라 하셨어요','1:6–7'],
 [g+crowd(10,4,.55,11)+hand(60,30,1.4)+hill('M70 54 Q84 34 100 44 V54Z'),'올라가기를 싫어했어요','1:26'],
 [g+crowd(14,5,.55,12)+rays(88,10)+heart(40,16,1.1)+arr(70,40,92,40)+way('M4 58 H96'),'아버지처럼 안으셨어요','1:31'],
 [g+p(24,'m','u')+bread(48,30,1.4)+jar(64,34,1.3)+coat(84,30,.9)+rays(90,8),'부족한 것이 없었어요','2:7'],
 [g+way('M14 46 Q30 16 50 30 T86 22 Q96 36 80 46 Q50 56 14 46')+txt(50,44,'38년',10),'38년을 돌았어요','2:14'],
 [g+p(20,'s')+p(36,'s')+G(64,48,1,crown(0,0,1.2),30)+G(84,50,1,crown(0,0,1.2),-25)+txt(74,24,'시혼 · 옥',6),'두 왕을 이겼어요','3:8'],
 [mt(30,60,30)+p(30,'e','',.5).replace(/translate\(30 [\d.]+\)/,'translate(30 9)')+river(58)+hill('M64 50 Q82 34 100 44 V56 H64Z')+ln('M40 18 L70 38',1,'2 2'),'바라만 보라 하셨어요','3:27'],
]);
day(58,[
 [g+scroll(50,32,1.9)+txt(14,36,'+',14)+xm(25,32,.6)+txt(78,36,'−',14)+xm(89,32,.6),'말씀을 더하지 않아요','4:2'],
 [g+p(26,'e','g')+p(50,'m','',.8)+p(68,'k')+p(82,'k','',.45)+say(40,12),'자녀에게 알려요','4:9'],
 [mt(50,80,36,1)+fire(50,22,1.4)+say(22,18,1.3)+say(78,18,1.3)+g,'소리만 들었어요','4:12'],
 [g+idol(36,1.4)+calf(66,1.1)+xm(52,24,2),'형상을 만들지 않아요','4:16'],
 [rays(50,14)+txt(50,46,'오직 한 분',9)+g,'다른 신은 없어요','4:35'],
 [g+rays(50,10)+crowd(22,5,.6,13)+ln('M30 24 Q50 34 70 24',1.2,'2 2')+txt(87,24,'오늘 우리',6),'우리와 세우신 언약이에요','5:3'],
 [mt(14,28,30,1)+tabl(56,30,2.4)+txt(86,34,'10',10),'두 돌판에 쓰셨어요','5:22'],
 [g+rays(86,10)+crowd(20,4,.6,13)+heart(26,14,.7)+heart(52,14,.7),'늘 경외하길 바라셨어요','5:29'],
]);
day(59,[
 [g+p(20,'e','h')+say(38,16,1.3)+crowd(52,4,.55,11),'이스라엘아 들으라','6:4'],
 [g+p(34,'m','u')+heart(60,22,1.2)+rays(88,10),'마음 다해 사랑해요','6:5'],
 [g+house(16,1)+p(42,'m','g')+p(62,'k')+scroll(52,24,.9)+way('M70 58 H96'),'자녀에게 가르쳐요','6:7'],
 [g+house(20,1.3)+vine(52,1.2)+p(76,'m','d')+bread(90,44,1.2),'배부를 때 잊지 않아요','6:11–12'],
 [g+crowd(30,3,.5,11)+rays(86,10)+heart(46,14,1.2),'적은데도 사랑하셨어요','7:7–8'],
 [g+way('M8 48 Q26 20 46 34 T88 24')+txt(50,50,'40년',9)+p(14,'m','s',.5),'40년을 걷게 하셨어요','8:2'],
 [g+bread(28,38,2)+scroll(68,32,2),'말씀으로 살아요','8:3'],
 [g+p(30,'m','',1)+hand(52,30,1.4)+xm(52,30,1.6)+house(82,.9),'내 힘이라 하지 않아요','8:17'],
]);
day(60,[
 [g+p(30,'m','d')+txt(58,26,'내 의',8)+xm(76,23,.8)+rays(88,10),'내 의 때문이 아니에요','9:5'],
 [g+calf(50,1.7)+crowd(4,2,.45)+crowd(78,2,.45),'금송아지를 만들었어요','9:16'],
 [g+rays(86,10)+tilt(30,'m',70)+txt(80,34,'40일',10),'40일을 엎드렸어요','9:25'],
 [g+rays(14,10)+tabl(48,30,2)+arkc(82,54,.9),'돌판을 다시 주셨어요','10:4'],
 [g+rays(88,10)+tilt(34,'m',40)+heart(62,24,1),'경외하며 사랑해요','10:12'],
 [g+tent(16,54,.7)+p(42,'m','g')+p(72,'y','s')+heart(57,16,.9),'나그네를 사랑해요','10:19'],
 [g+cloud(40,12,1.1)+rain(8,6)+hill('M0 54 Q30 36 60 50 T100 46 V54Z')+wheat(30,46,.7)+wheat(74,48,.7),'비를 받는 땅이에요','11:11'],
 [mt(22,40,30)+mt(78,40,30)+txt(22,50,'복',9)+txt(78,50,'저주',8)+p(50,'m','',.6)+g,'복과 저주를 두셨어요','11:26–29'],
]);
day(61,[
 [g+idol(30,1.3)+pillar2(54,.7,1)+altar(78,54,.8,0)+xm(54,26,2),'산당을 헐어요','12:2'],
 [g+rays(80,10)+tab(80,.7)+crowd(6,3,.5,10)+way('M40 56 H60'),'택하신 곳으로 가요','12:5'],
 [g+table(50,1.6)+p(16,'m','u',.8)+p(84,'w','u',.76)+p(68,'k','',.5)+note(34,12),'함께 먹고 기뻐해요','12:7'],
 [g+p(30,'m','r')+arr(46,30,60,18)+arr(46,36,62,44)+xm(72,30,1.2),'내 소견대로 하지 않아요','12:8'],
 [g+p(24,'m','r')+say(40,20)+idol(56,.9)+p(80,'m','H')+xm(56,22,.8),'꾀어도 따르지 않아요','13:3'],
 [g+rays(50,10)+p(34,'m')+p(54,'w')+p(70,'k')+heart(50,26,.7),'너희는 하나님의 자녀예요','14:1'],
 [g+A('cow',22,.7)+A('sheep',46,.6)+txt(34,20,'O',10)+A('camel',80,.7)+xm(80,16,.8),'정한 것만 먹어요','14:3'],
 [g+sheaf(14,.9)+p(36,'m','',.7)+txt(36,22,'레위인',6)+p(52,'y','s',.7)+p(68,'w','',.66)+p(82,'k')+bread(60,14,1.2),'십일조로 약한 이와 먹어요','14:29'],
]);
day(62,[
 [g+scroll(40,30,2)+xm(40,30,1.5)+txt(76,34,'7년',11),'7년마다 빚을 면제해요','15:1'],
 [g+p(26,'m','g')+hand(46,34,1.1,90)+coin(54,40,3)+p(80,'m','d',.8),'손을 펴서 꿔 줘요','15:8'],
 [g+p(24,'m','g')+p(60,'y','u')+arr(74,40,94,40)+txt(44,16,'7년째',7),'종을 놓아줘요','15:12'],
 [g+p(20,'m','g')+A('sheep',42,.5)+sheaf(56,.7)+jar(68,46,1)+p(86,'y','u',.8),'빈손으로 보내지 않아요','15:13–14'],
 [night+g+tab(28,.9)+balt(62,.9)+A('sheep',84,.55)+moon(88,12),'유월절을 지켜요','16:1'],
 [g+sheaf(16,1)+p(40,'m','u',.8)+p(58,'w','u',.76)+p(72,'k','u')+note(86,16),'칠칠절에 기뻐해요','16:11'],
 [g+G(50,54,1,ln('M-22 0 V-26 M22 0 V-26 M-26 -26 H26',1.8)+`<path d="M-26 -26 q8 -8 14 -2 q6 -8 12 -1 q8 -7 14 1 q6 -5 12 2Z" ${F(L2)}/>`)+p(42,'m','',.6)+p(58,'w','',.56)+grape(86,30,1.2),'초막절을 지켜요','16:13'],
 [g+scale(50,54,1.1)+coin(84,40,3)+xm(86,38,.9)+p(14,'m','',.7),'재판을 굽게 하지 않아요','16:19'],
]);
day(63,[
 [g+p(24,'m','r')+p(42,'m','r')+scale(74,54,.8)+txt(32,10,'2–3',10),'두세 증인이 필요해요','17:6'],
 [g+p(20,'K')+A('horse',48,.6)+A('horse',68,.6)+A('horse',88,.6)+xm(68,18,1.2),'왕은 말을 덜 둬요','17:16'],
 [g+throne(30,1)+p(30,'K','',.8)+scroll(62,30,2),'왕도 율법을 읽어요','17:19'],
 [night+g+star(22,12,.9)+star(40,9,.7)+p(30,'m','r')+say(50,24)+txt(68,28,'점술',8)+xm(86,25,1.1),'점치는 일을 하지 않아요','18:10'],
 [g+rays(86,10)+p(40,'m','h')+say(58,22)+crowd(66,2,.45),'선지자를 세우신대요','18:15'],
 [g+city(22,.5)+city(50,.5)+city(78,.5)+txt(50,20,'3',10),'도피성을 구별해요','19:2'],
 [g+stone(50,54,1.4)+plot(8,30,34,20,2)+plot(58,30,34,20,2)+hand(50,28,1)+xm(50,26,1.2),'경계표를 안 옮겨요','19:14'],
 [g+p(20,'p','h')+A('horse',56,.8)+chariot(80,48,.9)+rays(12,8)+txt(40,14,'두려워 마요',6),'두려워하지 말아요','20:1–4'],
]);
day(64,[
 [g+A('cow',26,.9)+rope(42,42,54,36)+p(62,'m','G')+arr(72,40,90,40)+house(92,.6),'길 잃은 소를 돌려줘요','22:1'],
 [g+house(50,2.2)+ln('M22 16 V10 H78 V16 M36 10 V16 M50 10 V16 M64 10 V16'),'지붕에 난간을 둘러요','22:8'],
 [g+house(24,1.2)+p(54,'m','g')+p(78,'y','u',.8)+heart(66,14,.9),'도망한 종을 품어요','23:15'],
 [g+p(26,'m','g')+coin(44,38,3)+p(72,'y','G')+sun(88,44,1),'품삯을 그날 줘요','24:15'],
 [g+sheaf(18,1)+sheaf(34,1)+sheaf(64,1)+p(84,'w','G',.7)+ln('M50 20 V54',1,'3 3'),'곡식단을 남겨 둬요','24:19'],
 [g+scale(56,54,1.1)+p(16,'m','r',.8),'저울을 바르게 해요','25:15'],
 [g+bask(40,40,1.6)+fruit(36,34,.9)+fruit(44,34,.9)+grape(40,28,.6)+p(16,'m','g',.8)+p(74,'p','G')+altar(92,54,.5),'첫 열매를 가져가요','26:2–4'],
 [g+pyr(14,.7)+arr(26,36,44,36)+p(60,'m','u')+rays(88,10),'건져 내셨다 고백해요','26:8'],
]);
day(65,[
 [g+G(50,34,1,`<path d="M-18 20 V-12 Q-18 -20 0 -20 Q18 -20 18 -12 V20Z" ${F('#fff')}/>`+ln('M-11 -8 h22 M-11 -2 h22 M-11 4 h22 M-11 10 h16',1))+p(14,'m','g',.7),'돌에 율법을 써요','27:3'],
 [mt(60,70,34)+altar(60,24,.8)+txt(60,50,'에발',8),'에발 산에 제단 쌓아요','27:4–5'],
 [mt(20,36,34)+mt(80,36,34)+crowd(6,3,.4,9)+crowd(66,3,.4,9)+p(50,'p','',.5),'두 산에 나눠 서요','27:12–13'],
 [g+p(18,'p','h')+crowd(40,5,.55,11)+txt(66,14,'아멘',10),'아멘 하고 대답해요','27:15'],
 [g+p(26,'m','s')+heart(46,30,.8)+sheaf(60,.8)+A('sheep',78,.5)+bask(92,48,.8)+arr(64,16,44,22),'순종하면 복이 와요','28:2'],
 [g+crowd(12,5,.55,12)+txt(36,24,'백성',8)+arr(82,48,82,14),'머리가 되게 하세요','28:13'],
 [g+cloud(50,12,1.2,M)+wheat(20,54,.7)+xm(20,36,.7)+p(54,'m','d')+house(84,.9)+xm(84,26,.8),'불순종하면 저주예요','28:15'],
 [g+p(50,'m','d',.6)+p(10,'m','',.45)+p(90,'w','',.45)+arr(40,40,22,40)+arr(60,40,78,40)+arr(44,24,30,12)+arr(56,24,70,12),'흩어지게 돼요','28:64'],
]);
day(66,[
 [g+coat(30,30,1.6)+sandal(62,44,1.6)+sandal(80,44,1.6)+txt(70,24,'40년',10),'40년 옷이 안 낡았어요','29:5'],
 [g+p(12,'e','',.7)+crowd(26,6,.55,11)+p(92,'k','',.4)+rays(50,8),'모두 언약 앞에 섰어요','29:10–12'],
 [g+crowd(8,3,.55,11)+crowd(60,3,.55,11).replace(/<g /g,'<g opacity=".35" ')+ln('M30 20 Q50 8 72 20',1.2,'2 2'),'없는 이도 함께예요','29:15'],
 [cloud(30,24,1.3,L2)+txt(30,28,'?',12)+scroll(72,34,2)+g,'숨은 일은 주께 속해요','29:29'],
 [g+p(10,'m','',.45)+p(90,'w','',.45)+arr(20,40,40,40)+arr(80,40,60,40)+rays(50,10)+house(50,.8),'돌아오면 모으세요','30:3'],
 [G(50,32,3.4,heart(0,0,1))+ln('M38 22 q12 -8 24 0',1.2,'2 2')+txt(18,32,'할례',8)+rays(88,10),'마음에 할례를 베푸세요','30:6'],
 [g+p(40,'m','',1.2)+scroll(40,34,.8)+say(60,18)+heart(74,34,.9),'말씀이 가까이 있어요','30:14'],
 [g+p(50,'m','u',.8)+arr(40,44,16,44)+arr(60,44,84,44)+tree(12,40,1.1)+txt(88,36,'사망',7)+txt(12,54,'생명',7),'생명을 택하라 하셨어요','30:19'],
]);
day(67,[
 [g+p(30,'e','g')+p(58,'y')+crowd(74,2,.45)+txt(46,12,'담대하라',6),'여호수아를 세웠어요','31:7'],
 [g+p(20,'e','h')+note(38,14)+note(52,20)+crowd(60,3,.55,11),'노래를 가르쳤어요','31:22'],
 [g+arkc(40,54,1.5)+scroll(74,40,1.6),'궤 곁에 두라 했어요','31:26'],
 [rock(50,2.6)+rays(86,10)+g,'그는 반석이세요','32:4'],
 [g+p(18,'e','u')+crowd(40,5,.55,11)+heart(30,10,.8),'지파들을 축복했어요','33:1'],
 [mt(50,80,30)+p(50,'e','',.5).replace(/translate\(50 [\d.]+\)/,'translate(50 9)')+way('M20 54 Q34 44 46 28'),'느보 산에 올랐어요','34:1'],
 [mt(18,40,30)+p(18,'e','r',.5).replace(/translate\(18 [\d.]+\)/,'translate(18 9)')+river(58)+hill('M52 50 Q76 30 100 44 V56 H52Z')+palm(74,.7).replace('translate(74 54)','translate(74 42)')+rays(90,10),'땅을 보여 주셨어요','34:4'],
 [mt(60,70,36)+lie(12,'e',.55,48)+tear(60,36)+rays(88,10)+txt(60,50,'120세',8)+g,'모세가 죽었어요','34:5–8'],
]);
day(68,[
 [g+rays(86,10)+say(66,22)+p(34,'y','',1)+scroll(54,34,.9),'담대하라 하셨어요','1:9'],
 [g+p(20,'y','r')+p(48,'m','',.7)+p(62,'m','',.7)+way('M70 56 H84')+city(92,.4),'정탐꾼 둘을 보냈어요','2:1'],
 [g+house(50,2)+[44,70].map(x=>G(x,20,.4,p(0,'m','',1).replace('translate(0 23)','translate(0 0)'),90)).join('')+ln('M24 17 H66 M26 20.5 H64 M24 24 H66',1.6)+p(88,'w','',.7),'라합이 숨겨 줬어요','2:6'],
 [`<path d="M30 6 V62 H80 V6Z" ${F(L2)}/><rect x="46" y="14" width="16" height="14" ${F('#fff')}/>`+rope(54,28,54,58)+p(54,'w','',.4).replace(/translate\(54 [\d.]+\)/,'translate(54 17)'),'붉은 줄을 맸어요','2:21'],
 [g+p(52,'p','',.8)+p(84,'p','',.8)+ln('M46 30 H90',1.8)+arkc(68,44,1)+crowd(6,3,.45,10)+way('M4 58 H96'),'궤가 앞서 갔어요','3:6'],
 [wall(2,1)+`<path d="M30 62 L40 40 H100 V62Z" ${F('#fff')}/>`+p(50,'p','',.6)+p(74,'p','',.6)+arkc(62,50,.7),'물이 멈췄어요','3:16'],
 [wall(0,1)+ln('M24 54 q13 -1.5 26 0 t26 0 H98')+crowd(34,5,.55,11),'마른 땅으로 건넜어요','3:17'],
 [g+[20,32,44,56,68,80].map(x=>stone(x,54,1)).join('')+[26,38,50,62,74].map(x=>stone(x,47,1)).join('')+stone(50,40,1)+txt(86,22,'12',10),'돌 열둘을 세웠어요','4:20'],
]);
day(69,[
 [g+p(30,'y','g')+G(50,34,1,ln('M-6 0 H4',2)+`<path d="M4 -2 L10 0 L4 2Z" fill="${M}"/>`)+bros(64,3,.5,10)+txt(50,16,'길갈',7),'할례를 행했어요','5:3'],
 [night+table(50,1.5)+moon(86,12)+p(16,'m','',.7)+p(84,'w','',.66)+wheat(30,54,.7),'유월절을 지켰어요','5:10'],
 [g+p(64,'s','',1.05)+sword(84,28,1.2)+tilt(26,'y',50),'군대 대장을 만났어요','5:14'],
 [ruin(50,1.4)+g+horn(14,22,1.2)+say(34,16,1.2)+txt(78,16,'7번',8),'7일째 무너졌어요','6:15–20'],
 [g+ruin(22,.7)+p(52,'w','u')+rope(64,20,64,40)+p(80,'y','G'),'라합을 살렸어요','6:25'],
 [g+city(76,.6)+p(20,'s','c',.8)+p(36,'s','c',.8)+arr(60,36,46,36)+txt(76,24,'아이',7),'아이 성에서 졌어요','7:5'],
 [g+tent(34,54,1.5)+`<path d="M22 54 q0 8 12 8 q12 0 12 -8Z" ${F('#fff')}/>`+coat(30,58,.32)+coin(35,59,2)+p(84,'m','c',.7),'아간이 숨겼어요','7:21'],
 [g+city(66,.9)+txt(66,26,'아이',7)+fire(88,40,.8)+p(16,'s','',.8)+p(32,'s','',.8)+arr(40,44,48,44),'아이 성을 차지했어요','8:19'],
]);
day(70,[
 [g+p(24,'m','s')+p(42,'m','')+coat(64,30,1)+ln('M58 26 l3 4 M68 34 l3 3',1.4)+sandal(84,48,1.3)+bread(84,30,1.2),'낡은 옷을 입고 왔어요','9:5'],
 [g+p(24,'y','g')+p(70,'m','G')+rays(88,10)+ln('M34 26 L76 14',1,'2 2')+xm(55,20,.8)+bread(48,36,1.2),'묻지 않고 약속했어요','9:14–15'],
 [g+p(30,'y','u')+txt(30,10,'!',12)+city(74,.7)+txt(74,24,'3일',8),'속은 것을 알았어요','9:16'],
 [g+bros(6,3,.5,10)+sword(22,16,.7)+hand(38,32,1.1)+p(52,'y','G')+p(74,'m','d',.8)+jar(90,44,1.2),'그래도 약속을 지켰어요','9:19'],
 [g+cloud(40,12,1.2)+dots(14,10,22,70,22,2.4,'#fff').replace(/fill="#fff"/g,`fill="#fff" stroke="${M}" stroke-width=".8"`)+tilt(30,'s',60,'',.6)+tilt(70,'s',-60,'',.6),'우박을 내리셨어요','10:11'],
 [g+sun(50,20,2)+p(20,'y','h')+txt(80,26,'멈춰라',7),'해가 멈췄어요','10:13'],
 [g+rays(50,10)+p(26,'s')+p(42,'s')+tilt(76,'s',70,'',.7),'하나님이 싸우셨어요','10:14'],
 [g+map(14,12,72,40)+txt(50,36,'쉼',10),'온 땅을 얻었어요','11:23'],
]);
day(71,[
 [g+p(40,'e','',1.1)+rays(86,10)+say(66,22),'여호수아가 늙었어요','13:1'],
 [g+map(14,12,72,40)+txt(34,30,'O',9)+txt(64,40,'남은 땅',7),'얻을 땅이 남았어요','13:2'],
 [g+rays(14,10)+say(32,22)+p(60,'s','',.7)+p(74,'s','',.7)+arr(80,40,96,40),'쫓아내겠다 하셨어요','13:6'],
 [g+p(26,'p')+plot(50,30,26,18,2)+xm(63,38,1.2)+altar(88,54,.6)+heart(63,16,.8),'레위는 땅 몫이 없어요','13:14'],
 [g+p(20,'p')+lot(42,34)+lot(52,40)+plot(64,24,30,22,3),'제비 뽑아 나눴어요','14:2'],
 [g+p(30,'e','g')+p(64,'e')+crowd(78,2,.45),'갈렙이 나아왔어요','14:6'],
 [g+p(40,'e','u',1.1)+txt(72,28,'85',14)+sword(88,40,1),'85세에도 강건해요','14:10–11'],
 [mt(70,56,40)+g+p(24,'e','r')+arr(38,30,54,24)+city(70,.4).replace('translate(70 54)','translate(70 22)'),'산지를 달라 했어요','14:12'],
]);
day(72,[
 [g+lion(22,.9)+plot(46,22,44,26,3)+txt(68,18,'유다',8),'유다가 땅을 받았어요','15:1'],
 [g+A('donkey',14,.8)+p(36,'w','g',.8)+p(56,'e','',.9)+mt(84,30,30)+ln('M80 30 q-5 3 -5 9 M83 30 q-3 3 -3 8',1.2)+ln('M90 44 q5 2 5 9 M87 44 q4 3 4 9',1.2),'악사가 샘을 구했어요','15:19'],
 [g+city(64,1)+p(64,'m','',.4)+arr(38,42,14,42)+xm(26,42,.8)+txt(64,26,'여부스',7),'여부스는 남았어요','15:63'],
 [g+plot(30,22,44,26,3)+txt(52,18,'에브라임',7)+p(14,'m','r',.7),'에브라임이 받았어요','16:5'],
 [g+city(30,.7)+p(60,'m','',.8)+p(78,'m','d',.8,{fill:'#fff'})+brick(84,54,2),'가나안 사람이 남았어요','16:10'],
 [g+p(16,'p','',.8)+W3(34,.75)+plot(72,26,24,20,2)+heart(84,18,.8),'딸들도 기업을 받았어요','17:4'],
 [g+crowd(8,5,.55,10)+plot(64,34,18,12,2)+txt(74,24,'좁아요',7),'땅이 좁다 했어요','17:14'],
 [mt(72,50,36)+tree(60,54,1)+tree(84,54,1)+g+p(24,'e','r')+arr(38,30,52,26),'산지를 개척하라 했어요','17:18'],
]);
day(73,[
 [g+tab(50,1.5)+txt(50,12,'실로',8),'실로에 회막을 쳤어요','18:1'],
 [g+p(18,'e','r')+say(34,16)+crowd(40,3,.55,11)+map(72,24,24,22)+txt(84,20,'남은 땅',6),'왜 미루느냐 했어요','18:3'],
 [g+p(20,'m','g',.8)+map(36,16,50,32)+p(92,'m','',.5),'땅을 그려 왔어요','18:9'],
 [g+tab(16,.6)+p(40,'e')+lot(56,34)+lot(66,40)+plot(74,22,22,20,2),'제비를 뽑았어요','18:10'],
 [g+plot(30,22,40,26,2)+txt(50,18,'베냐민',7)+p(14,'m','',.7),'베냐민이 받았어요','18:11'],
 [g+`<rect x="20" y="16" width="60" height="36" ${F('#fff')}/><rect x="44" y="30" width="22" height="16" ${F(L2)}/>`+txt(36,26,'유다',7)+txt(55,41,'시므온',6),'시므온도 땅을 받았어요','19:1'],
 [g+p(30,'e','',1)+city(70,.9)+heart(70,22,.8),'여호수아도 받았어요','19:50'],
 [g+tab(18,.6)+map(40,14,52,36)+txt(66,34,'끝',10),'땅 나누기를 마쳤어요','19:51'],
]);
day(74,[
 [g+rays(14,10)+say(32,22)+p(54,'e')+city(82,.6,1),'도피성을 정해요','20:2'],
 [g+gate(70,1.1)+p(24,'m','c')+p(52,'e','',.8)+say(38,16),'성문에서 사정을 말해요','20:4'],
 [g+city(50,.9,1)+p(50,'m','',.4)+p(14,'s','r',.8)+hand(30,30,1.2),'넘겨주지 않아요','20:5'],
 [ln('M48 6 q-4 7 0 14 t0 14 t0 14 t0 14 M53 6 q-4 7 0 14 t0 14 t0 14 t0 14',1.2)+ln('M2 54 H42 M58 54 H98')+[[12,54],[32,54],[22,34],[68,54],[88,54],[78,34]].map(a=>city(0,.38).replace('translate(0 54)',`translate(${a[0]} ${a[1]})`)).join('')+txt(22,14,'3',9)+txt(78,14,'3',9),'여섯 성읍을 구별했어요','20:7–8'],
 [g+tab(14,.5)+p(34,'p')+p(52,'e')+p(74,'m','G')+p(90,'e','',.7)+txt(82,14,'레위',7),'레위인이 나아왔어요','21:1'],
 [g+[12,31,50,69,88].map(x=>city(x,.36)).join('')+[21,40,59,78].map(x=>city(x,.36).replace(`translate(${x} 54)`,`translate(${x} 38)`)).join('')+txt(50,18,'48',11),'성읍 48개를 줬어요','21:41'],
 [g+tent(20,54,.7)+tree(46,54,1.3)+p(66,'m','',.8)+p(82,'w','',.76)+zz(88,16)+sun(14,14,1),'안식을 주셨어요','21:44'],
 [scroll(50,26,2.4)+rays(88,10)+txt(50,56,'다 이뤄졌어요',7),'말씀이 다 이뤄졌어요','21:45'],
]);
day(75,[
 [river(58)+p(18,'e','u').replace(/translate\(18 [\d.]+\)/,'translate(18 20)')+p(50,'s','',.6)+p(64,'s','',.6)+arr(74,34,94,34),'집으로 돌려보냈어요','22:6'],
 [river(58)+altar(50,48,2,0)+p(86,'m','',.5),'큰 제단을 쌓았어요','22:10'],
 [g+tab(14,.6)+p(40,'s')+p(56,'s')+p(72,'s')+sword(88,30,1.2),'싸우러 모였어요','22:12'],
 [river(58)+altar(50,48,1.4,0)+p(18,'p','u',.7)+p(84,'m','u',.7)+txt(50,14,'증거',8),'증거의 제단이에요','22:27'],
 [g+p(22,'e','h',1)+scroll(42,22,1)+crowd(56,4,.55,11),'여호수아가 당부했어요','23:6'],
 [g+scroll(40,30,2.2)+txt(76,34,'O',16),'하나도 틀림이 없어요','23:14'],
 [g+house(72,1.5)+p(22,'e','r',1)+p(60,'w','',.6)+p(72,'k','',.45)+p(84,'y','',.6)+heart(72,10,.9),'여호와를 섬기겠대요','24:15'],
 [g+tree(24,54,1.8)+G(60,54,1,`<path d="M-10 0 V-24 Q-10 -32 0 -32 Q10 -32 10 -24 V0Z" ${F('#fff')}/>`)+p(86,'e','G',.8),'큰 돌을 세웠어요','24:26'],
]);
day(76,[
 [g+rays(14,10)+say(32,22)+lion(56,.9)+p(82,'s')+arr(86,16,94,8),'유다가 먼저 올라갔어요','1:4'],
 [g+city(64,1)+p(64,'m','',.4)+arr(38,42,14,42)+xm(26,42,.8),'쫓아내지 못했어요','1:21'],
 [g+tent(14,54,.6)+p(36,'m','',.8)+p(54,'m','',.8,{fill:'#fff'})+idol(74,.9)+house(90,.7),'그들 가운데 살았어요','1:32'],
 [g+p(26,'a','r')+say(44,20)+crowd(58,4,.55,10)+idol(94,.6),'사자가 꾸짖었어요','2:2'],
 [g+crowd(18,5,.6,13)+tear(26,26)+tear(52,26)+tear(78,27)+txt(50,10,'보김',8),'백성이 울었어요','2:4'],
 [cave(50,1)+g+txt(50,14,'110세',8)+p(12,'m','d',.7),'여호수아가 죽었어요','2:8'],
 [g+crowd(10,4,.55,12)+txt(28,14,'?',12)+rays(88,10)+ln('M54 28 L78 16',1,'2 2')+xm(66,22,.8),'다른 세대가 일어났어요','2:10'],
 [g+rays(14,10)+arr(24,18,40,26)+p(50,'m','s',1)+crowd(70,3,.45,9),'사사를 세우셨어요','2:16'],
]);
day(77,[
 [g+crowd(4,3,.5,10)+say(20,12)+rays(88,10)+p(60,'s','',1),'옷니엘을 세우셨어요','3:9'],
 [g+p(26,'m','h',1)+sword(40,16,1.1)+txt(14,10,'왼손',7)+throne(78,1)+p(78,'K','',.8),'왼손잡이 에훗이에요','3:15'],
 [g+tent(20,54,.7)+tree(46,54,1.3)+p(70,'m','',.8)+zz(84,16)+txt(50,14,'80년',9),'80년이 평온했어요','3:30'],
 [g+palm(30,1.5)+p(50,'w','h',.9)+crowd(68,3,.5,10),'드보라가 재판했어요','4:5'],
 [g+p(34,'w','r')+p(56,'s')+way('M66 56 H96')+mt(88,20,18),'바락과 함께 갔어요','4:9'],
 [g+chariot(20,48,1)+p(60,'s','u',.8)+way('M68 56 H84')+tent(92,54,.5)+rain(5,0),'시스라가 도망쳤어요','4:17'],
 [g+tent(36,54,1.9)+`<path d="M12 54 L36 16 L60 54Z" ${F('#fff')}/>`+lie(30,'s',.55,49)+nail(47,40,.8)+p(80,'w','H')+hammer(66,14,1.1,-20),'시스라가 죽었어요','4:21'],
 [g+p(34,'w','u')+p(60,'s','u')+note(20,12)+note(48,10)+note(76,12),'드보라가 노래했어요','5:1'],
]);
day(78,[
 [g+G(40,54,1.5,`<path d="M-14 0 V-9 H14 V0Z" ${F(L)}/>`+ln('M-14 -9 q14 5 28 0'))+wheat(28,46,.6)+wheat(52,46,.6)+sheaf(40,.5).replace('translate(40 54)','translate(60 52)')+p(40,'y','d',.6).replace(/translate\(40 [\d.]+\)/,'translate(40 14)')+wheat(74,54,1)+wheat(84,54,.9),'숨어서 타작했어요','6:11'],
 [g+p(30,'a','r')+say(48,18)+p(72,'y','c',.8)+txt(72,12,'?',10),'큰 용사여 하고 불렀어요','6:12'],
 [night+g+altar(40,54,1,0)+xm(40,34,1.6)+p(74,'y','h',.8)+moon(88,12),'바알 제단을 헐었어요','6:27'],
 [g+fleece(40,54,1.8)+dots(6,30,30,20,10,1.2)+p(78,'y','d',.8)+jar(62,46,1),'양털로 확인했어요','6:37–38'],
 [river(56)+tilt(20,'s',60,'',.6)+tilt(36,'s',60,'',.6)+p(64,'s','M5 12 L10 8 L4 4',.7).replace(/translate\(64 [\d.]+\)/,'translate(64 22)')+txt(84,26,'300',11),'300명만 남겼어요','7:7'],
 [night+g+p(40,'s','u',.9)+horn(24,22,.9)+torch(52,17,1.1)+`<path d="M68 54 l2 -9 l5 4 l3 -6 l4 7 l3 -4 l3 8Z" ${F('#fff')}/>`+ln('M66 40 l-3 -4 M78 34 v-5 M90 40 l3 -4')+moon(88,12),'나팔과 횃불을 들었어요','7:20'],
 [g+p(30,'y','H')+crown(54,30,1.6)+xm(54,30,1.2)+rays(88,10),'여호와가 다스리세요','8:23'],
 [g+eph(50,28,2.2)+tilt(20,'m',45,'',.6)+tilt(84,'w',-45,'',.6),'에봇이 올무가 됐어요','8:27'],
]);
day(79,[
 [g+stone(60,54,2.2)+p(24,'m','',.9)+sword(40,24,1.2,20)+txt(62,30,'70',10),'형제들을 죽였어요','9:5'],
 [g+tree(20,54,1.6)+p(50,'K','',1)+crowd(68,3,.5,10),'왕으로 삼았어요','9:6'],
 [mt(30,56,30)+p(30,'y','h',.5).replace(/translate\(30 [\d.]+\)/,'translate(30 9)')+say(50,14,1.2)+crowd(66,3,.45,10)+g,'요담이 외쳤어요','9:7'],
 [g+olive(30,2)+crown(64,30,1.4)+xm(64,30,1)+dots(4,24,22,12,8,1.6),'감람나무는 사양했어요','9:9'],
 [g+thorn(50,1.6)+crown(50,12,1.2)+tree(14,54,1)+tree(86,54,1),'가시나무가 나섰어요','9:15'],
 [g+p(24,'K','r')+p(74,'m','l')+ln('M44 30 l4 3 l-4 3 l4 3 M56 30 l-4 3 l4 3 l-4 3')+fire(50,54,.8),'세겜이 배반했어요','9:23'],
 [ruin(50,1.5)+g+dots(14,10,48,80,5,1,'#fff').replace(/fill="#fff"/g,`fill="#fff" stroke="${M}" stroke-width=".6"`),'세겜을 헐었어요','9:45'],
 [g+tower(28,.9)+p(28,'w','h',.4).replace(/translate\(28 [\d.]+\)/,'translate(28 11)')+`<ellipse cx="54" cy="32" rx="6.5" ry="2.8" transform="rotate(20 54 32)" ${F('#fff')}/>`+way('M36 12 q12 2 16 16')+p(76,'K','c',.8)+txt(60,10,'데베스',6),'여인이 맷돌을 던졌어요','9:53'],
]);
day(80,[
 [g+idol(12,1)+idol(28,1.2)+idol(44,1)+tilt(70,'m',-45,'',.6)+tilt(90,'w',-45,'',.6),'또 다른 신을 섬겼어요','10:6'],
 [g+crowd(18,5,.6,13)+say(48,10,1.3)+tear(26,26)+tear(78,27),'백성이 부르짖었어요','10:10'],
 [g+rays(50,12)+tear(44,26)+tear(56,26)+crowd(6,3,.45,11)+idol(84,.8)+xm(84,42,1.1),'하나님이 근심하셨어요','10:16'],
 [g+p(24,'e','g')+p(40,'e','',.8)+way('M48 56 H66')+p(80,'s'),'쫓겨난 입다를 불렀어요','11:6'],
 [g+p(40,'s','u')+rays(86,10)+say(60,22)+txt(64,44,'서원',8),'입다가 서원했어요','11:30'],
 [g+house(18,1.2)+p(48,'w','u',.8)+tamb(62,20,1)+note(40,12)+p(84,'s','c'),'딸이 춤추며 나왔어요','11:34'],
 [g+p(30,'w','c')+p(56,'w','c',.8)+tear(24,28)+tear(36,28)+tear(51,31)+tear(61,31)+mt(86,26,24),'딸을 위해 애곡했어요','11:40'],
 [river(58)+p(22,'s').replace(/translate\(22 [\d.]+\)/,'translate(22 20)')+txt(50,14,'십볼렛',7)+p(50,'m','d',.7).replace(/translate\(50 [\d.]+\)/,'translate(50 26)')+lie(78,'m',.6,44),'발음으로 골라 죽였어요','12:6'],
]);
day(81,[
 [g+p(30,'a','r')+say(48,18)+p(72,'w','u'),'아들을 낳으리라 했어요','13:3'],
 [g+p(30,'w')+baby(48,38,1.2)+p(70,'m')+rays(90,10),'삼손이 태어났어요','13:24'],
 [g+p(30,'y','M5 12 L20 9 M5 15 L20 19',1)+hair(22,12,.9)+lion(60,1.1)+ln('M52 26 l-3 -5 M60 24 v-6 M68 26 l3 -5')+vine(92,.8),'사자를 찢었어요','14:6'],
 [g+[[30,-1.2],[70,1.2]].map(a=>`<g transform="translate(${a[0]} 48) scale(${a[1]} 1.2)">`+ln('M-5 0 V5 M4 0 V5')+`<path d="M-8 0 Q-8 -5 -2 -5 H5 L9 -9 L9 -4 L12 -2 L7 1 H-5Z" ${F(L2)}/>`+ln('M-8 -2 q-6 -1 -8 -6',2)+'</g>').join('')+torch(50,27,1.1)+wheat(8,54,.9)+wheat(92,54,.9),'홰에 불을 붙였어요','15:4–5'],
 [g+p(30,'y','h',1)+hair(22,12,.9)+jawb(46,16,1.4)+tilt(60,'s',70,'',.6)+tilt(74,'s',70,'',.6),'나귀 턱뼈로 쳤어요','15:15'],
 [g+sitw(70,.95)+G(52,44,.75,p(0,'y','',1).replace(/translate\(0 [\d.]+\)/,'translate(0 0)'),90)+zz(46,30)+hair(30,22,.9)+p(90,'m','G',.6),'머리카락이 밀렸어요','16:19'],
 [bars(4,8,92,50)+mill(46,1.4)+p(76,'y','M-5 12 L-20 3',.8).replace(/<circle cx="-2.4"[^>]*\/><circle cx="2.4"[^>]*\/>/,ln('M-3.6 -.6 h2.4 M1.2 -.6 h2.4',1)),'맷돌을 돌렸어요','16:21'],
 [g+pillar2(20,1.1,-1)+pillar2(80,1.1,1)+ln('M6 12 L44 26 M56 26 L94 12',2.4)+stone(34,54,.7)+stone(68,54,.8)+lie(42,'y',.7,48),'삼손도 죽었어요','16:30'],
]);
day(82,[
 [g+p(22,'w','g')+coin(38,36,4)+arr(56,36,68,36)+idol(82,1.5),'신상을 만들었어요','17:4'],
 [g+house(40,2)+idol(40,.7).replace('translate(40 54)','translate(40 22)')+eph(74,30,1)+p(88,'m','',.7),'자기 집에 신당을 뒀어요','17:5'],
 [g+p(20,'m','r',.8)+arr(30,30,42,20)+p(50,'m','l',.8)+arr(60,30,72,40)+p(80,'m','r',.8)+crown(50,10,1)+xm(50,10,.8),'소견대로 했어요','17:6'],
 [g+house(18,1.1)+p(46,'m','g')+coin(60,38,2)+p(78,'p','',.9),'제사장으로 삼았어요','17:12'],
 [g+p(16,'s','',.7)+p(30,'s','',.7)+p(44,'s','',.7)+way('M54 56 H70')+map(72,24,24,20),'땅을 찾아 나섰어요','18:1'],
 [g+house(70,1.5)+p(26,'s','g')+idol(46,1)+eph(46,16,.6)+arr(60,34,40,34),'신상을 빼앗았어요','18:17'],
 [g+p(20,'s','',.8)+p(36,'s','',.8)+p(58,'p','u',.9)+heart(58,8,.8)+way('M68 56 H96'),'제사장도 따라갔어요','18:20'],
 [g+city(64,1)+fire(54,38,1)+fire(74,36,1.1)+p(18,'s','',.8)+txt(66,12,'라이스',7),'라이스를 쳤어요','18:27'],
]);
day(83,[
 [night+g+house(80,1.2)+p(56,'e','G')+p(34,'m','',.8)+p(18,'w','',.76)+moon(10,12),'노인이 맞아 줬어요','19:20–21'],
 [g+house(72,1.6)+lie(40,'w',.6,49),'여인이 죽임을 당했어요','19:27–28'],
 [g+crowd(4,8,.5,12)+txt(50,20,'한 사람같이',7),'온 이스라엘이 모였어요','20:1'],
 [g+p(20,'s')+p(34,'s')+sword(50,30,1.3,30)+sword(50,30,1.3,-30)+p(66,'s')+p(80,'s'),'형제끼리 싸웠어요','20:20–21'],
 [g+arkc(84,54,.8)+crowd(8,4,.6,13)+tear(14,26)+tear(40,26)+tear(52,26)+rays(90,10),'여호와 앞에 울었어요','20:26'],
 [rock(50,2.4)+bros(34,3,.45,12)+txt(50,10,'600',10),'600명만 남았어요','20:47'],
 [g+vine(12,1.1)+p(38,'m','g')+p(58,'w','',.86)+note(72,14)+arr(72,42,92,42),'여자들을 붙잡았어요','21:23'],
 [g+p(20,'m','r',.8)+arr(30,30,42,20)+p(50,'m','l',.8)+arr(60,30,72,40)+p(80,'m','r',.8)+crown(50,10,1)+xm(50,10,.8),'소견대로 했어요','21:25'],
]);
day(84,[
 [g+house(14,.9)+wheat(30,54,.6)+xm(30,38,.6)+p(48,'m','s',.8)+p(62,'w','',.76)+p(74,'y','',.6)+p(84,'y','',.6)+way('M4 58 H96'),'흉년에 모압으로 갔어요','1:1'],
 [g+p(40,'w','c')+tear(34,26)+tear(46,26)+stone(66,54,1.2)+stone(78,54,1)+stone(88,54,1),'남편과 아들을 잃었어요','1:5'],
 [g+p(26,'w','',.86)+p(46,'w','G',.86,{fill:'#fff'})+heart(36,10,1)+arr(58,44,70,44)+city(86,.5,1),'룻이 함께 돌아왔어요','1:22'],
 [g+wheat(10,54,1)+wheat(20,54,1.1)+wheat(30,54,1)+tilt(58,'w',25,'',.8)+sheaf(86,.9)+ln('M66 52 l4 -3 M74 53 l4 -3'),'이삭을 주웠어요','2:3'],
 [g+p(26,'m','g')+bread(44,34,1.3)+p(66,'w','',.86,{fill:'#fff'})+sheaf(88,.8),'보아스가 돌봤어요','2:14'],
 [night+g+sheaf(16,1)+sheaf(30,1.2)+lie(44,'m',.7)+p(84,'w','',.7,{fill:'#fff'})+moon(88,10),'타작마당에 갔어요','3:7'],
 [g+p(34,'m','g')+p(56,'w','G',.86,{fill:'#fff'})+heart(45,10,1)+txt(82,30,'혼인',8),'룻을 아내로 맞았어요','4:13'],
 [g+p(20,'w','u',.86)+baby(36,36,1.2)+p(58,'w','',.86,{fill:'#fff'})+p(78,'m'),'오벳이 태어났어요','4:17'],
]);
day(85,[
 [g+tab(80,.7)+tilt(38,'w',28,'c')+tear(47,28)+tear(43,34),'한나가 울며 기도해요','1:10'],
 [g+p(28,'e','r')+p(66,'w','c')+txt(46,22,'?',12),'취했다고 오해했어요','1:13'],
 [g+house(78,.8)+p(36,'w','u')+baby(54,36,.9)+heart(54,20,.7),'사무엘을 낳았어요','1:20'],
 [g+tab(80,.7)+p(24,'w','g')+p(42,'k','',.6)+p(60,'e'),'여호와께 드렸어요','1:28'],
 [g+p(24,'p','r')+p(42,'p','r')+bowl(62,40,1)+xm(78,34,.9),'제물을 멸시했어요','2:17'],
 [night+lamp(78,.8)+lie(36,'k',.6,44)+rays(14,8)+say(30,22),'밤에 부르셨어요','3:4'],
 [night+lamp(84,.7)+p(26,'k','r',.6)+arr(36,40,50,40)+lie(66,'e',.8,44),'엘리에게 달려갔어요','3:5'],
 [g+tab(84,.6)+p(30,'k','',.62)+p(52,'y','',.82)+arr(36,30,46,24),'사무엘이 자랐어요','3:19'],
]);
day(86,[
 [g+crowd(8,3,.5)+arkc(62,40,.8)+p(50,'p','',.7)+p(76,'p','',.7),'궤를 메고 나갔어요','4:4'],
 [g+p(26,'s','s')+p(44,'s','S')+arkc(74,40,.8)+arr(60,30,70,30),'궤를 빼앗겼어요','4:11'],
 [g+throne(70,.8)+tilt(46,'e',-70)+txt(70,18,'!',12),'엘리가 넘어졌어요','4:18'],
 [g+idol(30,1)+arkc(66,40,.8)+txt(30,14,'다곤',7),'다곤 곁에 두었어요','5:2'],
 [g+A('cow',30,.9)+A('cow',46,.9)+wag(72,.9)+arkc(72,27,.5),'암소가 수레를 끌어요','6:10'],
 [g+crowd(8,6,.55,14)+heart(50,18,.8),'여호와를 사모했어요','7:2'],
 [g+crowd(8,3,.5)+p(52,'m','d',.8)+jar(70,44,.7)+ln('M66 50 q3 3 1 6',1.2),'물을 길어 부었어요','7:6'],
 [g+p(30,'e','r')+stone(64,54,2.2)+stone(64,40,1.4),'돌을 세웠어요','7:12'],
]);
day(87,[
 [g+p(26,'e')+crowd(46,4,.5,12),'왕을 세워 달래요','8:5'],
 [g+p(26,'e','r')+say(42,20)+crown(66,24,1)+crowd(56,3,.45,12),'왕의 제도를 일렀어요','8:11'],
 [g+p(80,'e')+crowd(10,4,.5,12)+xm(64,30,.9),'듣기를 거절했어요','8:19'],
 [mt(76,40,22)+g+p(24,'y','g')+p(42,'y','',.7)+txt(70,24,'?',12),'암나귀를 찾아요','9:3'],
 [g+city(78,.6)+p(30,'y','r')+p(56,'e'),'사무엘을 만났어요','9:19'],
 [g+p(40,'e','r')+horn(52,20,.8,40)+p(64,'y','',.82)+dots(4,60,24,6,8,.8),'기름을 부었어요','10:1'],
 [g+crowd(8,4,.5,12)+lot(66,34)+lot(76,40)+p(88,'e','',.7),'제비로 뽑았어요','10:21'],
 [g+crowd(8,3,.5,12)+p(60,'K','u',1.05)+crowd(76,2,.5,12),'왕 만세 외쳤어요','10:24'],
]);
day(88,[
 [g+city(28,.7)+p(62,'s','s')+p(80,'s','S')+txt(28,14,'야베스',7),'나하스가 진 쳤어요','11:1'],
 [g+crowd(8,5,.55,14)+tear(20,30)+tear(46,30),'백성이 울었어요','11:4'],
 [g+p(28,'K','s')+A('cow',62,.9)+burst(84,24,.6),'소를 각 떠 보냈어요','11:7'],
 [g+city(78,.6)+p(30,'K','u')+crowd(44,2,.5,12),'야베스를 구했어요','11:11'],
 [g+altar(70,54,.7)+p(30,'K','')+crowd(42,2,.5,12)+heart(70,16,.7),'길갈에서 기뻐했어요','11:15'],
 [g+p(34,'e','r',1.05)+say(52,18)+crowd(62,3,.5,12),'나는 늙었어요','12:2'],
 [g+wheat(20,54,1)+wheat(30,54,1)+p(54,'m','r',.8)+sheaf(80,1),'밀 베는 때예요','12:17'],
 [g+p(30,'e','r')+scroll(48,26,.8)+crowd(60,3,.5,12),'선한 길을 가르쳐요','12:23'],
]);
day(89,[
 [g+cave(40,.9)+p(36,'m','',.45)+p(46,'w','',.45)+p(76,'m','',.6),'굴에 숨었어요','13:6'],
 [g+p(30,'K')+sun(72,20,.8)+txt(72,44,'7',12),'이레를 기다렸어요','13:8'],
 [g+p(28,'K','r')+arr(70,40,46,40)+p(80,'e'),'사무엘이 왔어요','13:10'],
 [mt(70,44,30)+g+p(24,'y','s')+p(42,'y','',.75)+arr(48,34,60,28),'요나단이 건너가요','14:6'],
 [g+p(30,'y','s')+p(60,'s','',.7)+p(80,'s','',.7)+arr(64,30,72,22)+arr(82,30,94,24),'적진이 흩어졌어요','14:16'],
 [g+rays(84,8)+say(68,22)+p(30,'K'),'아말렉을 치라 하셨어요','15:3'],
 [night+moon(84,14)+p(40,'e','u')+say(58,22),'밤새 부르짖었어요','15:11'],
 [g+p(30,'e','',.95)+p(60,'K','G')+coat(44,36,.6),'옷자락이 찢어졌어요','15:27'],
]);
day(90,[
 [g+city(80,.6)+p(30,'e','r')+horn(40,30,.7,40)+arr(50,40,64,40),'베들레헴으로 갔어요','16:4'],
 [g+p(18,'e')+bros(36,6,.55,10),'일곱이 지나갔어요','16:10'],
 [g+p(38,'e','r')+horn(50,22,.8,40)+p(64,'y','',.75)+dots(4,60,26,6,8,.8),'막내에게 부었어요','16:13'],
 [g+throne(26,.8)+p(26,'K','',.8)+p(62,'y','g',.8)+note(80,24),'수금을 탔어요','16:23'],
 [g+p(64,'s','s',1.45)+p(20,'s','',.55)+p(32,'s','',.55),'골리앗이 모욕해요','17:10'],
 [g+p(40,'y','',.85)+shield(66,40,.9)+sword(80,44,.8),'갑옷을 벗었어요','17:39'],
 [g+p(24,'w','u')+p(42,'w','u')+tamb(62,30,.9)+note(78,22),'여인들이 노래해요','18:6'],
 [g+throne(24,.8)+p(24,'K','r',.85)+spear(52,34,.9,-10)+p(82,'y','',.8),'사울이 창을 던져요','18:11'],
]);
day(91,[
 [g+wall6(80)+p(20,'K','g')+spear(66,24,.8,90)+tilt(50,'y',-28,'u',.7),'창이 벽에 박혔어요','19:10'],
 [night+house(70,1.1)+rope(52,24,52,38)+p(52,'y','u',.5)+p(70,'w','',.45),'창문으로 달아 내렸어요','19:12'],
 [g+bed(50,1.2)+hair(36,38,.8)+p(84,'w','c'),'침상에 우상을 뉘었어요','19:13'],
 [g+p(20,'K','u',.9)+p(50,'e')+crowd(66,3,.5,11)+cloud(40,14,.7),'사울도 예언했어요','19:24'],
 [g+rock(20,1)+p(38,'y','c',.7)+p(74,'m','g'),'들에 숨기로 했어요','20:5'],
 [g+table(50,1)+p(22,'K')+p(78,'y','',.7)+xm(50,24,.8),'다윗의 자리가 비었어요','20:25'],
 [g+p(22,'y','g')+arr(40,28,62,22)+arr(44,34,66,30)+rock(84,1),'화살을 쏘았어요','20:36'],
 [g+p(42,'y','r')+p(58,'y','l')+tear(36,28)+tear(64,28)+heart(50,12,.8),'함께 울었어요','20:41'],
]);
day(92,[
 [g+tab(82,.6)+p(24,'y','g')+p(56,'p','G')+bread(40,34,.9),'거룩한 떡을 받았어요','21:6'],
 [g+p(30,'p','r')+sword(50,30,1)+p(72,'y','l'),'골리앗의 칼을 받았어요','21:9'],
 [g+gate(76,1)+tilt(40,'y',20,'u')+txt(22,22,'?!',10),'미친 체했어요','21:13'],
 [g+cave(26,.9)+p(26,'y','',.5)+crowd(50,5,.5,10),'400명이 모였어요','22:2'],
 [g+p(20,'p','',.7)+p(34,'p','',.7)+sword(56,30,1)+p(80,'s')+tear(20,26),'제사장들이 죽었어요','22:18'],
 [g+p(30,'y')+rays(84,8)+say(60,20)+txt(30,14,'?',10),'하나님께 여쭈었어요','23:2'],
 [mt(50,50,38)+g+p(14,'K','s',.7)+arr(24,30,36,18)+p(88,'y','',.7),'산을 끼고 쫓겼어요','23:26'],
 [g+p(20,'K')+p(48,'m','u')+arr(66,30,90,30)+txt(74,20,'!',11),'사울이 돌아갔어요','23:28'],
]);
day(93,[
 [night+cave(50,1.5)+p(38,'y','c',.55)+p(66,'K','',.6),'굴에 사울이 왔어요','24:3'],
 [g+p(30,'K')+coat(56,34,.7)+tilt(80,'y',-20,'l',.8),'옷자락만 베었어요','24:4'],
 [g+p(24,'y','u')+arr(46,26,60,26)+p(78,'K')+tear(72,28),'사울이 울었어요','24:16'],
 [g+p(26,'m','d',.95)+say(44,20)+p(66,'y','',.7)+p(80,'y','',.7)+xm(56,38,.8),'나발이 거절했어요','25:10'],
 [g+p(18,'w','g')+A('donkey',48,.9)+A('donkey',76,.9)+sack(46,32,.6)+sack(74,32,.6),'떡을 싣고 나섰어요','25:18'],
 [g+tilt(34,'w',45,'c')+p(70,'y','s')+heart(52,14,.8),'다윗 앞에 엎드렸어요','25:23'],
 [night+lie(40,'K',.8,46)+spear(62,40,.8)+jar(72,48,.8)+p(88,'y','l',.7),'창과 물병을 가져가요','26:12'],
 [g+p(40,'K')+arr(28,36,8,36)+p(60,'y','',.8)+arr(72,36,92,36),'제 길로 돌아갔어요','26:25'],
]);
day(94,[
 [g+p(24,'y','g')+arr(38,34,56,34)+city(78,.8)+txt(78,20,'블레셋',7),'블레셋으로 피했어요','27:1'],
 [night+p(26,'K','c')+p(66,'w','u')+txt(46,18,'?',11),'엔돌로 갔어요','28:8'],
 [night+tilt(42,'K',60)+p(78,'w','c'),'사울이 엎드러졌어요','28:20'],
 [g+fire(22,46,1.1)+fire(40,46,1)+smoke(30,28)+p(68,'y','u')+tear(62,28)+tear(74,28),'시글락이 불탔어요','30:3–4'],
 [g+p(20,'y','u')+crowd(40,4,.5,11)+A('sheep',90,.6),'모두 되찾았어요','30:19'],
 [mt(50,64,40)+g+bow1(76,26)+sword(30,48,.9,80)+crown(50,48,.8),'길보아에서 죽었어요','31:6'],
 [night+city(80,.7)+bros(14,4,.6,13)+arr(24,18,50,18),'밤새 달려갔어요','31:12'],
 [g+p(40,'y','c')+tear(34,28)+note(62,24)+note(76,30),'슬픈 노래를 불렀어요','삼하 1:17'],
]);
day(95,[
 [g+p(26,'y','u')+rays(86,8)+say(62,20)+txt(26,14,'?',10),'다윗이 여쭈었어요','2:1'],
 [g+horn(40,16,.8,40)+p(50,'K')+crowd(70,3,.5,11),'유다의 왕이 되었어요','2:4'],
 [g+p(24,'K')+txt(24,12,'유다',6)+p(76,'K','',.7)+txt(76,16,'이스라엘',6),'왕이 둘이 되었어요','2:10'],
 [g+p(26,'m','u',.95)+txt(26,14,'↑',9)+p(74,'m','d',.6)+txt(74,24,'↓',9),'한 집만 강해져요','3:1'],
 [g+gate(26,1)+p(54,'s','r')+lie(76,'m',.65,48),'요압이 죽였어요','3:27'],
 [g+heap(76,5,.8)+p(36,'K','c')+tear(30,28)+tear(42,28)+p(56,'w','c',.6),'무덤에서 울었어요','3:32'],
 [night+bed(36,1.2)+lie(38,'m',.6,42)+p(74,'s','S',.75)+p(88,'s','',.7),'침상에서 죽였어요','4:7'],
 [g+p(26,'K','r')+p(62,'m','',.7)+p(76,'m','',.7)+xm(69,18,1.1),'그들을 벌했어요','4:12'],
]);
day(96,[
 [g+p(50,'K')+bros(12,3,.55,11)+bros(68,3,.55,11)+horn(56,12,.6,30),'온 이스라엘의 왕','5:3'],
 [g+city(66,1.2)+p(20,'K','s',.8)+arr(32,30,46,30),'시온 산성을 얻었어요','5:7'],
 [g+tree(30,54,1.3)+tree(50,54,1.3)+note(40,14)+p(82,'K','',.8),'나무 위 걸음 소리','5:24'],
 [g+A('cow',22,.8)+wag(56,1)+arkc(56,26,.6)+p(88,'m','',.7),'새 수레에 실었어요','6:3'],
 [g+arkc(40,45,.9)+lie(74,'m',.8,48)+txt(56,16,'!',12),'웃사가 죽었어요','6:7'],
 [g+house(40,1.3)+arkc(40,45,.55)+heart(66,18,.8)+heart(76,28,.6),'오벧에돔이 복 받아요','6:11'],
 [g+p(24,'K','u',1)+note(42,16)+p(62,'p','',.65)+arkc(74,40,.7)+p(88,'p','',.65),'힘을 다해 춤췄어요','6:14'],
 [g+tower(24,1.1)+p(24,'w','',.4)+p(66,'K','u',.8)+note(82,20),'미갈이 업신여겼어요','6:16'],
]);
day(97,[
 [g+house(28,1)+p(28,'K','',.5)+tab(74,.8)+txt(74,18,'?',10),'궤가 마음에 걸려요','7:2'],
 [night+lie(34,'e',.8,46)+rays(86,8)+say(62,20),'그 밤에 말씀하셨어요','7:4'],
 [g+house(50,1.4)+rays(88,8)+crown(50,12,.8),'내가 네 집을 지으마','7:11'],
 [g+tab(82,.7)+tilt(36,'K',45,'c')+say(58,18),'여호와 앞에 앉았어요','7:18'],
 [g+p(50,'K','u')+arr(36,34,18,34)+arr(64,34,82,34)+shield(22,46,.6)+shield(80,46,.6),'가는 곳마다 이겨요','8:14'],
 [g+p(30,'K','r')+heart(52,16,.9)+tilt(70,'y',35,'c',.8),'므비보셋을 찾았어요','9:6'],
 [g+table(50,1.2)+p(20,'K')+p(80,'y','',.75)+bread(50,34,.8),'왕의 상에서 먹어요','9:13'],
 [g+p(30,'m','c',.8,{beard:0})+p(50,'m','c',.8,{beard:0})+city(80,.6)+txt(40,14,'!',10),'신하들이 욕을 봤어요','10:4'],
]);
day(98,[
 [g+house(24,1)+p(24,'K','',.45)+arr(46,30,62,30)+p(74,'s','s',.7)+p(88,'s','',.7),'왕은 남아 있어요','11:1'],
 [night+house(26,1.2)+mv(0,-15,p(26,'K','',.4))+house(76,.8)+moon(58,14),'옥상에서 보았어요','11:2'],
 [night+gate(30,1.1)+lie(66,'m',.75,48)+zz(82,34),'문에서 잤어요','11:9'],
 [g+city(82,.7)+p(26,'m','g')+scroll(44,32,.8),'편지를 들고 갔어요','11:14'],
 [g+p(20,'e','r')+say(36,18)+A('sheep',62,.7)+p(82,'m','c',.7),'암양 새끼 이야기','12:3'],
 [g+p(24,'e','g',1)+arr(40,34,56,34)+p(74,'K','c')+txt(74,12,'!',10),'당신이 그 사람이라','12:7'],
 [night+tilt(40,'K',65)+bed(78,.7),'밤새 엎드렸어요','12:16'],
 [g+p(24,'K')+p(48,'w')+baby(62,36,.9)+heart(76,18,.9),'솔로몬이 태어났어요','12:24'],
]);
day(99,[
 [rain(6,4)+g+p(50,'w','c')+tear(44,28)+tear(56,28),'다말이 울부짖어요','13:19'],
 [g+house(74,1)+p(74,'w','',.5)+p(30,'y','c')+xm(48,24,.7),'압살롬은 말이 없어요','13:22'],
 [g+throne(26,.9)+p(26,'K','c',.85)+zz1(60),'다윗이 노했어요','13:21'],
 [g+table(40,1)+cup(40,34,.8)+sword(70,26,1)+txt(86,20,'!',12),'암논을 죽였어요','13:28–29'],
 [mt(80,36,28)+g+p(24,'y','g')+arr(38,32,58,32),'그술로 도망했어요','13:38'],
 [g+p(26,'w','u')+say(44,18)+throne(76,.9)+p(76,'K','',.8),'여인이 말했어요','14:4'],
 [g+wheat(20,54,1)+wheat(32,54,1)+fire(48,48,1.1)+fire(62,48,.9)+p(86,'y','l',.8),'보리밭에 불 질러요','14:30'],
 [g+p(32,'K','r')+tilt(62,'y',35,'c')+heart(48,14,.6),'왕이 입 맞췄어요','14:33'],
]);
day(100,[
 [g+gate(24,1)+p(46,'y','r')+crowd(62,3,.5,11),'성문에서 마음을 훔쳐요','15:6'],
 [g+p(40,'y','u')+horn(66,24,1)+crown(40,8,.7),'헤브론에서 왕이라 해요','15:10'],
 [g+city(18,.7)+p(44,'K','c',.85)+crowd(62,3,.5,11)+river(58),'기드론을 건넜어요','15:23'],
 [g+p(28,'K')+p(62,'m','u')+heart(46,18,.8),'잇대는 따라가요','15:21'],
 [g+p(20,'p','',.7)+arkc(36,40,.8)+p(52,'p','',.7)+arr(66,32,48,20)+p(84,'K','l',.8),'궤를 돌려보냈어요','15:25'],
 [mt(60,76,40)+g+tilt(26,'K',15,'c')+tear(20,30)+rays(90,6),'울며 산을 올라요','15:30'],
 [g+A('donkey',30,.9)+sack(28,32,.6)+p(56,'m','r')+p(82,'K','',.85),'시바가 왔어요','16:1'],
 [mt(20,36,34)+g+p(20,'m','u',.5)+stone(42,24,.5)+stone(52,30,.5)+p(76,'K','c')+rock(94,.4),'시므이가 돌을 던져요','16:6'],
]);
day(101,[
 [g+p(18,'e','r')+p(50,'y','')+p(82,'m','l')+txt(50,12,'?',10),'두 계략이 섰어요','17:7'],
 [g+well(46,50,1.3)+mv(0,-10,p(46,'m','',.35))+p(82,'w','l'),'우물에 숨었어요','17:18'],
 [g+river(56)+p(26,'K','r',.8)+crowd(42,4,.5,11),'밤에 요단을 건너요','17:22'],
 [g+bowl(24,44,1)+bread(42,44,.9)+sack(60,46,.8)+p(84,'e','u',.85),'먹을 것을 가져와요','17:28'],
 [g+tree(50,54,1.8)+mv(0,-12,p(50,'y','u',.55))+A('donkey',84,.8),'나무에 걸렸어요','18:9'],
 [g+tree(20,54,1.2)+heap(60,7,1.2),'돌무더기를 쌓았어요','18:17'],
 [g+gate(26,1.1)+p(26,'K','',.6)+p(62,'m','r',.7)+p(84,'m','r',.7)+arr(56,20,42,20),'두 사람이 달려와요','18:24–27'],
 [g+house(50,1.2)+mv(0,-20,p(50,'K','c',.55))+tear(43,17)+tear(57,17),'내 아들 압살롬아','18:33'],
]);
day(102,[
 [g+p(30,'K','c')+tear(24,28)+p(66,'s','r'),'얼굴을 가리고 울어요','19:4'],
 [g+gate(28,1.1)+p(28,'K','',.65)+crowd(54,4,.5,11),'성문에 앉았어요','19:8'],
 [g+tilt(34,'m',50,'c')+p(74,'K','r')+river(58),'시므이가 엎드려요','19:18'],
 [g+p(30,'m','c')+hair(46,40,.7)+p(74,'K'),'므비보셋이 맞아요','19:24'],
 [g+p(28,'e','r')+p(48,'K','l')+heart(38,14,.7)+arr(66,34,88,34),'바르실래는 돌아가요','19:39'],
 [g+p(26,'m','u')+horn(44,24,.9)+arr(62,30,84,22)+arr(62,36,86,38),'세바가 나팔 불어요','20:1'],
 [g+city(60,1.3)+p(60,'w','r',.4)+p(18,'s','s',.8),'여인이 외쳤어요','20:16'],
 [g+city(20,.8)+horn(48,22,.9)+p(48,'s')+arr(64,34,88,34),'무리가 물러갔어요','20:22'],
]);
day(103,[
 [g+sun(80,14,1)+wheat(20,54,.6)+p(48,'K','u')+ln('M64 54 l4 -3 l5 3 l4 -3 l6 3',1),'3년 기근이 들었어요','21:1'],
 [g+bros(14,3,.6,12)+p(74,'K')+say(56,20),'기브온 사람이 말해요','21:5–6'],
 [g+rock(60,1.8)+p(30,'w','u')+bird(66,16,.9)+bird(82,22,.8),'리스바가 새를 쫓아요','21:10'],
 [g+heap(70,5,.9)+p(28,'K','c')+bone(48,46,.8),'뼈를 거두어 묻었어요','21:14'],
 [g+tilt(26,'K',20,'d')+p(48,'s','s',.8)+p(80,'s','s',1.35),'다윗이 지쳤어요','21:15–17'],
 [g+rock(60,2.2)+p(26,'K','u'),'여호와는 나의 반석','22:2'],
 [rays(14,6)+river(44)+p(52,'K','u',.7),'많은 물에서 건지셨어요','22:17'],
 [g+p(34,'K','u',1)+note(56,16)+note(70,24)+rays(90,6),'노래로 감사해요','22:50'],
]);
day(104,[
 [hill('M0 54 Q50 40 100 54')+sun(50,24,1.3)+wheat(20,54,.6)+wheat(80,54,.6),'돋는 해의 빛 같아요','23:4'],
 [g+bros(20,3,.8,16)+jar(76,42,1),'세 용사가 물을 떴어요','23:16'],
 [g+p(30,'K','r')+jar(48,30,.9)+ln('M54 34 q4 6 3 16',1.3)+rays(88,8),'여호와께 부어 드려요','23:16'],
 [g+p(20,'K','r')+scroll(42,28,.9)+crowd(60,4,.5,11),'백성을 세라 해요','24:2'],
 [night+tilt(44,'K',35,'c')+rays(88,8),'죄를 고백했어요','24:10'],
 [g+p(24,'e','r')+txt(52,30,'1',11)+txt(66,30,'2',11)+txt(80,30,'3',11),'세 가지를 보였어요','24:12'],
 [g+sheaf(20,1)+p(42,'K','g')+coin(58,36,3)+p(78,'m','l'),'값을 주고 샀어요','24:24'],
 [g+altar(60,54,1)+p(28,'K','u')+rays(88,8),'재앙이 그쳤어요','24:25'],
]);
day(105,[
 [g+bed(44,1.3)+lie(46,'e',.7,42)+p(84,'w','l',.8),'다윗이 늙었어요','1:1'],
 [g+p(40,'y','u',1)+crown(40,6,.8)+chariot(74,50,.7),'내가 왕이 되리라','1:5'],
 [g+throne(76,.9)+p(76,'e','',.75)+p(26,'w','r')+p(44,'e','r',.85),'왕에게 알렸어요','1:15–22'],
 [g+A('donkey',50,1.2)+mv(0,-14,p(50,'K','',.6))+crowd(76,2,.5,11),'왕의 노새에 태워요','1:38'],
 [g+p(30,'p','r')+horn(48,18,.8,40)+p(62,'y')+crown(62,8,.7),'기름을 부었어요','1:39'],
 [g+table(30,1)+p(54,'m','u',.7)+p(72,'m','u',.7)+arr(80,32,96,32),'손님들이 흩어져요','1:49'],
 [g+balt(60,1.3)+p(34,'y','r'),'제단 뿔을 잡았어요','1:50'],
 [g+bed(30,1)+lie(32,'e',.6,43)+p(66,'K','c')+scroll(84,26,.8),'말씀을 지키라 했어요','2:3'],
]);
day(106,[
 [night+bed(36,1.2)+lie(38,'K',.65,42)+rays(88,8)+say(66,20),'꿈에 나타나셨어요','3:5'],
 [g+p(40,'K','u')+heart(62,18,1)+rays(90,6),'듣는 마음을 구해요','3:9'],
 [g+p(20,'w','r')+baby(42,44,.9)+p(64,'w','l')+throne(88,.6),'한 아이를 두고 다퉈요','3:16–22'],
 [g+p(24,'K','r')+sword(44,26,1)+baby(62,44,.9)+p(84,'w','u')+tear(78,28),'칼을 가져오라 해요','3:24'],
 [g+p(40,'w')+baby(54,36,.9)+heart(66,18,.9)+p(84,'w','d',.7),'어머니를 찾았어요','3:27'],
 [g+vine(24,1)+p(44,'m','',.65)+p(58,'w','',.65)+tree(82,54,1.2),'나무 아래 평안해요','4:25'],
 [g+p(24,'K','r')+say(40,18)+tree(56,54,1)+bird(72,20,.9)+fish(86,46,.9),'나무와 새를 말해요','4:33'],
 [river(46)+logs(50,40)+tree(14,46,1),'백향목을 띄워 보내요','5:9'],
]);
day(107,[
 [g+brick(50,54,4)+p(16,'m','r',.8)+p(84,'m','l',.8),'성전을 짓기 시작해요','6:1'],
 [g+stone(24,54,1.6)+hammer(44,28,.9)+xm(44,28,1.1)+temple(76,.7),'망치 소리가 없어요','6:7'],
 [g+temple(34,.9)+rays(88,8)+say(66,20),'말씀이 임했어요','6:11'],
 [g+wall6(50)+palm(26,.8)+eph1(50)+palm(74,.8),'꽃과 종려를 새겨요','6:29'],
 [g+chb(36)+chb(64),'그룹 둘을 세웠어요','6:23'],
 [g+house(30,1.5)+txt(30,14,'13년',8)+temple(76,.8)+txt(76,14,'7년',8),'왕궁은 13년 걸려요','7:1'],
 [g+pillar2(36,1.3)+pillar2(64,1.3)+p(88,'m','l',.7),'두 기둥을 세웠어요','7:21'],
 [g+sea1(50),'놋 바다를 만들었어요','7:23'],
]);
day(108,[
 [g+p(26,'p','',.75)+arkc(44,38,.9)+p(62,'p','',.75)+temple(86,.6),'궤를 메고 들어가요','8:6'],
 [g+tabl(40,34,1.2)+tabl(60,34,1.2),'돌판 둘만 있어요','8:9'],
 [g+temple(50,1.1)+cloud(34,26,1)+cloud(62,22,1.1)+p(90,'p','c',.6),'구름이 가득했어요','8:10'],
 [g+altar(76,54,.8)+p(38,'K','u',1)+rays(90,6),'하늘 향해 손을 펴요','8:22'],
 [stars(8,0)+cloud(70,14,.8)+temple(40,.6)+g,'하늘도 담지 못해요','8:27'],
 [g+p(22,'m','g')+arr(38,32,56,32)+temple(78,.9)+txt(22,14,'먼 데',6),'이방인도 들어 주소서','8:41–43'],
 [g+p(30,'K','u')+crowd(48,5,.5,10)+heart(66,16,.7),'백성을 축복했어요','8:55'],
 [g+crowd(14,4,.55,12)+tent(80,54,.8)+heart(40,14,.8)+note(60,18),'기뻐하며 돌아가요','8:66'],
]);
day(109,[
 [night+p(30,'K')+rays(88,8)+say(62,20),'다시 나타나셨어요','9:2'],
 [river(46)+ship(50)+coin(50,30,3),'배가 금을 실어 와요','9:28'],
 [g+A('camel',26,1)+A('camel',56,1)+p(84,'w','l')+crown(84,10,.6),'스바 여왕이 왔어요','10:2'],
 [g+throne(70,1.4)+p(70,'K','',.8)+lion(40,.5)+lion(94,.5),'상아 보좌에 앉아요','10:18'],
 [g+p(20,'K')+W3(42,.75)+heart(80,18,.8),'많은 여인을 사랑해요','11:1'],
 [mt(60,60,30)+g+idol(60,.7)+smoke(70,20)+tilt(24,'K',30,'c'),'산당을 지었어요','11:7'],
 [g+p(16,'e','',.85)+rag6(56)+p(90,'m','l',.8),'옷을 12조각 냈어요','11:30'],
 [g+lamp(40,1.2)+city(76,.7)+rays(14,8),'한 등불을 남기세요','11:36'],
]);
day(110,[
 [g+throne(78,1)+p(78,'K','',.8)+crowd(14,4,.55,12)+say(62,20),'짐을 덜어 달라 해요','12:4'],
 [g+p(20,'e','r',.8)+p(34,'e','',.8)+xm(48,22,.9)+p(62,'K')+p(84,'y','l',.8),'젊은이 말을 들어요','12:8'],
 [g+plot(14,22,34,22,2)+plot(60,30,18,14,1)+tear1(54)+txt(31,18,'10',8)+txt(69,26,'유다',7),'나라가 갈라졌어요','12:20'],
 [g+calf(30,1)+calf(70,1)+txt(30,20,'벧엘',7)+txt(70,20,'단',7),'금송아지 둘을 세워요','12:29'],
 [g+altar(56,54,1,1)+p(28,'K','r')+p(84,'m','u',.9)+txt(42,18,'!',10),'편 손이 말랐어요','13:4'],
 [g+p(26,'e','r')+table(50,.9)+bread(50,36,.7)+p(76,'m'),'속아서 먹었어요','13:19'],
 [g+lion(30,1)+A('donkey',56,.9)+lie(80,'m',.55,49),'사자와 나귀가 서요','13:24'],
 [g+house(74,1)+p(74,'e','',.5)+p(34,'w','c')+tear(28,30),'왕비가 찾아갔어요','14:4–6'],
]);
day(111,[
 [g+lamp(36,1.1)+city(74,.8),'등불을 남겨 두셨어요','15:4'],
 [g+p(26,'K','r')+idol(56,.9)+fire(70,48,1)+smoke(70,30),'우상을 불살랐어요','15:13'],
 [g+p(20,'K','g')+coin(44,38,4)+arr(54,34,68,34)+p(84,'K','',.8,{fill:'#fff'}),'은금을 보냈어요','15:18'],
 [g+p(30,'s','s')+house(72,1)+xm(72,26,1.2),'한 집이 끊어졌어요','15:29'],
 [g+table(40,1)+cup(40,34,.9)+tilt(20,'K',20)+p(76,'s','S'),'취했을 때 당했어요','16:9–10'],
 [g+house(50,1.4)+fire(38,40,1)+fire(60,36,1.1)+smoke(50,16),'궁에 불을 질렀어요','16:18'],
 [mt(60,70,24)+mv(0,-22,city(60,.7))+g+p(16,'K','r',.8),'사마리아를 세웠어요','16:24'],
 [g+p(24,'K')+p(42,'w')+idol(74,1)+altar(90,54,.5),'바알을 섬겼어요','16:31'],
]);
day(112,[
 [river(54)+bird(40,18,1.1)+bird(62,24,1)+bread(48,26,.6)+p(80,'e','u',.8),'까마귀가 먹였어요','17:6'],
 [g+p(24,'w','g')+jar(46,46,1.1)+sack(62,48,.9)+p(84,'k'),'가루가 안 떨어져요','17:16'],
 [g+idol(74,.9)+altar(50,54,.8)+bros(10,3,.55,11)+txt(80,18,'…',9),'아무 소리도 없어요','18:26'],
 [g+altar(60,54,1.1)+fire(60,30,1.3)+ln('M60 4 V20',2)+p(24,'e','u'),'불이 내렸어요','18:38'],
 [river(48)+cloud(76,18,.5)+mt(24,44,22)+mv(0,-20,p(24,'k','g',.6)),'손만 한 구름이에요','18:44'],
 [g+bush(50,54,1.3)+tilt(30,'e',35,'d')+tear(26,34),'로뎀 나무 아래예요','19:4'],
 [g+tree(20,54,1)+lie(46,'e',.7,48)+p(84,'a','l',.85)+bread(66,46,.8),'일어나 먹으라 해요','19:5'],
 [cave1()+p(40,'e','c',.7)+rays(90,6)+say(72,26,.7),'세미한 소리가 있어요','19:12'],
]);
day(113,[
 [g+tent(76,54,1)+p(76,'K','',.5)+cup(60,38,.8)+p(26,'s','s'),'아람이 에워쌌어요','20:12'],
 [mt(30,50,34)+g+rays(88,8)+say(66,22),'산만의 신이 아니에요','20:28'],
 [g+chariot(50,50,.9)+p(22,'K','r')+p(78,'K','l',.8),'벤하닷을 놓아줘요','20:34'],
 [g+vine(20,1)+vine(36,1)+p(62,'m','c')+p(86,'K','l'),'포도원을 안 팔아요','21:3'],
 [g+bed(34,1.2)+lie(36,'K',.65,42)+p(76,'w','r'),'이세벨이 나섰어요','21:7'],
 [g+p(20,'e','g',1)+arr(36,32,54,32)+p(72,'K','c')+vine(88,.7),'엘리야가 찾아왔어요','21:20'],
 [g+bros(12,4,.55,12)+throne(84,.8)+p(64,'m','u',.8)+xm(50,16,.8),'미가야만 다르게 말해요','22:17'],
 [g+chariot(64,50,1)+p(64,'K','',.5)+arr(18,20,54,32),'화살이 맞았어요','22:34'],
]);
day(114,[
 [g+bed(40,1.3)+lie(42,'K',.65,42)+house(84,.8),'왕이 병들었어요','1:2'],
 [mt(34,50,34)+g+p(34,'e','',.5)+p(78,'s','s',.7)+p(90,'s','',.7)+fire(66,48,1),'불이 내려왔어요','1:10'],
 [mt(24,40,30)+g+p(24,'e','',.5)+tilt(66,'s',50,'c',.85),'셋째는 무릎 꿇어요','1:13'],
 [g+p(30,'e','g')+p(56,'m')+arr(70,34,92,34),'떠나지 않겠어요','2:2'],
 [g+p(40,'e','r',.8)+coat(58,40,.6)+p(24,'m','',.75)+split1(),'물이 갈라졌어요','2:8'],
 [g+chariot(64,22,.8)+fire(48,24,.8)+fire(82,24,.8)+mv(0,-34,p(64,'e','u',.38))+p(24,'m','u'),'하늘로 올라갔어요','2:11'],
 [g+coat(60,42,.9)+p(34,'m','r'),'겉옷을 주웠어요','2:13'],
 [river(50)+p(28,'m','r',.8)+bowl(48,28,.8)+dots(6,52,30,14,10,.8),'소금으로 고쳤어요','2:21'],
]);
day(115,[
 [g+p(18,'K','',.75)+p(34,'K','',.75)+p(50,'K','',.75)+sun(82,14,1)+jar(76,48,.8),'물이 떨어졌어요','3:9'],
 [mt(16,34,36)+mt(84,34,36)+river(44),'골짜기에 물이 차요','3:20'],
 [g+p(20,'w','r')+jar(40,44,1)+jar(54,44,1)+jar(68,44,1)+p(88,'k'),'그릇마다 기름이 차요','4:5–6'],
 [g+bed(40,1.2)+lie(42,'k',.55,42)+p(80,'w','c')+tear(74,28),'아이가 죽었어요','4:20'],
 [g+p(24,'e')+p(50,'k','u',.75)+p(72,'w','l')+heart(62,14,.8),'아이가 살아났어요','4:35–36'],
 [g+bask(30,46,1.1)+bread(30,36,.8)+crowd(50,5,.5,10),'100명이 먹고 남아요','4:44'],
 [river(42)+p(50,'m','u',.6)+txt(76,24,'7번',9),'일곱 번 씻었어요','5:14'],
 [g+p(30,'m','c')+dots(8,24,28,12,18,.8)+coin(54,46,3)+p(82,'e','l'),'게하시가 병들었어요','5:27'],
]);
day(116,[
 [river(50)+axe1(50,34)+p(22,'e','r',.8),'도끼가 떠올랐어요','6:6'],
 [night+city(50,1)+horse(16,42,.7)+horse(84,42,.7),'도단이 에워싸였어요','6:14'],
 [mt(50,90,36)+fire(26,36,.8)+fire(50,20,.8)+fire(74,36,.8)+g+p(50,'y','u',.6),'불말이 가득해요','6:17'],
 [g+table(50,1.2)+bread(42,36,.7)+cup(58,34,.7)+p(18,'s','',.8)+p(84,'s','',.8),'먹여서 돌려보내요','6:23'],
 [g+city(30,1)+p(62,'w','c')+bowl(80,46,1)+xm(80,30,.8),'성안이 굶주렸어요','6:25'],
 [g+tent(24,54,.9)+bros(48,4,.6,12)+coin(34,48,3),'진영이 비었어요','7:5'],
 [g+gate(26,1)+sack(48,46,1)+sack(62,46,1)+crowd(74,2,.55,12),'값이 뚝 떨어졌어요','7:16'],
 [g+p(30,'e','c')+tear(24,28)+p(70,'m'),'엘리사가 울었어요','8:11'],
]);
day(117,[
 [g+house(50,1.5)+p(42,'y','r',.5)+p(58,'m','',.55),'골방에서 기름 부어요','9:6'],
 [g+coat(34,48,.8)+coat(50,48,.8)+p(42,'K','u',.75)+horn(74,22,.9),'옷을 깔았어요','9:13'],
 [g+horse(66,42,.9)+chariot(36,48,.9)+ln('M6 30 H18 M4 38 H16 M8 46 H18',1.2),'미치게 몰아요','9:20'],
 [g+chariot(74,50,.9)+p(74,'K','',.45)+arr(26,28,62,30)+p(16,'m','g',.85),'요람이 쓰러졌어요','9:24'],
 [g+tower(50,1.4)+p(50,'w','',.4)+chariot(18,50,.7),'창에서 내다보아요','9:30'],
 [g+chariot(50,50,1.1)+p(30,'m','r',.75)+p(68,'m','l',.75)+heart(50,12,.7),'손을 잡았어요','10:15'],
 [g+idol(50,1)+xm(50,34,1.6)+ruin(82,.7)+p(18,'m','r',.8),'바알 신당을 헐었어요','10:27'],
 [g+calf(66,1.1)+p(28,'K'),'송아지는 남겼어요','10:29'],
]);
day(118,[
 [g+throne(26,1)+p(26,'w','',.8)+crown(26,10,.7)+p(66,'k','c',.5)+p(78,'k','c',.5)+tear(66,30),'아달랴가 멸절했어요','11:1'],
 [g+temple(50,1.3)+p(44,'w','',.45)+baby(56,46,.7),'아기를 숨겼어요','11:2–3'],
 [g+p(24,'p','r')+p(50,'k','',.7)+crown(50,20,.7)+scroll(68,30,.8)+horn(86,20,.7),'왕관과 율법책이에요','11:12'],
 [g+idol(40,.9)+hammer(58,24,.9)+burst(44,28,.6)+crowd(72,2,.55,12),'바알의 신당을 헐어요','11:18'],
 [g+chest1(40)+coin(40,18,2)+p(74,'p','l'),'궤에 은을 모아요','12:9'],
 [g+bed(30,1.1)+lie(32,'e',.6,43)+p(70,'K','c')+tear(64,28),'왕이 울었어요','13:14'],
 [g+house(24,1.3)+arr(40,30,72,20)+arr(40,34,74,32),'동쪽으로 쏘았어요','13:17'],
 [g+cave(30,1)+bone(30,48,.9)+p(68,'m','u')+txt(68,12,'!',11),'죽은 이가 일어나요','13:21'],
]);
day(119,[
 [g+p(26,'K','s')+say(46,20)+p(78,'K','',.85),'싸움을 걸었어요','14:8'],
 [g+thorn(28,1)+tree(66,54,1.7)+txt(28,24,'?',9),'가시나무 이야기예요','14:9'],
 [g+ruin(50,1.4)+p(18,'K','c',.8),'성벽이 헐렸어요','14:13'],
 [g+rays(86,8)+tear(44,26)+p(36,'m','c')+p(52,'w','c'),'고난을 보셨어요','14:26'],
 [g+map(14,16,50,36)+arr(40,36,40,22)+p(84,'K','r',.85),'땅을 되찾았어요','14:25'],
 [g+house(74,1)+p(74,'K','',.5)+p(26,'y')+crown(40,14,.6),'왕이 따로 살았어요','15:5'],
 [g+p(16,'K','',.7)+arr(26,34,34,34)+p(44,'K','',.7)+arr(54,34,62,34)+p(72,'K','',.7)+xm(16,18,.7)+xm(44,18,.7),'왕이 또 바뀌어요','15:10–14'],
 [g+bros(14,4,.6,13)+rope(12,38,64,38)+p(84,'s','s'),'앗수르로 끌려가요','15:29'],
]);
day(120,[
 [g+city(50,1)+p(14,'s','s',.75)+p(88,'s','S',.75),'두 나라가 에워싸요','16:5'],
 [g+tilt(34,'K',30,'c')+coin(52,46,3)+p(78,'K','',1.05),'앗수르에 매달려요','16:7–8'],
 [g+altar(30,54,1)+p(56,'K','r')+scroll(78,28,.9),'제단을 그려 보내요','16:10'],
 [g+rays(12,8)+p(40,'e','r')+say(56,18)+crowd(68,3,.5,11),'돌이키라 하셨어요','17:13'],
 [g+crowd(30,3,.6,13)+calf(74,1)+txt(44,14,'…',9),'듣지 않았어요','17:14–16'],
 [g+city(30,1.1)+xm(30,20,1)+p(62,'s','s',.8)+p(78,'s','',.8)+p(92,'s','',.7),'3년을 에워쌌어요','17:5'],
 [g+crowd(12,5,.55,12)+rope(12,40,64,40)+arr(74,34,94,34),'사로잡혀 갔어요','17:6'],
 [g+idol(24,.7)+idol(40,.7)+p(62,'m','c')+altar(84,54,.7),'우상도 함께 섬겨요','17:33'],
]);
day(121,[
 [g+pole(28,.8)+hammer(46,26,1)+burst(30,26,.5)+p(72,'K','u'),'놋뱀까지 부수었어요','18:4'],
 [g+city(24,1)+arr(48,30,62,30)+coin(48,42,3)+p(82,'s'),'금을 벗겨 주었어요','18:16'],
 [g+wall6(20)+p(58,'s','u')+say(76,18)+p(80,'s','',.7),'랍사게가 외쳤어요','18:28'],
 [g+tilt(26,'K',30,'c')+scroll(52,46,1.1)+rays(84,8)+temple(78,.8),'편지를 펴 놓았어요','19:14'],
 [night+rays(50,8)+Atent(20)+Atent(78)+lie(48,'s',.6,48),'앗수르 군사가 죽었어요','19:35'],
 [g+bed(28,1.2)+lie(30,'K',.6,43)+tear(48,30)+p(76,'e','l'),'왕이 울며 기도해요','20:2–3'],
 [g+sun(76,14,.9)+ln('M14 54 h14 v-8 h12 v-8 h12 v-8 h12 V54')+arr(62,20,34,32),'그림자가 물러가요','20:11'],
 [g+chest2(26)+coin(18,24,4)+p(58,'K','l')+p(82,'m','c',.75),'보물을 다 보였어요','20:13'],
]);
day(122,[
 [g+altar(22,54,1)+idol(48,1)+p(76,'K','u'),'산당을 다시 세워요','21:3'],
 [g+temple(36,1.3)+idol(36,.7)+xm(74,28,1.3),'성전에 목상을 두어요','21:7'],
 [g+throne(50,1.2)+p(50,'k','',.55)+crown(50,22,.7)+txt(80,26,'8살',10),'8살 왕이에요','22:1'],
 [g+temple(24,1)+p(56,'p','r')+scroll(76,30,1.1),'책을 발견했어요','22:8'],
 [g+p(34,'K','u')+rag6(72),'왕이 옷을 찢어요','22:11'],
 [g+bros(12,3,.6,13)+p(74,'w','u')+say(56,16),'훌다에게 물어요','22:14'],
 [g+fire(30,54,1.8)+idol(30,.7)+smoke(30,26)+p(70,'K','g'),'우상을 불살라요','23:6'],
 [g+table(50,1.2)+cup(50,34,.8)+crowd(12,2,.6,13)+crowd(76,2,.6,13),'유월절을 지켜요','23:21'],
]);
day(123,[
 [g+city(26,1)+arr(50,34,66,34)+p(80,'K','c',.8)+p(92,'w','',.6),'왕이 항복해요','24:12'],
 [g+bros(12,5,.55,12)+rope(12,40,66,40)+p(84,'s','s'),'만 명이 끌려가요','24:14'],
 [g+city(50,1.1)+bowl(50,20,1.1)+xm(50,20,1),'양식이 떨어져요','25:3'],
 [g+temple(50,1.3)+fire(30,34,1.3)+fire(50,24,1.4)+fire(70,34,1.3),'성전이 불타요','25:9'],
 [g+pillar2(26,.9,1)+pillar2(46,.9,-1)+hammer(68,24,1.1)+p(86,'s','',.8),'놋 기둥을 깨뜨려요','25:13'],
 [g+p(20,'e','',.7)+p(34,'w','',.7)+vine(60,1.1)+vine(80,1.1),'가난한 이가 남아요','25:12'],
 [g+bars(8,16,30,38)+p(56,'e')+arr(70,34,90,34),'옥에서 나왔어요','25:27'],
 [g+table(50,1.4)+p(20,'K')+p(80,'e','l')+cup(50,32,.8),'왕과 함께 먹어요','25:29'],
]);
day(124,[
 [g+tree(64,54,1.8)+txt(20,26,'아담',9)+arr(20,30,20,46),'아담에서 시작해요','1:1'],
 [g+ark1()+rain(0,0),'노아의 아들들이에요','1:4'],
 [ln('M50 8 V24')+ln('M50 24 L22 50 M50 24 L78 50')+map(8,34,36,20)+map(56,34,36,20)+tear1(50),'땅이 나뉘었어요','1:19'],
 [g+stars(8,0)+p(34,'e','r')+p(60,'y')+p(76,'k'),'아브라함과 이삭이에요','1:34'],
 [g+bros(12,7,.52,12.5),'이새의 아들들이에요','2:13–15'],
 [g+p(18,'e','g')+p(50,'w')+heart(66,20,.7)+p(80,'m','',.85),'딸로 집을 이어요','2:35'],
 [g+throne(50,1.2)+p(50,'K','',.75)+bros(12,2,.5,11)+bros(78,2,.5,11),'다윗의 집이에요','3:1'],
 [g+p(20,'K','c',.7)+rope(30,36,46,36)+arr(50,34,64,34)+baby(78,46,1.1),'사로잡혀도 이어져요','3:17–19'],
]);
day(125,[
 [g+p(24,'w','d')+baby(48,46,1.1)+tear(16,30)+p(78,'m','',.7),'수고로이 낳았어요','4:9'],
 [g+tilt(40,'m',30,'u')+rays(80,8)+say(62,18),'야베스가 기도해요','4:10'],
 [g+jar(22,46,1.1)+jar(40,47,.9)+p(64,'m','g')+crown(86,18,.8),'토기장이가 있어요','4:23'],
 [g+sun(20,14,.7)+flock(26,3,.7)+p(82,'m','S'),'목장을 찾았어요','4:39–40'],
 [g+p(20,'m','c',.95)+arr(36,30,58,30)+crown(47,20,.7)+p(74,'y')+xm(20,10,.7),'장자 자리를 잃었어요','5:1'],
 [g+bros(12,3,.6,13)+shield(54,32,1)+sword(66,30,1)+p(84,'s','l',.8),'하갈 사람과 싸워요','5:19'],
 [g+crowd(16,4,.6,13)+rays(84,8)+say(68,18),'싸우다 부르짖어요','5:20'],
 [g+bros(12,4,.55,12)+rope(12,40,54,40)+arr(62,34,80,34)+p(90,'s','',.75),'앗수르로 끌려가요','5:26'],
]);
day(126,[
 [g+p(18,'p','',.8)+p(38,'p','',.7)+p(56,'p','',.6)+p(72,'p','',.5)+arr(80,36,94,36),'제사장의 줄이에요','6:3–4'],
 [g+temple(34,1.2)+p(74,'p','l'),'성전에서 일했어요','6:10'],
 [g+arkc(26,54,1.1)+p(62,'K','l')+p(82,'m','',.75),'찬송을 맡겼어요','6:31'],
 [g+tab(28,.9)+p(68,'m','u',.8)+note(84,22)+note(56,18),'회막 앞에서 노래해요','6:32'],
 [g+p(26,'e','',.8)+arr(38,34,50,34)+p(62,'m','u')+note(80,20),'사무엘의 손자예요','6:33'],
 [g+balt(28,1.1)+p(60,'p','l')+rays(86,8),'아론은 제단을 맡아요','6:49'],
 [map(10,12,80,40)+dots(12,16,18,68,28,2.2),'흩어져 살아요','6:54'],
 [g+city(28,.9)+arr(48,30,58,30)+p(74,'p','l')+A('sheep',90,.5),'성읍을 내주었어요','6:64'],
]);
day(127,[
 [g+p(30,'e','c')+tear(24,28)+p(54,'m','r',.8)+p(72,'m','',.8),'에브라임이 슬퍼해요','7:22'],
 [g+p(26,'e','r')+p(48,'w')+baby(72,46,1.1),'브리아를 낳았어요','7:23'],
 [g+p(30,'w','r')+city(70,1)+hammer(48,22,.9),'딸이 성을 세웠어요','7:24'],
 [g+p(20,'e','',.8)+arr(30,34,40,34)+p(50,'K')+arr(62,34,72,34)+p(84,'y','',.8),'사울의 집이에요','8:33'],
 [g+crowd(10,4,.55,12)+arr(56,34,66,34)+city(82,.75),'집으로 돌아와요','9:2–3'],
 [g+gate(50,1.4)+p(22,'m','s',.8)+p(80,'m','S',.8),'문을 지켜요','9:23'],
 [g+sun(80,14,.8)+gate(40,1.3)+p(68,'m','l')+ring(58,24,1),'아침마다 문을 열어요','9:27'],
 [night+moon(84,14)+p(36,'m','u')+p(56,'m','',.8)+note(18,22)+note(70,24),'밤낮으로 노래해요','9:33'],
]);
day(128,[
 [mt(50,70,42)+g+sword(50,42,1,90)+crown(28,50,.9)+bow1(78,26),'길보아에서 죽어요','10:4, 6'],
 [night+bros(12,3,.6,13)+arr(50,34,62,34)+tree(80,54,1.3),'용사들이 장사해요','10:12'],
 [g+p(24,'p','r')+horn(42,24,.9)+p(60,'K')+bros(78,2,.55,12),'다윗이 왕이 돼요','11:3'],
 [g+well(24,54,1)+bros(48,3,.65,14)+jar(92,48,.7),'우물물을 길어요','11:18'],
 [g+p(30,'K','g')+jar(52,28,.8)+ln('M58 32 q4 8 2 18')+bros(76,2,.6,13),'물을 부어 드려요','11:18–19'],
 [g+bow1(24,28)+p(46,'m')+arr(58,34,70,34)+p(84,'K','l',.8),'사울의 친족도 와요','12:2'],
 [g+sun(20,14,.7)+p(38,'e','u')+bub(70,22,1,txt(0,4,'때',9))+p(76,'m','',.6),'때를 아는 사람들이에요','12:32'],
 [g+table(50,1.4)+crowd(10,2,.6,13)+crowd(78,2,.6,13)+bread(50,30,1),'사흘을 함께 먹어요','12:39'],
]);
day(129,[
 [g+wag(50,1.3)+arkc(50,44,.7)+A('cow',80,.8)+p(14,'m','u',.7),'새 수레에 실어요','13:7'],
 [g+mv(0,-2,A('cow',26,1))+mv(0,0,arkc(58,44,.9))+p(80,'m','G')+burst(50,18,.5),'웃사가 손을 대요','13:9'],
 [g+house(60,1.5)+arkc(20,54,.9)+rays(84,8),'석 달을 머물러요','13:14'],
 [g+p(26,'K','u')+rays(80,8)+say(56,18)+txt(46,16,'?',10),'먼저 여쭈어요','14:10'],
 [g+fire(50,54,1.6)+idol(50,.6)+p(20,'K','g'),'우상을 불살라요','14:12'],
 [g+arkc(50,36,1)+p(24,'p','u',.8)+p(76,'p','u',.8),'어깨에 메었어요','15:15'],
 [g+p(20,'m','u',.8)+p(42,'m','u',.8)+note(60,20)+tamb(76,34)+note(88,22),'노래하며 올라와요','15:28'],
 [g+tent(24,54,1.4)+crowd(52,4,.6,12)+bread(74,20,1)+bread(86,24,1),'떡을 나누어 주어요','16:3'],
]);
day(130,[
 [g+house(19,1.1)+p(48,'K','g')+tent(82,54,.8)+arkc(82,54,.45),'궁에서 궤를 생각해요','17:1'],
 [night+p(28,'e','c')+rays(78,8)+say(58,20),'밤에 말씀이 와요','17:3'],
 [g+rays(82,8)+tilt(40,'K',30,'c'),'여호와 앞에 앉아요','17:16'],
 [g+shield(20,32,1.2)+coin(36,48,4)+p(66,'K','u')+rays(88,8),'은금을 드렸어요','18:11'],
 [g+p(24,'K','r')+scroll(48,26,1)+p(76,'m','c')+xm(76,12,.7),'요압이 말렸어요','21:3'],
 [g+p(50,'a','s')+sword(80,24,1)+city(18,.7),'천사가 섰어요','21:15–16'],
 [g+wheat(18,54,1)+altar(46,54,1.1)+fire(46,34,1.4)+p(82,'K','u'),'하늘 불이 내려요','21:26'],
 [g+logs(28,48)+stone(60,54,1.2)+stone(72,54,1)+p(86,'K','l'),'성전 재료를 모아요','22:2–4'],
]);
day(131,[
 [g+p(26,'e','r')+crown(26,10,.7)+arr(42,26,54,26)+p(74,'K','',.85),'솔로몬을 세워요','23:1'],
 [g+bros(8,8,.5,11.5)+txt(50,18,'38,000명',10),'레위 사람을 세어요','23:3'],
 [g+sun(20,14,.8)+p(44,'m','u')+p(66,'m','u',.8)+note(86,24),'아침저녁 찬송해요','23:30'],
 [g+lot(28,30)+lot(42,26)+lot(56,31)+p(80,'p','l'),'제비를 뽑아요','24:5'],
 [g+tamb(20,32)+horn(38,28,1)+p(58,'m','u')+p(80,'m','u',.8)+note(70,16),'악기로 노래해요','25:1'],
 [g+p(24,'e','g')+p(50,'y','r')+p(74,'k','u')+note(88,22),'배우는 이도 함께해요','25:8'],
 [g+house(20,1)+p(42,'e','',.7)+bros(56,4,.5,11)+heart(42,16,.7),'오벧에돔의 아들들이에요','26:4–5'],
 [g+gate(30,1.3)+p(56,'m','s')+chest2(82),'문과 곳간을 지켜요','26:12, 20'],
]);
day(132,[
 [g+p(20,'s','',.75)+p(40,'s','',.75)+p(60,'s','',.75)+txt(86,22,'12달',9),'달마다 맡아 섬겨요','27:1'],
 [g+p(34,'K','g')+p(62,'e','l')+heart(48,14,.8),'왕의 벗이 있어요','27:33'],
 [g+p(28,'e','r')+crown(28,10,.7)+scroll(50,28,1.2)+p(74,'K','l',.85),'설계도를 넘겨요','28:11'],
 [g+rays(20,8)+say(38,20)+p(60,'e','u')+scroll(82,32,1),'손으로 알려 주셨어요','28:19'],
 [g+p(24,'K','g')+coin(44,48,6)+crown(58,34,.8),'먼저 내놓아요','29:3–4'],
 [g+crowd(10,4,.6,13)+heart(34,12,.8)+sack(68,54,1)+sack(84,54,1.1),'기쁘게 드려요','29:9'],
 [g+p(30,'e','u')+rays(76,8)+say(54,20),'다윗이 기도해요','29:10'],
 [g+tilt(20,'m',45,'c',.7)+tilt(44,'w',45,'c',.7)+tilt(68,'m',45,'c',.7)+rays(88,8),'모두 머리를 숙여요','29:20'],
]);
day(133,[
 [g+tab(68,1)+balt(24,1)+p(42,'K','',.7),'회막에서 번제를 드려요','1:3–6'],
 [night+bed(26,1.1)+lie(28,'K',.6,43)+rays(78,8)+say(56,20),'밤에 물으셨어요','1:7'],
 [g+p(20,'K','r')+scroll(42,28,.9)+arr(54,28,66,28)+p(82,'K','',.8),'두로에 편지해요','2:3'],
 [river(48)+logs(40,40)+arr(68,36,90,36),'뗏목으로 보내요','2:16'],
 [g+p(22,'m','r')+hammer(42,26,1)+basin(62,1.1)+eph1(84),'솜씨꾼을 보내 줘요','2:13–14'],
 [mt(50,90,24)+mv(0,-22,temple(50,.9)),'모리아 산에 지어요','3:1'],
 [g+chb(30)+chb(70),'두 그룹을 만들어요','3:10'],
 [g+sea1(50),'놋 바다를 만들어요','4:2, 4'],
]);
day(134,[
 [g+arkc(44,36,1)+p(20,'p','u',.8)+p(68,'p','u',.8)+temple(90,.5),'궤를 메어 올려요','5:4–5'],
 [g+chb(50)+arkc(50,54,.6)+tabl(84,28,1),'궤 안에 돌판이 있어요','5:10'],
 [g+trump(24,24,1)+p(48,'m','u')+p(68,'m','u',.8)+note(86,20),'한 소리로 찬송해요','5:13'],
 [g+temple(50,1.3)+cloud(26,24,1.1)+cloud(50,16,1.2)+cloud(74,24,1.1),'구름이 가득해요','5:13–14'],
 [g+brick(40,54,3)+mv(0,-5,tilt(52,'K',18,'u',.8))+rays(84,8),'무릎 꿇고 기도해요','6:13'],
 [g+temple(80,.9)+p(24,'m','r')+A('camel',50,.8),'먼 나라 사람도 와요','6:32'],
 [g+altar(50,54,1.2)+fire(50,32,1.8)+rays(84,6)+p(16,'K','u',.7),'하늘에서 불이 내려요','7:1'],
 [night+p(30,'K','c')+rays(76,8)+say(56,20),'밤에 대답하셨어요','7:12'],
]);
day(135,[
 [g+temple(28,1.1)+house(74,1.6),'20년 동안 지어요','8:1'],
 [g+p(20,'w','',.85)+crown(20,14,.6)+arr(34,34,48,34)+house(74,1.5),'궁을 옮겼어요','8:11'],
 [g+sun(16,14,.8)+altar(44,54,1.2)+fire(44,33,1)+p(76,'p','l'),'날마다 제사를 드려요','8:13'],
 [river(48)+ship(50)+coin(44,36,3),'배가 금을 실어 와요','8:18'],
 [g+p(18,'w','r')+crown(18,14,.6)+A('camel',46,.9)+A('camel',76,.9),'스바 여왕이 와요','9:1'],
 [g+throne(76,1.2)+p(76,'K','',.75)+p(28,'w','u')+txt(48,18,'?',11),'모두 대답했어요','9:2'],
 [g+throne(50,1.7)+lion(18,.8)+lion(80,.8),'상아 보좌예요','9:17–18'],
 [g+coin(12,48,8)+cup(60,48,1.2)+cup(76,48,1.2)+crown(44,24,1.2),'은은 흔했어요','9:20'],
]);
day(136,[
 [g+p(22,'K','c')+bros(50,2,.65,14)+p(84,'e','l',.7)+xm(84,14,.7),'노인의 말을 버려요','10:8'],
 [map(12,12,76,42)+tear1(50)+crown(28,30,.8)+crown(72,30,.8),'나라가 갈라졌어요','10:16'],
 [g+bros(8,3,.6,13)+rays(66,5)+say(50,20)+arr(74,34,92,34),'집으로 돌아가요','11:4'],
 [g+p(18,'p','r',.8)+p(36,'p','',.7)+p(52,'w','',.7)+arr(62,34,72,34)+city(86,.6),'레위 사람이 와요','11:14'],
 [g+chariot(26,47,.8)+p(56,'s','s')+p(74,'s','s',.7)+p(90,'s','',.7),'시삭이 쳐들어와요','12:2'],
 [g+shield(26,28,1.8)+arr(42,28,56,28)+shield(72,28,1.8)+txt(26,50,'금',9)+txt(72,50,'놋',9),'놋 방패로 바꿔요','12:9–10'],
 [g+p(16,'s','r',.7)+bros(40,2,.6,14)+p(86,'s','l',.7)+trump(48,14,.9),'앞뒤로 에워싸여요','13:13'],
 [g+crowd(10,3,.6,13)+trump(56,22,1)+rays(84,8),'여호와께 부르짖어요','13:14'],
]);
day(137,[
 [g+idol(28,1)+hammer(48,22,1.1)+burst(30,30,.6)+p(76,'K','u'),'우상을 찍어요','14:3'],
 [g+city(30,1)+tower(66,.9)+p(88,'m','l',.7),'성읍을 세워요','14:7'],
 [g+p(20,'K','u',.7)+bros(44,4,.55,11)+chariot(90,50,.45),'대군 앞에 섰어요','14:9'],
 [g+bros(8,4,.55,12)+arr(54,34,74,34)+p(86,'K','u',.75),'구스가 도망해요','14:12'],
 [g+p(26,'e','r')+rays(14,4)+say(44,18)+p(72,'K','l'),'아사랴가 말해요','15:1–2'],
 [g+crowd(8,5,.6,13)+trump(82,22,.9)+note(70,16),'크게 맹세해요','15:14'],
 [g+temple(24,.9)+coin(46,40,4)+arr(66,34,78,34)+p(90,'K','',.7),'성전 은금을 보내요','16:2'],
 [g+bars(56,14,34,40)+p(73,'e','c',.75)+p(26,'K','r')+barl(56,14,34,40),'선견자를 가두어요','16:10'],
]);
day(138,[
 [g+p(18,'m','r')+scroll(38,28,1)+crowd(58,3,.6,14),'율법책을 가르쳐요','17:9'],
 [g+p(24,'K','r')+p(48,'K','l')+chariot(80,48,.7),'아합과 손을 잡아요','18:3'],
 [g+p(30,'K','u')+bow1(66,26)+p(86,'s','l',.8)+txt(30,12,'!',10),'여호사밧이 외쳐요','18:31'],
 [g+p(24,'K','g')+G(53,34,.5,scale(0,0))+p(82,'m','',.8),'재판관을 세워요','19:5–6'],
 [g+crowd(8,5,.55,11)+p(74,'K','u')+rays(90,6),'다 함께 금식해요','20:3–4'],
 [g+p(18,'m','u',.8)+p(36,'m','u',.8)+note(50,18)+p(68,'s','s',.75)+p(84,'s','s',.75),'찬송이 앞장서요','20:21'],
 [g+sack(24,54,1)+coin(46,50,4)+crowd(72,2,.65,14),'빼앗을 물건이 많아요','20:25'],
 [g+p(30,'K','r')+sword(50,30,1)+p(74,'y','c')+xm(74,14,.7),'여호람은 아우를 죽여요','21:4'],
]);
day(139,[
 [night+p(28,'w','d')+baby(48,42,1)+arr(58,36,70,36)+temple(84,.7),'아기를 숨겨요','22:11'],
 [g+p(26,'p','r')+crown(50,16,.9)+p(50,'k','',.65)+scroll(74,30,.9),'왕관과 율법책이에요','23:11'],
 [g+chest1(38)+crowd(64,3,.6,13)+coin(32,14,2),'기쁘게 돈을 넣어요','24:10'],
 [g+p(18,'m','r')+hammer(36,26,1)+temple(70,1.1),'성전을 고쳐요','24:12–13'],
 [g+bed(30,1.2)+lie(32,'e',.6,43)+p(72,'K','c')+tear(66,28),'여호야다가 죽어요','24:15'],
 [g+p(34,'p','u')+stone(58,24,.9)+stone(68,34,.8)+stone(60,54,.8)+bros(82,2,.55,11),'스가랴가 돌에 맞아요','24:20–21'],
 [g+bros(10,3,.6,13)+arr(50,34,66,34)+sack(82,54,1.1),'군사를 돌려보내요','25:10'],
 [g+idol(28,1)+idol(48,.8)+tilt(76,'K',-35,'c'),'에돔 신에게 절해요','25:14'],
]);
day(140,[
 [g+p(24,'y')+crown(24,16,.7)+tower(58,1)+tower(84,.7),'망대를 세워요','26:9'],
 [g+well(20,54,1)+A('cow',46,.8)+vine(70,.9)+p(91,'m','',.6),'농사를 좋아해요','26:10'],
 [g+ialt(28,1.2)+p(56,'K','l')+censer(44,28,1)+p(84,'p','G',.8),'분향하려 해요','26:16–18'],
 [g+house(24,1.4)+p(60,'K','c')+dots(5,55,17,10,6,.9)+p(88,'p','G',.7),'이마에 나병이 생겨요','26:19'],
 [g+gate(28,1.4)+brick(48,54,5)+p(88,'K','l'),'요담이 문을 지어요','27:3'],
 [g+crowd(8,5,.55,11)+rope(8,40,54,40)+p(76,'s','s',.8),'포로로 끌려가요','28:8'],
 [g+p(24,'e','u')+say(44,16)+p(66,'s','',.8)+p(82,'s','',.7),'돌려보내라 해요','28:9–11'],
 [g+A('donkey',30,1)+mv(0,-14,p(28,'k','',.5))+p(58,'m','g')+coat(80,34,.8),'옷 입혀 보내요','28:15'],
]);
day(141,[
 [g+temple(32,1.3)+rays(60,5)+p(76,'K','l'),'성전 문을 열어요','29:3'],
 [g+temple(20,.9)+p(50,'p','r')+sack(70,54,1)+idol(86,.7),'더러운 것을 치워요','29:16'],
 [g+altar(28,54,1.1)+fire(28,35,1)+trump(58,22,.9)+p(80,'m','u'),'번제와 노래를 드려요','29:27'],
 [g+p(20,'y','r')+scroll(38,26,.9)+arr(50,32,64,32)+city(82,.8),'편지를 보내요','30:1, 10'],
 [g+bros(60,3,.6,13)+txt(74,16,'하하',9)+p(24,'y','c')+scroll(42,36,.8),'어떤 이는 비웃어요','30:10'],
 [g+table(50,1.4)+crowd(10,2,.6,13)+crowd(78,2,.6,13)+note(40,18)+note(62,18),'큰 기쁨이 있어요','30:26'],
 [g+idol(26,.9)+burst(28,28,.6)+hammer(46,22,1)+crowd(66,3,.6,12),'우상을 깨뜨려요','31:1'],
 [g+heap(28,6,1.3)+heap(64,6,1.1)+p(88,'p','l',.75),'예물이 더미가 돼요','31:6–7'],
]);
day(142,[
 [g+well(24,54,1)+stone(24,40,1.1)+p(52,'m','l')+p(76,'m','',.8),'물 근원을 막아요','32:3–4'],
 [g+brick(18,54,5)+wall6(74)+p(50,'K','r',.8),'성벽을 고쳐요','32:5'],
 [g+p(26,'K','u')+say(44,18)+crowd(60,3,.6,13),'담대하라고 해요','32:6–7'],
 [g+p(26,'K','u')+p(50,'e','u')+rays(84,8),'함께 부르짖어요','32:20'],
 [g+p(26,'K','',1)+coin(46,48,5)+shield(80,40,1.3)+txt(26,12,'!',9),'마음이 높아졌어요','32:25'],
 [g+p(26,'K','c')+rope(36,36,58,36)+p(72,'s','s')+arr(80,16,96,16),'사슬에 묶여 가요','33:11'],
 [g+bars(8,14,36,40)+tilt(26,'K',25,'c',.75)+barl(8,14,36,40)+rays(80,8)+say(60,20),'환난 중에 간구해요','33:12'],
 [g+city(19,.75)+idol(70,.8)+arr(76,32,92,22)+p(48,'K','r',.8),'우상을 내던져요','33:15'],
]);
day(143,[
 [g+p(34,'k','u',.75)+crown(34,20,.7)+rays(80,8),'어려서 하나님을 찾아요','34:3'],
 [g+temple(80,.9)+p(24,'K','r')+scroll(42,26,1)+crowd(52,2,.5,11),'말씀을 읽어 주어요','34:30'],
 [g+flock(12,4,.7)+altar(82,54,1)+fire(82,36,.8),'유월절을 지켜요','35:1, 7'],
 [g+chariot(48,46,.9)+p(18,'K','c')+bow1(82,24),'화살에 맞아요','35:23'],
 [g+p(18,'K','',.7)+p(40,'K','',.7)+p(62,'K','',.7)+p(84,'K','',.7)+xm(18,20,.6)+xm(40,20,.6)+xm(62,20,.6),'왕이 잇달아 바뀌어요','36:3–10'],
 [g+p(24,'e','u')+say(44,18)+crowd(60,3,.6,13)+txt(76,16,'하하',8),'보낸 이를 비웃어요','36:16'],
 [g+city(50,1.3)+fire(34,36,1.3)+fire(54,32,1.5)+fire(72,38,1.1),'성전이 불타요','36:19'],
 [g+p(24,'K','r')+scroll(46,26,1.2)+arr(60,34,72,34)+temple(86,.6),'올라가라 해요','36:23'],
]);
day(144,[
 [g+throne(26,1.2)+p(26,'K','',.75)+rays(60,6)+scroll(80,34,1.2),'고레스가 조서를 내려요','1:1'],
 [g+crowd(12,3,.6,13)+rays(84,8)+arr(50,34,68,34),'감동받아 일어나요','1:5'],
 [g+p(20,'w','r')+sack(40,54,.9)+coin(52,48,3)+A('donkey',82,.9),'이웃이 도와주어요','1:6'],
 [g+p(20,'K','g')+cup(42,40,1.4)+bowl(60,42,1.3)+basin(82,.9),'성전 그릇을 돌려줘요','1:7'],
 [g+crowd(8,6,.55,11)+A('camel',82,.8),'42,360명이 와요','2:64'],
 [g+note(20,22)+p(36,'m','u')+p(58,'w','u')+note(76,20)+A('donkey',84,.7),'노래하는 이도 와요','2:65'],
 [g+p(28,'m','c')+scroll(54,28,1.2)+txt(54,14,'?',10)+p(80,'m','',.8),'이름을 못 찾았어요','2:62'],
 [g+ruin(28,.7)+p(60,'m','g',.85)+coin(74,48,2)+sack(92,54,.8),'성전 터에 드려요','2:68'],
]);
day(145,[
 [g+altar(50,54,1.4)+fire(50,30,1)+p(16,'p','r',.8)+p(84,'m','l',.8),'제단부터 쌓아요','3:2–3'],
 [g+brick(28,54,5)+trump(60,18,.9)+p(76,'p','u',.8),'성전 기초를 놓아요','3:10'],
 [g+p(24,'e','c')+tear(18,28)+tear(30,28)+p(58,'y','u')+p(78,'y','u',.8),'울음과 함성이 섞여요','3:12'],
 [g+p(20,'m','r')+brick(40,54,4)+p(82,'m','G')+xm(56,28,1.1),'공사를 방해해요','4:4'],
 [g+brick(20,54,5)+hammer(56,48,1,80)+thorn(76,.8)+zz(60,20),'공사가 멈춰요','4:24'],
 [g+p(20,'e','u')+p(38,'e','u',.75)+say(56,18)+p(74,'m','g')+brick(84,54,1),'선지자들이 깨워요','5:1–2'],
 [g+chest2(28)+scroll(28,20,1)+p(64,'m','l')+txt(80,20,'!',11),'두루마리를 찾아요','6:2'],
 [g+temple(50,1.3)+crowd(8,2,.55,11)+crowd(82,2,.55,11)+note(12,20)+note(90,20),'성전을 다 지어요','6:15–16'],
]);
day(146,[
 [g+p(34,'e','r')+scroll(56,28,1.3)+lamp(82,.9),'율법을 연구해요','7:6, 10'],
 [g+throne(24,1.1)+p(24,'K','',.75)+scroll(48,28,1)+p(74,'e','l'),'왕이 조서를 주어요','7:11'],
 [g+p(20,'e','r')+coin(38,48,4)+sack(66,54,1)+sack(84,54,1.1),'은금을 실어 보내요','7:15'],
 [g+river(50)+Atent(24)+Atent(50)+p(80,'e','',.7),'강가에 모여요','8:15'],
 [g+p(20,'e','c')+txt(20,12,'?',10)+arr(36,34,52,34)+p(68,'m','',.8)+p(84,'m','',.8),'레위 사람을 불러와요','8:15–18'],
 [g+crowd(8,4,.55,12)+tilt(66,'e',30,'c')+rays(88,6),'금식하며 간구해요','8:21, 23'],
 [g+G(34,34,.6,scale(0,0))+coin(20,48,2)+p(72,'p','l'),'달아서 맡겨요','8:25'],
 [g+crowd(8,4,.55,12)+arr(56,34,68,34)+city(84,.7)+rays(30,2),'예루살렘에 닿아요','8:31–32'],
]);
day(147,[
 [g+bros(12,2,.7,15)+say(46,22)+p(72,'e','c'),'에스라가 소식을 들어요','9:1'],
 [g+p(28,'e','u')+rag6(70),'옷을 찢었어요','9:3'],
 [g+tilt(34,'e',20,'c',.8)+crowd(56,4,.5,11)+sun(82,14,.7),'저녁까지 앉아 있어요','9:4'],
 [g+tilt(38,'e',28,'u')+rays(82,8)+say(60,20),'손을 들고 기도해요','9:5'],
 [g+tilt(16,'e',35,'c',.75)+crowd(52,4,.6,13)+tear(47,30)+tear(86,30),'많은 백성이 울어요','10:1'],
 [g+p(26,'m','r')+say(44,18)+tilt(72,'e',25,'c'),'일어나시라고 해요','10:2–4'],
 [g+rain(9,0)+crowd(16,6,.6,13),'빗속에서 떨어요','10:9'],
 [g+crowd(8,4,.6,12)+p(76,'e','u')+scroll(90,24,.7),'말씀대로 하겠다 해요','10:12'],
]);
day(148,[
 [g+p(14,'m','r',.8)+say(29,22)+p(45,'m','c',.8)+ruin(79,.55),'무너진 성 소식이에요','1:3'],
 [g+tilt(38,'m',25,'c')+tear(28,28)+rays(82,8),'울며 기도해요','1:4'],
 [g+throne(76,1.1)+p(76,'K','',.75)+p(30,'m','g')+cup(50,28,1.1),'왕에게 술을 드려요','2:1'],
 [g+p(34,'m','c')+rays(14,6)+p(74,'K','l')+txt(56,18,'?',10),'먼저 기도해요','2:4'],
 [night+moon(84,14)+ruin(66,1)+A('donkey',24,.9)+mv(2,-15,p(24,'m','',.5)),'밤에 성벽을 돌아요','2:12–13'],
 [g+p(22,'m','u')+say(40,18)+crowd(56,3,.6,13)+brick(84,54,1),'건축하자고 해요','2:17–18'],
 [g+p(18,'p','r',.8)+gate(44,1.1)+brick(60,54,2)+p(88,'m','l',.7),'대제사장도 지어요','3:1'],
 [g+p(18,'m','r')+brick(34,54,5)+p(74,'w','l')+p(90,'w','',.7),'딸들도 함께해요','3:12'],
]);
day(149,[
 [g+G(0,13.5,.75,wall6(40))+mv(30,-30,fox1())+p(78,'m','l')+txt(78,14,'하하',8),'여우 이야기로 비웃어요','4:3'],
 [g+wall6(30)+p(62,'m','l')+hammer(52,26,.9)+spear(76,28,1.1),'한 손엔 병기를 들어요','4:17'],
 [g+horn(24,22,1.2)+p(40,'m','',.8)+arr(94,34,78,34)+arr(56,20,48,30)+p(68,'m','r',.7),'나팔 소리에 모여요','4:20'],
 [g+p(24,'w','u')+tear(16,28)+p(46,'k','c')+p(80,'m','c',.9)+sack(66,54,.7),'가난한 이가 외쳐요','5:1–5'],
 [g+p(24,'m','r')+say(42,18)+bros(62,3,.65,14),'귀족들을 꾸짖어요','5:7'],
 [g+p(34,'m','u')+coat(64,32,.9)+dots(6,56,44,18,8,1),'옷자락을 털어요','5:13'],
 [g+p(20,'m','g')+scroll(38,28,.9)+p(68,'m','c')+wall6(90),'내려가지 못한다 해요','6:3'],
 [g+city(50,1.4)+crowd(6,2,.45,9)+txt(50,16,'52일',10),'성벽이 끝났어요','6:15'],
]);
day(150,[
 [g+gate(50,1.4)+p(20,'m','s',.8)+p(80,'m','S',.8)+note(80,14),'문지기를 세워요','7:1'],
 [g+p(28,'m','r')+scroll(52,30,1.4)+crowd(76,2,.5,11),'이름을 찾아 읽어요','7:5'],
 [g+table1(24)+mv(0,-14,p(24,'e','r',.8))+scroll(40,16,.8)+crowd(56,4,.55,11),'책을 펴자 일어서요','8:4–5'],
 [g+p(18,'m','u',.8)+p(40,'w','u',.8)+p(62,'y','u',.8)+txt(84,24,'아멘',9),'아멘으로 응답해요','8:6'],
 [g+p(18,'m','r',.8)+scroll(36,28,.9)+crowd(56,3,.65,13)+tear(54,28)+tear(80,28),'말씀을 듣고 울어요','8:9'],
 [g+table(50,1.3)+cup(50,32,.8)+p(18,'w','g',.8)+bread(32,34,.9)+p(82,'e','l',.8),'나누며 기뻐해요','8:12'],
 [g+p(48,'m','u')+palm(78,.9)+tree(20,54,1.4),'나뭇가지를 가져와요','8:15'],
 [g+mv(0,-17,booth1(26,.7))+house(26,1)+booth1(70,1.3)+p(70,'k','',.5),'초막을 지어요','8:16'],
]);
day(151,[
 [g+crowd(10,5,.6,13)+tear(20,28)+tear(46,28)+dots(8,6,14,74,8,.9),'티끌을 쓰고 모여요','9:1'],
 [g+p(24,'m','r')+scroll(46,28,1.2)+sun(80,14,.8)+crowd(66,2,.6,13),'말씀을 낭독해요','9:3'],
 [stars(9,0)+g+tree(50,54,1.6)+fish(80,48,1)+bird(72,26,.7),'만물을 지으셨어요','9:6'],
 [split1()+g+bros(16,4,.55,11)+rays(50,2),'바다를 가르셨어요','9:11'],
 [pil(24,0)+pil(76,1)+g+crowd(40,3,.45,9),'구름과 불로 이끄셨어요','9:12'],
 [g+coat(28,32,1.1)+sandal(62,46,1.6),'옷이 해어지지 않았어요','9:21'],
 [g+calf(32,1.3)+tilt(66,'m',-35,'c',.8)+p(88,'m','u',.7),'송아지를 만들었어요','9:18'],
 [g+scroll(50,30,1.7)+seal(72,38,1.2)+p(18,'m','r')+p(90,'p','l',.7),'언약에 인봉해요','9:38'],
]);
day(152,[
 [g+lot(24,30)+lot(38,26)+crowd(54,2,.6,13)+city(86,.55),'제비로 살 사람을 정해요','11:1'],
 [g+city(50,1.4)+mv(0,-22,crowd(38,3,.5,12))+note(18,20)+note(80,20),'성벽 위를 걸어요','12:31'],
 [g+temple(50,1)+p(18,'m','u',.8)+p(82,'m','u',.8)+note(32,16)+note(64,16),'두 무리가 만나요','12:40'],
 [g+crowd(8,4,.6,13)+p(68,'w','u',.8)+p(86,'k','u')+note(56,14),'멀리서도 들려요','12:43'],
 [g+house(30,1.6)+sack(58,54,.9)+bed(82,.7)+txt(74,24,'도비야',9),'도비야가 방을 써요','13:5'],
 [g+p(24,'m','u')+arr(40,28,60,20)+bed(80,.7)+jar(62,46,.8),'세간을 내던져요','13:8'],
 [g+wine(28,1)+A('donkey',62,.9)+sheaf(62,.6).replace(/translate\(62 54\)/,'translate(62 42)')+xm(86,24,1),'안식일에 일을 해요','13:15'],
 [g+gate(50,1.4)+bars(39,26,22,28)+p(20,'m','r',.8)+moon(82,16),'성문을 닫아요','13:19'],
]);
day(153,[
 [g+throne(24,1.1)+p(24,'K','',.75)+table(66,1.3)+cup(66,32,.9),'왕이 잔치를 베풀어요','1:3'],
 [g+p(28,'w','r')+crown(28,14,.6)+rays2(60)+p(80,'e','',.8),'에스더가 왕후가 돼요','2:17'],
 [g+gate(26,1.2)+p(26,'m','',.6)+p(66,'s','',.7)+p(82,'s','l',.7)+txt(46,20,'!',10),'음모를 알아챘어요','2:21–22'],
 [g+tilt(20,'m',45,'c',.7)+p(48,'m','u',1)+p(80,'m','c',.9),'절하지 않았어요','3:2'],
 [g+lot(24,28)+lot(38,24)+p(66,'m','G')+scroll(86,30,.8),'하만이 날을 뽑아요','3:7'],
 [g+p(28,'m','u')+rag6(70),'모르드개가 애통해요','4:1'],
 [g+tilt(24,'w',25,'c')+crowd(48,4,.55,12)+moon(88,14),'사흘을 금식해요','4:16'],
 [g+throne(76,1.1)+p(76,'K','G',.75)+rod(56,30,.9)+p(24,'w','c'),'금 규를 내밀어요','5:2'],
]);
day(154,[
 [night+bed(28,1.1)+p(28,'K','c',.55)+scroll(62,28,1.1)+p(84,'y','l',.8),'왕이 잠 못 들어요','6:1'],
 [g+throne(24,1.1)+p(24,'K','',.75)+txt(48,18,'?',11)+p(76,'m','u'),'하만에게 물어요','6:6'],
 [g+A('horse',58,1.1)+mv(0,-13,p(56,'m','',.6))+p(20,'m','r',.9)+rope(30,34,44,36),'하만이 말을 끌어요','6:11'],
 [g+table(50,1.3)+cup(50,32,.8)+p(18,'w','r')+p(82,'K','c'),'에스더가 청해요','7:3'],
 [g+p(22,'w','r')+crown(22,12,.5)+zz1(48)+p(76,'m','c'),'이 악한 하만이에요','7:6'],
 [g+p(26,'K','g')+ring(50,30,1.7)+p(76,'m','l'),'반지를 건네요','8:2'],
 [g+A('horse',26,1)+scroll(26,18,.9)+arr(48,34,64,34)+city(82,.8),'새 조서가 달려가요','8:10'],
 [g+table(50,1.4)+crowd(10,2,.6,13)+crowd(78,2,.6,13)+heart(50,16,1),'슬픔이 기쁨이 돼요','9:22'],
]);
day(155,[
 [g+p(20,'e','r')+A('camel',50,.8)+flock(72,2,.6),'의로운 욥이에요','1:1–3'],
 [stars(10,0)+rays(50,6)+say(50,30),'하늘에서 말씀하세요','1:8'],
 [g+p(18,'y','r',.8)+p(36,'y','r',.8)+txt(54,18,'!!',10)+p(78,'e','c'),'나쁜 소식이 이어져요','1:14–19'],
 [g+tilt(18,'e',40,'c')+rag6(74),'엎드려 예배해요','1:20'],
 [g+dots(12,58,44,34,8,1.6)+p(40,'e','c',.75)+dots(5,34,34,12,14,1)+hammer1(62),'재 가운데 앉아요','2:8'],
 [g+p(24,'w','u')+zz1(48)+p(76,'e','c'),'아내가 다그쳐요','2:9'],
 [g+p(18,'e','c',.7)+p(48,'m','c',.7)+p(66,'m','c',.7)+p(84,'m','c',.7)+txt(66,18,'이레',9),'말없이 함께 앉아요','2:13'],
 [night+p(40,'e','u')+tear(32,28)+tear(48,28)+cloud(80,14,.7),'생일을 저주해요','3:1–3'],
]);
day(156,[
 [g+p(26,'e','r')+say(46,20)+p(74,'e','c'),'엘리바스가 말해요','4:1'],
 [night+bed(28,1.1)+lie(30,'e',.6,43)+hairs(50)+G(76,28,1.2,say(0,0)),'밤에 소리를 들어요','4:12–15'],
 [g+wheat(20,54,1)+wheat(34,54,1)+wheat(48,54,1)+p(78,'m','G'),'뿌린 대로 거둔대요','4:8'],
 [g+G(50,34,.7,scale(0,0))+dots(16,8,46,84,8,1.2),'괴로움이 더 무거워요','6:2–3'],
 [g+ln('M8 44 q10 -4 20 0 t20 0 t20 0 t20 0',1.2,'3 3')+A('camel',50,.9)+sun(84,14,.9),'친구는 마른 개울이에요','6:15–17'],
 [g+p(28,'e','g')+txt(50,16,'?',11)+p(76,'m','c'),'허물을 알려 달래요','6:24'],
 [g+loom1(50),'내 날이 북보다 빨라요','7:6'],
 [night+rays(80,8)+tilt(34,'e',-12,'u')+tear(22,28),'하나님께 따져요','7:17–20'],
]);
day(157,[
 [g+p(24,'m','r')+zz1(48)+p(76,'e','c'),'빌닷이 말해요','8:1–2'],
 [g+p(26,'e','r')+scroll(48,28,1)+p(74,'e','',.8)+txt(74,14,'옛 사람',8),'조상에게 물으래요','8:8'],
 [g+reedx(30)+xm(76,28,1.2),'물 없는 갈대래요','8:11–12'],
 [ln('M10 12 L90 12 M50 12 V54 M20 12 L50 46 L80 12 M30 26 Q50 34 70 26 M38 36 Q50 42 62 36')+p(50,'m','u',.5),'거미줄을 의지한대요','8:14'],
 [stars(12,0)+g+p(30,'e','u'),'별을 만드신 분이에요','9:9'],
 [g+cloud(74,16,.9)+arr(52,34,82,34)+p(26,'e','c')+txt(26,12,'?',9),'지나가셔도 못 봐요','9:11'],
 [g+p(26,'e','u')+rays(80,8)+xm(54,30,1.2),'사이에 아무도 없어요','9:33'],
 [g+jar(28,46,1.4)+rays(54,4)+baby(74,44,1.3),'손으로 빚으셨어요','10:8–9'],
]);
day(158,[
 [g+p(24,'m','u')+zz1(48)+p(76,'e','c'),'소발이 꾸짖어요','11:1–3'],
 [g+mt(50,70,40)+txt(50,40,'?',14),'하나님은 다 알 수 없어요','11:7'],
 [g+A('donkey',24,.8)+bird(56,18,1)+p(80,'e','l'),'짐승에게 물어보래요','12:7'],
 [g+p(24,'e','r')+xm(48,20,1)+p(66,'m','c',.8)+p(84,'m','c',.8),'쓸모없는 의원이래요','13:4'],
 [g+p(32,'e','u')+rays(82,8)+say(58,20),'하나님께 말하려 해요','13:3'],
 [g+leaf1(30,18)+leaf1(52,28)+leaf1(74,16)+arr(58,40,84,34),'날리는 낙엽 같아요','13:25'],
 [g+eph1(28)+ln('M28 41 V54')+arr(46,34,60,34)+ln('M76 54 Q74 40 82 38 Q88 40 86 46')+dots(3,80,50,12,3,1.2),'꽃처럼 시들어요','14:2'],
 [g+stump1(34)+ln('M34 40 q-2 -10 -8 -14 M34 40 q2 -12 8 -16')+leaf1(24,24)+leaf1(44,22)+sun(80,16,.9),'나무는 움이 돋아요','14:7'],
]);
day(159,[
 [g+p(24,'e','u')+zz1(48)+p(76,'e','c'),'다시 꾸짖어요','15:1–2'],
 [g+mt(30,44,34)+txt(58,20,'먼저?',10)+p(80,'e','c'),'산보다 먼저 났냬요','15:7'],
 [night+p(50,'m','c')+txt(76,24,'!?',10),'악인은 늘 두렵대요','15:20–21'],
 [g+p(16,'m','u',.8)+p(34,'m','u',.8)+xm(54,24,.9)+p(78,'e','c'),'괴롭히는 위로자래요','16:2'],
 [g+p(38,'e','c')+tear(30,28)+tear(46,28)+tear(38,36),'얼굴이 울음으로 붉어요','16:16'],
 [stars(8,0)+rays(78,8)+g+tilt(34,'e',-12,'u'),'증인은 하늘에 있어요','16:19'],
 [g+p(30,'e','g')+hand(60,30,1.4)+txt(78,18,'?',11),'누가 손을 잡아 줄까요','17:3'],
 [night+cave(50,1.2)+p(18,'e','c',.7),'무덤이 기다려요','17:1, 13'],
]);
day(160,[
 [g+net1(50)+p(50,'m','c',.6),'그물에 빠진대요','18:8'],
 [g+p(20,'e','c')+bros(48,3,.6,14)+arr(74,24,92,24),'형제가 멀리 떠나요','19:13'],
 [g+p(24,'e','g')+say(46,20)+p(78,'y','')+txt(78,14,'…',10),'종도 대답하지 않아요','19:16'],
 [g+rock(52,2)+ln('M40 38 h22 M42 44 h20',1.6)+hammer(80,26,1,30),'돌에 새겨지면 좋겠어요','19:24'],
 [g+rays(74,8)+p(34,'e','u')+heart(34,12,.8),'대속자가 살아 계세요','19:25'],
 [g+p(24,'m','r')+sack(50,54,1.2)+ln('M66 40 q10 0 14 12')+coin(76,50,3),'삼킨 재물을 토한대요','20:15'],
 [g+house(24,1.3)+A('cow',54,.9)+A('cow',80,.7)+note(64,20),'악인도 잘 살아요','21:9–12'],
 [g+p(26,'e','u')+txt(50,18,'왜?',12)+bros(70,2,.65,14),'왜 그런지 물어요','21:7'],
]);
day(161,[
 [g+p(24,'e','r')+zz1(46)+p(72,'e','c')+coat(90,28,.5),'없던 죄까지 늘어놔요','22:5–6'],
 [g+arr(34,30,14,30)+p(50,'e','')+arr(66,30,86,30)+txt(50,12,'?',10),'앞뒤로 찾아다녀요','23:8'],
 [g+rays(78,8)+tilt(40,'e',-8,'')+fire(22,54,1)+crown(22,28,.7),'순금 같이 나오리라','23:10'],
 [night+rain(6,0)+rock(60,1.6)+p(34,'m','c',.7),'비를 맞으며 떨어요','24:8'],
 [g+p(26,'m','c')+txt(50,22,'…',14)+bros(70,2,.65,14),'친구의 말이 짧아져요','25:1–6'],
 [stars(6,0)+`<circle cx="50" cy="34" r="13" ${F(L2)}/>`+ln('M40 30 q8 -4 12 2 t10 2 M42 40 q6 -3 12 1',1),'땅을 허공에 매다세요','26:7'],
 [g+cave1()+hammer(78,28,1.1)+p(38,'m','r',.6)+coin(24,46,2),'땅속에서 금을 캐요','28:1–4'],
 [river(40)+txt(50,24,'지혜는 어디에?',10)+fish(28,50,1)+fish(72,52,.9),'바다에도 없대요','28:14'],
]);
day(162,[
 [g+gate(76,1.3)+p(28,'e','',1)+p(52,'y','c',.7),'성문에 앉던 날이에요','29:7–8'],
 [g+p(30,'e','g')+p(58,'m','g',.8)+ln('M74 34 L82 54')+heart(44,14,.8),'맹인의 눈이 되었어요','29:15'],
 [g+p(26,'w','u')+note(46,20)+p(66,'k','u')+p(82,'k','u'),'과부가 노래했어요','29:13'],
 [g+bros(10,3,.6,13)+txt(30,18,'하하',9)+p(74,'e','c'),'이제는 놀림을 받아요','30:9'],
 [g+harp1(34)+tear(56,24)+tear(64,32)+p(82,'e','c',.8),'수금이 통곡이 돼요','30:31'],
 [g+p(24,'e','g')+bread(46,32,1.2)+p(64,'k','l')+p(82,'k','c'),'떡을 나누어 먹었어요','31:17'],
 [g+door(66,1.3)+p(24,'m','c')+p(66,'e','l',.6)+arr(36,34,48,34),'나그네를 재워 주었어요','31:32'],
 [g+p(28,'e','r')+scroll(52,28,1.3)+rays(84,8),'서명하고 말을 그쳐요','31:35'],
]);
day(163,[
 [g+bros(10,3,.7,15)+p(78,'y','c')+txt(78,12,'…',10),'엘리후가 기다렸어요','32:4'],
 [g+p(34,'y','u')+zz1(58)+p(80,'e','c'),'엘리후가 화를 내요','32:2–3'],
 [g+wineskin1(34)+burst(34,30,.6)+p(74,'y','u'),'말이 가득 찼어요','32:18–19'],
 [night+bed(28,1.1)+lie(30,'m',.6,43)+rays(78,8)+say(58,20),'꿈에도 말씀하세요','33:15'],
 [g+pit(30,1.4)+ln('M30 48 V20')+arr(30,34,30,16)+p(66,'m','u'),'구덩이에서 건지세요','33:24'],
 [g+p(26,'y','u')+rays(80,8)+txt(60,40,'악은 없다',9),'악을 행하지 않으세요','34:10'],
 [g+cloud(30,20,1.2)+cloud(62,18,1.3)+rain(6,10)+zz1(80),'구름과 번개가 모여요','36:29–32'],
 [g+zz1(80)+cloud(80,12,.9)+p(30,'y','c')+heart(30,12,.7)+hairs(30),'엘리후의 마음이 떨려요','37:1'],
]);
day(164,[
 [storm1()+p(24,'e','c',.7)+g,'폭풍우에서 말씀하세요','38:1'],
 [stars(12,0)+brick(38,54,5)+note(24,30)+note(78,28),'새벽 별이 노래해요','38:4, 7'],
 [river(42)+door(50,1.1)+ln('M20 30 q6 -8 14 -2 M66 28 q8 -8 16 0'),'바다에 문을 두셨어요','38:8–11'],
 [g+bird(28,24,1)+baby1(52)+A('goat',80,.8),'새끼를 먹이세요','38:41'],
 [g+mt(30,44,38)+bird(66,18,1.3)+A('donkey',78,.8),'독수리도 돌보세요','39:26–27'],
 [river(48)+behe1(50),'베헤못을 보라 하세요','40:15–23'],
 [g+tilt(38,'e',30,'c')+rays(82,8)+dots(10,10,50,60,6,1.1),'귀로 듣다가 뵈어요','42:5–6'],
 [g+p(20,'e','u')+bros(44,3,.6,13)+altar(88,54,.7)+heart(32,12,.7),'친구를 위해 기도해요','42:8–10'],
]);
day(165,[
 [river(50)+ftree(50,1.8),'시냇가의 나무예요','1:3'],
 [g+wind1(14)+dots(14,48,14,44,30,1.3)+sheaf(22,.75),'바람에 나는 겨예요','1:4'],
 [g+p(18,'K','u',.75)+p(38,'K','u',.75)+p(58,'K','u',.75)+rays(86,8),'왕들이 대적해요','2:2'],
 [mt(50,80,20)+mv(0,-19,p(50,'K','',.7))+rays(84,6)+g,'시온에 왕을 세우세요','2:6'],
 [night+lie(40,'y',.7,46)+zz(62,26)+shield(78,38,1.4),'누워 자고 깨었어요','3:5'],
 [g+sun(20,16,1)+p(52,'y','u')+say(74,20),'아침에 기도해요','5:3'],
 [night+bed(40,1.3)+lie(42,'y',.65,42)+tear(60,30)+tear(66,38)+tear(54,38),'눈물로 침상을 적셔요','6:6'],
 [g+shield(30,30,2)+p(66,'y','c')+rays(86,6),'나의 방패시래요','7:10'],
]);
day(166,[
 [night+moon(88,34)+stars(9,0)+p(62,'y','u'),'달과 별을 보아요','8:3'],
 [g+crown(50,14,1.1)+p(50,'y','')+A('sheep',18,.7)+bird(80,22,.8),'영화로 관을 씌우셨어요','8:5–8'],
 [g+city(26,1)+p(62,'e','u')+p(82,'w','u',.7),'압제당할 때 요새세요','9:9'],
 [g+wall6(24)+p(48,'m','G',.7)+p(82,'k','c'),'숨어서 노려요','10:8–9'],
 [mt(80,36,34)+g+p(24,'y','')+bird(50,22,1)+arr(58,26,72,20),'새처럼 도망하래요','11:1'],
 [g+cloud(26,18,1)+cloud(74,18,1)+throne1(50)+rays(50,2),'보좌는 하늘에 있어요','11:4'],
 [g+fire(30,54,1.3)+bowl(30,30,1.4)+coin(62,40,5),'단련한 은 같은 말씀이에요','12:6'],
 [g+p(20,'y','c',.8)+tear(14,30)+arr(36,34,54,34)+p(74,'y','u')+note(88,20),'탄식이 노래가 돼요','13:1, 6'],
]);
day(167,[
 [mt(50,70,38)+g+p(14,'y','r',.7)+txt(74,18,'누구?',10),'누가 산에 오를까요','15:1'],
 [g+plot(16,24,40,30,3)+cup(76,40,1.5),'나의 산업이세요','16:5'],
 [river(46)+p(50,'y','u',.6)+rays(80,4)+rope(56,30,76,10),'많은 물에서 건지세요','18:16'],
 [sun(50,20,1.2)+cloud(82,22,.7)+g+p(20,'y','u',.6),'하늘이 영광을 선포해요','19:1'],
 [g+p(50,'y','c')+tear(43,28)+bros(8,2,.5,11)+bros(80,2,.5,11)+txt(50,12,'어찌',9),'버림받은 듯 외쳐요','22:1, 7'],
 [river(52)+flock(30,2,.8)+p(76,'m','S'),'물가로 이끄세요','23:2'],
 [night+mt(16,40,40)+mt(84,40,40)+p(44,'m','S',.7)+A('sheep',58,.7),'골짜기도 함께 가세요','23:4'],
 [g+gate(50,1.7)+rays(50,14)+note(14,24)+note(84,24),'문들아 머리를 들라','24:7'],
]);
day(168,[
 [g+ln('M20 54 Q40 40 50 30 Q58 20 78 16',1.8,'4 3')+p(20,'y','r',.8)+rays(84,6),'주의 길을 보여 주세요','25:4'],
 [g+basin(28,1.2)+p(52,'y','g')+altar(82,54,.9),'손을 씻고 제단에 가요','26:6'],
 [night+lamp(50,1.3)+p(20,'y','u',.7),'여호와는 나의 빛이세요','27:1'],
 [g+p(50,'y','')+bros(8,2,.5,11)+bros(80,2,.5,11)+shield(50,14,1),'에워싸도 두렵지 않아요','27:3'],
 [g+temple(68,1.2)+p(24,'y','u')+heart(24,12,.7),'한 가지 일을 구해요','27:4'],
 [g+p(26,'y','')+rays(80,8)+txt(54,24,'…',12),'여호와를 기다려요','27:14'],
 [river(44)+cloud(30,18,1.2)+zz1(62),'소리가 물 위에 울려요','29:3'],
 [g+tree(28,54,1.5)+`<g transform="rotate(70 56 54)">${tree(56,54,1.3)}</g>`+zz1(48),'백향목이 꺾여요','29:5'],
]);
day(169,[
 [g+bed(26,1.1)+arr(48,34,60,34)+p(78,'y','u'),'고쳐 주셨어요','30:2'],
 [g+coat(24,32,.8)+arr(40,32,54,32)+p(74,'y','u')+note(90,18),'슬픔이 춤이 돼요','30:11'],
 [g+potbr1(34)+p(74,'y','c'),'깨진 그릇 같아요','31:12'],
 [g+hourg1(30)+p(62,'y','u')+rays(86,8),'앞날이 주의 손에 있어요','31:15'],
 [g+tilt(40,'y',25,'c')+bone(74,40,1.3)+sun(80,14,.8),'숨기니 뼈가 쇠해요','32:3–4'],
 [g+p(34,'y','u')+say(56,18)+rays(84,8),'죄를 아뢰었어요','32:5'],
 [g+cave(34,1)+p(34,'y','',.5)+note(74,22)+note(86,32),'나의 은신처세요','32:7'],
 [stars(8,0)+say(50,34,1.5)+sun(22,38,.7)+moon(78,40)+g,'말씀으로 하늘을 지으세요','33:6'],
]);
day(170,[
 [g+tent(50,54,1.1)+p(18,'a','',.7)+p(82,'a','',.7),'천사가 둘러 지켜요','34:7'],
 [g+bowl(28,40,1.4)+bread(28,30,1.2)+p(68,'y','u'),'맛보아 알래요','34:8'],
 [g+pit(34,1.4)+net1s(34)+p(78,'m','G'),'까닭 없이 함정을 파요','35:7'],
 [g+wing1()+p(50,'k','',.6)+p(36,'k','',.5),'날개 그늘에 숨어요','36:7'],
 [g+tree(50,54,2)+p(16,'m','u',.7),'악인이 무성해 보여요','37:35'],
 [g+stump1(50)+p(82,'y','l')+txt(50,26,'?',11),'다시 보니 없어졌어요','37:36'],
 [g+p(30,'y','c')+hourg1(66),'잠잠히 기다려요','37:7'],
 [g+tilt(34,'y',25,'g')+arr(64,44,64,24)+rays(84,6),'넘어져도 붙드세요','37:24'],
]);
day(171,[
 [g+tilt(40,'e',35,'c')+dots(6,34,36,14,12,1),'병으로 구부러졌어요','38:6'],
 [g+p(18,'e','c')+bros(66,3,.55,12)+arr(44,24,58,24),'친구들이 멀리 서요','38:11'],
 [g+hand(34,38,1.7)+txt(34,13,'한 뼘',10)+p(74,'e','c'),'내 날이 한 뼘이에요','39:5'],
 [g+p(34,'e','')+hourg1(70),'기다리고 기다렸어요','40:1'],
 [g+pit(28,1.4)+arr(42,42,58,28)+rock(74,1.2)+mv(0,-20,p(74,'y','u',.6)),'반석 위에 세우셨어요','40:2'],
 [g+p(40,'y','u')+note(62,20)+note(76,28),'새 노래를 주셨어요','40:3'],
 [g+bed(66,1.1)+lie(68,'e',.6,43)+p(24,'w','g')+bowl(42,34,1),'약한 이를 보살펴요','41:1, 3'],
 [g+table(40,1.1)+p(76,'m','')+arr(68,46,54,52)+xm(76,12,.7),'떡 먹던 친구가 배신해요','41:9'],
]);
day(172,[
 [river(50)+deer1(40),'사슴이 물을 찾아요','42:1'],
 [g+p(30,'y','c')+bowl(58,42,1.3)+tear(56,26)+tear(62,20),'눈물이 음식이 돼요','42:3'],
 [g+crowd(8,4,.6,12)+note(58,16)+temple(82,.8),'함께 걷던 날이 그리워요','42:4'],
 [river(34)+ln('M20 20 V34 M34 16 V34 M50 18 V34',1.6)+p(74,'y','u',.6),'폭포 소리가 덮쳐요','42:7'],
 [g+p(36,'y','c')+bub(68,22,1.1,txt(0,4,'왜?',9)),'영혼에게 물어요','42:5'],
 [g+shield(24,48,1)+sword(44,44,1,80)+bros(62,3,.55,12),'싸움에 졌어요','44:9–10'],
 [g+bros(10,3,.6,13)+rays(80,8)+say(58,20),'깨어나소서 외쳐요','44:23'],
 [g+p(34,'K','g')+p(62,'w','l')+heart(48,14,1)+crown(62,14,.6),'왕의 결혼식이에요','45:9'],
]);
day(173,[
 [river(46)+`<g transform="rotate(14 50 54)">${mt(50,50,36)}</g>`,'산이 바다에 빠져요','46:2–3'],
 [g+city(62,1.2)+ln('M10 50 q8 -4 16 0 t16 0 M10 46 q8 -4 16 0 t16 0',1.2)+rays(62,2),'성에 시내가 흘러요','46:4–5'],
 [g+bow1(26,30)+xm(26,30,1.4)+spear(60,30,1,50)+chariot(82,46,.6),'활을 꺾으세요','46:9'],
 [g+p(34,'y','')+rays(76,8)+txt(34,12,'가만히',9),'가만히 있어 알래요','46:10'],
 [g+hand(22,24,1)+hand(34,24,1,20)+crowd(54,3,.6,13),'손바닥을 쳐요','47:1'],
 [g+city(40,1.3)+tower(80,.8)+p(12,'y','r',.6),'망대를 세어 보래요','48:12'],
 [g+p(26,'e','r')+city(56,.7)+p(80,'k','u')+p(92,'k','',.5),'후대에 전하래요','48:13'],
 [g+coin(12,50,7)+stone(70,54,2)+arr(50,40,62,40)+xm(56,24,.8),'가져갈 수 없어요','49:17'],
]);
day(174,[
 [g+A('cow',26,1)+xm(26,20,1)+p(66,'p','u')+rays(88,6),'소를 바라지 않으세요','50:9'],
 [g+p(28,'e','r')+zz1(50)+tilt(76,'K',20,'c'),'나단이 찾아왔어요','51:1'],
 [g+basin(30,1.5)+hyssop(30,24,1.3)+tilt(70,'K',25,'c'),'정결하게 해 주세요','51:7'],
 [g+heart(50,30,2.6)+burst(50,30,.9),'정한 마음을 주세요','51:10'],
 [g+tilt(26,'K',35,'c')+heart(74,34,1.3)+tear1s(74),'상한 심령을 받으세요','51:17'],
 [g+bird(60,20,1.8)+p(26,'y','u'),'비둘기처럼 날고 싶어요','55:6'],
 [g+p(30,'y','c')+p(66,'m','')+arr(74,24,92,24)+tear(24,28),'가까운 친구였어요','55:13'],
 [g+p(30,'y','u')+sack(58,34,1)+arr(66,26,80,14)+rays(90,6),'짐을 맡겨 버려요','55:22'],
]);
day(175,[
 [g+p(40,'y','c')+p(14,'s','r',.7)+p(72,'s','l',.7)+p(88,'s','l',.6),'두려운 날이에요','56:3'],
 [g+bottle1(50)+tear(50,14)+tear(38,18)+tear(62,18),'눈물을 병에 담으세요','56:8'],
 [g+cave(34,1)+p(36,'y','',.45)+wing2(83),'날개 아래로 피해요','57:1'],
 [g+harp1(26)+p(54,'y','u')+sun(84,18,1.1),'새벽을 깨워요','57:8'],
 [g+snake(34,44,1.5)+xm(70,28,1.1)+p(84,'m','c',.7),'귀 막은 뱀 같아요','58:4'],
 [night+house(50,1.4)+dog1(18)+dog1(80)+moon(86,14),'개처럼 돌아다녀요','59:6'],
 [g+sun(22,16,1)+p(52,'y','u')+note(74,22)+note(86,32),'아침에 노래해요','59:16'],
 [g+tear1(50)+tilt(26,'m',25,'c',.8)+tilt(78,'m',-25,'c',.8),'땅이 갈라진 듯해요','60:2'],
]);
day(176,[
 [g+rock(70,2)+p(20,'y','u')+arr(36,34,52,24),'높은 바위로 이끄세요','61:2'],
 [g+p(34,'y','')+rock(70,1.8)+rays(70,4),'잠잠히 바라요','62:1–2'],
 [g+heap(74,6,1)+sun(76,16,1.1)+p(34,'y','u')+dots(8,8,50,84,6,.9),'마른 땅에서 찾아요','63:1'],
 [night+bed(34,1.2)+lie(36,'y',.6,43)+moon(84,16)+heart(58,24,.8),'침상에서 기억해요','63:6'],
 [river(54)+wheat(20,50,1.2)+wheat(36,50,1.2)+flock(60,2,.7)+rain(5,0),'골짜기에 곡식이 덮여요','65:9–13'],
 [split1()+g+bros(16,4,.55,11),'바다를 땅이 되게 하세요','66:6'],
 [sun(50,16,1)+g+crowd(10,7,.55,12.5),'모든 민족이 찬송해요','67:3'],
 [g+pil(30,0)+bros(52,4,.55,11)+arr(76,18,92,18),'광야를 앞서 가세요','68:7'],
]);
day(177,[
 [river(34)+p(50,'m','u',.6),'깊은 물에 빠졌어요','69:1–2'],
 [g+p(28,'m','c')+cup(56,38,1.5)+xm(56,20,.9),'목마를 때 초를 주어요','69:21'],
 [g+runn1()+rays(84,6),'속히 도와주세요','70:1'],
 [g+p(18,'k','u')+arr(30,34,40,34)+p(52,'y','')+arr(66,34,74,34)+p(86,'e','S',.85),'어려서부터 의지해요','71:5'],
 [g+p(28,'e','r')+say(48,20)+p(68,'k','u')+p(84,'k','c'),'백발에도 전하고 싶어요','71:18'],
 [g+throne(26,1.2)+p(26,'K','',.8)+p(64,'e','c')+p(82,'k','c')+G(50,18,.45,scale(0,0)),'가난한 이를 살펴요','72:2–4'],
 [rain(9,0)+g+wheat(24,54,1.1)+wheat(50,54,1.1)+wheat(76,54,1.1),'단비 같은 왕이에요','72:6'],
 [g+scroll(50,32,2)+txt(50,16,'아멘',9),'제2권이 닫혀요','72:19–20'],
]);
day(178,[
 [g+tilt(44,'m',-30,'u')+ln('M56 54 l14 2 M58 50 l12 0'),'미끄러질 뻔했어요','73:2'],
 [g+p(28,'m','',1.05)+crown(28,8,.6)+coin(50,50,6)+p(88,'m','c',.6),'악인이 부러웠어요','73:3, 12'],
 [g+temple(66,1.3)+arr(28,34,42,34)+p(16,'m','r',.8)+rays(38,2),'성소에서 깨달아요','73:17'],
 [g+p(30,'m','g')+rays(80,8),'오른손을 붙드세요','73:23'],
 [g+temple(50,1.2)+fire(36,36,1)+fire(64,34,1.1)+hammer(86,26,1),'성소가 불탔어요','74:5–7'],
 [night+p(34,'m','c')+moon(82,16)+txt(56,20,'?',12)+eye1(34),'잠 못 드는 밤이에요','77:4'],
 [night+p(24,'m','c')+bub(66,24,1.3,ln('M-9 4 q4 -3 8 0 t8 0 M-6 -4 l5 -3 l5 3')),'옛 일을 기억해요','77:11'],
 [split1()+ln('M20 50 Q40 40 60 30',1.8,'4 3')+rays(60,4),'바다에 길이 있었어요','77:19'],
]);
day(179,[
 [g+p(26,'e','r')+say(48,18)+p(66,'k','c')+p(82,'k','u'),'아이들에게 전해요','78:4'],
 [split1()+g+bros(16,4,.55,11),'바다를 가르셨어요','78:13'],
 [g+rock(34,1.8,1)+ln('M56 42 q14 0 18 12 M56 46 q10 2 12 8',1.4)+p(84,'k','u'),'반석에서 물이 나와요','78:15'],
 [g+dots(18,8,8,84,38,1.4,'#fff').replace(/fill="#fff"/g,`fill="#fff" stroke="${M}" stroke-width=".8"`)+crowd(24,4,.55,13),'만나를 비처럼 내리세요','78:24'],
 [g+crowd(10,4,.6,13)+txt(74,24,'잊음',10)+cloud(74,20,1).replace(/fill="[^"]*"/g,'fill="none"'),'하신 일을 잊었어요','78:11'],
 [g+tilt(24,'m',35,'c')+rays(82,8)+heart(62,32,1.2),'긍휼히 덮어 주세요','78:38'],
 [g+bow1(34,30)+arr(50,30,72,46)+idol(88,.8),'속이는 활 같아요','78:57'],
 [g+flock(40,3,.7)+p(20,'y','S')+rays(86,6),'양 치던 다윗을 부르세요','78:70–71'],
]);
day(180,[
 [g+ruin(40,1.1)+p(84,'m','c')+tear(78,28),'성이 돌무더기예요','79:1'],
 [g+p(26,'m','c')+bros(60,3,.6,13)+txt(74,16,'하하',9),'이웃이 비웃어요','79:4'],
 [g+vine(30,1.5)+vine(52,1.3)+vine(74,1.5),'포도나무를 심으셨어요','80:8–9'],
 [g+vine(74,1.1)+boar1(34)+tear1s(52),'멧돼지가 짓밟아요','80:13'],
 [g+crowd(10,4,.6,13)+rays(80,8)+say(66,26),'돌이켜 달라 기도해요','80:3'],
 [g+p(34,'m','u')+bask(66,46,1.2)+arr(50,30,62,40),'어깨의 짐을 벗기세요','81:6'],
 [g+p(34,'k','u',.9)+bread(58,24,1.2)+bread(70,30,1.2)+rays(86,4),'입을 넓게 열래요','81:10'],
 [g+p(20,'K','c')+G(48,30,.55,scale(0,0))+p(74,'w','c',.8)+p(88,'k','c'),'고아를 위해 판단하래요','82:3'],
]);
day(181,[
 [g+altar(30,54,1.2)+bird(58,34,1)+bird(80,20,.8),'참새도 집을 얻어요','84:3'],
 [g+mt(12,30,34)+mt(90,30,34)+p(34,'m','r',.7)+p(48,'w','',.7)+ln('M58 50 q6 -4 12 0 t10 0',1.2)+tear(42,20),'눈물 골짜기를 지나요','84:6'],
 [g+door(50,1.4)+p(76,'m','')+heart(76,12,.7),'문지기가 더 좋아요','84:10'],
 [g+p(38,'w','g')+p(62,'w','l')+heart(50,14,1),'인애와 진리가 만나요','85:10'],
 [g+city(50,1.1)+p(12,'m','r',.6)+p(88,'w','l',.6)+arr(20,20,32,28)+arr(80,20,68,28),'모두 거기서 났대요','87:4–5'],
 [dark+p(40,'e','u')+tear(32,28)+tear(48,28),'흑암 속에서 부르짖어요','88:18'],
 [g+throne(34,1.2)+crown(34,18,1)+rays(74,8)+say(58,18),'다윗에게 맹세하셨어요','89:3–4'],
 [g+crown(50,49,1.3)+p(82,'e','c')+txt(66,18,'언제?',9),'관이 땅에 떨어졌어요','89:39'],
]);
day(182,[
 [g+mt(30,44,36)+rays(80,8)+p(66,'e','u',.7),'산보다 먼저 계셨어요','90:2'],
 [g+ln('M22 54 q2 -10 -2 -16 M30 54 q-2 -12 2 -20 M38 54 q2 -10 6 -14',1.6)+arr(50,40,62,40)+ln('M72 54 q2 -6 10 -7 M80 54 q3 -4 10 -3 M88 54 q2 -4 8 -2',1.6)+sun(56,16,.9),'풀처럼 시들어요','90:5–6'],
 [g+hourg1(30)+bird(66,20,1)+arr(76,18,92,12),'날이 빨리 날아가요','90:10'],
 [g+p(34,'e','u')+rays(84,8)+heart(58,22,.9),'지혜로운 마음을 구해요','90:12'],
 [g+wing1()+p(50,'m','',.6),'날개 아래 피해요','91:4'],
 [g+p(50,'y','',.7)+p(20,'a','r',.85)+p(80,'a','l',.85),'천사가 길을 지켜요','91:11'],
 [g+lion(30,1.1)+snake(56,48,.9)+p(82,'m','u'),'사자도 밟고 지나요','91:13'],
 [g+palm(24,1.4)+palm(52,1.5)+p(80,'e','u'),'늙어도 열매를 맺어요','92:12–14'],
]);
day(183,[
 [river(40)+rays(50,6)+ln('M12 36 q8 -14 18 0 M40 36 q8 -12 18 0 M70 36 q8 -14 18 0',1.6),'파도보다 크세요','93:3–4'],
 [g+p(22,'w','c')+p(38,'k','c')+p(76,'m','G',1)+zz1(56),'과부를 억눌러요','94:6'],
 [g+tilt(20,'m',45,'c',.7)+tilt(42,'w',45,'c',.7)+tilt(64,'y',45,'c',.7)+rays(88,8),'무릎 꿇고 경배해요','95:6'],
 [g+rock(70,1.3)+p(24,'m','u',.8)+p(42,'m','u',.7)+zz1(56),'므리바를 기억하래요','95:8'],
 [g+crowd(10,4,.6,13)+note(66,20)+note(82,28)+sun(90,12,.6),'새 노래로 노래해요','96:1'],
 [g+tree(20,54,1.6)+tree(46,54,1.9)+tree(74,54,1.6)+note(92,20)+note(60,14),'숲의 나무도 노래해요','96:12'],
 [river(48)+hand(26,30,1.1,-12)+hand(42,30,1.1,12)+note(66,22)+note(82,30),'큰 물이 박수해요','98:8'],
 [g+pil(76,0)+p(18,'e','u',.7)+p(34,'p','u',.7)+p(50,'e','u',.7),'구름 기둥에서 말씀하세요','99:6–7'],
]);
day(184,[
 [g+gate(74,1.4)+crowd(10,4,.6,13)+note(56,16),'감사하며 문에 들어가요','100:4'],
 [g+flock(22,4,.7)+rays(84,8),'그의 양이에요','100:3'],
 [g+house(68,1.6)+p(28,'K','r'),'집에서 바르게 살아요','101:2'],
 [g+mv(0,-5,house(50,1.5))+bird(50,18,.6)+moon(84,16),'지붕 위 참새 같아요','102:7'],
 [g+p(26,'y','u')+bird(66,22,1.7),'독수리같이 새로워져요','103:5'],
 [g+arr(44,34,12,34)+arr(56,34,88,34)+sun(12,18,.7)+moon(88,18),'죄를 멀리 옮기셨어요','103:12'],
 [g+p(36,'m','g')+p(58,'k','l')+heart(48,14,1),'아버지같이 여기세요','103:13'],
 [g+eph1(28)+ln('M28 41 V54')+wind1(54),'들꽃 같은 인생이에요','103:15–16'],
]);
day(185,[
 [mt(24,40,34)+mt(80,40,34)+ln('M50 14 q-6 10 2 18 q6 10 -2 22 M56 16 q-4 10 2 18 q4 8 0 20',1.5)+bird(66,16,.5)+g,'골짜기에 샘이 흘러요','104:10'],
 [night+moon(82,16)+lion(36,1.5),'밤에 사자가 나와요','104:20–21'],
 [river(46)+ship(68)+fish(22,54,1.5),'바다가 가득해요','104:25–26'],
 [g+p(28,'y','c')+rope(36,38,60,38)+p(72,'m','G')+coin(84,50,2),'요셉이 팔려 가요','105:17'],
 [g+p(26,'e','g')+rod(44,30,1)+snake(72,48,1),'모세를 보내셨어요','105:26'],
 [g+calf(36,1.5)+tilt(74,'m',-35,'c',.85),'송아지를 만들었어요','106:19'],
 [g+wall6(16)+wall6(84)+p(50,'e','u'),'무너진 데에 섰어요','106:23'],
 [g+bros(14,4,.6,13)+rays(80,8)+heart(82,34,1),'부르짖음을 들으세요','106:44'],
]);
day(186,[
 [g+sun(82,16,1)+p(24,'m','c',.8)+p(42,'w','c',.8)+dots(12,54,46,40,8,1),'광야에서 길을 잃어요','107:4'],
 [night+bars(30,14,40,40)+p(50,'m','c',.8)+barl(30,14,40,40),'어둠에 갇혔어요','107:10'],
 [g+bed(36,1.3)+lie(38,'m',.7,42)+p(82,'w','c')+tear(75,28),'병들어 죽게 되었어요','107:18'],
 [river(42)+`<g transform="rotate(-14 50 46)">${ship(50)}</g>`+zz1(82),'풍랑을 만났어요','107:25–27'],
 [g+crowd(12,4,.6,13)+rays(84,8),'여호와께 부르짖어요','107:28'],
 [river(48)+ship(50)+sun(82,16,.8),'바다가 잔잔해져요','107:29–30'],
 [g+heart(24,28,1.2)+arr(36,30,50,30)+zz1(62)+p(82,'m','c'),'사랑을 미움으로 갚아요','109:5'],
 [g+throne(50,1.4)+rays(86,6)+crown(50,12,.9),'오른쪽에 앉으라 하세요','110:1'],
]);
day(187,[
 [g+heap(24,6,1.1)+tilt(48,'m',12,'u')+rays(76,8)+arr(66,44,66,24),'먼지에서 일으키세요','113:7'],
 [g+split1()+A('goat',34,.8)+A('goat',54,.6),'산이 숫양처럼 뛰어요','114:3–4'],
 [g+idol(50,1.7)+txt(76,24,'…',12),'우상은 말도 못해요','115:5'],
 [g+rope(12,30,42,48)+rope(12,48,42,30)+p(27,'m','c',.8)+arr(54,34,72,34)+p(86,'m','u',.8),'죽음의 줄을 끊으세요','116:3, 8'],
 [g+cup(50,30,2.2)+p(20,'m','u')+rays(82,8),'구원의 잔을 들어요','116:13'],
 [g+gate(60,1.6)+p(24,'m','r')+note(88,18),'의의 문이 열려요','118:19'],
 [g+stone(50,54,3)+p(16,'m','l',.8)+arr(66,40,84,40),'건축자가 버린 돌이에요','118:22'],
 [g+ln('M20 54 V26 Q50 2 80 26 V54 M34 54 V32 Q50 18 66 32 V54',2)+stone(50,22,1.7)+note(92,20),'머릿돌이 되었어요','118:22–23'],
]);
day(188,[
 [g+p(26,'y','r')+scroll(50,30,1.5)+heart(76,28,1.1),'말씀을 마음에 두어요','119:11'],
 [g+p(40,'m','S')+arr(56,34,78,34)+sack(26,54,.5),'나는 땅의 나그네예요','119:19'],
 [g+tent(26,54,1.2)+p(62,'y','u')+note(80,20)+note(88,34),'율례가 노래가 되어요','119:54'],
 [g+rays(84,8)+tilt(34,'m',18,'c')+scroll(62,38,1.2),'고난이 유익이었어요','119:71'],
 [g+jar(28,46,1.6)+scroll(56,30,1.2)+p(82,'k','u'),'꿀보다 더 달아요','119:103'],
 [night+p(26,'y','r')+torch1(44)+ln('M52 54 L64 44 L96 44',1.8,'4 3'),'말씀이 내 발의 등이에요','119:105'],
 [g+p(34,'e','c')+tear(26,28)+tear(42,28)+tear(26,38)+tear(42,38)+scroll(74,38,1),'눈물이 시내 같아요','119:136'],
 [g+hill1()+A('sheep',28,.9)+txt(28,28,'?',10)+p(82,'m','S'),'잃은 양을 찾으세요','119:176'],
]);
day(189,[
 [g+tent(26,54,1.1)+p(56,'m','c')+zz1(76),'먼 땅에서 부르짖어요','120:1–5'],
 [mt(68,60,40)+g+p(20,'m','u',.8)+rays(90,6),'산을 향해 눈을 들어요','121:1'],
 [g+crowd(8,4,.6,12)+gate(72,1.4)+note(92,18),'예루살렘 문에 섰어요','122:2'],
 [g+p(22,'m','c')+tear(15,28)+dots(5,34,42,16,10,1.3)+arr(54,34,64,34)+sheaf(80,1.3),'눈물로 뿌리고 거둬요','126:5–6'],
 [g+ruin(34,.9)+brick(66,54,5)+p(90,'m','c',.8)+zz(90,18),'헛된 수고도 있어요','127:1–2'],
 [night+p(24,'m','s')+tower(66,1.1)+sun(92,44,.5),'아침을 기다려요','130:6'],
 [g+p(48,'w','c',1)+baby(56,34,1.3)+heart(76,20,.8),'엄마 품의 아이 같아요','131:2'],
 [g+bros(22,5,.7,14)+heart(50,16,1),'함께 사니 아름다워요','133:1'],
]);
day(190,[
 [g+cloud(24,16,.8)+zz1(48)+mv(0,8,wind1(62)),'안개와 바람을 내세요','135:7'],
 [stars(8,0)+sun(26,22,.9)+moon(74,24)+g,'하늘을 지으셨어요','136:5–9'],
 [split1()+g+bros(16,4,.55,11),'홍해를 가르셨어요','136:13'],
 [g+sun(84,14,.8)+pil(20,0)+crowd(38,4,.55,13),'광야를 지나게 하세요','136:16'],
 [g+bread(30,30,1.6)+bread(44,24,1.4)+rays(80,8)+A('sheep',62,.7)+p(18,'k','u'),'먹을 것을 주세요','136:25'],
 [river(48)+p(30,'m','c',.6)+p(46,'w','c',.6)+p(62,'m','c',.6)+tear(24,34)+tear(68,34),'바벨론 강가에 울어요','137:1'],
 [g+willow1(50)+mv(-2,-14,G(66,54,.5,mv(-50,-54,harp1(50))))+mv(0,-14,G(34,54,.5,mv(-50,-54,harp1(50)))),'수금을 걸어 두었어요','137:2'],
 [g+p(24,'s','r')+note(46,18)+xm(46,20,1.2)+bros(66,2,.65,14),'어찌 노래하겠어요','137:3–4'],
]);
day(191,[
 [g+p(34,'y','u')+heart(34,12,.9)+rays(84,6)+note(58,36),'온 마음으로 감사해요','138:1'],
 [g+stone(24,54,1.3)+mv(0,-6,p(24,'y','',.6))+p(58,'y','')+rays(84,6),'앉고 일어섬을 아세요','139:2'],
 [river(44)+ln('M10 26 h40',1.4,'3 3')+bird(58,26,1)+rays(90,4),'바다 끝에도 계세요','139:9–10'],
 [g+p(40,'w','c',1)+baby(46,38,.9)+rays(80,8),'태에서 지으셨어요','139:13'],
 [g+heart(36,32,2)+rays(72,8),'내 마음을 살피소서','139:23'],
 [g+censer(34,36,1.5)+tilt(68,'y',-10,'u'),'기도가 향 같아요','141:2'],
 [night+cave(50,1.3)+p(50,'y','c',.6),'굴에서 기도해요','142:1'],
 [g+tilt(34,'m',30,'g')+arr(60,46,60,24)+rays(82,8),'넘어진 이를 붙드세요','145:14'],
]);
day(192,[
 [g+throne(28,1.1)+p(28,'K','',.75)+xm(28,14,.9)+p(68,'m','u')+rays(90,6),'귀인을 의지 말래요','146:3'],
 [g+p(24,'m','c')+ln('M30 26 l-10 0',2)+arr(40,34,56,34)+p(74,'m','u')+sun(90,14,.7),'맹인의 눈을 여세요','146:8'],
 [stars(12,0)+g+heart(36,38,1.4)+p(70,'m','u'),'별을 세고 마음을 고쳐요','147:3–4'],
 [dots(24,6,8,88,40,1.6,'#fff').replace(/fill="#fff"/g,`fill="#fff" stroke="${M}" stroke-width=".7"`)+g+A('sheep',50,1),'눈을 양털같이 내리세요','147:16'],
 [sun(22,20,.9)+moon(78,20)+stars(5,16)+g+note(50,40),'해와 달도 찬양해요','148:3'],
 [river(48)+fish(28,54,1.4)+mt(72,40,34)+tree(46,48,1),'바다와 산도 찬양해요','148:7–9'],
 [g+trump(22,20,.9)+harp1(26)+p(52,'m','u')+tamb(78,34)+note(90,18),'악기로 찬양해요','150:3–4'],
 [g+crowd(8,5,.6,12)+A('goat',72,.7)+bird(80,18,.8)+note(56,14),'호흡 있는 자마다 찬양해요','150:6'],
]);
day(193,[
 [g+p(30,'e','r')+say(48,20)+p(68,'y','')+scroll(86,40,.8),'아버지가 가르쳐요','1:8'],
 [g+bros(8,3,.65,13)+coin(48,46,3)+p(76,'y','d')+xm(60,20,.9),'함께 가자 꾀어요','1:10–14'],
 [g+gate(76,1.3)+p(30,'w','u')+say(50,16)+crowd(86,1,.5,10),'지혜가 거리에서 불러요','1:20'],
 [g+chest2(80)+p(20,'y','g')+lamp1(46),'보배처럼 찾아요','2:4'],
 [g+p(20,'y','r')+ln('M30 54 Q50 46 60 36 Q72 26 90 18',2,'4 3')+rays(90,4),'길을 곧게 하세요','3:5–6'],
 [g+ftree(56,2)+p(18,'y','u',.8),'지혜는 생명 나무예요','3:18'],
 [g+p(34,'e','g')+crown(56,24,1.2)+p(76,'k','u'),'영화로운 관을 주어요','4:9'],
 [g+heart(50,32,2.4)+shield(82,34,1.4)+p(18,'y','r',.8),'마음을 지키래요','4:23'],
]);
day(194,[
 [g+p(26,'w','r')+jar(46,36,.8)+arr(56,34,66,34)+sword(80,34,1.2),'꿀 같다가 칼이 돼요','5:3–4'],
 [g+well(50,54,1.5)+p(20,'m','g',.85)+p(80,'w','G',.85),'네 우물에서 마셔요','5:15'],
 [g+p(38,'m','g')+p(62,'w','l')+heart(50,14,1.1),'아내를 즐거워해요','5:18'],
 [g+p(30,'m','')+rope(14,34,46,34)+rope(14,40,46,40)+scroll(72,32,1.2),'보증으로 얽혔어요','6:1–2'],
 [g+ant1(26)+ant1(48)+ant1(70),'개미에게 가 보래요','6:6–8'],
 [g+bed(40,1.4)+lie(42,'m',.7,42)+zz(66,24)+sun(86,16,.9),'좀더 자자고 해요','6:9–10'],
 [g+p(26,'m','r')+zz1(50)+bros(68,2,.7,16),'다툼을 심는 사람이에요','6:19'],
 [night+lamp1(46)+p(20,'y','g')+scroll(80,32,1),'명령은 등불이에요','6:23'],
]);
day(195,[
 [g+house1(24)+p(76,'y','r',.8),'창으로 내다보아요','7:6–7'],
 [night+p(32,'y','r')+p(66,'w','u')+house(86,.8)+moon(48,14),'어두운 밤에 가요','7:9–10'],
 [g+rope(30,40,56,40)+A('cow',70,1)+p(22,'m','g',.9),'소처럼 끌려가요','7:22'],
 [g+hill1()+mv(0,-14,p(50,'w','u',.7))+say(66,14)+crowd(8,2,.5,11)+crowd(80,2,.5,11),'지혜가 높은 곳에서 불러요','8:2–4'],
 [stars(7,0)+river(44)+mt(28,34,24)+rays(76,8),'천지보다 먼저 있었대요','8:27–30'],
 [g+Array.from({length:7},(_,i)=>`<g>${G(14+i*12,54,.7,mv(-50,-54,pillar2(50,1)))}</g>`).join('')+ln('M8 27 H92',3),'일곱 기둥 집이에요','9:1'],
 [g+table(50,1.4)+cup(50,32,.9)+p(18,'w','u')+p(84,'y','',.8),'지혜가 상을 차려요','9:2–5'],
 [g+house(80,1.1)+p(38,'w','u')+cup(55,24,.8)+p(16,'y','r',.8),'미련한 여인도 불러요','9:14–17'],
]);
day(196,[
 [g+p(24,'e','u')+p(42,'k','u')+heart(33,12,.7)+tear1(58)+p(80,'w','c')+tear(73,28),'기쁜 아들 슬픈 아들','10:1'],
 [g+sheaf(16,1)+p(34,'m','g')+tear1(54)+lie(80,'m',.6,49)+zz(92,34),'거두거나 자거나 해요','10:4–5'],
 [g+zz1(30)+heart(70,30,1.8),'사랑은 허물을 가려요','10:12'],
 [g+p(34,'m','')+hand(56,32,1.2)+txt(80,22,'쉿',11),'입술을 아껴요','10:19'],
 [g+G(50,34,.8,scale(0,0))+coin(20,49,2)+stone(78,54,.8),'속이는 저울을 미워하세요','11:1'],
 [g+p(24,'m','g')+bread(44,34,1.2)+bread(56,30,1.2)+crowd(72,2,.6,14),'나누면 더 넉넉해요','11:24–25'],
 [g+sword(26,34,1.3)+tear1(50)+heart(74,32,1.4),'찌르는 말 고치는 말','12:18'],
 [g+p(28,'m','c')+cloud(28,12,.6)+arr(42,34,56,34)+p(74,'m','u')+note(90,20),'선한 말이 기쁘게 해요','12:25'],
]);
day(197,[
 [g+coin(12,48,3)+arr(30,46,44,46)+coin(54,48,7)+mv(0,-10,coin(60,48,4)),'조금씩 모아 늘어요','13:11'],
 [g+p(24,'m','c')+hourg1(48)+tree(78,54,1.6),'소원이 생명 나무예요','13:12'],
 [g+p(32,'e','r')+p(54,'y','')+scroll(76,32,1),'지혜로운 이와 걸어요','13:20'],
 [g+ln('M14 54 Q40 44 52 34 Q62 26 60 14',2,'4 3')+pit(78,1.2)+p(20,'m','r',.7)+txt(76,28,'?',11),'바르게 보이는 길이에요','14:12'],
 [g+p(38,'m','u')+tear(29,28)+heart(74,30,1.3)+tear1s(74),'웃어도 속은 아파요','14:13'],
 [g+p(26,'m','g')+bread(46,34,1.3)+p(68,'k','c')+p(84,'w','c',.7),'가난한 이를 불쌍히 봐요','14:31'],
 [g+zz1(24)+p(50,'m','')+say(70,22)+heart(84,24,.9),'유순한 대답이 달래요','15:1'],
 [g+table(50,1.3)+wheat(50,34,.7)+crowd(12,2,.6,13)+crowd(76,2,.6,13)+heart(50,12,.8),'채소라도 사랑이 나아요','15:17'],
]);
day(198,[
 [g+p(24,'m','r')+map(38,20,28,20)+rays(84,8)+arr(72,44,92,44),'걸음은 하나님이 이끄세요','16:9'],
 [g+heart(36,32,1.8)+rays(74,6)+txt(36,12,'마음',9),'마음을 살피세요','16:2'],
 [g+p(24,'K','',1)+arr(40,30,54,44)+tilt(66,'K',65,'c',.7),'교만은 넘어져요','16:18'],
 [g+p(30,'m','')+heart(30,12,.8)+txt(52,28,'>',13)+city(76,.8),'마음을 다스림이 커요','16:32'],
 [g+table(34,1.1,0)+bread(34,38,1)+p(14,'m','',.7)+p(56,'w','',.7)+heart(34,14,1)+zz1(84),'마른 떡도 화목하면','17:1'],
 [g+wall6(30)+ln('M44 40 q14 0 18 14 M44 44 q8 2 10 10',1.6)+p(82,'m','u',.8),'다툼은 물 새는 둑이에요','17:14'],
 [g+p(38,'m','r')+p(60,'m','l')+heart(49,14,.9)+rays(88,8),'친구는 늘 사랑해요','17:17'],
 [g+tower(60,1.4)+p(20,'m','r',.8)+rays(90,6),'이름은 견고한 망대예요','18:10'],
]);
day(199,[
 [g+p(28,'m','c',.8)+heart(28,18,.8)+txt(50,28,'>',13)+p(72,'m','r',1)+say(88,18),'가난해도 성실이 나아요','19:1'],
 [g+p(26,'m','g')+bread(46,34,1.2)+p(64,'k','l')+rays(86,8),'여호와께 꾸어 드려요','19:17'],
 [g+bowl(50,36,2)+p(24,'m','g')+zz(24,14),'게을러서 못 먹어요','19:24'],
 [g+bub(28,18,1,txt(0,4,'계획',8))+p(50,'m','')+rays(84,8),'여호와의 뜻이 서요','19:21'],
 [g+p(24,'m','r')+sack(48,54,1.1)+xm(48,28,.8)+p(76,'m','c'),'깎아내리고는 자랑해요','20:14'],
 [g+p(30,'m','c')+sword(56,44,1,90)+rays(82,8),'갚지 말고 기다려요','20:22'],
 [g+crown(28,24,1.2)+ln('M10 48 q20 -14 40 -2 t40 -6',2)+ln('M10 53 q20 -14 40 -2 t40 -6',1.2)+rays(80,6),'왕의 마음은 물길 같아요','21:1'],
 [g+altar(24,54,1)+txt(50,30,'<',13)+G(74,34,.6,scale(0,0)),'제사보다 정의예요','21:3'],
]);
day(200,[
 [g+coin(16,48,5)+txt(50,30,'<',13)+p(72,'m','u')+heart(88,20,.8),'명예가 재물보다 나아요','22:1'],
 [g+zz1(82)+house(24,1.2)+p(24,'m','',.4)+tilt(60,'m',10,'r'),'슬기로운 이는 피해요','22:3'],
 [g+house(28,1.5)+txt(28,16,'사자?',9)+lion(78,1),'사자가 있다 핑계해요','22:13'],
 [g+coin(18,46,3)+`<path d="M44 34 q-10 -14 -18 -6 q8 0 10 8Z M50 34 q10 -14 18 -6 q-8 0 -10 8Z" ${F('#fff')}/>`+`<circle cx="47" cy="36" r="6" ${F(L2)}/>`+arr(68,24,88,12),'재물이 날아가요','23:5'],
 [river(44)+lie(44,'m',.7,40)+cup(78,30,1.3),'취하면 바다에 누워요','23:34'],
 [g+rope(20,40,40,40)+p(50,'m','c')+p(74,'m','G')+arr(18,26,8,26),'끌려가는 이를 건져요','24:11'],
 [g+tilt(26,'m',55,'d',.8)+arr(50,46,58,30)+p(78,'m','u'),'일곱 번 넘어져도 일어나요','24:16'],
 [g+thorn(22,1.1)+thorn(42,1.3)+ruin(74,.8),'게으른 이의 밭이에요','24:31'],
]);
day(201,[
 [g+bowl1(50)+fruit(42,32,1.4)+fruit(52,30,1.4)+fruit(60,33,1.3),'은 쟁반에 금 사과래요','25:11'],
 [g+sun(20,16,1)+cup(48,36,1.7)+p(78,'m','u'),'얼음 냉수 같아요','25:13'],
 [g+p(26,'m','g')+bread(44,34,1.2)+cup(58,38,1)+p(80,'s','c'),'원수에게 먹이래요','25:21'],
 [g+door(30,1.4)+arr(48,28,60,28)+bed(78,.9)+lie(79,'m',.5,45),'문짝처럼 침상에서 돌아요','26:14'],
 [g+sword(38,34,1.2,45)+sword(58,34,1.2,-45)+burst(48,28,.5),'철이 철을 날카롭게 해요','27:17'],
 [g+tilt(30,'m',14,'u')+ln('M10 30 h10 M8 40 h10',1.4)+txt(74,30,'아무도',9),'쫓는 이 없이 도망해요','28:1'],
 [g+p(30,'m','c')+heart(56,28,1.2)+rays(86,6),'자복하면 불쌍히 여김받아요','28:13'],
 [g+p(30,'m','c')+rope1(56)+rays(86,6),'두려움은 올무예요','29:25'],
]);
day(202,[
 [g+p(28,'m','u')+wind1(54)+txt(46,16,'?',11),'누가 바람을 모았나요','30:4'],
 [g+shield(34,32,2.2)+scroll(66,32,1.3),'말씀은 방패가 돼요','30:5'],
 [g+p(26,'m','u')+bread(52,34,1.4)+xm(72,22,.8)+coin(80,48,3)+rays(90,4),'오늘 양식을 구해요','30:8'],
 [g+rock(50,2.1)+rab1(50)+rab1(82),'사반은 바위에 살아요','30:26'],
 [g+p(26,'w','r')+p(62,'K','')+cup(82,36,1)+xm(82,22,.8),'어머니가 술을 말려요','31:4'],
 [g+p(34,'K','u')+say(52,18)+p(70,'m','c',.7)+p(84,'k','c'),'약한 이 위해 입을 열어요','31:8–9'],
 [night+lamp1(18)+p(46,'w','g')+bread(65,36,1.2)+p(82,'k','u'),'새벽에 음식을 나눠요','31:15'],
 [g+p(30,'w','g',1)+bread(50,32,1.2)+p(70,'m','l',.75)+heart(88,18,.8),'곤고한 이에게 손을 펴요','31:20'],
]);
day(203,[
 [g+sun(16,18,.9)+ln('M28 14 Q54 2 80 18',1.4,'3 3')+arr(74,14,82,20)+mv(0,14,wind1(34)),'해도 바람도 돌아와요','1:5–6'],
 [g+house(15,.8)+vine(46,1)+coin(60,50,3)+p(86,'K','u'),'모두 가져 보았어요','2:4–8'],
 [g+wind1(40)+p(22,'K','g')+txt(76,44,'헛되다',10),'바람을 잡는 것 같아요','2:11'],
 [g+tree(20,54,1.2)+arr(34,34,44,34)+stump1(56)+arr(68,34,78,34)+wheat(90,54,.8),'심을 때 뽑을 때','3:2'],
 [g+p(20,'m','u')+note(38,20)+tear1(50)+p(78,'m','c')+tear(71,28),'울 때 웃을 때','3:4'],
 [stars(8,0)+g+p(34,'m','u')+heart(34,14,.7)+rays(82,8),'영원을 사모하게 하세요','3:11'],
 [g+tilt(40,'m',35,'g')+p(66,'m','G'),'친구가 일으켜 주어요','4:9–10'],
 [g+temple(68,1.2)+p(26,'m','c')+txt(26,12,'쉿',9),'말을 적게 하래요','5:1–2'],
]);
day(204,[
 [g+house(28,1.3)+tear(28,22)+txt(54,30,'>',12)+table(78,.9),'초상집이 더 나아요','7:2'],
 [g+sun(24,18,1)+tear1(50)+cloud(78,18,.7)+ln('M70 32 l-2 7 M79 32 l-2 7 M88 32 l-2 7',1.4),'좋은 날 힘든 날','7:14'],
 [g+table(46,1.2)+p(18,'m','u')+p(74,'w','u')+cup(46,34,.8),'기쁘게 먹으래요','9:7'],
 [g+city(78,.8)+chariot(12,48,.6)+p(42,'m','u',.8)+txt(56,18,'?',10),'지혜자를 잊었어요','9:14–15'],
 [river(46)+bread(40,44,1.6)+bread(60,48,1.4)+p(16,'m','g',.6),'떡을 물 위에 던져요','11:1'],
 [g+p(34,'y','u')+sun(78,16,1)+note(56,20),'청년의 날을 기뻐해요','11:9'],
 [g+p(26,'y','u')+arr(44,34,56,34)+p(74,'e','')+rays(90,4),'창조주를 기억해요','12:1'],
 [g+p(30,'e','c')+scroll(58,32,1.6)+rays(86,8),'결론은 하나님 경외예요','12:13'],
]);
day(205,[
 [g+sun(20,16,1)+vine(50,1.3)+p(82,'w','c',.8),'포도원을 지켰어요','1:6'],
 [g+eph1(20)+ln('M20 41 V54')+eph1(44)+ln('M44 41 V54')+bird(70,20,1)+sun(90,14,.6),'겨울이 가고 꽃이 펴요','2:11–12'],
 [g+hill1()+deer2(28)+p(80,'w','u',.8),'노루처럼 달려와요','2:8–9'],
 [night+p(30,'w','c')+moon(82,16)+city(72,.7)+txt(46,20,'?',10),'밤에 그를 찾아요','3:1–2'],
 [night+door(56,1.4)+p(26,'y','r')+ln('M38 28 l3 -3 M40 34 h4',1.4),'문을 두드려요','5:2'],
 [g+door(24,1.3)+p(62,'w','u')+arr(80,34,94,34)+tear(54,28),'문을 여니 없어요','5:6'],
 [g+p(38,'y','g')+p(62,'w','l')+heart(50,14,1.1)+eph1(88),'서로에게 속했어요','6:3'],
 [river(44)+fire(50,40,2)+rays(84,4),'물로도 끌 수 없어요','8:6–7'],
]);
day(206,[
 [rays(82,8)+g+p(20,'m','r')+A('cow',52,.9)+A('donkey',78,.8),'소도 주인을 알아요','1:3'],
 [g+altar(28,54,1,1)+A('ram',50,.7)+p(78,'m','s'),'제물만 많이 드려요','1:11'],
 [rays(84,8)+g+p(30,'m','u')+txt(62,40,'오라',13),'와서 이야기하자 하세요','1:18'],
 [g+mt(56,56,34)+temple(56,.45)+p(10,'m','r',.6)+p(24,'w','r',.6)+p(88,'m','l',.6),'모든 민족이 산에 와요','2:2–3'],
 [g+sword(24,36,1,0)+arr(40,34,54,34)+G(76,34,1,ln('M-14 14 L8 -8',2.2)+ln('M8 -8 q8 0 8 10',2.6)),'칼로 보습을 만들어요','2:4'],
 [g+hill1()+vine(66,1.1)+p(16,'m','r',.8)+tower(91,.45),'포도원을 가꾸셨대요','5:2'],
 [g+vine(30,1.1)+p(68,'m','c')+txt(86,20,'?',12),'들포도가 맺혔어요','5:2'],
 [g+house(16,.7)+house(38,.8)+house(62,.9)+house(86,.7)+tear(50,14),'집에 집을 이어요','5:8'],
]);
day(207,[
 [g+throne(50,1.3)+rays(50,4)+cloud(18,16,.7)+cloud(82,16,.7),'높이 들린 보좌를 봐요','6:1'],
 [g+temple(62,1.2)+smoke(62,20)+p(18,'m','c'),'문지방이 흔들려요','6:4–5'],
 [g+altar(74,54,.9,1)+fire(44,26,.6)+p(24,'m','g')+arr(64,28,52,27),'숯불이 입에 닿아요','6:6–7'],
 [rays(84,8)+g+p(36,'m','u')+arr(56,34,72,26),'나를 보내소서','6:8'],
 [g+tree(16,54,1)+tree(34,54,1.1)+mv(0,0,wind1(52))+p(82,'K','c'),'왕의 마음이 흔들려요','7:2'],
 [g+p(26,'m','r')+p(72,'K','l')+txt(50,18,'구하라',10),'징조를 구하라 하세요','7:11'],
 [stars(7,0)+g+baby(50,42,1.6)+rays(50,6),'임마누엘이라 부른대요','7:14'],
 [mt(26,40,30)+river(46)+p(82,'m','l',.7),'실로아 물은 천천히','8:6'],
]);
day(208,[
 [night+g+p(24,'m','r')+p(44,'w','r')+rays(82,8),'어둔 땅에 빛이 와요','9:2'],
 [stars(7,0)+g+baby(50,42,1.6)+crown(50,16,.9),'한 아기가 났어요','9:6'],
 [g+tree(76,54,1.1)+axe1(52,26)+p(18,'m','r'),'도끼가 자랑해요','10:15'],
 [g+stump1(28)+tree(60,54,.4)+arr(40,38,50,38)+stump1(86),'큰 나무가 찍혀요','10:33–34'],
 [rays(80,8)+g+stump1(44)+leaf1(44,34),'그루터기에 싹이 나요','11:1'],
 [g+p(24,'K','r')+G(54,38,.6,scale(0,0))+p(84,'e',''),'가난한 이를 살펴요','11:4'],
 [g+lion(26,.8)+A('sheep',58,.8)+p(84,'y','l'),'이리와 어린 양이','11:6'],
 [g+well(50,54,1.4)+p(20,'w','r')+jar(80,46,1.4),'기쁨으로 물을 길어요','12:3'],
]);
day(209,[
 [g+city(50,1.3)+crown(50,12,.9),'바벨론이 뽐냈어요','13:19'],
 [stars(7,0)+g+tower(50,1.1)+p(20,'K','u')+arr(74,44,74,16),'하늘에 오르겠대요','14:13'],
 [g+pit(66,1.2)+star(66,14,1)+arr(66,22,66,34)+p(22,'m','u'),'별처럼 떨어졌어요','14:12'],
 [rays(82,8)+g+map(16,24,50,28),'온 세계에 정하셨어요','14:26'],
 [night+g+house(24,.8)+p(52,'w','c')+p(74,'m','c')+tear(62,18),'모압이 밤에 울어요','15:1–3'],
 [g+throne(60,1.1)+tent(20,54,.7)+heart(60,12,.8),'인자함 위에 선 보좌','16:5'],
 [g+ruin(66,1.1)+A('sheep',14,.7)+A('sheep',32,.6),'빈 성에 양이 누워요','17:2'],
 [rays(82,8)+g+p(40,'m','u')+idol(14,.7),'지으신 이를 바라봐요','17:7'],
]);
day(210,[
 [river(46)+reed(74,3)+cloud(24,16,.8)+ship(40),'구스의 배가 떠나요','18:2'],
 [g+ln('M4 54 q10 -4 20 0 t20 0 t20 0 t20 0 t14 0',1.4)+fish(40,46,1)+p(76,'m','c'),'나일 강이 말라요','19:5–8'],
 [g+map(10,34,24,20)+ln('M36 44 H60',2.4)+map(62,34,26,22)+heart(50,24,.8),'큰길로 이어져요','19:23'],
 [g+p(34,'m','r')+sandal(62,50,1.1)+sandal(80,50,1.1)+txt(66,20,'3년',11),'벗은 발로 다녀요','20:3'],
 [night+tower(66,1.3)+g+moon(22,16)+p(28,'m','u'),'밤이 어떻게 되었나요','21:11'],
 [g+table(56,1.2)+p(24,'m','u')+p(86,'m','u')+cup(56,32,.9),'울 날에 잔치를 해요','22:12–13'],
 [g+door(66,1.3)+G(30,34,1,ln('M-14 0 H12 M8 0 v6 M12 0 v6',2.4)+''),'다윗 집의 열쇠예요','22:22'],
 [river(46)+ship(50)+tear(50,14),'두로의 배가 울어요','23:1'],
]);
day(211,[
 [g+tear1(50)+house(20,.7)+ruin(80,.8),'땅이 갈라져요','24:19'],
 [g+harp1(28)+xm(28,14,.8)+cup(70,40,1.4)+xm(70,16,.8),'노래가 그쳤어요','24:8–9'],
 [g+mt(50,70,20)+table(50,1.1)+p(18,'m','r',.8)+p(82,'w','l',.8),'산에서 잔치를 여세요','25:6'],
 [rays(82,8)+g+p(38,'w','c')+tear(54,22)+arr(58,26,68,14),'눈물을 씻겨 주세요','25:8'],
 [g+gate(56,1.2)+p(16,'m','r',.8)+p(94,'w','l',.7),'성문을 열어라','26:2'],
 [g+p(36,'m','g')+heart(56,24,1)+rays(84,8),'평강으로 지키세요','26:3'],
 [rays(82,8)+g+lie(24,'m',.8)+arr(44,44,52,34)+p(64,'m','u'),'누운 이가 일어나요','26:19'],
 [g+vine(40,1.2)+vine(72,1)+cloud(56,10,.5)+ln('M50 18 l-2 5 M56 18 l-2 5 M62 18 l-2 5',1.4),'포도원에 물을 주세요','27:3'],
]);
day(212,[
 [g+table(50,1.1)+wine(50,1)+tilt(20,'m',12,'g')+crown(82,38,1),'술에 비틀거려요','28:1, 7'],
 [rays(82,8)+g+stone(50,46,2.4)+brick(20,44,2),'시온에 돌을 두세요','28:16'],
 [g+p(30,'m','g')+note(46,14)+heart(80,36,1.1)+dots(3,62,34,10,2,1,'#4a4a4a'),'마음은 멀리 있어요','29:13'],
 [g+A('camel',34,1)+chest1(76)+sun(86,14,.7),'애굽에 보물을 보내요','30:6'],
 [g+p(20,'m','c')+chariot(48,48,.7)+arr(66,34,86,34),'말 타고 달아나겠대요','30:16'],
 [rays(82,8)+g+door(30,1.2)+p(60,'m','l'),'은혜 주려 기다리세요','30:18'],
 [g+ln('M10 54 Q46 48 60 20',2)+p(44,'m','r')+txt(78,24,'바른길',9),'이 길로 가라 하세요','30:21'],
 [bird(30,14,1.1)+bird(56,10,1)+bird(78,16,1.1)+g+city(52,1),'새처럼 지키세요','31:5'],
]);
day(213,[
 [g+throne(28,1)+p(62,'K','u')+G(84,40,.5,scale(0,0)),'공의로 다스리는 왕','32:1'],
 [wind1(18)+g+rock(62,1.3)+p(84,'m','c',.8),'광풍을 피하는 곳 같아요','32:2'],
 [g+ruin(38,1.2)+thorn(78,1),'궁전이 비었어요','32:14'],
 [rays(84,8)+g+tree(24,54,1)+wheat(48,54,1)+wheat(58,54,.9)+arr(74,24,62,34),'영을 부어 주세요','32:15'],
 [g+thorn(24,1.2)+thorn(54,1)+bird(80,30,1.1),'가시나무만 자라요','34:13'],
 [sun(16,16,.9)+g+eph1(34)+ln('M34 41 V54')+eph1(56)+ln('M56 41 V54')+eph1(78)+ln('M78 41 V54'),'사막에 꽃이 펴요','35:1'],
 [g+tilt(34,'m',14,'c')+p(58,'m','l')+heart(48,14,.8),'약한 손을 잡아요','35:3'],
 [rays(84,8)+g+p(20,'m','u',.8)+p(40,'w','r',.8)+p(60,'k','u',.7)+note(74,30),'노래하며 돌아와요','35:10'],
]);
day(214,[
 [g+city(66,1.2)+p(14,'s','r')+spear(28,30,1),'랍사게가 외쳐요','36:13'],
 [g+city(50,1.2)+p(12,'m','c',.7)+p(88,'m','c',.7),'백성은 잠잠했어요','36:21'],
 [rays(84,8)+g+p(28,'K','g')+scroll(56,46,1.5),'편지를 펴 놓았어요','37:14'],
 [rays(84,8)+g+p(34,'K','u')+tab(62,1),'기도하는 왕','37:16–20'],
 [night+g+tent(24,54,.8)+tent(52,54,.7)+tent(78,54,.8)+moon(84,14),'그 밤에 물러가요','37:36–37'],
 [g+bed(50,1.2)+tear(30,20)+crown(84,46,.9),'벽을 향해 울어요','38:2–3'],
 [rays(84,8)+g+p(34,'K','u')+txt(62,28,'15년',11),'15년을 더하셨어요','38:5'],
 [g+chest1(34)+p(64,'K','l')+p(86,'m','c',.9)+coin(34,20,2),'보물을 다 보였어요','39:2'],
]);
day(215,[
 [rays(84,8)+g+p(30,'w','c')+heart(54,26,1.2),'내 백성을 위로하라','40:1'],
 [g+mt(20,30,26)+mt(84,28,24)+ln('M50 54 L50 34',3,'4 3')+txt(50,22,'길',11),'광야에 길을 내요','40:3'],
 [g+p(30,'m','l')+A('sheep',56,.9)+A('sheep',76,.6)+rod(16,34,1),'목자같이 먹이세요','40:11'],
 [stars(9,0)+g+p(30,'m','u')+arr(46,24,62,14),'별 이름을 부르세요','40:26'],
 [bird(30,14,1.6)+bird(66,22,1.3)+g+p(50,'m','u',.7),'독수리처럼 올라가요','40:31'],
 [g+reed(40,2)+p(70,'m','l')+heart(52,16,.7),'상한 갈대도 안 꺾어요','42:3'],
 [river(42)+rays(84,6)+p(40,'m','u',.8),'물 가운데 함께하세요','43:2'],
 [g+mt(22,34,26)+river(50)+tree(70,50,.8)+cloud(74,12,.7),'광야에 강을 내세요','43:19'],
]);
day(216,[
 [g+tree(66,54,1.2)+axe1(40,28)+p(18,'m','r'),'나무를 베어 와요','44:14'],
 [g+fire(34,48,1.6)+bread(34,22,1)+p(66,'m','l'),'절반으로 불을 때요','44:16'],
 [g+idol(70,1.2)+p(34,'m','g'),'남은 것에 절해요','44:17'],
 [cloud(26,14,.9)+cloud(66,12,.7)+arr(46,28,86,16)+g+p(24,'m','u'),'죄를 안개같이','44:22'],
 [rays(84,8)+g+p(34,'K','r')+crown(66,40,1),'고레스를 붙드세요','45:1'],
 [g+p(24,'m','c')+p(76,'m','c')+mv(0,-22,idol(50,.7))+ln('M28 32 H72',2),'우상은 메고 다녀요','46:7'],
 [rays(84,8)+g+baby(24,48,1)+arr(38,46,50,46)+p(66,'e',''),'백발까지 품으세요','46:4'],
 [g+city(24,.9,1)+p(56,'m','r',.8)+p(76,'w','r',.8)+note(66,16),'바벨론에서 나와요','48:20'],
]);
day(217,[
 [g+p(28,'m','c')+tear(42,20)+rays(84,8),'헛되이 수고했대요','49:4'],
 [g+lamp(30,1.1)+map(52,28,40,24)+arr(38,26,52,34),'이방의 빛이 돼요','49:6'],
 [g+p(40,'w','c')+baby(62,46,1.2)+heart(62,24,.9),'어미가 젖먹이를','49:15'],
 [rays(84,8)+g+p(28,'w','u')+heart(60,34,2.2)+txt(60,36,'너',10),'손바닥에 새기셨어요','49:16'],
 [sun(18,18,.9)+g+p(44,'m','c')+say(64,18,1),'아침마다 들어요','50:4'],
 [g+p(50,'m','c')+rock(80,1)+arr(14,30,34,30),'얼굴이 부싯돌 같아요','50:7'],
 [mt(30,34,30)+ln('M66 20 q8 -8 16 0 M66 28 q8 -8 16 0',1.5)+g+p(80,'w','u',.7),'깨소서 깨소서','51:9'],
 [g+p(30,'w','c')+cup(58,34,1.4)+xm(58,16,.8)+rays(84,6),'비틀걸음 잔을 거두세요','51:22'],
]);
day(218,[
 [mt(50,80,30)+p(44,'m','u',.7)+trump(66,14,.9)+g,'좋은 소식의 발','52:7'],
 [g+p(50,'m','c')+p(16,'m','s',.8)+p(84,'w','s',.8),'사람들이 놀라요','52:14'],
 [g+stump1(24)+leaf1(24,34)+p(66,'m','c'),'고운 모양이 없어요','53:2'],
 [g+p(30,'m','c')+sack(44,34,1.3)+p(70,'m','c',.8)+p(88,'w','c',.8),'우리 슬픔을 졌어요','53:4'],
 [g+A('sheep',30,1)+A('sheep',62,.7)+A('sheep',86,.7)+arr(52,36,46,24)+arr(76,36,86,24),'다 제 길로 갔어요','53:6'],
 [g+p(20,'m','r')+A('sheep',54,1.2)+txt(76,28,'…',14),'입을 열지 않았어요','53:7'],
 [sun(80,16,1)+g+tent(56,54,1)+p(20,'w','u')+note(36,16),'노래할지어다','54:1'],
 [g+well(24,54,1)+p(56,'w','u')+p(80,'m','l')+txt(68,14,'오라',10),'값없이 오라 하세요','55:1'],
]);
day(219,[
 [g+temple(50,1.1)+p(12,'m','r',.7)+p(88,'w','l',.7),'이방인도 데려오세요','56:7'],
 [rays(84,8)+g+p(34,'m','g')+heart(56,34,1),'겸손한 마음에 사세요','57:15'],
 [g+p(24,'m','g')+p(68,'m','r')+brick(86,48,2),'금식하며 일을 시켜요','58:3'],
 [g+p(34,'m','r')+p(66,'m','l')+txt(50,22,'!',14),'금식하며 다투어요','58:4'],
 [g+p(30,'m','r')+bread(50,36,1.3)+p(72,'k','l'),'양식을 나누어요','58:7'],
 [sun(22,18,1)+well(70,54,1.1)+eph1(44)+ln('M44 41 V54')+g,'물 댄 동산 같아요','58:11'],
 [rays(84,8)+g+p(22,'m','c')+wall6(52),'죄가 사이를 막아요','59:2'],
 [g+shield(34,34,1.4)+sword(66,34,1.2,0)+rays(50,2),'친히 갑옷을 입으세요','59:17'],
]);
day(220,[
 [night+rays(50,4)+g+city(50,1),'빛이 이르렀어요','60:1–2'],
 [g+A('camel',24,.9)+A('camel',56,.8)+city(86,.5),'낙타가 모여 와요','60:6'],
 [g+gate(50,1.2)+sun(20,16,.8)+moon(82,16),'문을 닫지 않아요','60:11'],
 [g+p(30,'m','r')+bars(56,24,26,30)+arr(84,40,96,40),'갇힌 자를 놓아요','61:1'],
 [g+p(34,'w','u')+crown(34,8,.9)+eph1(66)+ln('M66 41 V54'),'재 대신 화관을','61:3'],
 [g+sheaf(24,1)+plot(44,40,46,14,4)+ln('M58 40 v-7 M70 40 v-8 M82 40 v-7',1.6),'새싹처럼 돋아나요','61:11'],
 [g+p(38,'m','r')+p(62,'w','l')+heart(50,12,1.1),'신부처럼 기뻐하세요','62:5'],
 [night+g+city(56,1.1)+p(56,'m','u',.55)+moon(16,16),'파수꾼이 쉬지 않아요','62:6'],
]);
day(221,[
 [mt(76,36,30)+g+p(30,'m','r')+wine(54,.8),'붉은 옷을 입었어요','63:1–3'],
 [rays(84,8)+g+p(28,'m','c')+p(50,'w','c')+heart(40,12,1),'환난에 함께하셨어요','63:9'],
 [cloud(22,12,.9)+cloud(80,12,.9)+rays(50,4)+g+p(50,'m','u',.8),'하늘을 가르소서','64:1'],
 [g+jar(62,44,2)+p(30,'m','r')+rays(84,6),'우리는 진흙이에요','64:8'],
 [rays(20,8)+arr(36,24,54,34)+g+p(70,'m','c')+arr(82,40,94,40),'종일 손을 펴셨어요','65:2'],
 [rays(50,4)+sun(16,18,.8)+hill1()+tree(28,46,.7)+tree(76,48,.8)+g,'새 하늘과 새 땅','65:17'],
 [g+house(24,.9)+vine(54,1)+p(82,'m','u'),'포도를 심고 먹어요','65:21'],
 [g+p(44,'w','c')+p(66,'k','c')+heart(56,10,1),'어머니같이 위로하세요','66:13'],
]);
const eye2=(x,y,s)=>G(x,y,s||1,`<path d="M-12 0 Q0 -10 12 0 Q0 10 -12 0Z" ${F('#fff')}/><circle r="4" fill="${M}"/>`);
const pot1=(x,s)=>G(x,54,s||1,`<path d="M-14 -18 H14 Q18 -4 8 0 H-8 Q-18 -4 -14 -18Z" ${F(L2)}/>`+ln('M-6 -23 q-3 -4 0 -8 M4 -23 q3 -4 0 -8',1.4));
const wheel1=(x,y,s)=>G(x,y,s||1,`<circle r="11" ${F('#fff')}/><circle r="3" ${F(L2)}/>`+ln('M0 -11 V11 M-11 0 H11 M-8 -8 L8 8 M8 -8 L-8 8',1));
const belt1=(x,y,s)=>G(x,y,s||1,`<path d="M-16 -4 H16 V4 H-16Z M8 4 L5 16 L12 15 L14 4Z" ${F(L2)}/>`);
const pit2=(x)=>G(x,54,1,`<path d="M-20 0 V-30 H-14 V0 M14 0 V-30 H20 V0" ${F(L)}/>`+ln('M-14 0 H14',2));
day(222,[
 [rays(84,8)+g+p(34,'y','c')+say(56,18,1),'나는 아이라 했어요','1:6'],
 [g+p(20,'y','r')+ln('M40 54 Q52 34 78 22 M56 38 l10 2 M64 30 l4 -10',2)+eph1(82),'살구나무 가지를 봐요','1:11'],
 [g+pot1(60,1.2)+p(22,'y','c'),'끓는 가마를 봐요','1:13'],
 [g+p(38,'m','r')+p(62,'w','l')+heart(50,12,1)+mt(88,16,16),'첫사랑을 기억하세요','2:2'],
 [g+well(20,54,1)+xm(20,28,.8)+p(50,'m','r')+pit(82,.8),'샘을 두고 웅덩이를','2:13'],
 [g+basin(50,1.2)+p(18,'w','r')+tear(80,22),'씻어도 남아 있어요','2:22'],
 [mt(28,34,26)+tree(28,30,.5)+g+p(70,'w','c')+idol(48,.7),'산마다 우상을 두어요','3:6'],
 [rays(84,8)+g+p(28,'m','c')+arr(46,34,66,22)+txt(38,14,'돌아오라',9),'돌아오라 부르세요','3:22'],
]);
day(223,[
 [g+p(28,'m','r')+trump(56,24,1.2)+city(84,.6),'나팔을 불어요','4:5'],
 [g+lion(40,1.1)+tree(80,54,1),'사자가 올라와요','4:7'],
 [g+p(40,'m','c')+heart(64,28,1.2)+zz1(80),'창자가 아파 울어요','4:19'],
 [g+house(18,.8)+house(84,.8)+p(50,'m','u')+txt(66,16,'?',12),'한 사람을 찾으세요','5:1'],
 [river(42)+ln('M4 54 q24 -4 48 0 t48 0',2.4)+rays(84,6),'모래로 바다를 막아요','5:22'],
 [g+p(28,'m','r')+p(68,'m','c')+txt(48,14,'평강',10)+tear(84,24),'평강하다 하지만','6:14'],
 [g+ln('M50 54 L50 40 L26 20 M50 40 L76 20',2.2)+p(22,'m','c',.7)+txt(80,38,'옛길',9),'옛적 길을 물으래요','6:16'],
 [g+p(30,'m','S')+xm(56,22,.9)+p(78,'m','c'),'가지 않겠대요','6:16'],
]);
day(224,[
 [g+temple(66,1.2)+p(20,'m','u'),'성전 문에서 외쳐요','7:2'],
 [g+temple(66,1)+p(16,'m','c',.8)+p(32,'w','c',.8)+say(40,14,.9),'성전이라 안심해요','7:4'],
 [g+cave(56,1.2)+sack(24,44,1)+p(84,'m','c',.8),'도둑의 소굴 같대요','7:11'],
 [g+ruin(56,1.2)+p(16,'m','r',.8),'실로에 가 보래요','7:12'],
 [bird(26,14,1.1)+bird(56,20,1)+arr(70,24,90,24)+g+p(50,'m','c',.7),'새도 때를 알아요','8:7'],
 [g+p(50,'m','c')+tear(36,26)+tear(64,26)+tear(32,40)+tear(68,40),'눈물이 샘이 되면','9:1'],
 [rays(84,8)+g+coin(20,46,2)+sword(38,38,.8,0)+xm(30,18,.8)+p(66,'m','u'),'하나님 앎을 자랑해요','9:24'],
 [g+pillar2(52,1.1)+bird(78,20,.8)+p(20,'m','c',.9),'둥근 기둥 같아요','10:5'],
]);
day(225,[
 [rays(84,8)+g+tabl(50,40,1.3)+p(20,'m','c'),'언약을 다시 읽어요','11:3'],
 [g+A('sheep',42,1.1)+p(76,'m','S')+p(90,'m','c',.8),'순한 어린 양 같았어요','11:19'],
 [g+p(34,'m','u')+txt(56,16,'왜?',11)+rays(84,8),'왜 악인이 잘되나요','12:1'],
 [g+A('horse',62,1.1)+p(24,'m','r')+ln('M80 34 h10 M82 42 h10',1.5),'말과 경주하겠느냐','12:5'],
 [g+p(30,'m','c')+belt1(66,34,1.2),'베 띠를 띠었어요','13:2'],
 [river(48)+rock(62,1.3)+p(24,'m','r',.8)+belt1(62,30,.5),'바위틈에 감췄어요','13:4–5'],
 [g+p(26,'m','c')+belt1(66,34,1.2)+xm(66,34,1.4),'띠가 썩었어요','13:7'],
 [rays(84,8)+g+p(50,'m','c')+heart(50,12,1),'띠처럼 가까이 두려고','13:11'],
]);
day(226,[
 [sun(80,16,1)+g+tear1(40)+jar(70,48,1.2),'땅이 갈라졌어요','14:3–4'],
 [sun(80,16,1)+g+deer1(46),'사슴도 풀이 없어요','14:5'],
 [g+p(36,'m','u')+rays(84,8)+tear(54,24),'백성 위해 빌어요','14:7'],
 [g+p(30,'m','u')+scroll(62,38,1.3)+heart(62,14,.9),'말씀은 내 기쁨','15:16'],
 [g+ln('M16 54 q10 -10 22 -4 t26 -2 t28 -4',1.6,'3 3')+p(50,'m','c',.9)+txt(72,18,'…',14),'마른 시내 같아요','15:18'],
 [sun(80,16,1)+g+thorn(50,1.1),'사막의 떨기나무','17:6'],
 [sun(16,16,.9)+tree(54,50,1.5)+river(50),'물가에 심은 나무','17:8'],
 [rays(84,8)+g+p(34,'m','c')+heart(62,34,1.6)+txt(62,20,'?',9),'마음을 살피세요','17:10'],
]);
day(227,[
 [g+table1(56)+jar(56,28,1.6)+p(20,'m','r'),'토기장이가 빚어요','18:3'],
 [g+potbr1(36)+arr(52,40,64,40)+jar(80,44,1.8),'다른 그릇을 만들어요','18:4'],
 [rays(84,8)+g+p(30,'m','c')+jar(60,46,1.8),'너희는 진흙 같아요','18:6'],
 [g+p(30,'m','S')+say(50,16,1)+p(76,'m','S'),'우리 계획대로 할래요','18:12'],
 [g+p(24,'m','u')+potbr1(60)+p(88,'m','c',.8),'옹기를 깨뜨렸어요','19:10'],
 [g+p(50,'m','c')+ln('M30 48 H70 M36 44 V54 M64 44 V54',3),'나무 고랑에 채워요','20:2'],
 [g+p(40,'m','c')+fire(66,42,1.7)+xm(20,24,.7),'속에서 불이 붙어요','20:9'],
 [rays(84,8)+g+p(30,'m','c')+shield(62,34,1.4),'용사처럼 함께하세요','20:11'],
]);
day(228,[
 [g+ln('M50 54 L50 42 L24 24 M50 42 L78 24',2.4)+txt(22,16,'생명',9)+txt(80,16,'사망',9),'두 길을 두셨어요','21:8'],
 [g+house(64,1.7)+p(20,'K','r'),'넓은 집을 지어요','22:14'],
 [g+p(30,'K','l')+p(56,'w','c')+p(74,'k','c')+heart(44,12,.8),'가난한 이를 도왔어요','22:16'],
 [g+p(16,'m','S')+A('sheep',44,.8)+A('sheep',66,.7)+A('sheep',88,.6)+arr(56,30,76,18),'목자가 양을 흩어요','23:1'],
 [rays(84,8)+g+stump1(44)+leaf1(44,34)+crown(64,34,.8),'의로운 가지를 세워요','23:5'],
 [g+p(22,'m','r')+zz(38,14)+p(70,'m','c')+scroll(88,40,.8),'꿈을 말씀이라 해요','23:25–28'],
 [g+fire(30,44,1.8)+hammer(70,36,1.6,0),'말씀은 불과 방망이','23:29'],
 [g+basin(28,1)+fruit(24,34,1)+fruit(32,34,1)+basin(72,1)+xm(72,30,1),'무화과 두 광주리','24:1–2'],
]);
day(229,[
 [sun(18,18,1)+g+p(48,'m','u')+txt(76,24,'23년',11),'꾸준히 말했어요','25:3'],
 [g+city(28,.8)+arr(46,40,60,40)+txt(80,38,'70년',12),'칠십 년을 섬겨요','25:11'],
 [rays(84,8)+g+cup(50,36,1.8)+map(8,34,24,20),'진노의 잔을 마셔요','25:15'],
 [g+temple(66,1.1)+p(20,'m','u'),'성전 뜰에서 전해요','26:2'],
 [g+p(50,'m','c')+p(26,'m','S')+p(74,'m','S')+p(90,'p','c',.8),'붙잡아 죽이려 해요','26:8'],
 [g+p(28,'e','r')+scroll(56,40,1.2)+p(82,'m','c'),'미가의 말을 기억해요','26:17–18'],
 [g+p(30,'K','g')+heart(54,20,.9)+rays(84,8),'히스기야는 간구했죠','26:19'],
 [g+p(38,'m','l')+p(58,'m','c')+shield(20,38,1),'아히감이 지켜 주어요','26:24'],
]);
day(230,[
 [g+p(50,'m','c')+ln('M30 28 H70 M38 28 V36 M62 28 V36',3),'목에 멍에를 멨어요','27:2'],
 [g+p(26,'m','r')+p(72,'m','c')+txt(48,14,'2년',11),'두 해면 끝난대요','28:3'],
 [g+p(28,'m','u')+ln('M40 24 L54 30 M60 22 L76 28',3)+p(84,'m','c'),'멍에를 꺾었어요','28:10'],
 [g+ln('M26 34 H74 M36 34 V46 M64 34 V46',5),'쇠 멍에를 만들었대요','28:13'],
 [g+p(20,'m','r')+scroll(46,38,1.2)+arr(60,38,76,38)+city(90,.4),'편지를 보내요','29:1'],
 [g+house(26,1)+tree(56,54,.9)+p(80,'k','u'),'집을 짓고 심으래요','29:5'],
 [g+city(66,1)+p(22,'m','g')+heart(66,14,.9),'그 성의 평안을 빌어요','29:7'],
 [rays(84,8)+g+p(34,'m','u')+sun(60,30,.8),'미래와 희망을 주세요','29:11'],
]);
day(231,[
 [g+p(40,'m','c')+zz1(66)+zz1(76)+tear(24,24),'고칠 수 없는 상처','30:12'],
 [rays(84,8)+g+p(40,'m','c')+leaf1(62,34)+heart(62,18,.8),'새 살이 돋아요','30:17'],
 [rays(84,8)+g+p(28,'w','u')+tamb(48,22)+p(68,'w','u',.9),'소고 들고 춤춰요','31:4'],
 [g+p(50,'w','c')+tear(36,26)+tear(64,26)+cloud(80,14,.6),'라헬이 울어요','31:15'],
 [g+p(22,'w','u')+arr(66,40,46,40)+p(76,'k','r')+p(90,'k','u',.8),'자녀가 돌아와요','31:17'],
 [g+tabl(28,42,1.2)+xm(28,24,.7)+arr(46,38,58,38)+heart(76,36,2),'마음에 새기세요','31:33'],
 [rays(84,8)+g+dots(6,16,30,26,14,2,'#4a4a4a')+xm(30,38,1.6)+p(64,'m','u'),'죄를 기억 않으세요','31:34'],
 [sun(20,18,.9)+moon(50,16)+star(76,18,1)+river(46),'해와 달처럼 분명해요','31:35–36'],
]);
day(232,[
 [g+city(56,1)+p(12,'s','r',.8)+p(92,'s','l',.8)+spear(24,34,.8),'성이 에워싸였어요','32:2'],
 [g+bars(20,24,28,30)+p(34,'m','c',.8)+p(74,'m','l'),'사촌이 찾아왔어요','32:8'],
 [g+scale(50,54)+coin(30,40,2)+p(88,'m','l',.9),'은을 달아 주었어요','32:9–10'],
 [g+scroll(26,40,1)+arr(42,38,54,38)+jar(74,44,2),'증서를 토기에 담아요','32:14'],
 [g+p(34,'m','u')+txt(56,18,'왜?',11)+rays(84,8),'까닭을 여쭈어요','32:25'],
 [rays(84,8)+mt(40,50,34)+g,'못 할 일이 있겠느냐','32:27'],
 [rays(84,8)+g+bars(22,22,30,32)+p(37,'m','u',.8),'내게 부르짖으라','33:3'],
 [g+hill1()+p(26,'m','r',.8)+A('sheep',50,.7)+A('sheep',68,.7)+note(80,18),'양 떼가 다시 지나요','33:13'],
]);
day(233,[
 [g+p(24,'m','c')+rope(34,38,58,38)+p(74,'m','l'),'종을 다시 끌어와요','34:11'],
 [g+table(50,1.1)+cup(50,32,1)+p(20,'m','S')+p(82,'m','S'),'포도주를 안 마셔요','35:6'],
 [g+tent(30,54,.9)+tent(60,54,.8)+p(86,'e','c'),'장막에서 살아요','35:10'],
 [g+p(24,'m','r')+say(42,18,.9)+p(70,'m','c')+scroll(88,42,.9),'바룩이 받아 적어요','36:4'],
 [g+temple(66,1.1)+p(20,'m','u')+scroll(36,28,.7),'말씀을 읽어 주어요','36:10'],
 [g+p(22,'K','r')+scroll(44,30,.8)+fire(70,44,1.8),'왕이 불에 던져요','36:23'],
 [g+p(34,'K','c')+p(60,'m','c')+xm(48,14,.8),'옷을 찢지 않았어요','36:24'],
 [rays(84,8)+g+p(28,'m','r')+scroll(58,38,1.6),'다시 기록했어요','36:32'],
]);
day(234,[
 [g+city(30,.8)+p(62,'s','r')+arr(74,36,92,36)+spear(52,34,.9),'군대가 물러갔어요','37:5'],
 [night+g+p(34,'K','l')+p(58,'m','c')+txt(46,14,'쉿',9),'왕이 몰래 물어요','37:17'],
 [g+pit2(50)+p(50,'m','c',.7)+p(16,'m','S',.8),'진창에 빠졌어요','38:6'],
 [g+p(30,'m','r')+p(70,'K','c')+say(50,14,.9),'에벳멜렉이 나서요','38:8–9'],
 [g+pit2(66)+p(66,'m','u',.7)+rope(30,22,66,30)+p(24,'m','r'),'줄로 끌어 올려요','38:12–13'],
 [g+p(40,'K','c')+txt(62,18,'…',14)+tear(24,20),'왕은 두려워했어요','38:19'],
 [g+ruin(50,1.4)+fire(76,46,1.1)+fire(24,46,.9),'성이 무너졌어요','39:2, 8'],
 [rays(84,8)+g+p(40,'m','u')+shield(66,36,1.2),'너를 건지리라 하세요','39:18'],
]);
day(235,[
 [g+p(36,'m','u')+ring(58,40,1.2)+ring(68,44,1.2)+arr(76,34,92,34),'사슬에서 풀려나요','40:4'],
 [g+house(24,.8)+p(50,'m','l')+p(70,'w','c')+p(86,'k','c'),'남은 백성과 살아요','40:6'],
 [g+basin(30,1)+fruit(26,34,1)+fruit(34,34,1)+vine(60,1)+p(84,'w','l'),'여름 과일을 모아요','40:10'],
 [g+p(20,'m','r',.8)+p(38,'w','r',.8)+p(54,'k','r',.7)+house(82,.9),'흩어진 이가 돌아와요','40:12'],
 [g+p(30,'m','r')+p(70,'m','S')+txt(50,16,'!',14),'경고를 믿지 않아요','40:14–16'],
 [g+table(50,1.1)+bread(50,33,1)+p(20,'m','r')+p(82,'m','l'),'함께 떡을 먹어요','41:1'],
 [g+table(50,1.1)+tilt(74,'m',30,'')+sword(28,36,1,30)+zz1(14),'상에서 칼을 들었어요','41:2'],
 [g+p(22,'m','r')+p(46,'w','c',.8)+p(62,'k','c',.8)+arr(72,34,92,34),'애굽으로 가려 해요','41:17'],
]);
day(236,[
 [g+p(24,'m','u',.9)+p(42,'w','u',.9)+p(76,'m','c')+txt(58,14,'?',11),'갈 길을 물어 달래요','42:3'],
 [g+txt(30,30,'10일',12)+p(66,'m','g')+rays(86,8),'열흘을 기다려요','42:7'],
 [rays(84,8)+g+house(28,.9)+wheat(54,54,1)+wheat(64,54,1),'이 땅에 심으리라','42:10'],
 [g+p(28,'m','S')+p(70,'m','c')+txt(50,16,'거짓!',10),'거짓이라고 해요','43:2'],
 [g+p(16,'m','r',.8)+p(32,'w','r',.8)+arr(46,40,62,40)+pyr(82,.7),'애굽으로 내려가요','43:7'],
 [moon(80,16)+star(64,12,.8)+g+altar(56,54,.8,1)+p(24,'w','g'),'하늘 여왕에 분향해요','44:17'],
 [g+p(40,'m','c')+scroll(64,42,1)+tear(24,22),'바룩이 탄식해요','45:3'],
 [rays(84,8)+g+p(34,'m','c')+heart(60,34,1.4),'네 생명을 주리라','45:5'],
]);
day(237,[
 [g+chariot(34,46,1)+arr(64,34,48,34)+arr(66,42,50,42)+p(84,'s','c'),'용사가 달아나요','46:5'],
 [river(42)+pyr(74,.6)+ln('M10 30 q10 -8 20 0 t20 0',1.6),'나일 강처럼 일어나요','46:8'],
 [rays(84,8)+g+p(36,'m','c')+heart(58,24,.9),'야곱아 두려워 말라','46:27'],
 [g+wine(50,1.1)+jar(24,48,1.2)+zz(74,20),'찌끼 위에 가라앉아요','48:11'],
 [g+harp1(30)+tear(56,24)+rays(84,8),'피리같이 슬퍼하세요','48:36'],
 [mt(50,70,42)+cave(50,.5)+bird(80,16,1)+g,'바위틈에 살았어요','49:16'],
 [rays(84,8)+g+p(34,'k','c')+p(54,'w','c')+heart(44,14,.8),'고아를 살리리라','49:11'],
 [g+arr(88,30,62,30)+p(20,'m','r',.8)+p(38,'w','r',.8)+sun(80,14,.8),'돌아가게 하리라','49:6'],
]);
day(238,[
 [g+hammer(36,36,1.6,0)+tear1(70),'망치가 꺾였어요','50:23'],
 [rays(84,8)+g+p(24,'m','c')+p(42,'w','c')+tear(56,26)+arr(60,38,76,30),'울며 주를 찾아와요','50:4'],
 [rays(84,8)+g+p(36,'m','c')+shield(62,36,1.4),'강한 구원자세요','50:34'],
 [g+cup(50,38,2)+map(8,36,22,18)+map(72,36,22,18),'금잔에 취했어요','51:7'],
 [river(46)+scroll(56,30,1.2)+rock(56,.4,1)+arr(74,22,74,38)+p(18,'m','r',.8),'책을 강에 던져요','51:63'],
 [g+temple(50,1.1)+fire(26,46,1.2)+fire(76,46,1.2),'성전이 불타요','52:13'],
 [g+pillar2(24,1)+arr(40,36,54,36)+wag(76,1),'놋기둥을 실어 가요','52:17'],
 [g+table(62,1)+p(26,'K','r')+bread(62,34,1)+sun(84,14,.7),'갇힌 왕이 풀려나요','52:31–33'],
]);
day(239,[
 [night+g+city(56,.9)+p(18,'w','c')+tear(32,24),'홀로 앉은 성','1:1–2'],
 [g+gate(56,1.1)+ln('M20 54 q14 -12 26 0',2)+tear(20,24),'절기 길이 비었어요','1:4'],
 [night+g+p(40,'w','u')+tear(60,20)+tear(66,32)+tear(60,44),'마음을 물 쏟듯이','2:19'],
 [g+p(44,'m','c')+ln('M20 20 V54 M70 20 V54',3)+cloud(48,10,.6),'소망이 끊어졌대요','3:18'],
 [sun(76,24,1.4)+g+p(34,'m','u'),'아침마다 새로워요','3:23'],
 [g+p(44,'m','c')+cloud(20,14,.5)+rays(84,8),'잠잠히 기다려요','3:26'],
 [g+heap(30,4,1)+coin(30,28,2)+p(70,'k','c')+tear(84,26),'금이 빛을 잃었어요','4:1–2'],
 [rays(84,8)+g+p(28,'m','u')+p(48,'w','u')+arr(62,36,74,22),'돌이켜 주소서','5:21'],
]);
day(240,[
 [river(48)+p(28,'m','c',.9)+willow1(74),'그발 강가에 있어요','1:1'],
 [wind1(20)+cloud(60,18,1.3)+fire(60,40,1.2)+g,'북쪽에서 구름이 와요','1:4'],
 [cloud(50,12,.9)+wheel1(28,38,1.2)+wheel1(72,38,1.2)+ln('M41 38 H59',1.4)+g,'바퀴가 굴러가요','1:16'],
 [rays(56,20)+bow(56,54,34)+g+p(12,'m','g',.7),'무지개 같은 영광','1:28'],
 [g+p(26,'m','c')+thorn(56,1)+thorn(80,1)+say(40,14,.8),'패역한 백성에게 가요','2:6'],
 [g+p(34,'m','g')+scroll(58,30,1.1)+heart(78,24,.7),'두루마리가 달아요','3:3'],
 [g+p(20,'m','c')+p(44,'w','c')+p(62,'m','c')+p(80,'k','c')+tear(32,18),'이레를 함께 앉아요','3:15'],
 [night+g+tower(50,1.1)+p(20,'m','u')+moon(84,16),'파수꾼으로 세우세요','3:17'],
]);
day(241,[
 [g+tabl(58,40,1.8)+p(22,'m','r'),'토판에 성을 그려요','4:1'],
 [g+lie(40,'m',1)+txt(72,28,'390일',11),'옆으로 누웠어요','4:4–5'],
 [g+scale(50,54)+bread(32,42,.9)+jar(70,40,.9),'떡과 물을 달아요','4:10–11'],
 [g+p(24,'m','c')+sword(48,36,1,20)+hair(74,38,1.4),'머리털을 깎아요','5:1'],
 [wind1(10)+hair(54,30,1.2)+fire(78,44,1.4)+g,'태우고 흩어요','5:2'],
 [g+coat(36,34,1.3)+hair(72,38,1),'조금은 싸 두어요','5:3'],
 [mt(28,36,34)+mt(70,40,38)+altar(70,54,.5,0)+xm(70,22,.7)+g,'산들아 들으라','6:3'],
 [g+coin(26,46,2)+coin(48,48,3)+xm(38,26,1)+p(78,'m','c'),'은금이 못 건져요','7:19'],
]);
day(242,[
 [rays(84,8)+g+p(26,'m','u')+arr(44,34,62,22)+temple(80,.5),'성전으로 데려가세요','8:3'],
 [night+wall6(56)+p(22,'m','r')+eye2(76,24,.7)+g,'벽을 헐고 보았어요','8:8'],
 [night+g+idol(66,1.1)+censer(44,40,1)+p(22,'m','r'),'숨어서 분향해요','8:10–11'],
 [g+temple(24,.7)+sun(82,18,1)+p(58,'m','g'),'해에게 절해요','8:16'],
 [g+p(30,'a','r')+p(64,'m','c')+txt(64,14,'표',9)+tear(80,24),'우는 이에게 표를','9:4'],
 [rays(50,4)+g+temple(50,1)+cloud(20,14,.6),'영광이 문지방으로','9:3'],
 [rays(76,8)+g+gate(30,1.1)+arr(48,34,64,20),'동문을 지나 떠나요','10:19'],
 [mt(70,44,34)+rays(76,6)+g+heart(24,36,1.4),'새 마음을 주리라','11:19, 23'],
]);
day(243,[
 [g+p(34,'m','c')+sack(58,44,1.2)+house(82,.8),'낮에 짐을 꾸려요','12:3–4'],
 [night+wall6(30)+p(66,'m','c')+sack(82,42,1)+g,'성벽을 뚫고 나가요','12:5–7'],
 [g+p(24,'m','S')+p(76,'m','S')+hourg1(50),'더디다고 말해요','12:22'],
 [g+wall6(56)+p(22,'m','r')+dots(5,48,24,16,20,2,'#fff'),'담에 회칠을 해요','13:10'],
 [cloud(26,14,1)+rain(6,6)+wall6(66)+tear1s(66)+g,'폭우에 담이 무너져요','13:13'],
 [g+p(34,'e','c')+heart(58,32,1.6)+idol(80,.8),'마음에 우상을 두어요','14:3'],
 [rays(84,8)+g+p(34,'m','c')+arr(50,36,66,24)+idol(12,.6),'돌이켜 떠나라','14:6'],
 [g+vine(34,1.1)+arr(50,40,62,40)+fire(78,44,1.4),'못 하나 못 만들어요','15:3–4'],
]);
const eagle=(x,y,s)=>bird(x,y,(s||1)*1.7);
const pot2=(x,s)=>pot1(x,s);
const stick2=(x)=>ln(`M${x-6} 54 V24 M${x+6} 54 V24`,3);
const croc=(x,y,s)=>G(x,y,s||1,`<path d="M-30 0 Q-14 -9 4 -6 L10 -10 L16 -6 L34 -3 L34 0 L16 2 L34 5 Q10 9 -10 5 Q-22 5 -30 0Z" ${F(L2)}/><circle cx="11" cy="-7" r="1.2" fill="${M}"/>`+ln('M-14 -6 l3 -4 3 4 3 -4 3 4 3 -4 3 4',1.2));
const reedm=(x,y,h)=>ln(`M${x} ${y} V${y-h} M${x+4} ${y} V${y-h}`,1.4);
day(244,[
 [g+baby(56,46,1.2)+cloud(20,14,.6),'들에 버려진 아기','16:5'],
 [rays(84,8)+g+baby(40,46,1.2)+txt(40,24,'살아라',12),'살아 있으라 하세요','16:6'],
 [rays(84,8)+g+p(34,'w','c')+coat(64,34,1.3),'옷으로 덮어 주세요','16:8'],
 [g+p(40,'w','u')+crown(40,8,.8)+ring(68,42,1.3)+ring(80,46,1.1),'왕관을 씌우셨어요','16:12'],
 [g+p(26,'w','S')+arr(44,34,66,34)+city(86,.4),'제 아름다움을 믿어요','16:15'],
 [g+p(26,'w','g')+idol(62,1)+coat(84,36,.8),'옷으로 우상을 꾸며요','16:16–18'],
 [g+p(40,'w','c')+baby(16,48,.7)+txt(62,20,'?',13),'어린 날을 잊었어요','16:22'],
 [rays(84,8)+g+tabl(50,42,1.2)+heart(50,20,1)+p(22,'w','c'),'언약을 기억하세요','16:60'],
]);
day(245,[
 [eagle(34,20,1.1)+g+tree(76,54,1.4)+arr(50,26,62,30),'독수리가 가지를 꺾어요','17:3–4'],
 [g+vine(40,1.1)+arr(54,42,72,42)+eagle(82,18,.7),'다른 독수리를 봐요','17:7'],
 [rays(84,8)+mt(50,60,26)+tree(50,30,.7)+g,'높은 산에 심으세요','17:22'],
 [g+tree(50,54,1.5)+bird(24,20,1)+bird(78,16,1),'온갖 새가 깃들어요','17:23'],
 [g+p(26,'m','r')+grape(48,30,1.2)+p(76,'k','c')+zz1(90),'신 포도 속담','18:2'],
 [rays(84,8)+g+p(34,'m','c')+arr(52,40,68,28),'돌이켜 살라 하세요','18:23'],
 [g+heart(34,34,1.6)+heart(68,30,.9)+star(80,18,1),'새 마음과 새 영','18:31'],
 [g+lion(34,.9)+bars(58,24,28,30)+arr(48,36,58,36),'젊은 사자가 갇혀요','19:9'],
]);
day(246,[
 [g+p(20,'m','r')+p(56,'e','c')+p(74,'e','c')+p(90,'e','c'),'장로들이 물으러 와요','20:1'],
 [g+pyr(24,.9)+arr(42,40,58,40)+p(74,'m','r')+p(90,'w','r'),'애굽에서 부르셨어요','20:6'],
 [g+tent(24,54,.7)+p(54,'m','S')+p(74,'m','S')+cloud(80,12,.6),'광야에서 반역했어요','20:13'],
 [rays(84,8)+g+txt(50,22,'내 이름',12)+p(16,'m','c'),'이름을 위해 참으세요','20:14'],
 [g+p(30,'m','g')+idol(56,.8)+idol(76,.6),'나무와 돌을 섬기려','20:32'],
 [g+hill1()+tree(24,48,.9)+fire(44,42,1)+tree(66,46,.9)+fire(84,46,1),'숲에 불이 붙어요','20:47'],
 [g+sword(50,34,2,0)+zz1(24)+zz1(74),'칼이 번쩍여요','21:9–10'],
 [g+crown(34,46,1.5)+arr(34,18,34,34)+p(72,'m','c'),'왕관을 벗기세요','21:26'],
]);
day(247,[
 [g+city(50,1.2)+tear(26,16)+tear(50,10)+tear(74,16),'피 흘린 성','22:2'],
 [g+p(24,'m','S')+p(56,'w','c')+p(72,'k','c')+tear(86,28),'고아와 과부를 울려요','22:7'],
 [g+pot1(50,1.2)+fire(30,48,.9)+fire(72,48,.9),'풀무에 넣듯 하세요','22:20'],
 [g+p(30,'p','c')+dots(3,46,30,16,12,2,'#4a4a4a')+dots(3,68,30,16,12,2,'#fff')+xm(62,20,.7),'거룩함을 가리지 않아요','22:26'],
 [g+wall6(20)+wall6(80)+txt(50,40,'?',18),'막아설 이가 없어요','22:30'],
 [g+p(38,'w','c')+p(62,'w','c')+city(14,.4)+city(88,.4),'두 자매 이야기','23:2–4'],
 [g+p(18,'w','r')+arr(34,36,50,36)+A('horse',72,1),'힘센 나라를 좇아요','23:12'],
 [rays(84,8)+g+p(30,'w','S')+xm(56,26,1),'하나님을 등졌어요','23:35'],
]);
day(248,[
 [g+p(24,'m','c')+scroll(48,40,1.1)+city(82,.6),'그날을 기록하래요','24:2'],
 [g+pot1(54,1.3)+fire(54,50,.7)+p(18,'m','c'),'녹슨 가마를 달궈요','24:11'],
 [night+g+bed(62,1)+p(24,'m','c')+cloud(70,14,.6),'아내를 잃었어요','24:18'],
 [g+p(40,'m','c')+tear(64,22)+xm(64,24,1.2),'소리 내어 울지 못해요','24:17'],
 [g+ruin(70,1)+p(16,'m','u')+p(34,'m','u')+burst(26,14,.6),'손뼉을 쳤어요','25:6'],
 [river(46)+ship(46)+coin(78,24,3),'아름다운 배 두로','27:3–4'],
 [river(42)+wind1(12)+ln('M44 40 L62 30 M58 44 L78 36 M70 22 V38',3),'바다에서 깨졌어요','27:26'],
 [rays(84,8)+g+house(30,.9)+vine(56,1)+p(80,'m','u',.8),'다시 집을 지어요','28:26'],
]);
day(249,[
 [river(44)+croc(50,42,1),'강에 누운 큰 악어','29:3'],
 [g+croc(46,46,.9)+ln('M86 10 V30 q0 8 -8 6',2.4),'갈고리로 꿰세요','29:4'],
 [g+tilt(34,'m',24,'c')+ln('M52 54 L58 34 L66 40 L70 20',2.4),'갈대 지팡이가 부러져요','29:7'],
 [g+tree(50,54,1.7)+bird(20,20,.9)+bird(82,16,.9)+A('sheep',76,.6),'높은 백향목이었어요','31:3–6'],
 [g+axe1(30,30)+stump1(50)+ln('M62 52 H94',5),'교만해서 찍혔어요','31:10'],
 [g+sun(30,18,1)+cloud(34,18,1)+moon(76,16)+cloud(78,20,.8),'하늘이 어두워져요','32:7'],
 [dark+lie(26,'m',.8)+lie(66,'m',.8),'스올에 누웠어요','32:21'],
 [rays(84,8)+g+pyr(24,.6)+xm(24,30,.8)+p(60,'m','u'),'다시 의지하지 않아요','29:16'],
]);
day(250,[
 [night+g+tower(60,1.1)+p(26,'m','r')+trump(46,24,.8),'나팔을 불 파수꾼','33:3'],
 [g+p(24,'m','r',.9)+tear(38,24)+p(64,'m','c')+txt(46,14,'함락',10),'성이 무너졌대요','33:21'],
 [rays(84,8)+g+p(40,'m','u')+say(62,18,1),'입이 열렸어요','33:22'],
 [g+p(26,'m','u')+harp1(56)+p(86,'m','c'),'노래처럼 듣기만 해요','33:32'],
 [g+p(28,'m','S')+table(60,1)+A('sheep',88,.6),'목자가 저만 먹어요','34:2'],
 [g+hill1()+A('sheep',16,.6)+A('sheep',50,.6)+A('sheep',86,.6)+arr(30,24,16,14)+arr(66,24,82,14),'양들이 흩어졌어요','34:6'],
 [rays(50,4)+hill1()+A('sheep',50,1)+g+heart(50,22,.8),'내가 찾으리라','34:11'],
 [g+p(30,'m','S')+A('sheep',54,.9)+A('sheep',74,.7)+crown(30,8,.8),'한 목자를 세우세요','34:23'],
]);
day(251,[
 [mt(50,76,40)+g+thorn(16,.7)+thorn(86,.7),'세일 산이 황폐해요','35:3'],
 [mt(30,40,28)+mt(74,40,28)+tree(30,28,.5)+tree(74,28,.5)+g,'산에 열매가 맺혀요','36:8'],
 [g+p(20,'m','c',.8)+p(40,'w','c',.8)+map(60,24,34,24),'이름이 더럽혀졌어요','36:20'],
 [rays(84,8)+g+txt(40,30,'내 이름',14),'이름을 위해 하세요','36:22'],
 [rays(84,8)+g+p(36,'m','u')+tear(56,20)+tear(62,30)+tear(56,40),'맑은 물을 뿌리세요','36:25'],
 [g+rock(24,.8)+arr(42,42,56,42)+heart(74,36,2),'굳은 마음을 새 마음','36:26'],
 [g+tree(20,54,1.1)+eph1(44)+ln('M44 41 V54')+ftree(70,1.1)+sun(88,14,.6),'에덴동산 같아요','36:35'],
 [g+hill1()+A('sheep',24,.6)+A('sheep',42,.6)+A('sheep',60,.6)+A('sheep',78,.6),'사람이 양 떼 같아요','36:38'],
]);
day(252,[
 [g+bone(20,48,1.1)+bone(42,50,1.2)+bone(64,48,1.1)+bone(84,50,1)+mt(50,50,20),'골짜기에 마른 뼈가','37:1–2'],
 [g+p(24,'m','u')+say(42,18,1)+bone(62,46,1.3)+bone(82,48,1.3),'뼈들에게 외쳐요','37:4'],
 [g+bone(30,46,1.4)+arr(44,42,54,42)+lie(66,'m',.8),'힘줄과 살이 올라요','37:8'],
 [wind1(14)+g+p(50,'m','c')+p(68,'m','c')+p(86,'m','c'),'생기가 들어갔어요','37:10'],
 [rays(84,8)+g+pit(30,.9)+arr(30,46,30,28)+p(60,'m','u'),'무덤을 여세요','37:12'],
 [g+ln('M22 54 V26 M34 54 V26',3)+arr(44,40,58,40)+ln('M72 54 V26 M76 54 V26',3.4),'두 막대기가 하나로','37:17'],
 [g+A('horse',26,1)+A('horse',54,.9)+spear(76,34,1)+shield(88,40,.9),'곡의 군대가 와요','38:4'],
 [rays(84,8)+g+p(34,'m','u')+p(54,'w','u')+heart(44,10,.8),'얼굴을 안 가리세요','39:29'],
]);
day(253,[
 [mt(56,80,36)+city(56,.4)+p(14,'m','r',.7)+rays(88,6),'높은 산에 데려가세요','40:2'],
 [g+gate(60,1.2)+p(26,'m','S')+ln('M34 24 V54',2.4),'장대를 든 사람','40:3'],
 [g+p(26,'m','r')+p(56,'m','c')+eye2(78,22,1),'잘 보고 들으래요','40:4'],
 [g+wall6(56)+ln('M44 18 V54 M41 18 H47 M41 54 H47',1.4)+p(20,'m','r'),'담을 재요','40:5'],
 [g+ln('M20 54 H34 V48 H46 V42 H58 V36 H92 V54',2)+p(24,'m','r',.6),'층계를 올라가요','40:22'],
 [g+temple(50,1.3)+rays(50,2),'성전을 재요','41:1'],
 [g+pillar2(24,1)+pillar2(76,1)+txt(50,40,'지성소',11),'가장 안쪽 지성소','41:4'],
 [g+bars(14,40,72,14)+temple(50,.6),'담으로 구별해요','42:20'],
]);
day(254,[
 [rays(16,8)+arr(28,24,46,34)+gate(66,1.2)+g,'영광이 동문으로 와요','43:4'],
 [g+temple(50,1.2)+rays(50,2)+cloud(20,12,.6)+cloud(80,12,.6),'성전에 가득해요','43:5'],
 [rays(84,8)+g+throne(40,1.2)+p(68,'m','g'),'영원히 거하세요','43:7'],
 [g+altar(50,54,1.4,1)+p(16,'p','r'),'제단을 다시 세워요','43:18'],
 [g+gate(50,1.2)+bars(41,30,18,24)+xm(80,24,.8),'동문은 닫아 두어요','44:2'],
 [rays(84,8)+g+p(34,'p','u')+map(56,34,26,18)+xm(69,43,1),'나는 그들의 기업','44:28'],
 [g+scale(50,54)+p(12,'m','c',.8)+p(88,'m','c',.8),'공정한 저울을 써요','45:10'],
 [g+gate(50,1)+p(18,'m','r',.8)+p(32,'w','r',.8)+p(80,'m','r',.8),'들어가고 나가요','46:9'],
]);
day(255,[
 [g+temple(24,1)+ln('M42 54 q12 -4 24 0 t28 0',2),'문지방에서 물이 나와요','47:1'],
 [river(50)+p(40,'m','r',1)+txt(70,24,'발목',11),'발목까지 와요','47:3'],
 [river(40)+p(40,'m','r',1)+txt(70,22,'허리',11),'허리까지 와요','47:4'],
 [mv(0,-16,lie(46,'m',.9))+river(34)+txt(78,18,'헤엄',10),'헤엄칠 만해요','47:5'],
 [river(38)+fish(26,50,1.2)+fish(54,48,1)+fish(78,52,1.2),'바다가 되살아나요','47:9'],
 [river(48)+ftree(26,1.1)+ftree(72,1.1),'달마다 열매 맺어요','47:12'],
 [g+map(24,20,52,32)+p(10,'m','r',.7)+p(90,'m','l',.7),'나그네도 땅을 받아요','47:22'],
 [rays(50,2)+g+city(50,1.2),'여호와께서 거기 계세요','48:35'],
]);
const eyex=(x,y)=>eye2(x,y,1);
const statue1=(x)=>G(x,54,1,`<circle cx="0" cy="-42" r="5" ${F('#fff')}/><path d="M-9 -36 H9 L7 -20 H-7Z" ${F(L2)}/><path d="M-7 -20 H7 L6 -10 H-6Z" ${F(L)}/><path d="M-6 -10 L-7 0 H-1 L0 -10 L1 0 H7 L6 -10Z" ${F('#fff')}/>`);
const whale1=(x,y,s)=>G(x,y,s||1,`<path d="M-30 2 Q-28 -16 -4 -16 Q16 -16 24 -4 L34 -14 Q38 -4 30 2 Q18 14 -8 12 Q-28 12 -30 2Z" ${F(L2)}/><circle cx="-18" cy="-3" r="1.6" fill="${M}"/>`+ln('M-29 5 Q-18 9 -8 5',1.4)+ln('M-6 -18 q-4 -8 -9 -6 M-6 -18 q3 -9 8 -7',1.4));
const gourd1=(x)=>G(x,54,1,ln('M0 0 V-34 Q0 -40 -10 -40',2)+`<path d="M-26 -36 Q-18 -48 -8 -40 Q-14 -30 -26 -36Z M-8 -42 Q2 -52 12 -42 Q4 -34 -8 -42Z M0 -28 Q10 -36 18 -26 Q8 -20 0 -28Z" ${F(L2)}/>`);
const plumb1=(x)=>ln(`M${x} 8 V34`,1.4)+G(x,34,1,`<path d="M-4 0 H4 L0 10Z" ${F(L2)}/>`);
const beast4=(x,s)=>G(x,54,s||1,`<path d="M-16 -8 Q-16 -20 -2 -20 H8 Q18 -20 18 -10 V-6 H-12Z" ${F(L2)}/><circle cx="18" cy="-22" r="7" ${F(L2)}/><circle cx="20" cy="-24" r="1" fill="${M}"/>`+ln('M-10 -6 V0 M-3 -6 V0 M6 -6 V0 M13 -6 V0 M14 -28 l-3 -7 M19 -29 l0 -8 M23 -27 l4 -6',1.6)+ln('M17 -18 l2 2 2 -2 2 2 2 -2',1.2));
day(256,[
 [g+city(24,.7)+arr(42,40,56,40)+p(66,'y','c')+p(80,'y','c')+p(93,'y','c',.8),'소년들이 끌려가요','1:3–4'],
 [g+table(62,1.1)+cup(62,32,1)+p(26,'y','c')+xm(62,16,.9),'왕의 음식을 사양해요','1:8'],
 [g+bowl(50,44,1.5)+leaf1(50,36)+p(22,'y','u')+p(78,'y','u'),'채소로 더 건강해요','1:12–15'],
 [night+g+bed(56,1.1)+crown(24,46,1)+bub(74,14,1),'왕이 꿈에 시달려요','2:1'],
 [rays(84,8)+g+p(18,'y','g')+p(36,'y','g')+p(54,'y','g')+p(72,'y','g'),'넷이 함께 기도해요','2:17–18'],
 [g+statue1(54)+p(20,'K','c'),'큰 신상을 보았어요','2:31–33'],
 [g+statue1(66)+stone(26,34,1.4)+arr(36,40,54,46),'뜨인 돌이 쳤어요','2:34'],
 [mt(50,84,44)+rays(84,6)+g,'돌이 태산이 되어요','2:35'],
]);
day(257,[
 [g+statue1(70)+harp1(34)+p(12,'m','g',.7),'금 신상을 세웠어요','3:1, 5'],
 [g+tilt(16,'m',40,'g',.8)+tilt(84,'m',-40,'g',.8)+p(38,'m','c')+p(52,'m','c')+p(66,'m','c'),'셋은 절하지 않아요','3:12'],
 [g+p(24,'m','c')+p(40,'m','c')+p(56,'m','c')+p(86,'K','l')+zz1(70),'안 건지셔도 안 절해요','3:18'],
 [g+fire(18,46,1.4)+fire(84,46,1.4)+p(32,'m','u',.8)+p(46,'m','u',.8)+p(60,'m','u',.8)+p(72,'a','',.8)+rays(72,2),'불 속에 넷이 있어요','3:25'],
 [g+tree(50,54,1.7)+axe1(20,28)+star(84,14,1),'큰 나무 꿈을 꿔요','4:10–14'],
 [g+city(56,1.1)+p(56,'K','u',.6)+say(74,10,.8),'내가 세웠다 해요','4:30'],
 [g+A('cow',62,1)+tilt(28,'m',60,'g',.8)+crown(12,46,.8),'소처럼 풀을 먹어요','4:33'],
 [rays(84,8)+g+p(36,'K','u')+arr(52,30,68,18),'하늘을 우러러보아요','4:34'],
]);
day(258,[
 [g+table(56,1.3)+cup(46,32,.9)+cup(66,32,.9)+p(20,'K','u'),'성전 그릇에 마셔요','5:3'],
 [g+wall6(66)+lamp(24,.9)+txt(66,34,'?',14),'벽에 글씨가 나타나요','5:5'],
 [g+p(28,'K','c')+zz1(12)+zz1(44)+table(76,.8),'왕의 무릎이 떨려요','5:6'],
 [g+scale(50,54)+p(88,'m','r',.8),'저울에 모자라요','5:27'],
 [g+p(20,'m','r')+p(38,'m','r')+scroll(60,40,1.1)+p(84,'K','c'),'덫을 놓은 조서','6:7'],
 [g+house1(62)+p(28,'m','g')+rays(86,6),'하루 세 번 기도해요','6:10'],
 [night+g+lion(26,.8)+lion(76,.8)+p(50,'m','u',.8)+rays(50,2),'사자 입을 막으세요','6:22'],
 [sun(84,18,1)+g+pit2(50)+p(50,'m','u',.8)+p(18,'K','r'),'새벽에 달려왔어요','6:19–20'],
]);
day(259,[
 [wind1(20)+river(40)+beast4(66,.8),'바다에서 짐승이 와요','7:3'],
 [g+lion(24,.9)+ln('M14 34 q-6 -12 -12 -10 M20 32 q0 -12 -6 -14',1.6)+beast4(70,1),'사자와 무서운 짐승','7:4, 7'],
 [rays(50,2)+g+throne(50,1.2)+fire(26,48,1)+fire(74,48,1),'왕좌가 놓였어요','7:9'],
 [g+tabl(50,42,1.4)+rays(84,8)+p(20,'m','c',.8),'책들이 펴졌어요','7:10'],
 [cloud(50,38,1.4)+p(50,'m','u',.7)+rays(84,6)+cloud(18,14,.6),'구름 타고 오세요','7:13'],
 [rays(84,8)+g+p(20,'m','u')+p(38,'w','u')+p(56,'k','u')+crown(72,40,.9),'성도가 나라를 얻어요','7:18'],
 [g+A('ram',28,1.1)+A('goat',72,1.1)+zz1(50),'숫양과 숫염소','8:6–7'],
 [g+bed(50,1.1)+cloud(74,14,.6)+txt(28,20,'?',12),'다니엘이 앓았어요','8:27'],
]);
day(260,[
 [g+p(30,'e','c')+scroll(58,40,1.5)+txt(80,22,'70년',10),'예레미야 글을 읽어요','9:2'],
 [g+tilt(40,'e',30,'g')+dots(6,62,44,18,6,1.6,'#4a4a4a')+rays(86,8),'재를 쓰고 기도해요','9:3'],
 [rays(84,8)+g+p(22,'e','u')+p(42,'m','c',.9)+p(56,'w','c',.9)+p(70,'m','c',.9),'우리가 죄를 지었어요','9:5'],
 [g+ruin(60,1.2)+p(18,'e','c')+tear(32,26),'성읍이 황폐해요','9:18'],
 [rays(84,8)+g+p(34,'e','u')+heart(60,30,1.3),'큰 긍휼을 의지해요','9:18'],
 [g+p(26,'e','g')+p(72,'a','l')+cloud(76,8,.5),'천사가 빨리 왔어요','9:21'],
 [rays(84,8)+g+p(34,'e','c')+heart(34,8,.9)+star(60,24,1),'큰 은총 받은 사람','9:23'],
 [g+hourg1(30)+txt(64,34,'일흔 이레',11),'일흔 이레를 정하세요','9:24'],
]);
day(261,[
 [river(48)+p(28,'e','c')+bread(66,36,1)+xm(66,36,1),'세 이레를 슬퍼해요','10:2–4'],
 [river(48)+p(66,'a','')+rays(66,2)+tilt(26,'e',30,'c',.9),'빛나는 이를 보아요','10:5–6'],
 [g+tilt(34,'e',20,'c')+p(58,'a','l')+heart(46,12,.7),'어루만져 세워요','10:18'],
 [g+p(16,'K','r')+p(84,'K','l')+sword(42,32,1,40)+sword(58,32,1,-40),'두 왕이 싸워요','11:11'],
 [g+p(30,'m','u')+p(48,'w','u')+shield(72,36,1.2)+rays(86,6),'하나님 아는 백성','11:32'],
 [rays(84,8)+g+lie(22,'m',.7)+arr(40,46,48,38)+p(60,'m','u'),'자던 이가 깨어나요','12:2'],
 [stars(10,0)+star(50,20,2)+g+p(30,'m','u',.8)+p(70,'w','u',.8),'별과 같이 빛나요','12:3'],
 [g+scroll(50,40,1.6)+seal(50,40,1)+p(18,'e','c',.9),'글을 봉함하래요','12:4'],
]);
day(262,[
 [g+p(38,'m','r')+p(62,'w','c')+heart(50,12,.9),'고멜을 맞이해요','1:3'],
 [g+p(20,'k','c')+p(40,'k','c',.8)+baby(62,48,1)+tear(84,24),'슬픈 이름의 아이들','1:6–9'],
 [g+p(20,'m','c')+p(66,'w','r')+arr(80,34,96,34)+tear(34,24),'아내가 떠났어요','2:5'],
 [g+thorn(50,1.2)+thorn(68,1.1)+thorn(86,1)+p(24,'w','c'),'가시로 길을 막으세요','2:6'],
 [rays(84,8)+g+hill1()+p(40,'w','c',.9)+heart(62,24,.9),'거친 들에서 말하세요','2:14'],
 [g+mt(20,36,34)+mt(80,36,34)+door(50,1),'소망의 문이 되어요','2:15'],
 [rays(84,8)+g+p(34,'w','u')+ring(58,36,1.8),'영원히 장가들리라','2:19'],
 [g+p(20,'m','r')+coin(42,34,3)+sack(58,44,1)+p(84,'w','c'),'값을 치르고 데려와요','3:2'],
]);
day(263,[
 [rays(84,8)+g+tabl(30,42,1.2)+p(64,'m','c')+p(82,'w','c'),'이 땅과 다투세요','4:1'],
 [g+bird(24,40,.9)+fish(50,48,1.1)+A('sheep',78,.8)+tear(50,18),'새도 고기도 사라져요','4:3'],
 [g+p(30,'p','c')+scroll(60,46,1)+xm(60,46,1.2),'제사장이 말씀을 잊어요','4:6'],
 [g+tree(66,54,1.2)+altar(40,54,.8,1)+p(16,'m','g',.8),'나무 아래 분향해요','4:13'],
 [g+p(24,'m','u',.9)+p(40,'w','u',.9)+arr(56,34,72,22)+rays(86,8),'돌아가자고 말해요','6:1'],
 [cloud(36,20,1.1)+arr(60,20,86,14)+sun(84,36,.8)+g,'아침 구름 같아요','6:4'],
 [g+fire(50,50,1)+ln('M34 40 H66',3)+bread(50,35,2.2),'뒤집지 않은 전병','7:8'],
 [bird(50,20,1.4)+arr(34,24,16,34)+arr(68,24,86,34)+g+pyr(14,.5)+city(88,.5),'어리석은 비둘기','7:11'],
]);
day(264,[
 [g+p(24,'m','r')+trump(50,24,1)+eagle(80,16,.7),'나팔을 불어요','8:1'],
 [g+calf(56,1.2)+p(20,'m','g')+coin(84,48,2),'송아지를 만들었어요','8:4–5'],
 [wind1(14)+wind1(48)+g+p(80,'m','c'),'바람을 심었어요','8:7'],
 [g+altar(20,54,.7,1)+altar(44,54,.7,1)+altar(68,54,.7,1)+altar(90,54,.7,1),'제단만 많아져요','8:11'],
 [sun(16,16,.8)+g+vine(50,1.2)+rays(86,8),'광야의 포도 같았어요','9:10'],
 [g+vine(30,1.2)+vine(54,1.1)+idol(80,1),'열매만큼 우상도','10:1'],
 [g+A('cow',50,1)+p(80,'m','l')+ln('M10 54 l6 -4 6 4 6 -4 6 4',1.6),'묵은 땅을 갈아요','10:12'],
 [cloud(50,12,1.2)+rain(8,8)+g+wheat(30,54,1)+wheat(50,54,1)+wheat(70,54,1),'공의를 비처럼','10:12'],
]);
day(265,[
 [rays(84,8)+g+pyr(18,.6)+arr(34,40,48,40)+p(62,'k','r'),'애굽에서 불렀어요','11:1'],
 [rays(84,8)+g+p(50,'k','u',.9)+dots(4,24,51,20,2,1.4,'#4a4a4a'),'걸음을 가르치셨어요','11:3'],
 [rays(50,4)+g+heart(50,34,2)+fire(26,44,1)+fire(74,44,1),'긍휼이 불붙어요','11:8'],
 [g+p(36,'m','r')+p(60,'a','l')+burst(48,20,.7),'야곱이 겨루었어요','12:4'],
 [sun(80,18,1.1)+g+leaf1(34,46)+tear(38,34)+arr(44,30,56,18),'사라지는 이슬','13:3'],
 [rays(84,8)+g+p(30,'m','r')+scroll(54,34,1),'말씀을 가지고 와요','14:2'],
 [g+eph1(40)+ln('M40 41 V54')+eph1(64)+ln('M64 41 V54')+tear(28,20)+tear(52,18)+tear(78,20),'이슬에 꽃이 펴요','14:5'],
 [g+tree(50,54,1.6)+p(26,'m','c',.8)+p(76,'w','c',.8),'그 그늘에 돌아와요','14:7'],
]);
day(266,[
 [g+locust(22,20,1.2)+locust(46,14,1.2)+locust(70,22,1.2)+wheat(30,54,1)+wheat(54,54,1)+wheat(78,54,1),'메뚜기가 몰려와요','1:4'],
 [g+thorn(30,1)+ln('M50 54 V46 M58 54 V44 M66 54 V46',1.4)+p(84,'m','c'),'밭이 말랐어요','1:10'],
 [g+p(30,'m','c')+coat(58,32,1)+xm(58,32,1)+heart(82,34,1.2),'옷 말고 마음을','2:13'],
 [g+trump(18,20,.8)+p(30,'e','c')+p(48,'k','c')+p(64,'w','c')+p(82,'m','c'),'모두 모여 울어요','2:15–16'],
 [rays(84,8)+g+basin(30,1)+wheat(56,54,1)+wheat(66,54,1)+wine(84,.6),'햇수대로 갚으세요','2:25'],
 [rays(50,2)+g+p(16,'k','u')+p(34,'e','')+p(52,'y','u')+p(70,'w','u')+p(86,'m','u'),'영을 부어 주세요','2:28'],
 [night+moon(24,18)+star(60,14,1)+g+p(50,'m','u')+txt(78,26,'주여',11),'부르는 이는 살아요','2:32'],
 [mt(20,36,30)+mt(80,36,30)+crowd(50,3,.6)+g,'심판의 골짜기','3:14'],
]);
day(267,[
 [g+A('sheep',54,.9)+A('sheep',76,.7)+p(26,'m','S')+say(40,14,.8),'목자가 말을 전해요','1:1'],
 [g+map(8,30,24,20)+map(38,30,24,20)+map(68,30,24,20)+zz1(50),'이웃 나라의 죄','1:3–13'],
 [g+p(24,'m','r')+sandal(50,46,1.4)+coin(50,30,2)+p(78,'m','c'),'신 한 켤레에 팔아요','2:6'],
 [g+lion(30,1)+burst(56,26,.8)+p(80,'m','c'),'사자가 부르짖어요','3:8'],
 [rays(84,8)+g+p(34,'m','u')+arr(52,32,68,20),'나를 찾으면 살리라','5:4'],
 [g+harp1(34)+note(58,18)+xm(58,20,1.2)+p(82,'m','u'),'노랫소리를 그쳐라','5:23'],
 [river(38)+arr(30,48,62,48)+rays(84,6),'정의를 물같이','5:24'],
 [g+bed(50,1.3)+cup(22,40,1)+p(86,'k','c')+tear(94,24),'상아 침상에 누워요','6:4'],
]);
day(268,[
 [rays(84,8)+g+p(34,'m','u')+locust(16,20,1)+heart(58,24,.8),'용서를 빌어요','7:2'],
 [g+wall6(60)+plumb1(34)+p(14,'m','c',.8),'다림줄을 보이세요','7:7–8'],
 [g+p(30,'p','r')+p(68,'m','c')+arr(80,40,96,40),'여기서 떠나래요','7:12'],
 [g+basin(50,1.4)+fruit(40,32,1.1)+fruit(50,30,1.1)+fruit(60,32,1.1),'여름 과일 광주리','8:1'],
 [g+p(30,'m','c')+scroll(60,26,1)+txt(82,28,'?',12),'말씀에 주려요','8:11'],
 [rays(84,8)+g+tent(48,54,1.1)+ln('M30 54 L22 38',2),'장막을 일으키세요','9:11'],
 [mt(46,64,42)+eagle(80,16,.7)+city(46,.3)+g,'높은 데 살았어요','옵 1:3'],
 [g+ruin(30,.9)+p(76,'m','c')+p(92,'m','c',.9),'멀리 서서 보았어요','옵 1:11'],
]);
day(269,[
 [river(46)+ship(62)+p(16,'m','r',.8),'반대쪽 배를 타요','1:3'],
 [river(40)+wind1(16)+ship(52)+cloud(80,12,.8),'큰 폭풍이 일어요','1:4'],
 [river(34)+whale1(48,48,1)+p(80,'m','u',.4),'큰 물고기가 삼켜요','1:17'],
 [river(20)+whale1(50,40,1.3)+p(50,'m','g',.4),'배 속에서 기도해요','2:1'],
 [g+city(66,1.2)+p(18,'m','u'),'사십 일이 지나면','3:4'],
 [g+p(24,'K','c')+p(44,'m','c')+A('cow',70,.8)+dots(5,60,20,20,8,1.4,'#4a4a4a'),'왕도 짐승도 베옷을','3:6–8'],
 [sun(84,14,.8)+g+gourd1(56)+p(30,'m','c',.9),'넝쿨 아래 앉아요','4:6'],
 [rays(84,8)+g+p(22,'m','S')+city(62,.9)+heart(62,16,1),'니느웨를 아끼세요','4:11'],
]);
day(270,[
 [night+g+bed(34,.9)+bub(54,16,1)+house(82,.8),'누워 악을 꾀해요','2:1'],
 [g+p(22,'m','r')+plot(40,38,40,16,4)+p(90,'w','c',.8),'밭을 빼앗아요','2:2'],
 [g+p(24,'p','r')+coin(46,34,3)+p(70,'K','l'),'삯을 받고 일해요','3:11'],
 [g+hill1()+ln('M24 50 q26 -8 52 0 M30 54 q20 -6 40 0',1.4)+ruin(50,.5),'시온이 밭이 되어요','3:12'],
 [g+mt(54,50,40)+temple(54,.4)+p(12,'m','r',.7)+p(24,'w','r',.7),'민족이 산으로 와요','4:1–2'],
 [g+hammer(26,34,1.4,20)+sword(48,40,1,90)+arr(62,38,72,38)+G(86,38,.9,ln('M-10 12 L6 -8 q8 0 8 10',2.6)),'칼로 보습을 만들어요','4:3'],
 [g+vine(24,1.1)+p(50,'m','c')+ftree(80,1.1),'제 나무 아래 앉아요','4:4'],
 [stars(7,0)+star(50,14,2)+g+house(30,.6)+house(50,.7)+house(70,.6),'작은 베들레헴에서','5:2'],
]);
day(271,[
 [mt(24,40,34)+mt(60,44,40)+rays(88,6)+g+p(88,'m','c',.7),'산들아 들으라','6:1–2'],
 [rays(84,8)+g+p(34,'m','c')+txt(56,22,'왜?',12),'무엇이 괴로웠느냐','6:3'],
 [g+A('ram',24,.8)+A('ram',46,.8)+A('ram',68,.8)+jar(88,46,1.4),'숫양 천천을 드릴까','6:7'],
 [rays(84,8)+g+p(28,'m','l')+p(46,'w','r')+heart(37,10,.8),'인자를 사랑하며','6:8'],
 [rays(84,8)+g+ln('M10 54 Q40 46 60 34 T84 18',2,'4 3')+p(40,'m','c',.8),'하나님과 함께 걸어요','6:8'],
 [g+p(26,'m','S')+p(74,'m','S')+txt(50,18,'쉿',10),'이웃도 못 믿는 때','7:5'],
 [night+g+p(40,'m','c')+rays(76,8),'어둠 속 내 빛이세요','7:8'],
 [river(34)+rock(50,.9,1)+arr(50,14,50,32)+rays(84,6),'죄를 바다에 던지세요','7:19'],
]);
day(272,[
 [wind1(14)+cloud(64,14,1.2)+rays(88,4)+mt(50,50,26)+g,'회오리바람 가운데','1:3'],
 [rays(84,8)+g+city(40,1)+p(40,'m','u',.6),'환난 날의 산성','1:7'],
 [mt(50,76,30)+p(44,'m','u',.7)+trump(66,14,.8)+g,'좋은 소식의 발','1:15'],
 [g+chariot(34,46,1.1)+A('horse',68,1),'병거가 번쩍여요','2:3–4'],
 [river(42)+city(56,.9)+arr(16,48,34,48),'강 수문이 열려요','2:6'],
 [g+cave(50,1.2)+bone(24,50,1)+bone(82,50,1),'사자 굴이 비었어요','2:11–12'],
 [g+city(50,1.1)+zz1(16)+zz1(84)+tear(50,10),'피의 성이라 해요','3:1'],
 [g+p(20,'m','u')+p(40,'w','u')+p(60,'m','u')+burst(30,12,.5)+burst(50,12,.5)+ruin(88,.4),'소식에 손뼉을 쳐요','3:19'],
]);
day(273,[
 [rays(84,8)+g+p(34,'m','u')+txt(56,18,'언제?',11),'어느 때까지입니까','1:2'],
 [g+A('horse',26,1)+A('horse',52,.9)+p(84,'s','l')+spear(72,34,.9),'갈대아 사람이 와요','1:6–8'],
 [g+tower(50,1.2)+p(20,'m','u')+rays(86,6),'성루에서 기다려요','2:1'],
 [g+tabl(56,42,1.6)+p(20,'m','r')+hourg1(86),'판에 새기라 하세요','2:2–3'],
 [rays(84,8)+g+p(36,'m','u')+heart(58,28,1),'의인은 믿음으로','2:4'],
 [g+idol(56,1.1)+p(22,'m','g')+txt(76,22,'…',14),'말 못 하는 우상','2:18'],
 [g+thorn(24,1.1)+bars(48,34,34,20)+xm(65,24,.8),'무화과도 양도 없어요','3:17'],
 [mt(60,60,36)+deer1(60)+rays(86,4)+g,'사슴같이 높은 곳에','3:19'],
]);
day(274,[
 [dark+star(16,12,.6)+city(66,.9)+torch(26,38,1.2)+rays(26,20),'등불로 찾으세요','1:12'],
 [cloud(30,14,1.1)+cloud(70,12,1.2)+trump(50,32,1.2)+city(84,.5)+g,'나팔 소리의 날','1:15–16'],
 [rays(84,8)+g+tilt(20,'m',30,'c')+tilt(78,'w',-30,'c'),'겸손한 이들아 찾아라','2:3'],
 [g+ruin(50,1.1)+bird(24,16,1)+A('goat',84,.7),'교만한 성이 비어요','2:13–15'],
 [sun(20,16,1)+g+city(64,.8)+p(26,'m','c'),'아침마다 빛을 비추어요','3:5'],
 [rays(50,2)+g+p(22,'m','u',.8)+p(42,'w','u',.75)+p(60,'e','')+p(80,'k','u'),'남은 이들이 의지해요','3:12'],
 [rays(50,0)+note(22,16)+note(80,18)+note(36,26)+g+p(50,'w','c')+heart(66,26,1),'하나님이 노래하세요','3:17'],
 [rays(84,8)+g+p(20,'m','s',.8)+tilt(40,'e',20,'c',.8)+p(58,'k','')+arr(68,40,92,40),'저는 이도 모아 와요','3:19'],
]);
day(275,[
 [g+house(24,1.2)+house(52,1.2)+ruin(84,.5),'우리 집은 판벽인데','1:4'],
 [g+p(34,'m','l')+sack(62,40,1.4)+coin(62,54,3)+arr(62,46,62,52),'구멍 난 전대','1:6'],
 [mt(26,56,34)+tree(16,36,.6)+tree(32,34,.6)+axe1(40,40)+p(70,'m','g')+logs(86,52)+g,'산에 올라 나무를','1:8'],
 [rays(84,8)+g+p(28,'y','c')+p(48,'p','c')+heart(68,30,1.2),'내가 함께하노라','1:13'],
 [g+pillar2(24,.8,1)+brick(50,54,5)+p(80,'e','')+tear(88,24),'옛 성전을 그리워해요','2:3'],
 [rays(50,2)+g+temple(50,1),'나중 영광이 더 커요','2:9'],
 [rays(84,8)+g+vine(28,1.2)+ftree(58,1),'오늘부터 복을 주리라','2:19'],
 [rays(84,8)+g+p(34,'y','u')+ring(62,30,2.4),'너를 인장으로 삼으리라','2:23'],
]);
day(276,[
 [night+moon(16,16)+g+tree(50,54,1)+A('horse',26,.8)+A('horse',76,.8),'화석류나무 사이의 말','1:8'],
 [g+rope(20,44,70,44)+p(14,'y','r',.8)+city(84,.5),'측량줄을 들었어요','2:1'],
 [city(50,.9)+flam1(12,46,2)+flam1(26,48,1.6)+flam1(74,48,1.6)+flam1(88,46,2)+rays(50,2)+g,'불로 둘러싸 주세요','2:5'],
 [rays(84,8)+g+p(34,'p','c')+coat(62,30,1.3)+arr(20,40,8,52),'더러운 옷을 벗겨요','3:4'],
 [g+lamp(50,1.2)+olive(18,1)+olive(82,1),'등잔대와 두 감람나무','4:2–3'],
 [mt(50,84,36)+arr(50,14,50,30)+rays(86,8)+g+p(16,'y','c',.7),'큰 산이 평지 되리라','4:7'],
 [cloud(20,40,.7)+mv(0,-6,scroll(54,26,2.6)),'날아가는 두루마리','5:1–2'],
 [mt(12,30,34)+mt(88,30,34)+g+chariot(50,40,1),'두 산 사이로 병거가','6:1'],
]);
day(277,[
 [g+p(18,'m','r',.8)+p(36,'m','c',.8)+p(82,'p','c'),'울어야 할까요','7:3'],
 [rays(84,8)+g+tilt(34,'m',40,'c')+bowl(64,48,1)+txt(80,34,'?',14),'누구를 위한 금식이냐','7:5'],
 [g+p(24,'w','c')+p(42,'k','c')+p(58,'e','')+heart(80,28,1.2),'서로 불쌍히 여기세요','7:9–10'],
 [g+p(34,'m','H')+p(62,'m','h')+stone(84,54,1.6),'귀를 막은 마음','7:11–12'],
 [mt(50,84,30)+city(50,.6)+rays(50,2)+g,'시온에 돌아오셨어요','8:3'],
 [g+house(14,.8)+p(34,'e','')+p(50,'e','')+p(70,'k','u')+p(86,'k','u'),'아이들이 뛰놀아요','8:4–5'],
 [g+grape(26,38,1.6)+wheat(50,54,1.2)+wheat(60,54,1.2)+note(76,18)+note(86,26),'금식이 기쁨이 되어요','8:19'],
 [g+p(22,'m','r')+ln('M30 34 L38 38',2)+crowd(44,4,.7,13),'옷자락을 붙잡아요','8:23'],
]);
day(278,[
 [g+A('donkey',50,1.3)+mv(0,-17,p(48,'K','',.62))+palm(88,.8),'나귀 타신 왕','9:9'],
 [bow1(26,34)+xm(26,34,1.4)+chariot(68,40,.9)+xm(68,38,1.6)+g,'병거와 활을 끊어요','9:10'],
 [rays(84,8)+g+flock(30,4)+p(14,'m','S',.8),'양 떼를 돌보세요','10:3'],
 [g+coin(24,48,6)+p(80,'m','S')+arr(38,34,56,34),'은 삼십 개의 품삯','11:12'],
 [rays(50,0)+g+p(22,'w','c')+p(40,'m','c')+p(62,'e','')+p(82,'w','c')+tear(30,22)+tear(72,22),'찌른 이를 보고 울어요','12:10'],
 [rays(50,2)+g+rock(50,1.6,1)+p(18,'m','c')+p(84,'w','c'),'씻는 샘이 열려요','13:1'],
 [g+xm(20,20,1)+flock(26,2)+A('sheep',84,.6)+arr(42,34,24,24)+arr(62,34,82,24),'양이 흩어져요','13:7'],
 [rays(84,8)+g+A('horse',44,1.4)+G(66,32,1.3,`<path d="M-4 3 Q-4 -5 0 -5 Q4 -5 4 3Z" ${F('#fff')}/><circle cx="0" cy="5" r="1.4" fill="${M}"/>`),'말방울까지 거룩','14:20'],
]);
day(279,[
 [rays(50,0)+g+p(26,'p','')+p(50,'m','c')+p(74,'w','c')+heart(50,12,1.2),'내가 너희를 사랑했다','1:2'],
 [g+tilt(26,'m',0,'g')+A('sheep',52,.9)+altar(82,54,.9,0)+xm(56,30,1),'저는 것을 드려요','1:8'],
 [g+p(30,'p','c')+door(70,1)+xm(70,40,1.4),'누가 문을 닫았으면','1:10'],
 [g+p(26,'m','G')+p(74,'w','c')+tear(82,24)+ln('M50 10 V54',1.4,'3 3'),'아내를 버리지 마라','2:14–15'],
 [rays(84,8)+g+p(26,'m','s')+arr(38,40,62,40)+fire(78,52,.9),'내 사자가 길을 닦아요','3:1–2'],
 [rays(50,0)+g+p(26,'m','c')+p(74,'w','c')+scroll(50,24,1.4),'기념책에 적으세요','3:16'],
 [sun(50,18,1.8)+g+calf(26,.1)+A('cow',30,.8)+A('cow',74,.8),'송아지처럼 뛰어요','4:2'],
 [g+p(34,'e','r')+p(60,'k','l')+heart(47,18,1.2)+rays(86,8),'아버지와 자녀의 마음','4:6'],
]);
day(280,[
 [g+p(12,'e','',.75)+p(30,'m','',.75)+p(48,'w','',.75)+p(66,'K','',.75)+p(84,'w','',.7),'이어진 이름들','1:1–16'],
 [night+moon(84,16)+g+bed(40,1.2)+lie(40,'m',.7,40)+p(74,'a','l',.8),'예수라 하라','1:20–21'],
 [night+star(76,12,1.6)+g+A('camel',26,.9)+A('camel',52,.9)+arr(66,26,74,18),'별을 따라왔어요','2:2'],
 [night+g+A('donkey',44,1.1)+mv(0,-14,p(44,'w','c',.55))+p(74,'m','g',.85),'밤에 애굽으로','2:14'],
 [river(44)+mv(0,-6,J(50,'c',.8))+dove(50,10,.7)+rays(50,0),'사랑하는 아들이라','3:16–17'],
 [sun(84,14,.8)+g+J(34,'r')+stone(62,54,1.4)+stone(76,54,1.1)+bread(70,34,1.6),'떡만으로 살지 않아요','4:3–4'],
 [mt(50,74,40)+mv(0,-36,J(50,'r',.4))+crown(20,28,1.2)+crown(82,28,1.2)+g,'하나님만 섬기라','4:8–10'],
 [river(48)+g+J(22,'r')+hull1(74,46,.9)+mv(0,-9,p(68,'m','l',.55)+p(82,'y','l',.5)),'나를 따라오라','4:19'],
]);
day(281,[
 [mt(50,90,20)+mv(0,-14,J(50,'u',.75))+crowd(8,3,.5,11)+crowd(68,3,.5,11)+g,'산에 앉아 가르치세요','5:1–2'],
 [night+lamp2(50,34,1.8)+ln('M42 48 H60 M51 48 V54',2)+house(18,.7)+house(84,.7),'등불은 등경 위에','5:15'],
 [g+altar(76,54,1,0)+p(28,'m','g')+p(50,'m','G')+heart(39,14,1),'먼저 화목하세요','5:24'],
 [g+p(30,'m','r')+p(66,'s','')+heart(48,20,1.4),'원수를 사랑하라','5:44'],
 [g+door(50,1.4)+tilt(50,'m',0,'c',.55)+rays(84,8),'문을 닫고 기도해요','6:6'],
 [bird(28,18,1.1)+bird(54,14,.9)+g+eph1(70)+ln('M70 41 V54')+eph1(86)+ln('M86 41 V54'),'새와 꽃을 보세요','6:26, 28'],
 [g+gate(26,.6)+p(26,'m','',.4)+city(74,.9,1)+crowd(56,4,.4,9),'좁은 문으로 가세요','7:13–14'],
 [rain(10,0)+rock(26,1.8)+mv(0,-20,house(26,.8))+ln('M50 58 q12 -4 24 0 t24 0',1.4)+`<g transform="rotate(16 78 50)">${house(78,.9)}</g>`,'비가 와야 드러나요','7:24–27'],
]);
day(282,[
 [g+J(34,'g')+tilt(64,'m',-35,'c')+dots(6,60,26,12,16,.9,'#4a4a4a'),'손을 내밀어 대세요','8:3'],
 [g+p(24,'s','c')+J(60,'')+say(38,14,.9),'말씀만 하옵소서','8:8'],
 [storm1()+boat1(50,J(42,'u',.6)+p(62,'m','u',.5)),'바람을 꾸짖으세요','8:26'],
 [g+table(66,1,0)+coin(66,38,3)+mv(0,-2,p(84,'m','l',.85))+J(24,'r'),'세관에서 부르세요','9:9'],
 [g+J(40,'c')+tilt(18,'w',35,'r',.75)+crowd(62,3,.65,13),'옷자락을 만졌어요','9:20–21'],
 [g+J(18,'c')+A('sheep',46,.7)+A('sheep',68,.6)+A('sheep',88,.7)+heart(28,14,.9),'목자 없는 양 같아요','9:36'],
 [g+J(14,'r',.8)+p(36,'m','s',.7)+p(48,'m','',.7)+p(70,'m','s',.7)+p(82,'y','',.7)+arr(54,20,90,20),'열둘을 보내세요','10:5'],
 [bird(30,22,1)+bird(52,28,.9)+hair(80,26,1.2)+g+p(74,'k','c',.6)+rays(84,6),'참새보다 귀해요','10:29–31'],
]);
day(283,[
 [bars(12,14,34,40)+p(29,'m','c',.8)+ln('M17 14 V54 M23 14 V54 M35 14 V54 M41 14 V54',1.6)+p(74,'m','r')+g,'오실 그이인가요','11:3'],
 [g+J(30,'u')+tilt(64,'m',25,'c')+sack(74,30,1.6)+arr(56,20,44,14),'무거운 짐 진 자들아','11:28'],
 [g+wheat(20,54,1.1)+wheat(32,54,1.1)+wheat(44,54,1.1)+J(64,'')+p(84,'y','l',.75),'안식일의 밀밭','12:1'],
 [g+J(30,'g')+p(62,'m','G')+p(86,'p','H',.8),'마른 손이 펴져요','12:13'],
 [g+p(20,'m','r')+dots(8,34,28,28,22,1.1,'#4a4a4a')+bird(48,20,.8)+stone(66,54,1.2)+wheat(84,54,1.2),'씨가 네 밭에 떨어져요','13:4–8'],
 [g+tree(62,54,1.7)+bird(48,18,.6)+bird(76,14,.6)+dots(1,20,44,2,2,1.2,'#4a4a4a')+arr(26,44,40,38),'겨자씨가 나무 되어요','13:31–32'],
 [g+pit(44,1.2)+chest2(44)+p(80,'m','u'),'밭에 감춘 보화','13:44'],
 [river(48)+net2(40,42,1.4,4)+p(82,'m','l',.8),'그물로 모아요','13:47'],
]);
day(284,[
 [g+meal1(50,60,p(34,'K','')+p(66,'w','r'))+cup(40,38,.8)+cup(60,38,.8),'헤롯의 잔칫상','14:6–9'],
 [g+J(24,'c')+crowd(44,4,.65,13)+heart(34,14,.9),'무리를 불쌍히 여기세요','14:14'],
 [g+J(26,'u')+bread(54,42,1.5)+bread(66,42,1.5)+fish(80,44,1)+rays(26,2),'떡 다섯, 물고기 둘','14:19'],
 [night+moon(84,14)+river(46)+mv(0,-6,J(28,'r',.8))+hull1(78,46,.7),'물 위로 걸으세요','14:25'],
 [wind1(10)+river(42)+mv(0,8,p(66,'m','u',.8))+mv(0,-6,J(38,'g',.8))+waves(52),'주여 구원하소서','14:30–31'],
 [g+basin(50,1.2)+p(22,'p','r')+p(80,'m','c'),'손보다 마음이에요','15:2, 11'],
 [g+meal1(34,40,p(26,'m','')+p(44,'k',''))+dots(4,34,50,24,3,.9,'#4a4a4a')+tilt(82,'w',-25,'c'),'부스러기라도 먹어요','15:27'],
 [g+J(20,'c',.85)+bask(44,48,1)+bask(62,48,1)+bask(80,48,1)+bread(44,40,1)+bread(62,40,1)+bread(80,40,1),'일곱 광주리가 남아요','15:37'],
]);
day(285,[
 [cloud(70,12,1)+g+p(24,'p','r')+p(42,'m','r')+J(78,''),'표적을 보여 달래요','16:1'],
 [g+J(26,'')+p(60,'m','r')+say(44,14,1)+rays(26,2),'주는 그리스도시니','16:16'],
 [rock(30,2)+mv(0,-20,house(30,.7))+key1(80,30,1.3)+g,'반석 위에 교회를','16:18–19'],
 [g+J(30,'')+p(56,'m','l')+xm(44,14,1)+cross1(86,.8),'주여 그리 마옵소서','16:22'],
 [g+cross1(66,.8)+p(28,'m','c')+arr(38,30,54,30),'십자가를 지고 따르라','16:24'],
 [mt(50,80,24)+rays(50,0)+mv(0,-22,J(50,'u',.62)+p(28,'e','',.5)+p(72,'m','c',.5))+g,'얼굴이 해같이 빛나요','17:2–3'],
 [g+cloud(50,10,1.3)+tilt(22,'m',60,'c',.7)+J(50,'g',.85)+tilt(84,'y',-50,'c',.7),'두려워하지 말라','17:6–7'],
 [g+J(24,'g')+p(54,'k','')+tilt(80,'m',-30,'c'),'아이가 나았어요','17:18'],
]);
day(286,[
 [g+J(26,'g')+p(50,'k','')+p(70,'m','',.8)+p(86,'m','',.8),'어린아이를 세우세요','18:2'],
 [mt(76,50,30)+A('sheep',78,.5,32)+p(24,'m','S')+arr(38,40,58,34)+g,'한 마리를 찾아가요','18:12'],
 [g+throne(20,.9)+mv(0,-6,p(20,'K','r',.8))+tilt(58,'m',35,'c')+coin(84,54,6),'만 달란트를 탕감해요','18:27'],
 [g+p(38,'m','g')+tilt(66,'m',15,'c')+coin(84,54,1),'동료의 목을 잡아요','18:28'],
 [g+J(24,'')+p(50,'y','d')+sack(66,48,1)+arr(74,30,94,30),'근심하며 갔어요','19:22'],
 [g+vine(22,1.1)+vine(42,1.1)+p(66,'m','c',.8)+p(82,'m','c',.8)+sun(82,12,.7),'늦게 온 품꾼','20:6–7'],
 [g+p(20,'m','r')+coin(40,40,1)+p(56,'m','H',.8)+coin(68,40,1)+p(84,'m','l',.8),'똑같은 한 데나리온','20:9–10'],
 [g+basin(50,1)+J(28,'d')+tilt(74,'m',-15,'c')+heart(50,20,1),'섬기러 오셨어요','20:28'],
]);
day(287,[
 [g+A('donkey',40,1.2)+mv(0,-15,J(38,'',.55))+palm(82,1)+coat(64,56,.9),'나귀 타고 오세요','21:7–8'],
 [g+J(24,'r')+`<g transform="rotate(35 58 44)">${table(58,1,0)}</g>`+coin(80,50,4)+dove(82,16,.8),'상을 엎으셨어요','21:12'],
 [g+pillar2(10,.9)+pillar2(90,.9)+J(34,'g')+p(60,'m','c')+p(76,'k','u'),'맹인이 고침받아요','21:14'],
 [g+vine(20,1)+tower(44,.7)+p(66,'m','h')+p(84,'y','u'),'악한 포도원 농부','21:38'],
 [g+J(24,'r')+coin(54,34,1)+`<circle cx="60" cy="28" r="11" ${F('#fff')}/>`+man(60,24,.42,{})+p(84,'p','c'),'누구의 형상이냐','22:20–21'],
 [g+tabl(50,28,1.6)+heart(26,28,1.5)+heart(76,28,1.5),'하나님과 이웃 사랑','22:37–39'],
 [g+cup(34,34,1.8)+dots(8,28,30,12,6,1,'#4a4a4a')+arr(52,30,66,30)+p(82,'p','c'),'안부터 깨끗이','23:26'],
 [g+bird(50,33,2.1)+bird(34,48,.7)+bird(50,50,.7)+bird(66,48,.7),'암탉이 품듯이','23:37'],
]);
day(288,[
 [g+temple(62,.9)+stone(20,54,1)+stone(34,54,.7)+J(24,'r',.7),'돌 하나도 남지 않아요','24:2'],
 [map(10,16,80,34)+scroll(50,32,1.3)+arr(36,32,18,32)+arr(64,32,84,32),'온 세상에 전해져요','24:14'],
 [night+cloud(50,16,1.4)+rays(50,2)+city(50,.5)+arr(24,12,24,26)+arr(76,12,76,26),'구름을 타고 오세요','24:30'],
 [night+moon(82,14)+p(12,'w','r',.75)+lamp2(28,32,.7)+p(48,'w','r',.75)+lamp2(64,32,.7)+p(82,'w','r',.75)+lamp2(94,34,.5,0),'신랑이로다 나오라','25:6'],
 [night+g+door(64,1.3)+p(24,'w','c',.8)+p(40,'w','r',.8),'닫힌 문 앞에서','25:10–11'],
 [g+pit(66,1)+sack(66,46,.9)+p(28,'m','d'),'땅에 묻어 두었어요','25:18'],
 [g+throne(50,1)+rays(50,0)+A('sheep',18,.8)+A('goat',82,.8),'양과 염소를 가르듯','25:32'],
 [g+p(28,'m','r')+bowl(46,34,1.1)+p(66,'k','c')+p(84,'e',''),'작은 자에게 한 일','25:40'],
]);
day(289,[
 [g+meal1(34,30,J(34,''))+p(64,'w','l')+alab1(50,14,.9),'향유를 부어요','26:7'],
 [night+g+p(28,'m','r')+coin(50,38,5)+p(76,'p','l'),'은 삼십을 받아요','26:15'],
 [g+meal1(50,84,p(18,'m','')+p(34,'y','')+J(50,'u')+p(66,'m','')+p(82,'m',''))+bread(42,39,1)+cup(58,38,.8),'이것은 내 몸이니라','26:26–28'],
 [night+moon(84,14)+olive(16,1)+Jt(46,40,'c',.9)+lie(80,'m',.55,48)+g,'아버지의 원대로','26:39'],
 [night+g+fire(50,54,.7)+p(26,'m','H')+p(74,'w','G')+bird(88,20,1),'닭이 울었어요','26:74'],
 [dark+cross1(50,1,1)+cross1(18,.7)+cross1(82,.7),'온 땅이 어두워져요','27:45–46'],
 [rays(46,4)+g+tomb1(46,1)+p(8,'w','u',.65)+p(90,'a','l',.65),'여기 계시지 않아요','28:6'],
 [mt(50,90,16)+rays(50,0)+mv(0,-12,J(50,'u',.8))+crowd(10,3,.5,11)+crowd(68,3,.5,11)+g,'세상 끝날까지 함께','28:20'],
]);
day(290,[
 [sun(20,16,.9)+river(50)+p(34,'m','u',.85)+coat(74,34,1)+locust(74,18,1.2),'광야에 외치는 소리','1:3–6'],
 [river(44)+mv(0,-6,J(50,'c',.8))+dove(50,10,.7)+rays(50,0),'하늘이 갈라져요','1:10–11'],
 [river(48)+net2(74,42,1.2,0)+J(22,'r')+p(48,'m','c',.8),'그물을 버려두고','1:18'],
 [night+star(18,14,1)+star(80,12,.8)+hill1()+J(50,'c',.8),'새벽에 혼자 기도해요','1:35'],
 [`<path d="M14 24 H40 M60 24 H86" stroke="#4a4a4a" stroke-width="3"/>`+ln('M42 8 V32 M58 8 V32',1.4)+mv(0,-14,lie(50,'m',.5,48))+ln('M34 38 H66',2)+J(16,'u',.7)+crowd(72,2,.5,12)+g,'지붕을 뜯고 내려요','2:4'],
 [g+meal1(50,70,p(24,'m','')+J(42,'')+p(60,'w','')+p(76,'m',''))+bread(42,40,1.1)+cup(62,38,.8),'세리들과 앉으셨어요','2:15'],
 [g+J(28,'g')+p(60,'m','G')+p(84,'p','c')+burst(84,12,.6),'손을 내밀라','3:5'],
 [mt(50,90,14)+g+J(50,'u',.9)+crowd(6,3,.6,12)+crowd(68,3,.6,12),'열둘을 세우세요','3:14'],
]);
day(291,[
 [river(46)+hull1(28,46,.9)+mv(0,-10,J(28,'r',.65))+crowd(60,3,.7,14)+g,'배에 앉아 가르치세요','4:1'],
 [night+moon(80,14)+g+bed(30,1)+zz(38,26)+wheat(66,54,.7)+wheat(80,54,1.2),'자는 사이 자라요','4:27'],
 [storm1()+boat1(50,lie(54,'m',.5,50)+p(36,'m','u',.55)),'주무시고 계셨어요','4:38'],
 [river(50)+boat1(50,J(50,'u',.62))+sun(84,14,.8),'잠잠하라 고요하라','4:39'],
 [cave(26,.9)+stone(10,54,1)+p(66,'m','u')+chain1(82,48,.9)+g,'무덤 사이에 살아요','5:3–4'],
 [g+J(24,'')+p(48,'m','d')+house(82,.9)+arr(58,24,72,24),'집에 가서 알리세요','5:19'],
 [g+J(40,'c')+tilt(18,'w',35,'r',.75)+crowd(62,3,.65,13),'옷에 손을 대었어요','5:27–29'],
 [g+J(26,'g')+bed(66,1.2)+p(66,'k','u',.6)+p(90,'w','c',.7),'소녀야 일어나라','5:41'],
]);
day(292,[
 [g+J(26,'d')+p(54,'m','h')+p(72,'w','c')+p(88,'m','l',.8)+hammer(42,16,1),'목수가 아니냐','6:3'],
 [g+p(20,'m','s',.8)+p(32,'m','',.8)+p(66,'m','s',.8)+p(78,'m','',.8)+arr(88,28,97,28),'둘씩 보내세요','6:7'],
 [g+J(26,'u')+bread(54,42,1.5)+bread(66,42,1.5)+fish(80,44,1)+rays(26,2),'떼어 나누어 주세요','6:41'],
 [night+river(48)+boat1(74,p(66,'m','u',.5)+p(82,'m','u',.5))+mv(0,-8,J(24,'r',.8)),'유령인 줄 알았어요','6:49'],
 [g+J(26,'')+tilt(60,'w',-30,'c')+dog1(84),'상 아래 부스러기','7:28'],
 [g+J(34,'g')+p(58,'m','')+say(84,24,1.1)+rays(34,2),'에바다 열리라','7:34'],
 [boat1(50,p(38,'m','h',.55)+J(56,'',.62)+p(72,'m','c',.5))+bread(50,10,1.4),'떡이 하나뿐이에요','8:14'],
 [g+J(24,'g')+p(48,'m','')+tree(74,54,1)+tree(90,54,.8),'나무 같은 것이 걸어요','8:24'],
]);
day(293,[
 [mt(50,80,24)+rays(50,0)+mv(0,-22,J(50,'u',.62)+p(28,'e','',.5)+p(72,'m','c',.5))+g,'옷이 희게 빛나요','9:3–4'],
 [g+J(22,'')+tilt(52,'m',-25,'c')+p(76,'k','u')+tear(62,20),'믿음 없는 것을 도우소서','9:24'],
 [g+J(80,'r')+p(18,'m','r',.8)+p(36,'m','H',.8)+p(54,'m','h',.8),'누가 큰지 다투어요','9:34'],
 [g+J(50,'g')+p(28,'k','u')+p(70,'k','u')+p(86,'k','c')+heart(50,10,1),'아이들을 안으세요','10:14–16'],
 [g+A('camel',30,1.1)+ln('M76 10 V54',2.4)+`<ellipse cx="76" cy="16" rx="2.4" ry="5" ${F('#fff')}/>`+arr(52,34,66,24),'낙타와 바늘귀','10:25'],
 [mt(84,40,30)+city(84,.4)+J(54,'r')+p(34,'m','',.8)+p(18,'m','',.8)+g,'앞서 올라가세요','10:32'],
 [g+basin(54,1)+J(30,'d')+tilt(76,'m',-15,'c')+crown(76,10,.8)+xm(76,10,.9),'섬기는 자가 되라','10:43–45'],
 [g+J(80,'l')+p(44,'m','u')+coat(16,46,1)+arr(54,30,66,30),'겉옷을 버리고 뛰어가요','10:50'],
]);
day(294,[
 [g+A('donkey',40,1.2)+mv(0,-15,J(38,'',.55))+palm(82,1)+coat(64,56,.9),'주의 이름으로 오는 이','11:7–9'],
 [g+tree(66,54,1.7)+J(24,'r')+leaf1(84,50)+xm(66,24,.9),'잎만 무성해요','11:13'],
 [g+J(24,'r')+`<g transform="rotate(35 58 44)">${table(58,1,0)}</g>`+coin(80,50,4)+dove(82,16,.8),'만민이 기도하는 집','11:15–17'],
 [g+vine(20,1)+tower(44,.7)+p(66,'m','h')+p(84,'y','u'),'이는 상속자니','12:7'],
 [g+J(26,'r')+`<circle cx="60" cy="30" r="13" ${F('#fff')}/>`+man(60,26,.46,{})+p(86,'m','c',.8),'하나님께 바치라','12:16–17'],
 [g+J(18,'',.8)+chest2(60)+p(84,'w','l',.85)+coin(72,28,2),'두 렙돈을 넣어요','12:42'],
 [g+temple(64,.9)+stone(16,54,1)+stone(30,54,.7)+burst(64,14,.9),'돌 위에 돌 하나도','13:2'],
 [night+moon(80,14)+g+door(56,1.2)+p(26,'m','s')+lamp2(80,46,.8),'문지기처럼 깨어서','13:34'],
]);
day(295,[
 [g+meal1(34,30,J(34,''))+p(64,'w','l')+alab1(50,14,.9),'옥합을 깨뜨려요','14:3'],
 [g+meal1(50,84,p(18,'m','')+p(34,'y','')+J(50,'u')+p(66,'m','')+p(82,'m',''))+bread(42,39,1)+cup(58,38,.8),'떡과 잔을 주세요','14:22–24'],
 [night+moon(84,14)+olive(12,.9)+Jt(40,40,'c',.9)+lie(76,'m',.5,50)+zz(84,34)+g,'아빠 아버지여','14:36'],
 [night+torch(14,26,1)+p(34,'m','G')+J(50,'d')+p(68,'s','')+arr(82,30,96,30)+g,'다 버리고 도망해요','14:50'],
 [night+g+fire(50,54,.7)+p(26,'m','c')+tear(36,20)+p(74,'w','G')+bird(88,20,1),'닭이 두 번째 울어요','14:72'],
 [dark+cross1(40,1,1)+p(80,'s','')+arr(70,18,56,14),'하나님의 아들이었도다','15:39'],
 [rays(50,4)+g+tomb1(46,1)+p(8,'w','c',.65)+p(90,'a','l',.65),'살아나셨느니라','16:6'],
 [g+p(22,'w','u')+p(44,'w','c')+arr(56,30,72,30)+hill1()+p(86,'m','',.7),'베드로에게도 전하세요','16:7–8'],
]);
day(296,[
 [g+censer(48,40,2)+altar(48,54,.8,0)+p(20,'p','c')+p(80,'a','l'),'사가랴가 떨어요','1:11–13'],
 [rays(84,6)+g+p(72,'a','l')+p(30,'w','c'),'주의 여종이오니','1:28, 38'],
 [g+p(34,'w','r')+p(62,'w','l')+note(18,18)+note(82,16)+heart(48,14,1),'마리아가 노래해요','1:46'],
 [g+tabl(50,34,1.3)+p(20,'e','')+p(80,'w','c')+baby(80,34,.8),'그의 이름은 요한','1:63'],
 [night+star(50,10,1.5)+g+mang1(50,1.1)+p(22,'w','c')+p(80,'m','c'),'구유에 누이셨어요','2:7'],
 [night+rays(80,4)+g+p(20,'m','s',.8)+p(36,'k','u')+flock(50,2)+p(84,'a','u',.7),'목자들에게 먼저','2:10–11'],
 [g+pillar2(10,.9)+p(34,'e','c')+baby(40,34,.8)+p(62,'w','c')+p(82,'w','u')+rays(34,2),'시므온이 안았어요','2:28'],
 [g+pillar2(8,.9)+p(24,'e','')+J(46,'u',.7)+p(66,'e','')+p(86,'m','c'),'내 아버지 집에','2:46–49'],
]);
day(297,[
 [g+J(30,'r')+scroll(54,28,1.5)+crowd(72,2,.7,14),'두루마리를 펴셨어요','4:17–18'],
 [mt(80,50,30)+J(56,'d')+p(38,'m','r',.8)+p(22,'m','r',.8)+arr(66,20,84,14)+g,'낭떠러지로 끌고 가요','4:29'],
 [river(50)+boat1(44,J(36,'r',.6)+p(54,'m','r',.5))+net2(82,46,.9,5),'그물이 가득 찼어요','5:6'],
 [g+J(26,'')+tilt(56,'m',35,'c')+fish(80,50,1)+fish(88,44,.8),'나는 죄인이로소이다','5:8'],
 [g+J(30,'g')+p(60,'m','c')+dots(5,54,34,12,14,1,'#4a4a4a'),'깨끗함을 받으라','5:13'],
 [g+J(24,'r')+table(60,1,0)+coin(60,38,3)+p(82,'m','u',.85),'나를 따르라','5:27–28'],
 [night+mt(50,60,18)+mv(0,-14,J(50,'c',.7))+moon(80,14)+star(20,16,.9),'밤이 새도록 기도','6:12'],
 [g+J(22,'u')+crowd(44,4,.65,13)+heart(68,16,1.2),'원수를 사랑하며','6:20, 27'],
]);
day(298,[
 [g+p(24,'s','c')+house(76,1)+arr(40,28,56,28)+say(38,14,.9),'말씀만 하사 낫게','7:6–7'],
 [g+gate(14,.7)+J(38,'g')+p(60,'w','c')+tear(68,24)+mv(0,-6,lie(82,'y',.4,50)),'울지 말라','7:12–13'],
 [g+J(24,'')+p(52,'y','u')+p(76,'w','u')+heart(64,14,1),'어머니에게 주세요','7:14–15'],
 [g+meal1(34,40,p(20,'m','c')+J(42,''))+tilt(78,'w',-40,'c',.8)+alab1(92,46,.8)+tear(62,40),'눈물로 발을 적셔요','7:38'],
 [g+coin(26,30,8)+coin(66,30,3)+xm(26,46,1.1)+xm(66,46,1.1),'둘 다 탕감받았어요','7:41–42'],
 [g+p(20,'m','r')+dots(8,34,28,28,22,1.1,'#4a4a4a')+bird(48,20,.8)+stone(66,54,1.2)+wheat(84,54,1.2),'좋은 땅에 떨어진 씨','8:8'],
 [river(50)+boat1(50,J(42,'u',.6)+p(62,'m','c',.5))+wind1(4),'누구이기에 바람도','8:25'],
 [g+J(26,'g')+bed(66,1.2)+p(66,'k','u',.6)+p(90,'w','c',.7),'아이야 일어나라','8:54'],
]);
day(299,[
 [g+J(26,'u')+bread(50,42,1.4)+fish(66,44,1)+crowd(76,2,.6,13)+rays(26,2),'떼를 지어 앉아 먹어요','9:14–16'],
 [mt(50,80,24)+rays(50,0)+mv(0,-22,J(50,'u',.62)+p(28,'e','',.5)+p(72,'m','c',.5))+g,'떠나실 일을 말해요','9:30–31'],
 [mt(84,40,30)+city(84,.4)+J(40,'r')+arr(52,34,68,30)+g,'굳게 결심하셨어요','9:51'],
 [g+city(76,.8)+p(28,'m','h')+J(46,'G')+flam1(76,16,1.4)+xm(76,14,1.3),'불을 내리지 마라','9:54–55'],
 [g+J(12,'r',.8)+p(34,'m','s',.7)+p(46,'m','',.7)+p(68,'m','s',.7)+p(80,'y','',.7)+arr(52,16,92,16),'둘씩 앞서 보내세요','10:1'],
 [g+lie(38,'m',.8,48)+p(70,'p','r')+arr(80,24,96,24),'피하여 지나갔어요','10:31'],
 [g+A('donkey',76,1)+tilt(46,'m',-25,'d')+lie(22,'m',.7,48)+alab1(60,48,.7),'불쌍히 여겨 싸매요','10:33–34'],
 [g+J(38,'')+tilt(62,'w',0,'c',.6)+p(88,'w','r',.85)+pot1(14,.6),'발치에 앉아 들어요','10:39–40'],
]);
day(300,[
 [g+J(34,'c')+p(64,'m','c')+p(82,'m','c')+rays(34,2)+say(50,12,.9),'기도를 가르쳐 주세요','11:1–2'],
 [night+moon(84,14)+g+door(66,1.3)+p(32,'m','r')+bread(48,14,1.2),'밤중에 문을 두드려요','11:5–8'],
 [g+p(30,'m','r')+fish(52,34,1.2)+p(72,'k','u')+snake(88,20,.8)+xm(88,18,1),'생선 대신 뱀을 주랴','11:11'],
 [g+cup(34,34,1.8)+dots(8,28,30,12,6,1,'#4a4a4a')+arr(52,30,66,30)+p(82,'p','c'),'겉만 닦는 그릇','11:39'],
 [bird(28,16,1)+bird(46,22,.9)+bird(64,14,.9)+g+p(80,'m','c',.85)+rays(84,2),'하나도 잊지 않으세요','12:6–7'],
 [g+house(28,1.1)+house(62,1.6)+sack(90,46,1)+arr(42,20,52,20),'곳간을 더 크게','12:18'],
 [night+g+bed(46,1.3)+lie(46,'m',.6,42)+sack(84,44,1.2)+txt(76,20,'?',14),'오늘 밤 누구 것이냐','12:20'],
 [night+moon(80,14)+g+p(26,'m','r')+lamp2(44,28,.9)+door(74,1.2),'등불을 켜고 서서','12:35–36'],
]);
day(301,[
 [g+J(24,'g')+tilt(56,'w',40,'c')+arr(80,44,80,18),'꼬부라진 허리를 펴요','13:11–13'],
 [g+gate(34,.7)+p(34,'m','',.45)+crowd(58,3,.6,13)+rays(34,4),'좁은 문으로 들어가라','13:24'],
 [g+meal1(50,80,p(20,'m','')+p(80,'m',''))+arr(50,34,50,20)+cup(34,38,.8)+cup(66,38,.8),'끝자리에 앉으세요','14:10'],
 [g+meal1(36,50,p(24,'m','c')+p(46,'m','u'))+p(74,'m','s',.8)+p(90,'w','c',.7)+bread(36,40,1.2),'길에서 데려오라','14:21'],
 [mt(76,44,26)+p(36,'m','')+A('sheep',36,.8,20)+arr(60,30,48,30)+heart(20,16,1)+g,'어깨에 메고 와요','15:5'],
 [g+lamp2(24,28,1)+p(48,'w','d')+coin(76,54,1)+dots(4,68,44,16,6,.8,'#4a4a4a'),'드라크마를 찾아요','15:8'],
 [g+p(26,'e','r')+p(70,'y','c',.8)+arr(38,22,56,22)+house(8,.5),'아버지가 달려가요','15:20'],
 [g+house(20,1.2)+note(16,18)+note(30,20)+p(56,'e','r')+p(82,'m','c'),'큰아들은 문밖에','15:28'],
]);
day(302,[
 [g+table(40,1,0)+let1(40,36,.7)+p(18,'m','r')+p(68,'m','c')+p(86,'m','c',.8),'빚 문서를 고쳐요','16:5–7'],
 [g+meal1(30,36,p(30,'K',''))+door(62,1)+lie(84,'m',.55,50),'대문 앞의 나사로','16:19–20'],
 [dark+p(24,'K','u',.8)+ln('M46 60 Q42 40 48 20 M58 60 Q62 40 56 20',1.8)+p(80,'e','c',.8)+p(92,'m','',.5)+rays(84,4),'건널 수 없는 구렁','16:26'],
 [g+J(24,'')+tilt(54,'m',30,'c')+arr(96,24,74,24)+note(78,14),'한 사람이 돌아와요','17:15–16'],
 [g+throne(74,.9)+mv(0,-6,p(74,'m','c',.8))+p(36,'w','r')+arr(20,44,28,44),'자주 찾아온 과부','18:3–5'],
 [g+pillar2(50,1)+p(26,'p','u')+rays(84,6)+tilt(78,'m',30,'c',.85),'멀리 서서 가슴을 쳐요','18:11–13'],
 [g+J(36,'g')+p(58,'w','c')+baby(60,34,.8)+p(82,'k','u'),'어린아이들을 받으세요','18:15–16'],
 [g+J(76,'l')+sitw(30,1)+say(48,16,1),'다윗의 자손 예수여','18:35–38'],
]);
day(303,[
 [g+tree(70,54,2)+mv(0,-26,p(70,'m','',.4))+J(28,'r'),'속히 내려오라','19:4–5'],
 [g+house(16,.8)+J(38,'')+p(62,'m','r')+coin(80,38,6),'절반을 나누겠어요','19:8'],
 [g+p(26,'m','r')+coat(54,36,1)+coin(54,36,1)+p(82,'m','c'),'수건에 싸 두었어요','19:20'],
 [mt(16,40,20)+g+city(78,.8)+A('donkey',34,1)+mv(0,-13,J(33,'c',.5))+tear(42,20),'성을 보고 우세요','19:41'],
 [g+vine(20,1)+tower(44,.7)+p(66,'m','h')+p(84,'y','u'),'사랑하는 아들을 보내요','20:13–15'],
 [g+J(26,'r')+`<circle cx="60" cy="30" r="13" ${F('#fff')}/>`+man(60,26,.46,{})+p(86,'m','c',.8),'누구의 글이 있느냐','20:24'],
 [g+chest2(46)+p(74,'w','l',.85)+coin(60,26,2)+J(14,'',.75),'과부의 두 렙돈','21:2–3'],
 [sun(20,16,.9)+cloud(66,16,1.1)+g+ftree(34,1.1)+p(74,'m','c'),'머리를 들라','21:28–30'],
]);
day(304,[
 [g+meal1(50,84,p(18,'m','')+p(34,'y','')+J(50,'u')+p(66,'m','')+p(82,'m',''))+bread(42,39,1)+cup(58,38,.8),'너희를 위하는 내 몸','22:19'],
 [night+moon(84,14)+olive(16,1)+Jt(50,40,'c',.9)+p(80,'a','l',.6)+g,'땀이 핏방울같이','22:43–44'],
 [night+g+fire(78,54,.7)+J(24,'')+p(58,'m','c')+arr(34,20,46,20)+tear(68,24),'돌이켜 보셨어요','22:61'],
 [g+crowd(6,3,.6,12)+J(56,'d')+throne(82,.9)+mv(0,-6,p(82,'m','c',.7)),'죄를 찾지 못했어요','23:4'],
 [dark+cross1(50,1,1)+cross1(20,.8)+man(20,24,.5,{arm:ln('M-5 11 L-18 4 M5 11 L18 4')})+cross1(80,.8)+man(80,24,.5,{arm:ln('M-5 11 L-18 4 M5 11 L18 4')}),'나를 기억하소서','23:42–43'],
 [rays(50,4)+g+tomb1(46,1)+p(8,'w','c',.65)+p(88,'a','',.6),'어찌 죽은 자 가운데서','24:5'],
 [sun(84,34,.9)+g+p(24,'m','')+J(46,'r')+p(68,'m',''),'길에서 풀어 주세요','24:27'],
 [g+meal1(50,64,p(28,'m','u')+J(50,'u')+p(72,'m','u'))+bread(50,40,1.4)+rays(50,2),'눈이 밝아졌어요','24:30–31'],
]);
day(305,[
 [dark+rays(50,0)+say(50,26,1.8)+star(14,16,.7)+star(86,18,.7),'태초에 말씀이 계시니라','1:1'],
 [g+tent(50,54,1.2)+J(50,'',.62)+rays(50,0),'우리 가운데 거하세요','1:14'],
 [river(52)+p(24,'m','r')+J(76,'')+A('sheep',54,.6,50),'하나님의 어린 양이로다','1:29'],
 [g+ftree(76,1.3)+p(76,'m','c',.6)+p(40,'m','r')+J(16,'',.85),'와서 보라','1:46'],
 [g+meal1(34,44,p(24,'w','')+p(44,'m',''))+cup(34,38,.8)+J(68,'')+p(88,'w','l',.8),'포도주가 떨어졌어요','2:3'],
 [g+jar(18,54,1)+jar(36,54,1)+jar(54,54,1)+p(80,'m','l')+arr(68,20,58,30),'항아리에 물을 채워요','2:7'],
 [g+meal1(50,60,p(34,'m','u')+p(66,'m',''))+cup(50,36,1.4)+note(84,20),'더 좋은 포도주','2:10'],
 [g+J(24,'r')+`<g transform="rotate(35 58 44)">${table(58,1,0)}</g>`+coin(80,50,4)+dove(82,16,.8),'장사하는 집이 아니다','2:15–16'],
]);
day(306,[
 [night+moon(84,14)+g+J(34,'')+p(66,'e',''),'밤에 찾아왔어요','3:1–2'],
 [wind1(12)+g+J(50,'r')+p(80,'e','c'),'바람이 임의로 불매','3:8'],
 [g+ln('M50 54 V8 M38 16 H62',3)+snake(50,14,1.3)+p(20,'m','c')+p(80,'w','u'),'뱀을 든 것 같이','3:14–15'],
 [rays(50,0)+map(10,18,80,34)+heart(50,35,2.2),'세상을 이처럼 사랑하사','3:16'],
 [sun(50,12,1)+g+well(50,54,1)+J(20,'c')+p(80,'w','l'),'물을 좀 달라','4:6–7'],
 [g+J(26,'r')+well(50,54,.9)+p(76,'w','c')+rays(26,2),'영원히 목마르지 않아요','4:14'],
 [g+jar(16,54,1.1)+p(44,'w','h')+arr(56,26,72,26)+city(86,.5),'물동이를 버려두고','4:28'],
 [g+p(20,'m','c')+arr(34,30,54,30)+house(80,1)+p(60,'k','u'),'네 아들이 살아 있다','4:50–51'],
]);
day(307,[
 [g+J(18,'g')+mat1(54)+pillar2(90,1),'네가 낫고자 하느냐','5:6'],
 [g+p(46,'m','u')+mv(0,-32,`<path d="M30 46 H62 V50 H30Z" fill="#cfc4e2" stroke="#4a4a4a" stroke-width="1.6"/>`)+arr(64,38,84,38),'자리를 들고 걸어요','5:8–9'],
 [rays(84,8)+g+J(34,'')+p(66,'p','h')+p(84,'m','h',.8),'아버지께서 일하시니','5:17'],
 [g+p(24,'k','r')+bread(48,40,1.3)+bread(60,40,1.3)+fish(54,50,.9)+J(82,'l'),'한 아이의 떡 다섯','6:9'],
 [mt(80,44,34)+mv(0,-26,J(80,'',.4))+crowd(12,4,.65,13)+crown(34,10,1)+g,'임금 삼으려 해요','6:15'],
 [night+wind1(4)+river(48)+mv(0,-6,J(26,'r',.8))+boat1(74,p(66,'m','u',.5)+p(82,'m','c',.5)),'내니 두려워하지 말라','6:20'],
 [g+J(50,'u')+bread(20,30,2)+bread(80,30,2)+rays(50,0),'내가 곧 생명의 떡이니','6:35'],
 [g+J(20,'')+p(42,'m','l')+arr(74,40,96,40)+p(66,'m','',.7)+p(78,'w','',.65),'누구에게로 가오리이까','6:66–68'],
]);
day(308,[
 [g+J(30,'u')+basin(60,1.3)+ln('M52 40 q8 6 16 0',1)+p(86,'m','c',.8),'목마르거든 내게로','7:37'],
 [g+p(20,'s','')+p(38,'s','')+p(74,'p','h')+p(90,'p','h',.8),'그런 말은 처음이에요','7:45–46'],
 [g+p(50,'w','c')+tear(58,24)+p(18,'m','h')+p(84,'m','H')+stone(28,20,.7)+stone(72,20,.7),'가운데 세웠어요','8:3–5'],
 [g+Jt(34,55,'d')+ln('M52 55 l4 -2 3 2 4 -2 3 2',1.4)+p(82,'m','c'),'몸을 굽혀 쓰세요','8:6'],
 [g+J(22,'')+p(44,'w','c')+stone(62,54,.8)+stone(72,54,.7)+stone(82,54,.8)+arr(84,26,97,26),'하나씩 나가요','8:9'],
 [night+rays(50,0)+lamp2(24,36,1.4)+J(60,'u')+g,'나는 세상의 빛이니','8:12'],
 [g+chain1(50,26,1.3)+burst(50,26,1)+p(22,'m','u')+p(80,'w','u'),'진리가 자유롭게 하리라','8:32'],
 [g+J(20,'')+arr(12,20,2,20)+p(60,'m','h')+p(80,'m','h')+stone(66,14,.7)+stone(88,14,.7),'돌을 들어 치려 해요','8:59'],
]);
day(309,[
 [g+J(26,'g')+sitw(66,1)+dots(3,46,26,8,6,1.1,'#4a4a4a'),'진흙을 바르세요','9:6'],
 [g+river(50)+p(34,'m','c')+p(70,'m','u')+rays(84,6)+arr(46,30,58,30),'씻고 보게 되었어요','9:7'],
 [g+p(50,'m','')+txt(26,22,'?',14)+txt(74,22,'?',14)+p(16,'m','r',.8)+p(86,'w','l',.8),'어떻게 떠졌느냐','9:10'],
 [g+p(20,'e','')+p(36,'w','c')+p(74,'p','h')+txt(52,22,'?',14),'부모까지 불려 왔어요','9:18–20'],
 [g+p(24,'p','r')+door(48,1.1)+arr(60,34,76,34)+p(86,'m','c',.8),'쫓겨났어요','9:34'],
 [g+J(30,'g')+tilt(66,'m',-35,'c')+heart(48,16,1),'주여 내가 믿나이다','9:35–38'],
 [g+J(22,'S')+flock(44,4)+say(36,14,.9),'이름을 불러 인도해요','10:3'],
 [g+J(24,'S')+A('sheep',44,.8)+lion(78,.9)+ln('M58 20 V54',1.4,'3 3'),'목숨을 버리거니와','10:11'],
]);
day(310,[
 [g+J(24,'c')+p(60,'m','r')+sun(84,14,.8)+p(80,'m','c',.8),'이틀을 더 머무세요','11:6'],
 [g+J(26,'')+p(58,'w','c')+tear(66,24)+say(42,14,.9),'나는 부활이요 생명이니','11:21–25'],
 [g+J(36,'c')+tear(44,24)+p(62,'w','c')+tear(70,24)+heart(50,12,1),'예수께서 눈물을 흘리세요','11:35'],
 [g+J(16,'r',.85)+tomb1(64,1)+man(62,33,.45,{fill:'#fff'})+ln('M56 38 L68 44 M56 44 L68 50',1.2),'나사로야 나오라','11:43–44'],
 [g+p(26,'p','r')+p(48,'p','')+p(70,'m','')+J(90,'',.6)+xm(90,20,.8),'한 사람이 죽어서','11:50'],
 [g+meal1(34,30,J(34,''))+tilt(68,'w',-40,'c',.8)+alab1(88,44,1)+dots(5,76,16,18,14,1,'#7a7a7a'),'집에 향기가 가득해요','12:3'],
 [g+A('donkey',40,1.2)+mv(0,-15,J(38,'',.55))+palm(82,1)+palm(14,.8),'시온 딸아 두려워 말라','12:13–15'],
 [g+dots(1,24,58,2,2,2,'#4a4a4a')+arr(32,46,46,46)+wheat(58,54,1.2)+wheat(70,54,1.3)+wheat(82,54,1.2),'한 알의 밀이 떨어져','12:24'],
]);
day(311,[
 [g+J(30,'d')+basin(54,1)+p(78,'m','c')+coat(12,40,.8),'겉옷을 벗고 수건을','13:4–5'],
 [g+J(26,'g')+p(60,'m','H')+basin(44,.7)+xm(76,16,.9),'내 발은 못 씻으세요','13:6–8'],
 [night+g+door(60,1.2)+p(82,'m','G')+arr(86,16,97,16)+meal1(24,30,J(24,'')),'나가니 밤이러라','13:30'],
 [g+heart(50,14,1.4)+J(50,'',.8)+p(24,'m','r')+p(76,'m','l'),'서로 사랑하라','13:34'],
 [rays(84,8)+g+house(60,1.4)+house(86,.9)+J(22,'r'),'거할 곳이 많도다','14:2'],
 [g+ln('M20 58 Q40 40 60 34 T90 14',4)+J(24,'r',.8)+rays(90,6),'내가 곧 길이요','14:6'],
 [dove(50,16,1)+g+p(26,'m','c')+p(50,'w','c')+p(74,'m','c'),'보혜사를 보내시리라','14:16'],
 [g+J(34,'u')+p(66,'m','c')+heart(50,18,1)+cloud(84,12,.6),'나의 평안을 주노라','14:27'],
]);
day(312,[
 [g+vine(40,1.3)+vine(62,1.2)+J(16,'r',.8)+rays(86,6),'나는 참포도나무요','15:1'],
 [g+vine(30,1.2)+ln('M66 54 L84 48 M74 51 l4 -6',2.4)+xm(76,34,1),'떠나서는 할 수 없어요','15:5–6'],
 [g+J(34,'g')+p(62,'m','G')+heart(48,16,1.2),'너희를 친구라 하였노니','15:15'],
 [g+p(30,'m','c')+cloud(30,10,.8)+p(60,'m','h')+p(80,'m','h')+stone(70,14,.6),'세상이 미워할 거예요','15:18'],
 [dove(50,14,1)+rays(50,0)+g+p(28,'m','')+scroll(50,40,1.2)+p(74,'w',''),'진리의 성령이 오시면','16:13'],
 [g+p(30,'w','c')+tear(40,22)+arr(46,34,60,34)+p(76,'w','c')+baby(78,34,.9),'근심이 기쁨이 되리라','16:21'],
 [night+star(20,14,1)+star(76,12,.8)+rays(50,0)+g+J(50,'u'),'눈을 들어 기도하세요','17:1'],
 [g+J(50,'u',.8)+crowd(8,3,.55,11)+crowd(70,3,.55,11)+rope(8,50,92,50),'다 하나가 되게 하소서','17:21'],
]);
day(313,[
 [night+torch(16,26,1)+p(30,'s','')+tilt(52,'s',30,'')+J(82,'')+g,'내가 그니라','18:5–6'],
 [night+g+fire(50,54,.8)+p(26,'m','H')+p(74,'w','l')+bird(88,20,.9),'나는 아니라','18:17–18'],
 [g+throne(24,.9)+mv(0,-6,p(24,'m','r',.8))+J(56,'d')+thcr1(56,18,.8)+p(82,'s',''),'보라 이 사람이로다','19:5'],
 [dark+cross1(50,1,1)+p(20,'w','c',.8)+p(80,'m','c',.8),'다 이루었다','19:26–30'],
 [rays(26,4)+g+tomb1(30,1)+J(70,'')+p(90,'w','u',.7),'마리아야','20:16'],
 [g+door(16,1)+J(44,'u')+p(70,'m','r')+p(88,'m','c',.8)+heart(58,14,.9),'나의 주님 나의 하나님','20:26–28'],
 [river(48)+boat1(76,p(76,'m','u',.55))+g+fire(34,54,.8)+fish(34,40,.8)+J(14,'r',.8),'와서 조반을 먹으라','21:12'],
 [g+J(26,'')+p(54,'m','c')+flock(72,2)+heart(40,14,1.2),'내 양을 먹이라','21:15–17'],
]);
day(314,[
 [cloud(50,12,1.3)+rays(50,2)+arr(50,40,50,28)+g+p(16,'m','u',.8)+p(34,'m','u',.75)+p(66,'m','u',.75)+p(84,'w','u',.75),'하늘로 올려져 가세요','1:9'],
 [g+`<path d="M10 54 V14 H90 V54" fill="#fff" stroke="#4a4a4a" stroke-width="1.8"/>`+p(24,'m','c',.75)+p(42,'w','c',.75)+p(60,'m','c',.75)+p(78,'w','c',.75),'다락방에서 기도해요','1:13–14'],
 [wind1(4)+g+p(30,'m','u',.8)+flam1(30,14,1.1)+p(50,'w','u',.8)+flam1(50,14,1.1)+p(70,'m','u',.8)+flam1(70,14,1.1)+p(88,'y','u',.7)+flam1(88,18,1),'불의 혀 같은 것이','2:2–3'],
 [map(8,16,84,38)+say(26,28,.8)+say(50,40,.8)+say(74,28,.8)+say(62,20,.6)+say(38,46,.6),'저마다 자기 말로','2:6–8'],
 [g+p(20,'m','r')+say(36,14,1)+crowd(52,4,.65,13),'베드로가 일어났어요','2:14'],
 [g+p(20,'m','r')+p(50,'m','c')+heart(50,34,.8)+p(70,'w','c')+tear(78,24)+p(88,'m','c',.8),'어찌할꼬','2:37'],
 [river(48)+mv(0,2,p(40,'m','g',.8)+p(66,'w','c',.8))+dove(66,10,.7)+rays(66,0),'세례를 받아요','2:41'],
 [g+meal1(50,80,p(18,'w','')+p(36,'m','u')+p(54,'k','')+p(70,'e','c')+p(84,'y',''))+bread(42,40,1.3)+bread(62,40,1.3),'집에서 떡을 떼며','2:46'],
]);
day(315,[
 [g+gate(76,1)+mat1(34)+bowl(12,48,.8),'미문 앞에 앉은 이','3:2'],
 [g+p(24,'m','g')+p(50,'m','u')+arr(66,44,66,18)+note(82,18)+note(88,30),'일어나 걸으라','3:6–8'],
 [g+p(24,'m','c')+p(40,'m','c')+p(72,'p','r')+p(88,'p','',.8)+xm(56,16,.9),'말하지 말라 해요','4:18'],
 [g+`<path d="M8 54 V12 H92 V54" fill="none" stroke="#4a4a4a" stroke-width="1.8" stroke-dasharray="4 2"/>`+p(26,'m','u',.8)+p(50,'w','u',.8)+p(74,'m','u',.8)+rays(50,0),'모인 곳이 진동해요','4:31'],
 [g+p(20,'m','r')+sack(42,42,1.1)+p(64,'m','c')+p(82,'w','c',.8)+heart(62,14,1),'밭을 팔아 나누어요','4:34–37'],
 [g+p(24,'m','')+p(44,'w','')+sack(66,44,1)+coin(84,54,3)+xm(84,40,1),'얼마를 감추었어요','5:1–2'],
 [night+bars(10,14,34,40)+door(68,1.1)+p(88,'a','l',.65)+rays(68,4)+g,'천사가 옥문을 열어요','5:19'],
 [g+p(30,'m','u')+p(52,'m','u')+note(16,18)+note(70,16)+arr(70,40,90,40)+rays(40,0),'기뻐하며 나왔어요','5:41'],
]);
day(316,[
 [g+table(50,1.3)+p(20,'m','r')+p(80,'w','c')+p(92,'w','c',.6),'일곱 사람을 세워요','6:3'],
 [rays(50,0)+g+p(50,'y','')+p(20,'m','h')+p(80,'m','H'),'천사의 얼굴 같아요','6:15'],
 [g+p(20,'y','r')+tent(48,54,.8)+star(48,14,1)+pyr(76,.7),'하나님은 길 위에 계세요','7:9'],
 [rays(50,0)+g+tilt(50,'y',0,'c',.7)+stone(26,30,.7)+stone(74,26,.7)+stone(36,16,.6)+p(12,'m','h',.8)+p(88,'m','H',.8),'이 죄를 돌리지 마소서','7:59–60'],
 [g+coat(30,44,1)+coat(44,46,.9)+p(74,'y',''),'사울의 발 앞에 옷을','7:58'],
 [city(50,.6)+arr(34,40,12,28)+arr(66,40,88,28)+arr(34,50,10,52)+arr(66,50,90,52)+g,'흩어져 말씀을 전해요','8:1, 4'],
 [g+chariot(54,40,1.1)+p(20,'m','r')+scroll(56,18,1.1),'읽는 것을 깨닫느냐','8:30'],
 [river(50)+p(40,'m','g')+p(64,'m','c')+chariot(88,38,.5),'물이 있으니 세례를','8:36–38'],
]);
day(317,[
 [rays(50,0)+ln('M50 6 L50 34 M42 8 L38 32 M58 8 L62 32',1.4,'3 2')+g+lie(50,'y',.75,48)+p(84,'m','c',.75),'사울아 사울아','9:3–4'],
 [g+p(20,'m','g')+p(44,'y','c')+ln('M38 25 H50',2.4)+city(80,.7),'사흘 동안 보지 못해요','9:8–9'],
 [g+p(30,'e','g')+p(56,'y','c')+rays(56,0)+dots(3,46,40,20,8,1,'#4a4a4a'),'형제 사울아','9:17–18'],
 [night+g+wall6(50)+bask(50,40,1.2)+man(50,26,.4,{})+rope(50,8,50,18),'광주리로 달아 내려요','9:25'],
 [g+house(24,1)+mv(0,-17,p(24,'m','u',.55))+`<path d="M46 14 H92 L84 40 H54Z" fill="#fff" stroke="#4a4a4a" stroke-width="1.6"/>`+A('goat',60,.6,36)+snake(78,30,.8)+rays(68,0),'보자기가 내려와요','10:11–12'],
 [g+house(16,.7)+p(40,'m','g')+tilt(64,'s',-30,'c')+p(86,'w','',.8),'외모를 보지 않으세요','10:25, 34'],
 [dove(50,12,.9)+rays(50,0)+g+p(24,'s','u',.8)+p(44,'w','u',.8)+p(62,'k','u')+p(82,'m','u',.8),'이방인에게도 부으세요','10:44–45'],
 [g+city(24,.8)+crowd(46,4,.65,13)+cross1(94,.5),'그리스도인이라 불려요','11:26'],
]);
day(318,[
 [g+throne(22,1)+mv(0,-6,p(22,'K','r',.8))+sword(56,30,1.6,20)+tear(80,24)+p(80,'w','c',.8),'칼로 야고보를 죽여요','12:1–2'],
 [night+g+p(16,'s','')+p(84,'s','')+lie(50,'m',.7,47)+chain1(50,38,.8),'두 군인 틈에서 자요','12:6'],
 [g+`<path d="M10 54 V16 H90 V54" fill="#fff" stroke="#4a4a4a" stroke-width="1.8"/>`+p(26,'w','c',.75)+p(44,'m','c',.75)+p(62,'w','c',.75)+p(78,'m','c',.75),'교회는 간절히 기도해요','12:5'],
 [night+rays(70,0)+g+p(74,'a','l')+p(40,'m','c')+chain1(24,54,.7),'급히 일어나라','12:7'],
 [night+star(80,14,1)+gate(50,1)+p(26,'m','',.7)+p(12,'a','r',.6)+arr(36,40,48,40)+g,'쇠문이 저절로 열려요','12:10'],
 [night+g+door(62,1.3)+p(86,'m','G')+p(28,'w','u',.7)+note(18,18),'로데가 기뻐 달려가요','12:13–14'],
 [g+door(80,1.2)+p(80,'m','',.6)+p(20,'w','u',.8)+p(40,'m','u',.8)+p(58,'w','u',.7),'문을 열고 놀라요','12:16'],
 [g+throne(24,1)+crown(24,46,1)+worm1(40)+scroll(66,28,1.3)+arr(80,28,96,16)+arr(80,36,96,46),'말씀은 흥왕해요','12:23–24'],
]);
day(319,[
 [g+p(26,'m','')+p(44,'m','')+p(68,'e','g')+p(86,'m','c',.8)+dove(36,10,.8),'따로 세우라','13:2–3'],
 [river(48)+ship(48)+arr(74,20,92,20),'배를 타고 구브로로','13:4'],
 [g+pillar2(10,.9)+scroll(50,20,1.2)+p(30,'m','r')+crowd(56,3,.65,13)+pillar2(94,.9),'회당에서 전해요','13:15–16'],
 [rays(50,0)+map(12,18,76,34)+lamp2(46,36,1.4),'이방의 빛으로 삼아','13:47'],
 [g+p(22,'m','r')+p(54,'m','u')+arr(68,44,68,18)+crowd(80,2,.6,12),'네 발로 바로 일어서라','14:10'],
 [g+A('cow',74,1)+wreath1(74)+p(20,'m','u')+p(38,'m','u')+xm(56,18,1),'우리도 같은 사람이라','14:13–15'],
 [g+lie(48,'m',.8,48)+stone(26,54,.8)+stone(74,54,.9)+stone(60,20,.6)+p(12,'m','h',.75)+p(90,'m','H',.75),'돌로 치고 끌어내요','14:19'],
 [g+city(16,.6)+arr(74,14,30,14)+p(48,'m','g')+p(70,'m','c')+p(86,'w','c',.8),'돌아가 굳게 해 주어요','14:21–22'],
]);
day(320,[
 [g+p(16,'m','r',.85)+p(34,'m','h',.85)+scroll(50,22,1)+p(66,'e','l')+p(84,'m','H',.85),'많은 변론이 있어요','15:7'],
 [g+`<path d="M18 18 Q30 10 42 18 V24 Q30 16 18 24Z" fill="#cfc4e2" stroke="#4a4a4a" stroke-width="1.6"/>`+p(30,'m','c')+xm(30,18,1.2)+heart(60,24,1.4)+p(80,'m','u'),'은혜로 구원 받는 줄을','15:10–11'],
 [g+p(38,'m','')+p(62,'m','')+arr(28,36,8,30)+arr(72,36,92,30)+zz1(50),'서로 갈라섰어요','15:39'],
 [night+star(20,14,1)+g+bed(26,1)+lie(26,'m',.6,43)+cloud(66,24,1.2,'#fff')+man(66,18,.4,{arm:''}),'건너와서 도우라','16:9'],
 [river(50)+p(26,'m','r')+p(54,'w','c')+heart(54,32,.8)+p(74,'w','c',.8)+rays(54,0),'루디아의 마음을 여세요','16:13–14'],
 [night+bars(6,10,88,46)+p(36,'m','u',.8)+p(62,'m','u',.8)+note(20,20)+note(80,20),'한밤에 찬송해요','16:25'],
 [night+zz1(50)+g+door(26,1.1)+door(76,1.1)+arr(26,14,18,6)+burst(50,20,1),'문이 다 열려요','16:26'],
 [night+g+p(24,'m','c')+p(42,'m','c')+basin(58,.9)+tilt(78,'s',-20,'l'),'맞은 자리를 씻어 줘요','16:33'],
]);
day(321,[
 [g+house(24,1.1)+p(52,'m','h')+p(70,'m','h')+p(88,'m','h',.8)+burst(50,14,.6),'천하를 어지럽히던 사람','17:5–6'],
 [g+p(20,'m','c')+scroll(42,30,1.1)+p(62,'w','c')+scroll(82,30,1.1),'날마다 성경을 살펴요','17:11'],
 [g+idol(16,.9)+idol(36,1.1)+idol(84,.9)+p(60,'m','c'),'우상이 가득해요','17:16'],
 [g+altar(66,54,1.3,0)+txt(66,30,'?',16)+p(28,'m','r'),'알지 못하는 신에게','17:23'],
 [rays(50,0)+g+p(28,'m','u')+p(50,'w','u')+p(72,'k','u'),'멀리 계시지 않아요','17:27'],
 [g+p(18,'m','r')+p(48,'m','h')+p(66,'m','c')+p(84,'w','c',.8)+txt(48,12,'?',10),'비웃고, 더러는 믿어요','17:32–34'],
 [g+tent(62,54,1.2)+p(22,'m','r')+p(40,'m','c',.8)+p(88,'w','l',.8)+needle1(34),'천막을 만들며 살아요','18:3'],
 [night+star(80,14,1)+rays(50,0)+g+bed(50,1.2)+lie(50,'m',.65,42)+say(74,24,1),'두려워 말고 말하라','18:9'],
]);
day(322,[
 [g+p(20,'m','r')+crowd(44,4,.65,13)+scroll(34,16,.9)+sun(88,12,.7),'두 해 동안 날마다','19:9–10'],
 [g+fire(56,54,1.4)+scroll(48,20,.8)+scroll(66,16,.8)+p(22,'m','r')+p(88,'w','l',.8),'마술 책을 불살라요','19:19'],
 [g+idol(22,1.2)+hammer(42,24,1.1)+p(56,'m','r')+coin(84,54,6),'은장이의 걱정','19:24–25'],
 [g+ln('M6 54 Q50 -6 94 54',1.6)+crowd(12,7,.5,12)+say(30,14,1)+say(70,14,1),'두 시간을 외쳐요','19:34'],
 [night+house(34,2)+ln('M46 28 L58 46',1.4,'2 2')+lie(72,'y',.6,49)+moon(84,14)+g,'졸다가 떨어졌어요','20:9'],
 [g+tilt(40,'m',30,'d')+p(62,'y','c',.7)+heart(56,14,1)+p(84,'w','u',.8),'생명이 그에게 있다','20:10–12'],
 [river(56)+tilt(22,'m',15,'c')+tilt(46,'e',-15,'c')+tilt(68,'m',-15,'c')+tear(36,20)+tear(80,22)+ship(88),'무릎 꿇고 함께 기도','20:36–37'],
 [g+p(24,'m','r')+bread(46,28,1.2)+p(66,'w','c')+p(84,'k','u'),'주는 것이 복되도다','20:35'],
]);
day(323,[
 [g+p(30,'e','c')+rope(18,40,42,40)+p(64,'m','')+p(84,'w','c',.8)+tear(92,26),'띠로 손발을 묶어요','21:11'],
 [g+p(50,'m','c')+p(20,'w','c')+tear(28,24)+p(80,'m','c')+tear(88,24)+heart(50,12,.8),'어찌 울어 상하게 하느냐','21:13'],
 [river(56)+ship(20)+p(48,'m','')+p(66,'m','',.8)+arr(76,30,94,22),'주의 뜻대로 되기를','21:14–15'],
 [g+temple(78,.8)+p(20,'m','h')+p(44,'m','c')+p(60,'m','H')+burst(44,12,.7),'성전에서 붙잡혔어요','21:30'],
 [g+stairs1(50)+mv(0,-16,p(50,'m','c',.7))+p(14,'s','')+p(86,'s',''),'군인들에게 들려 가요','21:35'],
 [g+stairs1(28)+mv(0,-16,p(28,'m','r',.7))+crowd(56,4,.6,12)+chain1(16,18,.7),'히브리 말로 말해요','21:40–22:2'],
 [rays(50,0)+ln('M50 6 V34 M42 8 L38 32 M58 8 L62 32',1.4,'3 2')+g+lie(50,'y',.75,48),'주님 누구시니이까','22:6–8'],
 [g+coat(50,14,.9)+dots(8,34,18,30,14,1.2,'#7a7a7a')+p(20,'m','h')+p(48,'m','h',.8)+p(76,'m','h'),'옷을 던지고 소리쳐요','22:22–23'],
]);
day(324,[
 [g+p(16,'p','r')+p(34,'p','r',.8)+p(64,'m','G')+p(84,'m','H')+zz1(50),'바리새인과 사두개인','23:6–7'],
 [night+rays(50,0)+bars(64,10,30,46)+p(40,'m','c')+say(54,16,1)+g,'곁에 서서 담대하라','23:11'],
 [night+g+p(20,'m','c',.8)+p(36,'m','c',.8)+p(52,'m','c',.8)+sword(76,34,1.3,20),'죽이기 전엔 안 먹어요','23:12'],
 [g+p(26,'y','r',.75)+say(42,20,.8)+p(60,'s','')+p(84,'s',''),'조카가 듣고 알려요','23:16–18'],
 [night+moon(84,14)+g+A('horse',50,1.1)+mv(0,-20,p(48,'m','',.5))+p(16,'s','')+p(84,'s',''),'밤에 말을 타고','23:23–24'],
 [g+throne(76,1)+mv(0,-6,p(76,'K','',.8))+p(24,'m','r')+chain1(24,42,.7),'양심에 거리낌이 없게','24:16'],
 [g+throne(28,1)+mv(0,-6,p(28,'K','H',.8))+p(64,'m','r')+hourg1(88),'틈이 있으면 부르리라','24:25'],
 [bars(20,12,60,42)+p(50,'m','c')+g+sun(8,14,.6)+moon(92,14),'두 해가 지났어요','24:27'],
]);
day(325,[
 [g+p(16,'p','r')+p(34,'p','r',.8)+throne(76,1)+mv(0,-6,p(76,'K','',.8)),'예루살렘으로 보내 주소서','25:2–3'],
 [g+p(30,'m','r')+chain1(30,42,.7)+throne(76,1)+mv(0,-6,p(76,'K','',.8))+say(50,16,1),'가이사께 상소하노라','25:11'],
 [g+p(18,'K','')+p(38,'w','')+crown(38,10,.8)+pillar2(60,1)+trump(82,26,1),'크게 위엄을 갖추고','25:23'],
 [g+p(24,'m','r')+chain1(24,42,.7)+throne(60,.9)+mv(0,-6,p(60,'K','',.75))+throne(84,.9)+mv(0,-6,p(84,'w','',.7)),'손을 들어 말해요','26:1'],
 [sun(50,12,1.4)+ln('M50 24 V40 M42 24 L38 40 M58 24 L62 40',1.4,'3 2')+g+lie(50,'y',.7,49),'정오의 해보다 밝은 빛','26:13'],
 [`<rect x="0" y="3" width="50" height="60" fill="#cfc4e2"/>`+g+p(24,'m','c')+arr(38,34,62,34)+p(78,'m','u')+rays(84,4),'어둠에서 빛으로','26:18'],
 [g+throne(24,1)+mv(0,-6,p(24,'K','h',.8))+burst(46,18,.7)+p(72,'m','c'),'바울아 네가 미쳤도다','26:24'],
 [g+p(30,'m','r')+chain1(30,44,1)+p(66,'K','')+p(84,'w','')+heart(48,14,1.2),'결박 말고는 나처럼','26:29'],
]);
day(326,[
 [river(48)+ship(44)+wind1(70),'순하지 않은 바람','27:7–9'],
 [dark+cloud(26,12,1.1)+cloud(70,12,1.2)+rain(8,8)+boat1(50,p(38,'m','u',.5)+p(62,'m','u',.5)),'해도 별도 보이지 않아요','27:20'],
 [night+rays(66,0)+boat1(50,p(40,'m','c',.6)+p(66,'a','l',.55)),'바울아 두려워하지 말라','27:23–24'],
 [rays(84,6)+boat1(50,p(34,'m','c',.5)+p(50,'m','u',.6)+p(66,'s','c',.5))+bread(50,10,1.3),'떡을 떼어 감사해요','27:35'],
 [river(46)+p(22,'m','u',.6)+ln('M12 48 H36',3)+p(52,'m','u',.6)+ln('M42 48 H66',3)+p(80,'m','u',.6)+ln('M70 48 H94',3)+waves(52),'다 구조되었어요','27:44'],
 [rain(8,0)+g+fire(50,54,1.2)+p(22,'m','c')+p(76,'m','g')+p(92,'w','c',.7),'불을 피워 맞아 줘요','28:2'],
 [g+city(20,.8)+p(50,'m','c')+p(72,'m','l')+p(90,'w','l',.8)+heart(62,14,1),'형제들이 마중 나왔어요','28:15'],
 [g+house(24,1.3)+p(54,'m','r')+scroll(74,30,1)+chain1(54,44,.7)+p(90,'m','c',.8)+arr(70,12,94,12),'담대하게 거침없이','28:30–31'],
]);
day(327,[
 [g+p(18,'m','r')+table(44,1,0)+let1(44,36,.8)+arr(58,26,74,26)+city(86,.6),'로마로 보내는 편지','1:7, 15'],
 [rays(50,2)+g+p(50,'m','u')+scroll(26,30,1.2)+burst(74,28,1),'복음을 부끄러워 않아요','1:16'],
 [g+idol(60,1.2)+bird(80,20,.8)+snake(84,50,.8)+p(24,'m','g')+rays(12,2)+xm(12,14,.8),'영광을 우상으로 바꿔요','1:23'],
 [g+p(24,'m','r')+p(66,'m','c')+arr(38,16,20,8)+`<ellipse cx="50" cy="30" rx="7" ry="12" fill="#fff" stroke="#4a4a4a" stroke-width="1.8"/>`,'남을 판단하는 사람아','2:1'],
 [rays(50,2)+g+heart(50,32,1.6)+p(18,'m','c')+p(82,'m','u')+arr(30,44,70,44),'인자하심이 이끌어요','2:4'],
 [dark+g+p(14,'m','c',.75)+p(32,'w','c',.75)+p(50,'m','c',.75)+p(68,'w','c',.75)+p(86,'m','c',.75),'의인은 하나도 없어요','3:10'],
 [`<rect x="0" y="3" width="44" height="60" fill="#cfc4e2"/>`+g+door(50,1.5)+rays(82,6)+arr(60,36,78,36),'이제는, 하나님의 의가','3:21'],
 [rays(50,0)+g+cross1(50,1)+p(20,'m','u',.8)+p(80,'w','u',.8),'값 없이 의롭다 하심','3:24–25'],
]);
day(328,[
 [night+stars(7,0)+g+tent(74,54,.9)+p(34,'e','u'),'하나님을 믿으매','4:3'],
 [g+p(26,'e','')+scroll(56,30,1.4)+arr(56,42,56,50)+heart(80,28,1.4),'할례 받기 전이었어요','4:10–11'],
 [g+p(34,'e','')+p(56,'w','c')+stump1(80)+star(80,24,1.1),'바랄 수 없는 중에','4:18–19'],
 [rays(50,2)+g+p(30,'m','u')+p(54,'w','u')+dove(80,16,.9),'하나님과 화평을 누려요','5:1'],
 [g+ln('M8 54 V46 H28 V38 H48 V30 H68 V22 H92',2.6)+man(38,22,.5,{})+star(84,12,1.2),'환난은 인내를, 소망을','5:3–4'],
 [dove(50,12,.9)+rays(50,0)+g+p(50,'m','c')+heart(50,40,1.1)+dots(6,34,22,32,10,1,'#7a7a7a'),'사랑을 부어 주셨어요','5:5'],
 [g+cross1(50,1,1)+p(18,'m','c')+p(82,'w','c'),'아직 죄인 되었을 때','5:8'],
 [g+ftree(20,1.1)+p(36,'m','c',.7)+zz1(50)+cross1(66,.8)+p(84,'w','u',.7),'한 사람과 한 사람','5:18'],
]);
day(329,[
 [river(48)+mv(0,8,p(30,'m','c',.8))+waves(54)+arr(48,36,62,24)+p(76,'m','u',.8)+rays(76,0),'함께 죽고 함께 살아요','6:4'],
 [g+chain1(30,44,1.2)+xm(30,44,1)+p(62,'m','u')+rays(84,6),'의에게 종이 되었어요','6:18'],
 [g+p(50,'m','c')+arr(38,30,20,18)+arr(62,30,80,18)+arr(64,40,84,46)+xm(20,14,.8),'원하는 선은 못 하고','7:19'],
 [dark+g+tilt(50,'m',20,'c')+chain1(50,56,.8)+tear(68,28),'나는 곤고한 사람이로다','7:24'],
 [rays(50,0)+g+p(50,'m','u')+chain1(20,54,.8)+chain1(82,54,.8)+dove(80,16,.7),'결코 정죄함이 없어요','8:1–2'],
 [rays(50,0)+heart(50,14,1)+g+p(50,'k','u',.75)+p(26,'w','u',.75)+p(74,'m','u',.75),'아빠 아버지라 불러요','8:15'],
 [dove(50,14,1)+rays(50,0)+g+tilt(40,'w',25,'c')+say(66,28,.9)+tear(56,22),'탄식으로 간구하세요','8:26'],
 [night+stars(5,0)+rays(50,0)+g+heart(50,34,2.2)+p(18,'m','u',.8)+p(82,'w','u',.8),'사랑에서 끊을 수 없어요','8:38–39'],
]);
day(330,[
 [g+tilt(34,'m',20,'c')+tear(52,26)+heart(60,22,1.1)+crowd(66,3,.55,11),'마음에 큰 근심이','9:1–3'],
 [g+wheel1(50,54,1)+jar(50,38,.9)+p(20,'m','g'),'진흙이 토기장이에게','9:20–21'],
 [rays(50,0)+scroll(50,24,1.2)+g+p(50,'m','c')+say(72,34,.8),'네 입에 있으며','10:8–9'],
 [mt(24,44,26)+mv(0,-20,p(24,'m','r',.6))+arr(40,26,62,30)+crowd(66,3,.6,12)+g,'아름다운 발이여','10:15'],
 [rays(50,0)+ln('M34 10 L14 34 M66 10 L86 34',1.6,'4 3')+g+p(40,'m','G')+p(62,'w','')+arr(76,44,94,44),'종일 손을 벌리셨어요','10:21'],
 [g+olive(48,1.8)+ln('M70 34 L84 26',2.2)+p(16,'m','g',.8),'돌감람나무를 접붙여요','11:17'],
 [g+ln('M50 30 V54 M50 54 L36 62 M50 54 L64 62 M50 54 V63',2.6)+leaf1(50,22)+leaf1(62,28)+p(20,'m','c'),'뿌리가 너를 보전해요','11:18'],
 [rays(50,0)+stars(4,4)+g+p(50,'m','u')+note(24,24)+note(76,24),'깊도다 하나님의 지혜','11:33'],
]);
day(331,[
 [rays(50,0)+g+altar(68,54,1,0)+p(30,'m','u')+heart(68,32,1),'거룩한 산 제물로','12:1'],
 [g+p(50,'m','u',1.1)+txt(78,20,'손',9)+txt(24,20,'눈',9)+txt(78,48,'발',9)+txt(24,48,'귀',9),'한 몸, 많은 지체','12:4–5'],
 [g+p(22,'m','c')+tear(30,24)+p(40,'w','c')+p(64,'m','u')+p(82,'k','u')+note(74,14),'함께 울고 함께 웃어요','12:15'],
 [g+p(26,'m','r')+bread(48,28,1.4)+cup(48,46,1)+p(74,'s',''),'원수가 주리거든','12:20'],
 [g+meal1(50,80,p(20,'m','')+p(80,'m',''))+leaf1(28,38)+leaf1(40,38)+fish(66,38,1.2)+zz1(50),'채소만, 또 무엇이든','14:2–3'],
 [g+p(24,'m','g')+heart(44,22,1.2)+p(66,'m','c')+bread(44,48,1.1)+xm(44,48,1),'음식보다 형제를','14:15'],
 [rays(50,0)+g+p(36,'m','r')+p(64,'w','l')+heart(50,16,1.1),'그리스도처럼 서로 받아요','15:7'],
 [g+let1(28,30,1.3)+p(56,'w','')+p(74,'m','')+p(90,'w','',.75)+txt(62,12,'뵈뵈, 브리스가…',7),'이름을 불러 문안해요','16:1–16'],
]);
day(332,[
 [g+p(14,'m','h',.8)+p(30,'m','r',.8)+zz1(42)+p(56,'m','H',.8)+zz1(68)+p(84,'m','G',.8),'나는 바울, 나는 아볼로','1:12'],
 [rays(50,0)+g+cross1(50,1.1)+p(20,'m','u',.8)+p(80,'m','H',.8)+txt(88,20,'?',12),'미련한 것, 하나님의 능력','1:18'],
 [rays(50,0)+g+p(50,'k','u')+crown(18,46,1.2)+sword(82,40,1.2,20)+arr(50,22,50,30),'약한 것들을 택하세요','1:27'],
 [g+p(24,'m','c')+cross1(50,.8)+crowd(66,3,.6,12),'약하고 떨며 전했어요','2:2–3'],
 [dove(50,14,1)+rays(50,0)+g+p(34,'m','c')+scroll(64,38,1.3),'성령이 보이셨어요','2:10'],
 [rays(50,0)+g+p(16,'m','g')+plot(32,46,36,10,3)+wheat(42,46,.7)+wheat(56,46,.9)+p(84,'m','G')+jar(70,34,.7),'심고, 물 주고, 자라고','3:6'],
 [g+stone(24,54,1.6)+stone(48,54,1.6)+stone(72,54,1.6)+mv(0,-11,house(48,1.1))+rays(84,6),'터는 예수 그리스도','3:11'],
 [g+p(34,'m','u')+sack(66,40,1.3)+arr(66,10,66,24)+rays(66,0),'받지 않은 것이 있느냐','4:7'],
]);
day(333,[
 [g+bowl(50,40,2.2)+dots(4,42,34,16,4,1.2,'#4a4a4a')+p(16,'w','r',.8),'적은 누룩이 퍼져요','5:6'],
 [g+door(24,1.2,1)+A('sheep',58,1.2)+cross1(86,.8),'유월절 양이 되셨어요','5:7'],
 [g+p(18,'m','r')+p(82,'m','l')+throne(50,1)+mv(0,-6,p(50,'K','',.8)),'형제가 형제를 고발해요','6:6'],
 [river(50)+dove(50,12,.8)+rays(50,0)+p(34,'m','u',.85)+p(66,'w','u',.85),'씻음을 받았어요','6:11'],
 [g+p(40,'m','')+rope(20,44,60,44)+xm(20,44,1)+bowl(76,48,1.1),'얽매이지 않으리라','6:12'],
 [rays(50,0)+g+temple(50,1.3)+p(50,'m','u',.6)+dove(80,14,.7),'몸은 성령의 전이라','6:19'],
 [g+coin(26,40,6)+arr(38,38,54,38)+p(72,'m','u')+chain1(72,58,.6),'값으로 산 것이에요','6:20'],
 [rays(50,0)+g+p(16,'m','',.8)+p(30,'w','',.8)+ring(24,14,1)+p(60,'w','c',.8)+p(84,'m','g',.8)+hammer(94,28,.8),'부르심 받은 그대로','7:17, 24'],
]);
day(334,[
 [g+idol(24,1.2)+bowl(52,48,1.4)+p(82,'m','c')+txt(66,20,'?',14),'우상의 제물을 먹을까','8:1'],
 [g+cloud(26,20,1.1)+house(76,1.2)+heart(76,20,1.2)+arr(76,34,76,28),'사랑은 덕을 세워요','8:1'],
 [g+p(24,'m','c')+stone(52,54,1.2)+tilt(66,'k',35,'u'),'약한 형제가 넘어져요','8:9–13'],
 [g+p(50,'m','u')+p(18,'e','',.8)+p(82,'s','',.8)+arr(38,38,28,38)+arr(62,38,72,38),'여러 사람에게 여러 모습','9:22'],
 [g+tilt(26,'m',12,'g')+tilt(52,'y',12,'g')+wreathc1(82)+ln('M92 10 V54',2),'이기도록 달음질하라','9:24'],
 [cloud(40,14,1.4)+river(50)+crowd(12,6,.55,13)+g,'다 구름과 바다를 지나','10:1–2'],
 [g+rock(34,1.5,1)+p(70,'m','c')+calf(88,.9)+xm(88,36,.8),'광야에서 멸망한 까닭','10:4–7'],
 [night+cave(40,.9)+door(74,1.2)+rays(74,0)+arr(48,46,64,46)+g,'피할 길을 내세요','10:13'],
]);
day(335,[
 [g+meal1(30,34,p(30,'m','h',.8))+p(74,'w','c',.8)+p(90,'k','c',.8)+zz1(56),'먼저 먹고 남은 배고파요','11:21'],
 [night+g+p(16,'y','',.7)+J(50,'d')+p(84,'y','',.7)+meal1(50,56)+bread(42,40,1)+cup(60,38,1),'이것은 너희를 위하는 몸','11:24'],
 [dove(50,12,1)+rays(50,2)+g+p(16,'m','u',.8)+p(38,'w','u',.8)+p(62,'y','u',.8)+p(84,'e','u',.8),'같은 한 성령이 주세요','12:4'],
 [g+man(50,8,.95,{})+arr(24,20,40,22)+arr(76,20,60,22)+arr(24,46,40,42)+arr(76,46,60,46),'몸은 하나, 지체는 많아요','12:12'],
 [g+p(30,'m','h')+p(46,'w','c')+p(74,'k','c')+tear(77,24)+heart(38,14,1.1),'함께 아프고 함께 기뻐요','12:26'],
 [g+p(30,'m','r')+basin(66,1.4)+say(74,24)+txt(88,24,'쾅',9),'사랑 없으면 꽹과리예요','13:1'],
 [g+p(28,'e','d')+p(50,'k','')+heart(64,16,1.2)+hourg1(84),'사랑은 오래 참고','13:4'],
 [g+p(24,'m','u')+say(40,16)+p(68,'w','c',.8)+p(86,'k','c',.8)+txt(76,16,'?',12),'알아듣게 말해 주세요','14:9'],
]);
day(336,[
 [g+cross1(34,1)+tomb1(74,0)+rays(34,0),'우리 죄를 위하여 죽으시고','15:3–4'],
 [rays(24,4)+g+tomb1(26,1)+p(70,'m','c',.8)+p(88,'e','u',.8),'사흘 만에 살아나셨어요','15:4'],
 [rays(24,0)+g+J(28,'r')+tilt(66,'m',42,'c'),'맨 나중에 내게도','15:8'],
 [rays(30,2)+g+wheat(26,54,1.5)+wheat(56,54,.9)+wheat(70,54,.9)+wheat(84,54,.9),'잠자는 자들의 첫 열매','15:20'],
 [g+p(24,'m','g')+dots(5,46,50,20,4,1.4,'#4a4a4a')+arr(62,44,72,36)+wheat(84,54,1.3),'심는 것과 거두는 것','15:42–44'],
 [rays(50,0)+trump(24,18,1.2,-15)+g+tomb1(24,1)+p(66,'m','u')+p(86,'w','u'),'나팔 소리에 살아나요','15:52'],
 [g+snake(28,48,1.2)+xm(28,46,1.2)+p(66,'m','u')+rays(66,0),'사망아 네가 쏘는 것이','15:55'],
 [g+p(22,'m','r')+p(42,'w','r')+coin(62,50,4)+arr(72,42,84,34)+house(88,.7),'예루살렘 성도를 위해','16:1–3'],
]);
day(337,[
 [rays(50,2)+g+p(34,'m','c')+p(64,'k','')+heart(49,20,1.4)+tear(37,28),'모든 위로의 하나님','1:3'],
 [g+p(24,'m','h')+p(48,'w','h')+p(74,'k','c')+arr(32,20,42,20)+arr(56,20,66,20),'받은 위로로 위로해요','1:4'],
 [dark+g+tilt(50,'m',38,'d')+rock(80,1)+cloud(46,12,1.3),'살 소망까지 끊어졌어요','1:8'],
 [rays(74,0)+g+p(74,'m','u')+tomb1(22,1),'다시 살리시는 하나님','1:9'],
 [g+p(26,'m','')+say(40,20)+city(82,.7)+txt(60,24,'예',12),'그리스도 안에서 예','1:20'],
 [g+table(40,1.1,0)+p(18,'m','r')+let1(46,36,.8)+tear(28,30)+tear(62,40),'많은 눈물로 쓴 편지','2:4'],
 [g+p(24,'m','h')+tilt(52,'k',18,'c')+p(78,'w','h')+heart(50,14,1.1),'그를 용서하고 위로해요','2:7'],
 [g+p(20,'m','r')+p(40,'w','r')+eph1(70)+ln('M60 30 q8 -8 16 0 t16 0 M60 22 q8 -8 16 0 t16 0',1.4),'그리스도의 향기예요','2:15'],
]);
day(338,[
 [g+tabl(24,34,1.3)+arr(42,32,56,32)+heart(74,32,2.4)+ln('M66 30 h14 M67 35 h12',1),'돌판이 아니라 마음판에','3:3'],
 [rays(50,2)+g+p(50,'m','u')+ln('M24 24 Q30 44 24 54 M30 24 Q36 44 30 54',2)+arr(42,20,34,22),'수건이 벗겨져요','3:16'],
 [g+pot1(50,1.7)+rays(50,4)+star(50,18,1.6),'질그릇에 담긴 보배','4:7'],
 [g+tilt(40,'m',20,'g')+arr(62,42,72,30)+rays(82,2),'거꾸러뜨려도 안 망해요','4:9'],
 [g+tent(26,54,.9)+arr(48,34,60,26)+house(80,1.3)+rays(80,0),'장막이 무너지면','5:1'],
 [rays(50,0)+g+leaf1(22,54)+p(50,'m','u')+tree(80,54,1),'새로운 피조물이라','5:17'],
 [g+cross1(50,1)+p(16,'m','r')+p(84,'w','l'),'하나님과 화목하라','5:20'],
 [g+p(24,'m','c')+let1(48,30,1)+tilt(76,'w',16,'c')+tear(82,28)+arr(76,12,76,6),'회개에 이르는 근심','7:9–10'],
]);
day(339,[
 [g+p(20,'w','r',.85)+p(38,'e','r',.85)+chest1(72)+coin(60,50,2),'가난한데 넘치게 드려요','8:2'],
 [g+tilt(50,'m',26,'c')+rays(50,0)+heart(74,24,1.4),'먼저 자신을 드렸어요','8:5'],
 [rays(24,0)+crown(24,12,1.4)+arr(34,18,48,30)+g+mang1(68,1.1,1),'부요하신 이가 가난하게','8:9'],
 [g+sack(20,54,1.4)+sack(80,54,1.4)+arr(34,42,48,42)+arr(66,42,52,42),'많든 적든 균등하게','8:14–15'],
 [g+p(24,'m','r',.85)+p(44,'m','r',.85)+p(64,'k','r',.85)+sack(86,54,1),'깨끗하게 맡아 옮겨요','8:20'],
 [g+p(26,'m','g')+dots(8,54,48,34,8,1.4,'#4a4a4a'),'심는 대로 거두어요','9:6'],
 [rays(50,2)+g+p(34,'w','u')+coin(64,48,2)+heart(66,26,1.7),'즐겨 내는 자를 사랑하세요','9:7'],
 [rays(50,0)+g+wheat(22,54,1.2)+bread(50,46,1.6)+p(78,'m','u'),'심을 씨와 먹을 양식을','9:10'],
]);
day(340,[
 [g+city(66,1)+sword(24,34,1.5,40)+xm(24,34,1.2),'우리의 싸우는 무기는','10:4'],
 [g+p(24,'m','r')+rope(38,30,60,34)+cloud(74,34,1.2),'모든 생각을 사로잡아','10:5'],
 [g+ship(50)+waves(52)+zz1(84)+mv(0,-14,p(50,'m','u',.5)),'세 번 파선했어요','11:25'],
 [night+wall6(28)+mv(0,-14,p(60,'m','c',.6))+hull1(60,42,.55)+rope(60,2,60,14)+g,'광주리를 타고 내려가요','11:33'],
 [g+thorn(26)+tilt(60,'m',30,'c'),'육체에 가시가 있어요','12:7'],
 [rays(50,0)+g+p(50,'m','u')+arr(24,46,24,34)+arr(50,12,50,8)+arr(76,46,76,34),'세 번 간구했어요','12:8'],
 [rays(50,-2)+g+tilt(50,'m',14,'u')+heart(78,24,1.6),'내 은혜가 네게 족하다','12:9'],
 [dove(80,14,.9)+g+p(22,'m','u',.8)+p(44,'w','c',.8)+p(66,'k','c',.8)+heart(34,12,1),'은혜와 사랑과 교통하심','13:13'],
]);
day(341,[
 [g+p(20,'m','u')+say(36,16)+p(56,'y','',.8)+p(74,'w','',.8)+arr(80,30,94,30),'이같이 속히 떠나요?','1:6'],
 [g+p(24,'m','c')+sword(42,32,1)+arr(56,32,66,32)+rays(84,0)+p(84,'m','c'),'박해하던 사람이었어요','1:13'],
 [sun(82,12)+g+hill1()+tilt(40,'m',34,'c'),'아라비아로 갔어요','1:17'],
 [g+p(30,'m','r')+p(50,'e','r')+ln('M36 32 H46',2.4)+city(82,.8),'친교의 악수를 했어요','2:9'],
 [g+meal1(34,40,p(22,'e','c',.8)+p(44,'k','c',.8))+p(82,'m','')+arr(56,20,68,20),'게바가 물러났어요','2:12'],
 [g+p(26,'m','r')+say(42,18)+p(66,'e','c')+txt(86,22,'!',12),'면전에서 말했어요','2:11'],
 [g+tabl(24,38,1.3)+xm(24,38,1)+cross1(68,1)+p(88,'m','u',.8),'율법이 아니라 믿음으로','2:16'],
 [rays(50,0)+g+cross1(28,1)+p(66,'m','u')+heart(66,38,.8),'그리스도께서 내 안에','2:20'],
]);
day(342,[
 [g+cross1(26,1,1)+p(60,'m','c')+p(80,'w','c')+eye1(70),'눈앞에 밝히 보이거늘','3:1'],
 [night+stars(8,0)+g+p(50,'e','u'),'아브라함이 믿으매','3:6'],
 [g+p(30,'e','r')+p(54,'k','')+tabl(80,38,1.1)+rope(40,34,50,38),'율법은 초등교사예요','3:24'],
 [g+p(18,'m','h',.85)+p(38,'w','h',.85)+p(60,'s','h',.85)+p(82,'k','h',.85),'다 하나이니라','3:28'],
 [rays(50,0)+g+chain1(18,54,.8)+p(50,'k','u')+dove(78,14,.9),'아빠 아버지라 불러요','4:6'],
 [g+p(50,'m','u')+chain1(20,52,.9)+xm(20,52,.9)+bird(80,18,1),'자유를 위해 자유롭게','5:1'],
 [g+tree(50,54,1.5)+grape(20,40,1)+heart(82,34,1.3),'성령의 열매는','5:22–23'],
 [g+tilt(34,'m',14,'c')+sack(47,34,.8)+p(60,'w','l')+arr(80,34,92,34),'짐을 서로 지라','6:2'],
]);
day(343,[
 [rays(50,-2)+star(50,14,1.6)+stars(6,20)+g+p(30,'m','u')+p(70,'w','u'),'창세 전에 택하셨어요','1:4'],
 [g+heart(34,30,2.2)+eye1(34)+rays(76,0)+p(76,'m','u'),'마음의 눈을 밝히사','1:18'],
 [dark+g+lie(32,'m',.9,50)+rays(76,0)+p(76,'m','u')+arr(50,40,62,32),'죽었던 우리를 살리셨어요','2:5'],
 [g+p(24,'m','u')+rays(50,2)+`<rect x="42" y="26" width="16" height="12" fill="#fff" stroke="#4a4a4a" stroke-width="1.8"/>`+ln('M50 26 V38 M42 31 H58',1.4)+xm(82,40,.8)+coin(82,48,2),'은혜로, 하나님의 선물','2:8'],
 [g+p(16,'m','r')+p(84,'s','l')+brick(37,54,3)+brick(37,49,3)+brick(37,44,3)+brick(37,39,3)+xm(50,30,1.5),'중간에 막힌 담을 허사','2:14'],
 [g+stone(30,54,1.1)+stone(50,54,1.1)+stone(70,54,1.1)+stone(40,44,1.1)+stone(60,44,1.1)+rays(50,0),'함께 지어져 가요','2:22'],
 [rays(50,-2)+g+tilt(50,'m',48,'c')+heart(82,28,1.4),'무릎을 꿇고 비노니','3:14–15'],
 [g+p(50,'m','c')+heart(50,16,1.4)+arr(34,30,10,30)+arr(66,30,90,30)+arr(24,24,24,6)+arr(76,38,76,52),'너비와 길이와 높이와','3:18–19'],
]);
day(344,[
 [dove(50,10,.8)+g+p(14,'m','h',.75)+p(32,'w','h',.75)+p(50,'e','h',.75)+p(68,'k','h',.75)+p(86,'y','h',.75),'하나 되게 하신 것을','4:3'],
 [g+p(20,'k','',.7)+arr(32,40,42,36)+p(54,'y','')+arr(66,30,76,24)+p(88,'m','u',1.1),'그리스도에게까지 자라요','4:15'],
 [g+coat(24,38,1)+xm(24,38,1)+arr(42,34,54,34)+p(76,'m','u')+rays(76,0),'옛 사람을 벗고','4:22–24'],
 [sun(20,16)+g+hill1()+p(38,'m','h')+p(60,'w','h')+heart(50,20,1),'해 지기 전에 풀어요','4:26'],
 [rays(50,0)+g+p(30,'m','r')+p(52,'w','r')+lamp2(80,40,1.2),'빛의 자녀들처럼','5:8'],
 [g+p(34,'m','r')+p(58,'w','l')+heart(46,16,1.5),'자신을 주심 같이','5:25'],
 [g+p(26,'e','h')+p(46,'k','')+p(74,'m','c')+p(90,'y','c',.8),'부모와 자녀, 종과 상전','6:1–9'],
 [g+p(44,'s','')+shield(26,40,1.2)+sword(68,32,1.3)+rays(44,0)+scroll(86,24,.8),'하나님의 전신 갑주','6:11'],
]);
day(345,[
 [g+bars(6,18,34,36)+p(23,'m','u',.85)+chain1(23,52,.7)+heart(62,24,1.4)+let1(78,42,1),'매임이 복음을 전해요','1:12–13'],
 [rays(50,0)+g+p(50,'m','c')+arr(28,30,14,20)+arr(72,30,86,20)+heart(50,12,1),'사는 것이 그리스도니','1:21'],
 [rays(26,0)+crown(26,12,1.3)+arr(34,18,48,34)+g+J(70,'d')+basin(88,1),'자기를 비우셨어요','2:7'],
 [rays(50,-2)+g+cross1(50,1)+tilt(18,'m',34,'c',.8)+tilt(82,'w',-34,'c',.8),'모든 무릎이 꿇어요','2:8–10'],
 [g+crown(20,48,1.2)+coin(36,50,3)+scroll(52,48,.8)+xm(36,34,1.4)+p(80,'m','u')+rays(80,0),'다 해로 여겨요','3:8'],
 [g+tilt(34,'m',14,'g')+arr(56,34,72,34)+ln('M88 10 V54',2.4)+wreathc1(82),'푯대를 향하여 달려가요','3:14'],
 [g+p(26,'w','c')+p(74,'w','c')+zz1(50),'같은 마음을 품으라','4:2'],
 [bars(28,8,44,46)+rays(50,0)+p(50,'m','u')+say(66,14)+g,'주 안에서 항상 기뻐하라','4:4'],
]);
day(346,[
 [rays(50,-2)+stars(8,6)+g+hill1()+tree(24,54,.9)+fish(80,48,1),'만물이 그 안에 함께 섰어요','1:17'],
 [g+cross1(50,1)+p(16,'m','r')+p(84,'w','l')+heart(26,18,1),'십자가의 피로 화평을','1:20'],
 [g+p(34,'m','c')+heart(34,38,.8)+rays(34,0)+scroll(74,34,1.4),'너희 안에 계신 그리스도','1:27'],
 [g+tree(34,54,1.6)+ln('M34 54 q-8 4 -12 5 M34 54 q8 4 12 5 M34 54 V60',1.6)+p(76,'m','u'),'그 안에 뿌리를 박으며','2:7'],
 [rays(50,0)+g+cross1(50,1.05)+let1(50,30,.9)+xm(50,30,1.2),'빚 문서를 못 박으셨어요','2:14'],
 [sun(80,12)+g+tree(56,54,1)+`<ellipse cx="34" cy="55" rx="16" ry="3" fill="#8a8a8a"/>`+arr(74,40,64,40),'그림자가 아니라 몸을','2:17'],
 [g+p(24,'m','h')+p(44,'w','h')+heart(34,14,1.1)+coat(76,34,1.2),'사랑을 더하라','3:12–14'],
 [g+p(30,'w','g')+pot1(50,1)+p(74,'m','d')+rays(50,0),'무슨 일이든 주께 하듯','3:23'],
]);
day(347,[
 [g+idol(20,1.1)+xm(20,34,1.2)+arr(34,34,48,34)+p(64,'m','u')+p(84,'w','u')+rays(74,0),'우상을 버리고 돌아왔어요','1:9'],
 [g+city(20,.7)+say(38,28)+say(54,22)+city(84,.7)+heart(54,40,1),'믿음의 소문이 퍼져요','1:8'],
 [g+sitw(44,1.2)+baby(48,40,1)+heart(74,22,1.4),'유모가 자녀를 기름 같이','2:7'],
 [g+p(22,'y','r')+say(38,18)+p(62,'m','u')+heart(82,22,1.4),'디모데가 돌아왔어요','3:6'],
 [g+tomb1(24,0)+p(66,'w','c')+tear(68,26)+p(84,'m','h')+star(76,10,1),'소망 없는 이 같지 않게','4:13'],
 [rays(50,-2)+cloud(50,12,1.6)+trump(20,20,1,-15)+g+tomb1(24,1)+p(66,'m','u')+p(86,'w','u'),'먼저 일어나고','4:16'],
 [night+moon(18,12)+g+house(34,1.2)+tilt(74,'m',14,'l'),'밤에 도둑 같이','5:2'],
 [sun(50,8)+g+p(22,'m','u',.85)+p(42,'w','c',.85)+p(62,'k','u',.85)+p(82,'e','c',.85),'항상 기뻐하라','5:16–18'],
]);
day(348,[
 [g+tree(20,54,.6)+arr(32,40,42,40)+tree(64,54,1.4)+heart(88,26,1.1),'믿음이 더욱 자라요','1:3'],
 [rays(50,0)+g+p(30,'m','d')+p(52,'w','d')+cloud(80,14,1),'환난받는 이에게 안식을','1:7'],
 [g+let1(28,24,1)+say(46,18)+tilt(68,'m',14,'c')+tilt(84,'w',-12,'c')+txt(76,14,'?',12),'쉽게 흔들리지 말아요','2:2'],
 [g+temple(50,1.2)+crown(50,14,1.3)+zz1(12)+zz1(90),'스스로 하나님이라 해요','2:4'],
 [rays(50,-2)+g+tilt(66,'K',40,'c')+ln('M24 20 H46 M20 28 H44 M24 36 H46',1.8),'입의 기운으로 끝나요','2:8'],
 [g+rock(36,1.4)+mv(0,-14,p(36,'m','u',.9))+wind1(70),'굳건하게 서서','2:15'],
 [g+tree(28,54,1.1)+sitw(44,.9)+say(62,24)+say(78,20),'일은 않고 일만 만들어요','3:11'],
 [g+p(26,'m','g')+plot(48,46,22,8,4)+bread(84,46,1.4),'조용히 일하여','3:12'],
]);
day(349,[
 [rays(50,0)+g+tilt(50,'m',44,'c')+cross1(20,.8),'죄인 중에 괴수라도','1:15'],
 [rays(50,0)+g+p(18,'m','u',.85)+p(40,'w','u',.85)+p(62,'K','c',.85)+p(84,'k','u',.85),'모든 사람을 위하여 기도','2:1'],
 [g+house(26,1.2)+p(54,'e','h')+p(70,'k','')+arr(80,36,92,36),'자기 집을 잘 돌보고','3:4–5'],
 [rays(50,0)+g+temple(50,1.2)+pillar2(14,1)+pillar2(86,1),'진리의 기둥과 터','3:15'],
 [g+p(34,'y','u')+heart(60,24,1.2)+scroll(80,34,1.1),'젊어도 본이 돼요','4:12'],
 [g+p(20,'e','c',.9)+p(42,'y','h',.9)+p(66,'w','h',.9)+p(84,'w','c',.9),'아버지에게 하듯 하며','5:1–2'],
 [g+p(28,'m','c')+bread(52,46,1.3)+coat(74,40,1)+heart(28,14,1),'먹을 것과 입을 것','6:8'],
 [g+coin(24,48,5)+xm(24,34,1.2)+p(66,'y','r')+shield(84,40,1),'선한 싸움을 싸우라','6:12'],
]);
day(350,[
 [g+bars(6,18,32,36)+p(22,'m','c',.85)+tear(54,16)+p(66,'y','c')+tear(70,26),'네 눈물을 생각하며','1:4'],
 [g+p(20,'e','r',.9)+p(42,'w','r',.9)+p(66,'y','')+heart(32,14,1)+heart(54,16,1),'외조모와 어머니의 믿음','1:5'],
 [g+fire(30,54,1.8)+p(66,'y','u')+wind1(20),'하나님의 은사를 불일듯','1:6'],
 [g+chain1(22,52,.9)+p(22,'m','u',.9)+scroll(62,24,1.3)+rays(62,-2)+arr(74,20,90,12),'말씀은 매이지 않아요','2:9'],
 [g+p(14,'m','r',.8)+p(36,'y','r',.8)+p(58,'m','r',.8)+p(80,'k','u',.8)+scroll(25,22,.6)+scroll(47,22,.6)+scroll(69,22,.6),'충성된 사람에게 맡겨요','2:2'],
 [rays(56,-2)+g+scroll(56,28,1.8)+p(18,'y','u'),'하나님의 감동으로 된 것','3:16'],
 [g+tilt(26,'m',12,'g')+wreathc1(76)+ln('M56 12 V54',2),'달려갈 길을 마치고','4:7–8'],
 [bars(6,10,34,44)+p(23,'m','c',.9)+g+coat(56,42,1)+scroll(76,46,1)+dots(8,72,14,40,14,1.4,'#8a8a8a'),'겨울 전에 어서 오라','4:21'],
]);
day(351,[
 [waves(50)+g+hill1()+p(38,'y','')+p(60,'e','c'),'그레데에 남긴 디도','딛 1:5'],
 [rays(50,-2)+g+p(22,'m','u',.9)+p(50,'w','u',.9)+p(78,'k','u',.9),'은혜가 나타났어요','딛 2:11'],
 [dove(50,10,.9)+g+river(48)+mv(0,6,p(50,'m','u',.8))+rays(50,0),'씻어 주셨어요','딛 3:5'],
 [g+bars(6,16,34,38)+p(23,'m','r',.85)+tilt(64,'y',18,'c')+heart(64,14,1.1),'갇힌 중에서 낳은 아들','몬 1:10'],
 [g+p(22,'y','')+xm(22,14,1)+arr(38,34,52,34)+p(68,'y','u')+heart(84,20,1.3),'이제는 유익한 사람','몬 1:11'],
 [g+p(22,'m','')+let1(42,28,.9)+arr(56,28,66,28)+house(82,1),'사랑으로써 간구해요','몬 1:9'],
 [g+p(24,'m','c')+coin(56,48,4)+arr(48,44,36,38)+xm(78,40,1),'내 앞으로 계산하라','몬 1:18'],
 [rays(50,0)+g+door(22,1.5)+p(46,'m','h')+p(64,'y','h')+heart(55,14,1.1),'사랑받는 형제로','몬 1:16'],
]);
day(352,[
 [rays(76,-2)+g+p(18,'e','u',.85)+p(38,'m','u',.85)+arr(52,34,64,34)+J(78,'r',.9),'아들을 통해 말씀하셨어요','1:2'],
 [rays(50,-2)+g+p(20,'a','c',.8)+p(80,'a','c',.8)+throne(50,1.3),'천사보다 뛰어나신 분','1:4'],
 [g+mang1(28,1.1,1)+arr(46,42,56,42)+J(74,'h')+p(90,'k','',.8),'혈과 육을 함께 지니셨어요','2:14'],
 [g+house(24,1.2)+p(50,'e','d')+J(76,'u'),'종 모세, 아들 예수','3:5–6'],
 [cloud(20,14,1)+rays(50,-2)+g+p(36,'m','c')+p(56,'w','')+rock(84,.9)+say(56,16),'오늘 그의 음성을 듣거든','3:7–8'],
 [night+moon(80,12)+g+tent(26,54,1.1)+lie(64,'m',.9,50),'안식할 때가 남았어요','4:9'],
 [rays(50,-2)+g+throne(66,1.4)+tilt(26,'m',14,'r')+arr(40,36,52,36),'은혜의 보좌 앞으로','4:16'],
 [hull1(50,34,1)+waves(44)+ln('M50 40 V46',1.6)+anch1(50,46,.9),'영혼의 닻 같은 소망','6:19'],
]);
day(353,[
 [g+p(28,'K','r')+bread(48,44,1.1)+cup(58,42,1)+p(76,'e','c'),'살렘 왕 멜기세덱','7:1'],
 [rays(50,-2)+g+J(50,'u')+p(20,'m','c',.8)+p(80,'w','c',.8),'항상 살아서 간구하세요','7:25'],
 [g+tabl(24,38,1.2)+arr(40,34,54,34)+heart(74,32,2.4)+ln('M66 30 h14 M67 35 h12',1),'마음에 기록하는 새 언약','8:10'],
 [g+lamp(16,.9)+table(38,.9,1)+ln('M58 8 V54 M62 8 V54 M66 8 V54',1.6)+arkc(83,46,.8),'첫 언약의 성소','9:2–3'],
 [g+p(28,'p','r')+bowl(46,38,1)+ln('M62 8 V54 M66 8 V54 M70 8 V54',1.8)+arkc(86,46,.7),'해마다 한 번 피를 가지고','9:7'],
 [g+altar(28,54,1,1)+A('goat',50)+A('cow',70)+arr(56,20,30,20)+arr(30,14,56,14),'해마다 같은 제사','10:1'],
 [rays(50,0)+g+cross1(50,1.05,1),'단번에 드리셨어요','10:10'],
 [rays(50,-2)+g+ln('M36 6 Q28 34 18 54 M64 6 Q72 34 82 54 M31 6 Q24 30 12 54 M69 6 Q76 30 88 54',1.8)+p(50,'m','u'),'휘장이 열린 새 길','10:20'],
]);
day(354,[
 [rain(18,2)+ark(50,40,.8)+waves(50),'방주를 준비한 노아','11:7'],
 [night+stars(9,0)+g+p(28,'e','r')+p(46,'w','c')+A('camel',76),'갈 바를 모르고 나아가요','11:8'],
 [g+tent(20,54,.9)+p(44,'e','u')+rays(82,0)+city(82,.6),'더 나은 본향을 바라요','11:13–16'],
 [g+p(20,'e','u')+ln('M36 54 V20 Q42 12 48 20 V54',1.6)+ln('M58 54 V20 Q52 12 46 20',1.6)+crowd(66,4,.6,10),'믿음으로 홍해를 건너요','11:29'],
 [cloud(20,10,1)+cloud(50,8,1.1)+cloud(80,10,1)+g+tilt(40,'m',14,'g')+rays(84,8)+arr(58,36,72,30),'예수를 바라보며 달려요','12:1–2'],
 [g+tilt(34,'m',26,'d')+p(54,'w','l')+arr(74,44,84,30),'약한 무릎을 일으켜요','12:12'],
 [rays(62,-2)+g+mt(62,50,34)+city(62,.5)+p(16,'m','u',.8),'시온 산에 이르렀어요','12:22'],
 [g+gate(22,1.2)+arr(38,38,52,38)+cross1(76,.9),'성문 밖에서 고난을','13:12'],
]);
day(355,[
 [g+fish(28,34,1.3)+ln('M44 34 Q56 20 62 34 Q62 42 56 40',1.8)+tilt(84,'m',14,'c')+arr(74,30,66,30),'자기 욕심에 끌려서','1:14'],
 [g+mirr1(30,34,1.3)+p(56,'m','')+arr(68,36,84,36)+txt(84,22,'?',12),'거울을 보고 잊은 사람','1:23–24'],
 [g+throne(20,.9)+p(20,'K','',.7)+p(48,'e','r')+tilt(78,'k',12,'c')+arr(66,48,60,52),'어디에 앉히나요','2:2–3'],
 [g+p(20,'k','c',.8)+p(44,'m','')+say(56,20)+bread(80,46,1.2)+xm(80,44,1.1),'말만 하고 주지 않으면','2:15–16'],
 [g+fire(18,54,.6)+arr(28,46,38,46)+tree(54,54,1)+tree(74,54,1.2)+fire(64,54,1.4)+fire(86,54,1.2),'작은 불이 큰 숲을','3:5'],
 [cloud(76,18,1.2)+g+p(24,'m','r')+coin(44,50,3)+arr(56,36,72,36)+txt(76,42,'?',12),'내일 일을 자랑해요','4:13–14'],
 [g+wheat(18,54,1.1)+p(36,'m','c')+tear(40,26)+house1(76),'주지 않은 삯이 소리쳐요','5:4'],
 [rays(50,0)+g+lie(52,'k',.8,50)+p(22,'e','r',.9)+p(84,'w','c',.9),'서로 기도하라','5:16'],
]);
day(356,[
 [rays(26,2)+g+tomb1(24,1)+p(68,'m','u')+star(86,14,1.3),'살아 있는 소망','1:3'],
 [g+fire(30,54,2)+bowl(30,30,1.2)+arr(48,34,60,34)+star(74,34,2)+rays(74,8),'불로 연단한 믿음','1:7'],
 [rays(50,0)+g+lamb1(50,1.5)+coin(16,48,3)+xm(16,46,1),'어린 양의 보배로운 피','1:18–19'],
 [g+stone(30,54,1.2)+stone(50,54,1.2)+stone(70,54,1.2)+stone(40,43,1.2)+stone(60,43,1.2)+rays(50,0)+heart(50,54,.5),'산 돌로 지어져요','2:5'],
 [g+cross1(74,1,1)+tilt(26,'m',12,'g')+dots(5,46,54,20,1,1.6,'#4a4a4a'),'그 자취를 따라오라','2:21'],
 [g+p(24,'m','c')+txt(40,20,'?',12)+p(64,'w','')+heart(82,28,1.4),'소망의 까닭을 온유하게','3:15'],
 [g+fire(20,54,1.6)+fire(82,54,1.6)+p(50,'m','u')+rays(50,0),'불 시험을 이상히 말고','4:12'],
 [rays(70,0)+g+tilt(26,'m',14,'g')+sack(60,54,1.3)+arr(60,36,60,20),'염려를 다 주께 맡겨요','5:7'],
]);
day(357,[
 [g+ln('M6 54 V48 H20 V42 H34 V36 H48 V30 H62 V24 H76 V18 H94',2.4)+man(28,20,.5,{})+heart(86,10,1.2),'믿음에 덕을 더하고','1:5–7'],
 [g+tent(24,54,.9)+p(56,'e','')+let1(80,34,1),'떠난 뒤에도 생각나게','1:14–15'],
 [rays(50,-2)+g+mt(50,70,36)+mv(0,-34,J(50,'u',.5))+p(12,'m','u',.6)+p(88,'m','u',.6),'거룩한 산에서 들었어요','1:17–18'],
 [night+g+lamp2(46,38,1.8)+star(82,14,1.6),'어두운 데를 비추는 등불','1:19'],
 [g+p(24,'m','r')+say(40,18)+chain1(24,52,.9)+p(68,'w','c')+p(84,'k','c'),'자유를 준다는 멸망의 종','2:19'],
 [g+p(24,'m','r')+p(44,'y','r')+say(58,18)+hourg1(80),'약속이 어디 있느냐','3:4'],
 [rays(76,0)+g+door(76,1.5)+tilt(24,'m',14,'r')+arr(40,40,58,40)+heart(50,18,1.3),'다 돌아오기를 기다리세요','3:9'],
 [rays(50,-2)+g+hill1()+newj1(50,.7)+tree(12,54,.8)+tree(88,54,.8),'새 하늘과 새 땅','3:13'],
]);
day(358,[
 [g+J(36,'r')+p(64,'m','l')+heart(50,16,1.2),'듣고 보고 만졌어요','1:1'],
 [`<rect x="0" y="0" width="42" height="60" fill="#cfc4e2"/>`+rays(76,2)+g+p(22,'m','c')+arr(38,36,54,36)+p(74,'w','u'),'하나님은 빛이시라','1:5'],
 [rays(50,0)+g+tilt(40,'m',26,'c')+stone(20,54,1)+arr(62,34,76,24)+heart(84,16,1),'죄를 자백하면','1:9'],
 [night+g+p(28,'m','c')+p(72,'y','c')+zz1(50),'미워하면 아직 어두워요','2:9'],
 [rays(50,-2)+g+p(30,'k','u')+p(54,'m','u')+p(76,'k','u')+heart(54,12,1),'하나님의 자녀라','3:1'],
 [g+p(24,'m','r')+bread(44,34,1.2)+p(66,'k','l')+coat(86,38,.9),'행함과 진실함으로','3:18'],
 [rays(50,-2)+g+heart(50,34,2.4)+cross1(50,.5)+p(14,'m','u',.8)+p(86,'w','u',.8),'먼저 우리를 사랑하사','4:10'],
 [g+heart(30,34,2)+p(30,'w','u',.6)+arr(54,34,66,34)+cloud(82,30,1),'사랑이 두려움을 내쫓아요','4:18'],
]);
day(359,[
 [g+p(26,'e','')+let1(50,28,1)+p(76,'w','')+p(90,'k','',.8),'택하심 받은 부녀','요이 1:1'],
 [g+p(24,'m','r')+p(44,'w','l')+heart(34,14,1.2)+tabl(76,36,1.2),'서로 사랑하자','요이 1:5'],
 [g+door(24,1.5)+bars(18,28,12,26)+p(70,'m','r')+say(56,18)+xm(46,36,1.2),'들이지 말아요','요이 1:10'],
 [night+g+door(26,1.5)+p(50,'m','r')+tilt(78,'y',12,'c')+sack(90,54,.7)+rays(26,0),'나그네를 맞은 가이오','요삼 1:5'],
 [g+throne(22,1)+p(22,'K','r',.8)+arr(44,34,58,34)+p(72,'y','c')+p(88,'m','c'),'으뜸이 되고파','요삼 1:9'],
 [g+cloud(22,16,1)+xm(22,34,.8)+stump1(54)+waves(48)+star(82,14,1),'물 없는 구름 같아요','유 1:12'],
 [g+fire(20,54,1.7)+tilt(44,'k',-12,'r')+p(66,'m','l')+heart(84,18,1.2),'불에서 끌어내어','유 1:23'],
 [rays(50,-2)+g+p(30,'m','u')+p(50,'w','u')+p(70,'k','u')+crown(50,10,1),'흠 없이 기쁨으로 서요','유 1:24'],
]);
day(360,[
 [waves(50)+g+hill1()+p(44,'e','d')+scroll(66,38,1),'밧모 섬의 요한','1:9'],
 [rays(50,-3)+g+lamp(16,.8)+lamp(84,.8)+J(50,'u')+stars(4,2),'촛대 사이에 계신 주님','1:13'],
 [rays(66,0)+g+J(66,'d')+tilt(30,'e',58,'c')+key1(88,30,1),'두려워하지 말라','1:17'],
 [g+heart(28,30,1.8)+arr(46,34,58,42)+lamp(80,.9),'처음 사랑을 버렸어요','2:4'],
 [g+bars(8,16,36,38)+p(26,'m','u',.85)+crown(66,20,1.7)+rays(66,2),'생명의 관을 주리라','2:10'],
 [night+g+lie(30,'m',.9,50)+p(72,'e','u')+say(58,18),'일깨어 굳건하게 하라','3:2'],
 [rays(50,0)+g+door(50,1.6)+arr(76,38,62,38)+p(86,'w','r'),'열린 문을 두었어요','3:8'],
 [night+g+door(66,1.6)+J(38,'r')+say(50,26,.7),'문밖에 서서 두드려요','3:20'],
]);
day(361,[
 [bow(50,46,30)+rays(50,-2)+g+throne(50,1.4),'하늘에 있는 보좌','4:2–3'],
 [rays(50,-2)+g+tilt(22,'e',34,'c')+tilt(80,'e',-34,'c')+crown(42,48,1)+crown(58,48,1),'자기의 관을 드려요','4:10'],
 [g+scroll(30,28,1.6)+[22,26,30,34,38].map(a=>`<circle cx="${a}" cy="41" r="1.7" fill="#4a4a4a"/>`).join('')+p(72,'e','c')+tear(76,26),'펼 사람이 없어 울어요','5:4'],
 [rays(50,-2)+g+lamb1(50,1.6)+scroll(78,26,1.1)+arr(64,34,70,30),'서 있는 어린 양','5:6'],
 [g+A('horse',22,.75)+A('horse',50,.75)+A('horse',78,.75)+sword(34,12,.8)+cloud(80,8,.7),'네 말이 달려가요','6:2–8'],
 [g+altar(50,54,1.2,1)+p(18,'m','u',.7)+p(82,'w','u',.7)+txt(80,14,'?',12),'어느 때까지입니까','6:10'],
 [dark+g+cave(30,1.1)+tilt(30,'K',12,'c',.7)+star(66,20,1.3)+star(82,34,1.3)+arr(60,10,66,16)+arr(76,22,82,29),'누가 능히 서리요','6:17'],
 [rays(50,-3)+g+[14,32,68,86].map((a,i)=>p(a,['m','w','y','k'][i],'u',.75,{fill:'#fff'})).join('')+palm(50,.9),'흰 옷 입은 큰 무리','7:9'],
]);
day(362,[
 [night+stars(9,0)+g+p(50,'a','c'),'하늘이 고요해요','8:1'],
 [rays(50,-3)+g+p(26,'a','r')+censer(50,40,1.3)+ln('M50 28 q-5 -6 0 -11 q5 -5 0 -11',1.6)+tilt(80,'w',-14,'c'),'기도가 향처럼 올라가요','8:4'],
 [g+trump(26,20,1.3,20)+fire(56,54,1.3)+tree(74,54,.9)+waves(56),'첫째 나팔부터 넷째까지','8:7–12'],
 [smoke(30,40,1.3)+g+pit(30,1)+locust(60,32,1.2)+locust(80,22,1.2)+locust(80,44,1.2),'연기 속의 황충','9:3'],
 [g+idol(22,1.1)+p(52,'m','c')+p(74,'e','c')+xm(63,14,1.2),'그래도 회개하지 않아요','9:20–21'],
 [g+p(22,'a','r',1.05)+scroll(48,28,1)+p(76,'e','u')+bowl(60,42,.8),'갖다 먹어 버리라','10:9'],
 [rays(50,-2)+g+p(36,'m','u')+p(64,'e','u')+say(50,10),'두 증인이 일어서요','11:11'],
 [rays(66,-3)+trump(24,22,1.4,-12)+crown(66,18,2)+g+temple(66,.6),'우리 주의 나라가 되어','11:15'],
]);
day(363,[
 [sun(26,14)+star(38,8,.8)+star(14,8,.8)+g+p(26,'w','h')+baby(40,46,.9)+drag1(72,.8),'아이를 삼키려는 용','12:4'],
 [zz1(50)+g+p(20,'a','r')+sword(36,30,1.1,50)+mv(0,0,drag1(74,.8))+arr(90,10,94,36),'하늘에서 쫓겨난 용','12:9'],
 [rays(24,0)+g+lamb1(24,1.2)+p(54,'m','u')+p(74,'w','u')+heart(64,14,1),'어린 양의 피로 이겨요','12:11'],
 [waves(46)+mv(0,2,beast4(48,1.4)),'바다에서 나온 짐승','13:1'],
 [g+beast4(28,1)+tilt(66,'m',30,'c')+tilt(86,'w',30,'c'),'짐승에게 절하는 사람들','13:4'],
 [g+table(26,1.1,1)+p(12,'m','r',.8)+p(62,'w','c')+p(82,'k','c')+xm(48,36,1.3),'사지도 팔지도 못해요','13:17'],
 [rays(50,-3)+g+mt(50,76,26)+mv(0,-25,lamb1(50,1))+p(14,'m','u',.7)+p(86,'w','u',.7),'시온 산의 어린 양','14:1'],
 [cloud(30,12,1.2)+g+wheat(24,54,1.1)+wheat(40,54,1.1)+wheat(56,54,1.1)+sick1(80,34,1.5),'다 익은 곡식을 거두어요','14:15'],
]);
day(364,[
 [waves(52)+rays(50,-3)+p(24,'m','u',.9)+p(76,'w','u',.9)+harp2(50,36,1.3),'모세와 어린 양의 노래','15:3'],
 [g+p(22,'a','r')+bowl(44,30,1.2)+dots(8,42,38,10,14,1.3,'#4a4a4a')+waves(58)+zz1(78),'일곱 대접을 쏟아요','16:1'],
 [sun(50,12)+g+p(28,'m','c')+p(66,'e','c')+say(80,20)+xm(48,40,1),'그래도 회개하지 않아요','16:9'],
 [g+beast4(50,1.3)+mv(0,-22,p(46,'w','r',.75))+cup(62,18,1),'금 잔을 든 큰 바벨론','17:4–5'],
 [rays(26,-2)+g+lamb1(26,1.4)+crown(26,18,1.1)+drag1(76,.75)+xm(76,34,1.3),'만왕의 왕 어린 양','17:14'],
 [g+city(24,.9)+ln('M24 30 v-4',1)+arr(46,42,60,42)+p(70,'m','r')+p(88,'k','r',.9),'내 백성아, 거기서 나와','18:4'],
 [g+ruin(28,1.1)+smoke(28,30,1.1)+p(66,'m','c')+p(84,'e','c')+tear(70,26)+tear(88,26),'상인들이 울어요','18:11'],
 [waves(44)+stone(50,34,2)+arr(50,40,50,54)+p(14,'a','u',.8),'돌처럼 바다에 던져져요','18:21'],
]);
day(365,[
 [rays(50,-3)+g+meal1(50,70,p(26,'m','h',.75)+p(42,'w','h',.75)+p(58,'k','h',.75)+p(74,'e','h',.75))+bread(40,40,.9)+cup(60,37,.9),'어린 양의 혼인 잔치','19:9'],
 [rays(50,-3)+cloud(20,54,1.1)+cloud(82,54,1.1)+A('horse',50,1.3)+crown(74,14,1.2),'충신과 진실이라','19:11'],
 [g+pit(66,1.1)+snake(30,42,1.4)+chain1(30,46,1)+arr(44,38,58,44),'옛 뱀이 결박돼요','20:2'],
 [rays(50,-3)+g+scroll(28,30,1.4)+scroll(72,30,1.4)+p(50,'m','c',.8),'생명책이 펴졌어요','20:12'],
 [newj1(50,1.1)+g,'새 예루살렘이 내려와요','21:2'],
 [rays(50,-3)+g+p(30,'w','u')+p(54,'m','u')+tear(76,24)+xm(76,24,1),'모든 눈물을 닦아 주세요','21:4'],
 [rays(50,-3)+ln('M44 20 Q36 38 30 58 M56 20 Q64 38 70 58',1.6)+ln('M50 26 q-5 6 0 12 t0 14',1.3)+tree(18,54,1.3)+tree(82,54,1.3),'생명수의 강과 생명나무','22:1–2'],
 [rays(50,-3)+g+p(18,'m','u',.85)+p(38,'w','u',.85)+p(62,'e','u',.85)+p(82,'k','u',.85)+heart(50,12,1.1),'주 예수여 오시옵소서','22:20'],
]);
/*END*/
return D };
