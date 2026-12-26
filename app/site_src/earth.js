/* 성경 지구(2026-11-21 목사님: 구글어스처럼 지구에서 성경의 땅으로). 앱이 필요할 때만 불러오는 별도 파일.
   자료는 앱이 넘겨줌(큰 여정 BM_TOURS·작은 경로 ROUTES_B·지명 GAZ·주인공 묶음 BM_WHO를 그대로 읽어 바꾼 것) → 원본 자료와 지금 지도(Leaflet)는 그대로.
   위성사진: 멀리 NASA 블루마블(퍼블릭 도메인) · 가까이 Esri World Imagery(목사님 계정 열쇠). 높이: AWS Terrain Tiles */
(function(){
"use strict";
const CSS=`
html.eovopen,html.eovopen body{overflow:hidden!important;overscroll-behavior:none}#eov{touch-action:none;overscroll-behavior:none;position:fixed;inset:0;z-index:9990;background:radial-gradient(ellipse at 50% 60%,#0c1430 0%,#050814 45%,#010204 100%);color:#f7f1e6;font-family:"Noto Sans KR",system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow:hidden}
#eov .estars{position:absolute;inset:0;background-image:radial-gradient(1px 1px at 20px 30px,#fff,transparent),radial-gradient(1px 1px at 120px 80px,#cfe0ff,transparent),radial-gradient(1.5px 1.5px at 200px 150px,#fff,transparent),radial-gradient(1px 1px at 300px 40px,#fff,transparent),radial-gradient(1px 1px at 380px 210px,#ffeacc,transparent),radial-gradient(1px 1px at 60px 260px,#fff,transparent);background-size:420px 340px;opacity:.7}
#eov .emap{position:absolute;inset:0}
#eov .maplibregl-ctrl-attrib{background:rgba(0,0,0,.35)!important;color:#ddd;font-size:10px}#eov .maplibregl-ctrl-attrib a{color:#eee}
#eov .eg{background:rgba(14,12,10,.6);border:1px solid rgba(255,255,255,.16);color:#f7f1e6;border-radius:12px;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
#eov .etop{position:absolute;z-index:4;top:calc(10px + env(safe-area-inset-top));left:max(10px,env(safe-area-inset-left));right:max(10px,env(safe-area-inset-right));display:flex;gap:8px;align-items:center;pointer-events:none}
#eov .etop>*{pointer-events:auto}
#eov .etop button{height:42px;min-width:42px;padding:0 12px;font:600 14px "Noto Sans KR";cursor:pointer}
#eov .etop .ettl{flex:1;text-align:center;font:600 13.5px "Noto Sans KR";color:#e2d8c8;text-shadow:0 1px 6px #000;pointer-events:none;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#eov .eintro{position:absolute;z-index:5;left:0;right:0;bottom:0;padding:0 20px calc(28px + env(safe-area-inset-bottom));text-align:center;background:linear-gradient(transparent,rgba(0,0,0,.65) 55%);transition:opacity .8s,transform .8s}
#eov .eintro.off{opacity:0;transform:translateY(30px);pointer-events:none}
#eov .eintro small{display:block;letter-spacing:.3em;color:#e9c38a;font-size:12px;margin-bottom:10px}
#eov .eintro h1{font:700 clamp(30px,6.4vw,58px)/1.2 "Noto Serif KR",serif;margin:0 0 10px;text-shadow:0 4px 30px rgba(0,0,0,.6);text-wrap:balance}
#eov .eintro p{margin:0 0 20px;color:#d8ccbb;font-size:15px}
#eov .ego{border:0;border-radius:999px;padding:14px 34px;font:700 16px "Noto Sans KR";background:#e9c38a;color:#22170d;cursor:pointer;box-shadow:0 8px 30px rgba(233,195,138,.35)}
/* 칸: PC 오른쪽, 휴대폰 아래 */
#eov .epan{position:absolute;z-index:4;display:flex;flex-direction:column;opacity:0;pointer-events:none;transition:opacity .5s,transform .45s}
#eov .epan.on{opacity:1;pointer-events:auto}
@media (min-width:900px){ #eov .epan{top:64px;right:12px;bottom:12px;width:360px} #eov .epan.fold{transform:translateX(calc(100% + 16px))} }
@media (max-width:899px){ #eov .epan{left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom));max-height:46vh} #eov .epan.fold{transform:translateY(calc(100% - 46px))} }
#eov .ephd{display:flex;align-items:center;gap:8px;padding:10px 12px 6px}
#eov .ephd b{flex:1;font:700 15px "Noto Sans KR";white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#eov .ephd button{border:0;background:rgba(255,255,255,.1);color:#f7f1e6;border-radius:9px;height:34px;min-width:34px;padding:0 10px;font:600 13px "Noto Sans KR";cursor:pointer}
#eov .epb{overflow:auto;padding:4px 12px 12px;-webkit-overflow-scrolling:touch}
#eov .esec{font:700 12px "Noto Sans KR";color:#e9c38a;margin:10px 0 6px;letter-spacing:.04em}
#eov .erow.etd{border-color:rgba(233,195,138,.65);background:rgba(233,195,138,.14)}
#eov .etdp{display:flex;flex-wrap:wrap;gap:7px}#eov .etdp button,#eov .etdp span{border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.07);color:#f7f1e6;border-radius:99px;padding:8px 13px;font:inherit;font-size:14px;min-height:38px}
#eov .erow{display:flex;gap:10px;align-items:flex-start;width:100%;text-align:left;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.06);color:#f7f1e6;border-radius:11px;padding:10px 12px;margin-bottom:6px;cursor:pointer;font-family:"Noto Sans KR"}
#eov .erow:hover{background:rgba(255,255,255,.12)}
#eov .erow .ic{color:#e9c38a;font-size:13px;margin-top:2px;flex:none}
#eov .erow b{display:block;font-size:14.5px}#eov .erow small{display:block;color:#cfc3b1;font-size:12.5px;line-height:1.45}
#eov .etabs{display:flex;gap:2px;background:rgba(255,255,255,.08);border-radius:999px;padding:3px;margin:2px 0 8px}
#eov .etabs button{flex:1;border:0;background:none;color:#cfc3b1;border-radius:999px;padding:6px 0;font:600 13px "Noto Sans KR";cursor:pointer}
#eov .etabs button.on{background:rgba(255,255,255,.18);color:#fff}
#eov .eq{width:100%;box-sizing:border-box;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.08);color:#fff;border-radius:10px;padding:10px 12px;font:15px "Noto Sans KR";margin:2px 0 8px}
#eov .edress .fig{animation:edress 1.5s ease-out}@keyframes edress{0%{filter:brightness(2.2) drop-shadow(0 0 10px #fff3b0)}100%{filter:none}}#eov .ebord[aria-pressed="true"]{background:#e8c48a;color:#2a1d0c}#eov .ebchip{position:absolute;z-index:4;top:calc(58px + env(safe-area-inset-top));left:max(10px,env(safe-area-inset-left));font:600 12px "Noto Sans KR";color:#f3ead9;background:rgba(20,14,8,.62);padding:4px 10px;border-radius:12px;pointer-events:auto;border:0;cursor:pointer}#eov .ebsel{position:absolute;z-index:5;top:calc(88px + env(safe-area-inset-top));left:max(10px,env(safe-area-inset-left));max-width:min(340px,calc(100vw - 20px));display:flex;flex-wrap:wrap;gap:6px;padding:10px;background:rgba(20,14,8,.86);border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,.4)}#eov .ebsel[hidden]{display:none}#eov .ebn{font:600 13px "Noto Sans KR";color:#f3ead9;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);border-radius:14px;padding:5px 10px 5px 8px;display:inline-flex;align-items:center;gap:6px;cursor:pointer}#eov .ebn i{width:11px;height:11px;border-radius:50%;display:inline-block}#eov .ebn[aria-pressed="false"]{opacity:.45;text-decoration:line-through}#eov .ebn.all{background:none;border-style:dashed}
#eov .ebl{font:700 13px/1.2 "Noto Sans KR";color:#fff;padding:2px 8px;border-radius:9px;box-shadow:0 1px 4px rgba(0,0,0,.45);white-space:nowrap;opacity:.88;pointer-events:none}#eov .ebl.sm{font-size:11px;opacity:.8}
#eov .efxm{pointer-events:none}.efx0{position:relative;width:0;height:0;pointer-events:none}.eparch{top:calc(env(safe-area-inset-top,0px) + 64px);z-index:30}@media (min-width:900px){.eparch{left:3%;right:auto;width:min(340px,calc(100% - 430px))}}#eov .mvpart.long i{width:28px;left:-14px;border-radius:14px}#eov .mvpart.long.on i:first-child{transform:translateX(-36px)}#eov .mvpart.long.on i:last-child{transform:translateX(36px)}#eov .etent{font-size:22px;text-align:center;transform:translate(-50%,-60%);filter:drop-shadow(0 1px 2px rgba(0,0,0,.6))}#eov .etent small{display:block;font:700 10.5px "Noto Sans KR";color:#fff;text-shadow:0 1px 3px #000}
#eov .egrp{position:absolute;left:46px;top:-4px;white-space:nowrap;font:700 11px "Noto Sans KR";color:#fff;background:rgba(70,52,30,.85);padding:2px 7px;border-radius:9px}
#eov .eburn{font-size:26px;transform:translate(-50%,-70%);animation:eburn 1.1s ease-in-out infinite alternate}@keyframes eburn{from{transform:translate(-50%,-70%) scale(.85)}to{transform:translate(-50%,-80%) scale(1.15)}}
#eov .mvquake canvas.maplibregl-canvas{animation:mvquake .11s linear infinite}
#eov .eunfold{display:none}#eov.pfold .eunfold{display:inline-flex;align-items:center}
.epin.hid b{opacity:0!important}
#eov .egrid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
#eov .egrid button{border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.06);color:#f7f1e6;border-radius:11px;padding:10px 4px;font:600 13px "Noto Sans KR";cursor:pointer}
#eov .eback{border:0;background:none;color:#e9c38a;font:700 13.5px "Noto Sans KR";padding:4px 0;cursor:pointer}
#eov .ed{font-size:13.5px;color:#e2d8c8;margin:4px 0 10px;line-height:1.6}
#eov .ebig{width:100%;height:46px;border:0;border-radius:11px;background:#e9c38a;color:#22170d;font:700 15px "Noto Sans KR";cursor:pointer;margin:4px 0 10px}
/* 따라가기 카드 */
#eov .ecard .dots{display:flex;gap:3px;margin:2px 0 8px}#eov .ecard .dots i{flex:1;height:3px;border-radius:2px;background:rgba(255,255,255,.2)}#eov .ecard .dots i.on{background:#e9c38a}
#eov .ecard .k{font-size:12px;color:#e9c38a;font-weight:700}
#eov .ecard h2{font:700 20px/1.35 "Noto Serif KR";margin:2px 0 6px}
#eov .ecard .n{font-size:14px;line-height:1.65;color:#efe6d8;margin:0 0 8px}.ecard .es{font-size:12.5px;line-height:1.5;color:#cfc3b1;margin:-4px 0 8px}
#eov .ecard .v{font:15px/1.75 "Noto Serif KR";margin:0 0 2px;color:#fff}
#eov .ecard .r{font-size:12px;color:#cfc3b1;margin:0 0 10px}
#eov .ecard .row{display:flex;gap:8px}#eov .ecard .row button{flex:1;height:44px;border-radius:11px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.08);color:#f7f1e6;font:700 14px "Noto Sans KR";cursor:pointer}
#eov .ecard .row button.p{background:#e9c38a;color:#22170d;border-color:#e9c38a}
#eov .ewait{position:absolute;left:50%;top:calc(104px + env(safe-area-inset-top));transform:translateX(-50%);z-index:4;padding:6px 14px;border-radius:999px;background:rgba(14,12,10,.7);color:#f7f1e6;font:500 13px "Noto Sans KR";pointer-events:none}#eov .ewait[hidden]{display:none}
/* 지명 */
.epin{display:flex;align-items:center;gap:6px;pointer-events:none;opacity:0;transition:opacity .7s}
.epin.on{opacity:1}
.epin i{width:9px;height:9px;border-radius:50%;background:#ffd79a;box-shadow:0 0 0 3px rgba(255,215,154,.25),0 0 14px 4px rgba(255,190,110,.7)}
.epin b{font:700 12.5px "Noto Sans KR";color:#fff;text-shadow:0 1px 3px #000,0 0 10px rgba(0,0,0,.8);white-space:nowrap}
.epin.big i{width:13px;height:13px;background:#fff3dc}.epin.big b{font-size:15px}
.epin.sm b{opacity:0;transition:opacity .5s}.epin.sm.seen b{opacity:1}
/* 걷는 사람·배(앱의 여정 지도와 같은 도트 그림) */
.ewalk{width:0;height:0;pointer-events:none}.ewalk .chm{filter:drop-shadow(0 3px 4px rgba(0,0,0,.65))}
.ewalk .emood{position:absolute;left:0;bottom:62px;transform:translateX(-50%);background:#fff;color:#222;border-radius:14px;padding:3px 8px;font-size:18px;line-height:1.2;box-shadow:0 3px 10px rgba(0,0,0,.35);white-space:nowrap;animation:emood 3.2s ease forwards}
.ewalk .emood::after{content:"";position:absolute;left:50%;top:100%;transform:translateX(-50%);border:6px solid transparent;border-top-color:#fff}
@keyframes emood{0%{opacity:0;transform:translate(-50%,6px)}12%{opacity:1;transform:translate(-50%,0)}80%{opacity:1}100%{opacity:0}}
.ewalk.co .chm{transform:translate(-50%,-92%) scale(.86)}
.ewalk .enm{position:absolute;left:0;top:4px;transform:translateX(-50%);font:700 11.5px "Noto Sans KR";color:#fff;background:rgba(160,70,40,.92);border-radius:999px;padding:0 7px;white-space:nowrap}
#eov .epas{margin:2px 0 10px;padding:10px 12px;border-radius:10px;background:rgba(255,255,255,.07);font:14.5px/1.75 "Noto Serif KR"}
#eov .epas sup{color:#e9c38a;font:700 10px "Noto Sans KR";margin-right:2px}#eov .epas .on{background:rgba(233,195,138,.22);border-radius:3px}
#eov .elink{border:0;background:none;color:#e9c38a;font:700 13px "Noto Sans KR";padding:2px 0 8px;cursor:pointer}
#eov .eelev{margin:4px 0 10px}#eov .eelev svg{width:100%;height:auto;display:block}#eov .eelev small{color:#cfc3b1;font-size:12px}
/* 11-22: 글자·단추 줄이기는 휴대폰(599px 이하)만. 세로 태블릿(600–899px)은 정보판이 아래에 있어도 글자는 PC 크기 */
@media (max-width:599px){
 #eov .epan{max-height:40vh}
 #eov .ephd{padding:7px 10px 4px}#eov .ephd b{font-size:14px}#eov .ephd button{height:30px;min-width:30px}
 #eov .epb{padding:2px 10px 10px}
 #eov .ecard .dots{margin:0 0 5px}
 #eov .ecard .k{font-size:11px}
 #eov .ecard h2{font-size:16px;margin:1px 0 3px}
 #eov .ecard .n{font-size:12.5px;line-height:1.5;margin:0 0 5px}
 #eov .ecard .v{font-size:13.5px;line-height:1.6}
 #eov .ecard .r{font-size:11px;margin:0 0 6px}
 #eov .elink{font-size:12px;padding:0 0 6px}
 #eov .epas{font-size:13.5px;line-height:1.65;padding:8px 10px}
 #eov .ecard .row button{height:38px;font-size:13px}
 #eov .erow{padding:8px 10px}#eov .erow b{font-size:13.5px}#eov .erow small{font-size:12px}
 #eov .ed{font-size:12.5px}#eov .ebig{height:40px;font-size:14px}
}
@media (max-width:899px){ #eov .maplibregl-ctrl-bottom-left .maplibregl-ctrl-group{display:none} }
@media (prefers-reduced-motion:reduce){ #eov .eintro,#eov .epan{transition:none} }`;

let M=null, O=null, root=null, pins=[], spinOn=false, TER=false, cur=null, step=-1, stack=[], W=null, WID="", CW=[];
const RM=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
/* 11-21 목사님(카메라가 느림): 처음 선명도 휴대폰 1.5배·PC 2배까지 → 들어간 뒤 그리는 속도를 재서 느리면 1배로 */
const TOUCH=matchMedia("(pointer:coarse)").matches; const PR0=()=>Math.min(devicePixelRatio||1,(TOUCH||innerWidth<900)?1.5:2); /* 11-22: 태블릿 큰 화면을 2배로 그리면 버벅이며 깜빡임 → 손가락 기기는 1.5배까지 */
let GEN=0; /* 지도를 열 때마다 하나씩 올라감 — 닫은 지도의 일이 새 지도를 건드리지 않게 */
/* 11-27 GPT 감사 7번: 앱을 뒤로 보낸 동안(화면이 그려지지 않은 시간)을 '느린 기기'로 잘못 세어 선명도를 낮추던 것 → 0.25초 넘게 끊긴 틈은 세지 않음 */
function perfWatch(){ const g=GEN; let n=0, acc=0, last=null; const f=ts=>{ if(!M||g!==GEN) return; if(last!=null){ const d=ts-last; if(d<250&&!document.hidden){ acc+=d; n++; } } last=ts; if(acc<4000) requestAnimationFrame(f); else { const fps=n*1000/acc; if(fps<28&&M.getPixelRatio()>1){ M.setPixelRatio(1); M.redraw(); } /* 12-27: 화면 크기를 다시 잡으면 그림이 지워짐 → 그 자리에서 바로 다시 그려 한 번 까맣게 번쩍이지 않게 */ } }; requestAnimationFrame(f); }
const wide=()=>innerWidth>=900;
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const $=s=>root.querySelector(s);

function style(key){
  const ESRI=(z,y,x)=>`cbt://ibasemaps-api.arcgis.com/arcgis/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}?token=${key}`;
  return {version:8,projection:{type:"globe"},
   sky:{"sky-color":"#0b1a3a","sky-horizon-blend":0.5,"horizon-color":"#a9c4ea","horizon-fog-blend":0.7,"fog-color":"#c8d5e6","fog-ground-blend":0.4,"atmosphere-blend":["interpolate",["linear"],["zoom"],0,1,5,1,8,0]},
   /* 11-22 목사님(휴대폰·태블릿 깜빡임): 사진 세 종류(블루마블·Sentinel-2·Esri)의 색이 서로 달라, 날아가는 동안 덜 온 조각 자리에 다른 색 사진이 비쳐 번쩍였음.
      → 지구 전체를 볼 때만 블루마블, 그 밖은 모두 Esri 한 가지(색이 같은 6~11배율). Esri는 12배율부터 다른 위성(어둡고 푸르스름)으로 바뀌므로
        여정이 쓰는 거리(11.5배율까지)에서는 11배율 사진을 늘려 쓰고, 손으로 더 다가갈 때만 12배율 이상을 색을 맞춰 겹침.
        6배율 사진을 늘 맨 아래 깔아 둬서(같은 색) 새 조각이 오기 전에도 빈자리·회색이 보이지 않음. */
   sources:{
    bm:{type:"raster",tiles:["cbt://gibs.earthdata.nasa.gov/wmts/epsg3857/best/BlueMarble_NextGeneration/default/GoogleMapsCompatible_Level8/{z}/{y}/{x}.jpeg"],tileSize:256,maxzoom:6,attribution:"NASA Blue Marble"},
    e6:{type:"raster",tiles:[ESRI("{z}","{y}","{x}")],tileSize:256,maxzoom:6},
    e11:{type:"raster",tiles:[ESRI("{z}","{y}","{x}")],tileSize:256,maxzoom:11,attribution:"Powered by Esri · Esri, Maxar, Earthstar Geographics"},
    esri:{type:"raster",tiles:[ESRI("{z}","{y}","{x}")],tileSize:256,minzoom:12,maxzoom:17},
    dem:{type:"raster-dem",tiles:["cbt://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],tileSize:256,encoding:"terrarium",maxzoom:12,attribution:"AWS Terrain Tiles"}},
   layers:[
    {id:"bg",type:"background",paint:{"background-color":"#9a8462"}},
    {id:"bm",type:"raster",source:"bm",maxzoom:3.2,paint:{"raster-fade-duration":0,"raster-brightness-min":0.08,"raster-saturation":-0.05}},
    {id:"e6",type:"raster",source:"e6",minzoom:2,paint:{"raster-opacity":["interpolate",["linear"],["zoom"],2.2,0,3,1],"raster-fade-duration":0}},
    {id:"e11",type:"raster",source:"e11",minzoom:5.5,paint:{"raster-fade-duration":200}},
    {id:"esri",type:"raster",source:"esri",minzoom:11.8,paint:{"raster-opacity":["interpolate",["linear"],["zoom"],11.8,0,12.6,1],"raster-hue-rotate":-16,"raster-saturation":0.35,"raster-brightness-min":0.1,"raster-contrast":-0.05}},
    {id:"shade",type:"hillshade",source:"dem",minzoom:5.5,paint:{"hillshade-exaggeration":["interpolate",["linear"],["zoom"],5.5,0.12,7.5,0.42],"hillshade-shadow-color":"rgba(30,18,6,.75)","hillshade-highlight-color":"rgba(255,248,232,.12)","hillshade-accent-color":"rgba(40,26,12,.6)","hillshade-illumination-direction":315}}]};
}
/* 11-27 GPT 감사 5번: 4.2 한 줄 경계에서 오가면 입체 지형을 켰다 껐다 반복 → 켤 때 4.4, 끌 때 4.0(여유 두기)
   12-27: 다 내려온 뒤(zoomend)에 켜면 도착하자마자 땅이 솟으며 그림이 통째로 다시 그려짐 → 내려가기 직전, 높낮이가 눈에 안 띄는 먼 곳에서 켬(엔진이 날아가는 동안 땅 높이에 맞춰 부드럽게 내려옴). 손으로 확대할 때는 예전처럼 멈춘 뒤 */
function terrSet(on){ if(on===TER||!M) return; TER=on; M.setTerrain(on?{source:"dem",exaggeration:1.7}:null); }
function terr(){ if(!M) return; const z=M.getZoom(); terrSet(TER?z>4.0:z>4.4); }
function terrFor(z){ if(z>4.4) terrSet(true); }
function spin(){ if(!spinOn||RM()||!M) return; const c=M.getCenter(); c.lng-=0.06; M.easeTo({center:c,duration:60,easing:t=>t}); }
/* ── 조각 창고(12-27 목사님: 받는 시간이 서로 달라 깜빡이고 늦음) ──
   사진·높이 조각을 지도 엔진도, 미리 받기도 모두 이 창고 한 곳에서 받음. 한 번 받은 것은 기억해 두고(48MB까지, 오래 안 쓴 것부터 버림) 곧바로 내줌.
   같은 조각을 두 번 받지 않고, 못 받은 조각은 두 번 더 받아 봄(예전에는 한 번 실패하면 그 자리가 끝까지 흐렸음). 지금 화면에 쓸 것이 미리 받을 것보다 먼저 */
const TS=new Map(), TF=new Map(), TQ=[[],[]], TBAD=new Set(), TMAX=48e6; let TB=0, TN=0, TPRO=false;
const tKey=u=>u.replace(/^(cbt|https):\/\//,"");
function tHas(k){ return TS.has(k); }
function tKeep(k,b){ if(TS.has(k)) return; TS.set(k,b); TB+=b.byteLength; while(TB>TMAX&&TS.size>1){ const o=TS.keys().next().value; TB-=TS.get(o).byteLength; TS.delete(o); } }
function tGet(u,now){ const k=tKey(u), hit=TS.get(k); if(hit){ TS.delete(k); TS.set(k,hit); return Promise.resolve(hit); }
  let f=TF.get(k); if(f){ if(now&&f.low){ const i=TQ[1].indexOf(f); if(i>=0){ TQ[1].splice(i,1); TQ[0].push(f); } f.low=false; } return f.p; }
  f={k,low:!now}; f.p=new Promise((ok,no)=>{ f.ok=ok; f.no=no; }); f.p.catch(()=>{}); TF.set(k,f); TQ[now?0:1].push(f); tPump(); return f.p; }
function tPump(){ while(TN<16){ const f=TQ[0].shift()||(TN<8?TQ[1].shift():null); if(!f) return; TN++; tLoad(f,0); } } /* 미리 받기는 8줄까지만 → 화면에 쓸 조각의 자리를 늘 남겨 둠 */
async function tLoad(f,n){ let b=null, gone=false; const ac=new AbortController(), to=setTimeout(()=>ac.abort(),12000);
  try{ const r=await fetch("https://"+f.k,{signal:ac.signal,credentials:"omit"}); if(r.ok) b=await r.arrayBuffer(); else gone=r.status>=400&&r.status<500&&r.status!==408&&r.status!==429; }catch(e){} clearTimeout(to);
  if(!b&&!gone&&n<2){ setTimeout(()=>tLoad(f,n+1),n?2000:500); return; }
  TN--; TF.delete(f.k); if(b){ TBAD.delete(f.k); tKeep(f.k,b); f.ok(b); } else { if(!gone) TBAD.add(f.k); f.no(new Error("tile")); } tPump(); }
function tDrop(){ TQ[1].splice(0).forEach(f=>{ TF.delete(f.k); f.no(new Error("drop")); }); }
function tProto(){ if(TPRO) return; TPRO=true; if(maplibregl.config){ maplibregl.config.MAX_PARALLEL_IMAGE_REQUESTS=96; maplibregl.config.MAX_PARALLEL_IMAGE_REQUESTS_PER_FRAME=48; } /* 엔진은 움직이는 동안 8장씩만 처리해서, 이미 받아 둔 조각이 늦게 오는 조각 뒤에서 기다렸음. 줄 세우기는 창고가 하므로 넉넉히 */
  maplibregl.addProtocol("cbt",(p,ac)=>new Promise((ok,no)=>{ const k=tKey(p.url); tGet(p.url,true).then(b=>ok({data:b.slice(0)}),no); const f=TF.get(k); if(!f||!ac) return; f.want=(f.want||0)+1;
    ac.signal.addEventListener("abort",()=>{ no(new DOMException("Aborted","AbortError")); if(--f.want<=0&&!f.keep){ const i=TQ[0].indexOf(f); if(i>=0){ TQ[0].splice(i,1); TF.delete(k); f.no(new Error("drop")); } } },{once:true}); })); } /* 스쳐 지나가 필요 없어진 조각은 줄에서 뺌 */
/* 인터넷이 다시 이어지면 못 받았던 조각만 다시 */
function tAgain(){ if(!M||!TBAD.size) return; const L=[...TBAD]; TBAD.clear(); L.forEach(k=>{ const e=k.match(/World_Imagery\/MapServer\/tile\/(\d+)\/(\d+)\/(\d+)/), d=k.match(/terrarium\/(\d+)\/(\d+)\/(\d+)/), t=e?{z:+e[1],y:+e[2],x:+e[3]}:d?{z:+d[1],x:+d[2],y:+d[3]}:null; if(!t) return;
  (d?["dem"]:t.z>11?["esri"]:t.z>6?["e11"]:["e6","e11"]).forEach(id=>{ try{ M.refreshTiles(id,[t]); }catch(e){} }); }); }
/* 카메라가 o에 가면 실제로 쓰일 조각 주소. 짐작하지 않고 지도 엔진의 계산을 그대로 빌림(5.6.0일 때만, 안 되면 빈 목록 → 기다리지 않고 예전처럼 움직임).
   예전 미리 받기는 한 단계 흐린 조각을 받아 두어 정작 도착하면 새로 받아야 했음 */
function need(o){ const U=[]; try{ if(maplibregl.getVersion()!=="5.6.0") return U; const tr=M.transform.clone(); if(o.padding) tr.setPadding(Object.assign({top:0,bottom:0,left:0,right:0},o.padding));
  if(o.bearing!=null) tr.setBearing(o.bearing); if(o.pitch!=null) tr.setPitch(o.pitch); if(o.zoom!=null) tr.setZoom(o.zoom); if(o.center) tr.setCenter(maplibregl.LngLat.convert(o.center)); const z=tr.zoom, stop={};
  [["e6",z>=2],["e11",z>=5.5],["esri",z>=11.8],["dem",z>=4.4]].forEach(([id,on])=>{ const sc=on&&M.style.sourceCaches[id]; if(!sc||!sc._sourceLoaded) return; const p=Object.create(sc); let ids=[];
    p.used=true; if(id==="dem"){ p.usedForTerrain=true; p.tileSize=512; } p.updateCacheSize=p.handleWrapJump=p.fire=()=>{}; p._updateRetainedTiles=L=>{ ids=L; throw stop; };
    try{ p.update(tr,M.terrain); }catch(e){ if(e!==stop) throw e; }
    const T=sc._source.tiles[0]; ids.forEach(t=>{ const c=t.canonical; U.push(T.replace("{z}",c.z).replace("{x}",c.x).replace("{y}",c.y)); }); }); }catch(e){ return []; } return [...new Set(U)]; }
/* 다음에 볼 곳을 조용히 미리 받음 */
function ahead(o){ if(o&&M) need(o).forEach(u=>tGet(u,false)); }
/* 갈 곳의 사진·그림자·높이를 다 받은 뒤에 움직임. 오래 걸려도 max까지만 기다림(그 뒤로는 오는 대로) */
let WAITN=0;
function warm(o,max){ const L=need(o).filter(u=>!tHas(tKey(u))); if(!L.length) return Promise.resolve(); const n=++WAITN, chip=root&&root.querySelector(".ewait"), t=setTimeout(()=>{ if(chip&&n===WAITN) chip.hidden=false; },400);
  return Promise.race([Promise.all(L.map(u=>{ const p=tGet(u,true).catch(()=>{}), f=TF.get(tKey(u)); if(f) f.keep=true; return p; })),new Promise(r=>setTimeout(r,max||2500))]).then(()=>{ clearTimeout(t); if(chip&&n===WAITN) chip.hidden=true; }); }
function camGo(o,fn){ const k=++CAMK; M.stop(); warm(o).then(()=>{ if(k===CAMK&&M){ terrFor(o.zoom); fn(); } }); }
/* 12-27: 지명을 본 뒤에는 그때의 여백이 지도에 남아 있어, 휴대폰에서 여백끼리 더해져 화면보다 커지면 "맞출 수 없다"며 여정이 열리지 않던 것 → 남아 있는 만큼 빼고 셈 */
function fitGo(b,o){ const n=M.getPadding(), P={}; ["top","bottom","left","right"].forEach(k=>P[k]=Math.max(0,o.padding[k]-(n[k]||0))); const q=Object.assign({},o,{padding:P}), c=fitCam(b,q); if(!c) return;
  const t={center:c.center,zoom:c.zoom,bearing:o.bearing,pitch:o.pitch}; camGo(t,()=>M.flyTo(Object.assign({duration:o.duration,curve:o.curve,essential:true},t))); }
/* 11-22: 가까운 곳으로 옮길 때 멀어졌다 다가오면(flyTo) 지나는 배율마다 새 사진 조각을 받느라 깜빡임 → 화면 2.5개 거리 안이면 같은 높이로 미끄러지듯(easeTo) */
function move(o){ if(RM()) return M.jumpTo(o); const c=M.getCenter(), t=maplibregl.LngLat.convert(o.center), z=Math.min(o.zoom!=null?o.zoom:M.getZoom(),M.getZoom()), dpp=360/(512*2**z),
  px=Math.hypot((t.lng-c.lng)*Math.cos(t.lat*Math.PI/180),t.lat-c.lat)/dpp, q=Object.assign({},o); delete q.curve;
  if(px<2.5*Math.max(innerWidth,innerHeight)) M.easeTo(Object.assign(q,{duration:Math.min(o.duration||2600,2800),essential:true})); else M.flyTo(Object.assign(q,{curve:1.25,essential:true})); }
/* ── 카메라 원칙(11-22 목사님 확정, 문서 CBSR_성경지구_카메라원칙) ──
   ① 한 여정 안에서는 지도 방향을 한 번 정하고 바꾸지 않음(여정 전체가 가는 쪽, 북쪽에서 30° 넘게 돌리지 않음)
   ② 눕힌 각도는 어디서나 50° 하나
   ③ 장면마다 카메라는 한 번만, 걷기 전에 움직이고 걷는 동안은 멈춤(눈이 두 움직임을 동시에 쫓지 않게)
   ④ 이번 길이 이미 화면 안쪽(가장자리 12%를 뺀 곳)에 다 보이면 카메라를 움직이지 않음
   ⑤ 확대는 조금(0.8단계 미만) 더 당길 일이면 그대로 둠 — 자잘한 확대·축소를 하지 않음
   ⑥ 머무는 장면은 사람이 화면 안쪽에 있으면 그대로
   ⑦ 가까우면 같은 높이로 미끄러지고(2.4초), 멀 때만 한 번 날아감 */
const PITCH=50;
function bfold(b){ while(b>180) b-=360; while(b<-180) b+=360; if(b>90) b-=180; if(b<-90) b+=180; return b; }
function jbear(c){ return c.length<2?0:Math.max(-30,Math.min(30,bfold(bear(c[0],c[c.length-1])))); }
function visPad(){ return wide()?{top:90,bottom:70,left:60,right:420}:{top:80,bottom:Math.round(innerHeight*0.5),left:30,right:30}; }
function inSafe(pts){ if(!M) return false; const P=visPad(), W=M.getContainer().clientWidth, H=M.getContainer().clientHeight, l=P.left, r=W-P.right, t=P.top, b=H-P.bottom, mx=(r-l)*.12, my=(b-t)*.12;
  return pts.every(c=>{ const q=M.project(c); return q.x>=l+mx&&q.x<=r-mx&&q.y>=t+my&&q.y<=b-my; }); }
function settled(){ return Math.abs(M.getPitch()-PITCH)<1; }
/* 카메라를 한 번 옮기고, 다 옮긴 뒤 then() — 옮길 일이 없으면 바로 */
let CAMK=0;
function camTo(o,then){ const c=M.getCenter(), t=maplibregl.LngLat.convert(o.center||c), same=Math.abs(c.lng-t.lng)<1e-4&&Math.abs(c.lat-t.lat)<1e-4&&Math.abs(M.getZoom()-(o.zoom!=null?o.zoom:M.getZoom()))<.01&&Math.abs(M.getBearing()-(o.bearing!=null?o.bearing:M.getBearing()))<.5&&Math.abs(M.getPitch()-(o.pitch!=null?o.pitch:M.getPitch()))<.5;
  const k=++CAMK; if(same){ then&&then(); return; }
  M.stop(); warm(o).then(()=>{ if(k!==CAMK||!M) return; terrFor(o.zoom!=null?o.zoom:M.getZoom()); if(RM()){ M.jumpTo(o); then&&then(); return; }
  /* 11-27 GPT 감사 12번: 먼저 '도착'을 기다리고 옮기면, 앞 카메라를 멈출 때 나는 도착 신호를 새 카메라 도착으로 잘못 알아 걷기가 먼저 시작됨
     → 앞 카메라를 멈춘 뒤 옮기고, 그다음 도착을 기다림. 4.2초가 지나도 아직 움직이면 더 기다림(최대 세 번) */
  let done=false; const fin=()=>{ if(done||k!==CAMK||!M) return; done=true; M.off("moveend",fin); then&&then(); };
  move(o); M.on("moveend",fin); const chk=n=>setTimeout(()=>{ if(done||k!==CAMK||!M) return; if(M.isMoving()&&n<2) chk(n+1); else fin(); },4200); chk(0); }); }
/* 이 길을 보일 카메라 자리. 옮길 일이 없으면 null(원칙 ④⑤) — 다음 장면을 미리 받을 때도 같은 계산을 씀 */
function segCam(seg,bb,mz){ const P=visPad(), z0=M.getZoom(), aligned=settled()&&Math.abs(M.getBearing()-bb)<1;
  if(seg.length<2){ const zt=Math.min(mz,Math.max(z0,mz-1.5)); return aligned&&inSafe(seg)&&z0>=zt-1?null:{center:seg[0],zoom:zt,bearing:bb,pitch:PITCH,padding:P}; }
  const b=new maplibregl.LngLatBounds(); seg.forEach(c=>b.extend(c)); const cam=fitCam(b,{padding:P,bearing:bb,maxZoom:mz});
  if(!cam) return {center:seg[seg.length-1],zoom:Math.min(z0,mz),bearing:bb,pitch:PITCH,padding:P};
  let zt=Math.min(cam.zoom-0.35,mz);
  if(aligned&&inSafe(seg)&&z0>=zt-1&&z0<=zt+0.3) return null; /* ④ 이미 알맞게 보이면 그대로 */
  if(zt>z0&&zt-z0<0.8) zt=z0; return {center:cam.center,zoom:zt,bearing:bb,pitch:PITCH}; }
function showSeg(seg,bb,mz,then){ const o=segCam(seg,bb,mz); if(o) camTo(o,then); else { CAMK++; then&&then(); } }
function bear(a,b){ const R=Math.PI/180, y=Math.sin((b[0]-a[0])*R)*Math.cos(b[1]*R), x=Math.cos(a[1]*R)*Math.sin(b[1]*R)-Math.sin(a[1]*R)*Math.cos(b[1]*R)*Math.cos((b[0]-a[0])*R); return Math.atan2(y,x)/R; }
function pad(){ return wide()?{top:80,bottom:60,left:60,right:400}:{top:80,bottom:Math.round(innerHeight*0.48),left:30,right:30}; }

function clearPins(){ pins.forEach(m=>m.remove()); pins=[]; }
/* 지명 이름이 겹치면 앞 순서(큰 곳 먼저)만 남김. 지도가 멈출 때마다 */
function declutter(){ if(!pins.length) return; const R2=[]; const L=pins.map((m,i)=>({el:m.getElement(),i})).sort((a,b)=>(b.el.classList.contains("big")-a.el.classList.contains("big"))||a.i-b.i);
  L.forEach(({el})=>{ el.classList.remove("hid"); const b=el.querySelector("b"); if(!b) return; if(el.classList.contains("sm")&&!el.classList.contains("seen")) return; const r=b.getBoundingClientRect(); if(!r.width) return;
    if(R2.some(q=>r.left<q.right+4&&r.right>q.left-4&&r.top<q.bottom+2&&r.bottom>q.top-2)) el.classList.add("hid"); else R2.push(r); }); }
function addPins(list){ clearPins(); list.forEach((p,i)=>{ const el=document.createElement("div"); el.className="epin"+(p.big?" big":p.sm?" sm":""); el.innerHTML=`<i></i><b>${esc(p.n)}</b>`; pins.push(new maplibregl.Marker({element:el,anchor:"left",offset:[-6,0]}).setLngLat([p.lng,p.lat]).addTo(M)); setTimeout(()=>el.classList.add("on"),200+Math.min(i,20)*90); }); }
function setLine(id,coords){ const s=M&&M.getSource(id); if(!s) return; /* 11-22: 장면이 다른 곳에서 새로 시작하면(from) 끊긴 여러 토막으로 그림 */
  if(coords&&coords.length&&Array.isArray(coords[0][0])){ const L=coords.filter(c=>c&&c.length>1); s.setData(L.length?{type:"Feature",geometry:{type:"MultiLineString",coordinates:L}}:{type:"FeatureCollection",features:[]}); return; }
  s.setData(coords&&coords.length>1?{type:"Feature",geometry:{type:"LineString",coordinates:coords}}:{type:"FeatureCollection",features:[]}); }
/* 11-27 GPT 감사 23번: 종류가 있는 길 토막(est 추정 점선 · army 군대 붉은 선 · captive 포로 점선) — 옛 지도의 선 모양(LST)과 같은 뜻 */
function setLineK(D){ const s=M&&M.getSource("eroutd"); if(!s) return; const F=(D||[]).filter(d=>d&&d.c&&d.c.length>1).map(d=>({type:"Feature",properties:{k:d.k||"est"},geometry:{type:"LineString",coordinates:d.c}})); s.setData({type:"FeatureCollection",features:F}); }
const lnK=x=>x.line==="army"?"army":x.line==="captive"?"captive":(x.dash||x.line==="approx")?"est":"";
/* 11-21 목사님: 위성지도 위로 캐릭터·배. 장면의 주인공(as_)이 길을 따라 걷고, 바다 장면(sea)은 배 */
function walker(id,at,name){ if(!O||!O.figure||!at||!M) return; if(W&&WID===id&&(W._nm||"")!==(name||"")){ W.remove(); W=null; } /* 11-22: 같은 그림이라도 이름이 바뀌면(스룹바벨→느헤미야) 새로 */ if(!W||WID!==id){ if(W) W.remove(); const el=document.createElement("div"); el.className="ewalk"; el.innerHTML=O.figure(id)+(name?`<span class="enm">${esc(name)}</span>`:""); W=new maplibregl.Marker({element:el,anchor:"top-left"}).setLngLat(at).addTo(M); W._nm=name||""; WID=id; } else W.setLngLat(at); CW.forEach(m=>m.setLngLat(at)); }
/* 동행: 주인공 뒤로 조금씩 비켜 서서 같이 움직임(바다에서는 배에 탄 것으로 보고 숨김) */
/* 장면 끝 옷 바꿈: 반짝이며 그 사람의 그림만 바뀜 */
function dressNow(D,cs,at,gone,key){ setTimeout(()=>{ if(!M||(key!=null&&key!==FXK)) return; /* 장면을 넘기면 옛 장면의 동행을 다시 그리지 않음 */ const co=cs.co.filter(x=>!(gone||[]).includes(x[0])).map(x=>{ const d=D.find(q=>q[0]===x[0]); return d?[x[0],d[1]]:x; }); crew(co,at);
  CW.forEach((m,j)=>{ if(D.some(q=>q[0]===co[j][0])){ const e=m.getElement(); e.classList.add("edress"); setTimeout(()=>e.classList.remove("edress"),1600); } }); },RM()?0:1400); }
function crew(list,at){ CW.forEach(m=>m.remove()); CW=[]; if(!O.figure||!at) return; list.slice(0,4).forEach(([nm,as],j)=>{ const el=document.createElement("div"); el.className="ewalk co"; el.innerHTML=O.figure(as||"man")+`<span class="enm">${esc(nm)}</span>`; const m=new maplibregl.Marker({element:el,anchor:"top-left",offset:[-(j+1)*30,6+(j%2)*6]}).setLngLat(at).addTo(M); m._n=nm; CW.push(m); }); }
function mood(txt,key){ if(!W||!txt||(key!=null&&key!==FXK)) return; const el=W.getElement(); el.querySelector(".emood")?.remove(); const b=document.createElement("span"); b.className="emood"; b.textContent=txt; el.appendChild(b); setTimeout(()=>b.remove(),3300); }
/* 일행에서 떨어져 따로 가는 사람(룻 1:14 오르바 등): 그 사람만 자기 길로 걸어가다 사라짐 */
/* 11-27 GPT 감사 21번: 갈래가 여럿인 장면(앗수르 군대가 여러 곳으로 등)과, 갈래가 따로 출발하는 곳(sd.from: 예루살렘의 베드로·요한)을 살림 */
let SW=null, SWS=[]; function sideWalk(sd,at){ if(!O||!O.figure) return; const key=FXK; const st=sd.from?[sd.from[2],sd.from[1]]:at, pts=[st,...sd.p.map(p=>[p[2],p[1]])], el=document.createElement("div"); el.className="ewalk co"; at=st;
  el.innerHTML=O.figure(sd.as_||"man")+`<span class="enm">${esc(sd.n||"")}</span>`; const mk=new maplibregl.Marker({element:el,anchor:"bottom"}).setLngLat(at).addTo(M); SWS.push(mk); SW=mk;
  if(RM()){ mk.setLngLat(pts[pts.length-1]); return; } let t0=null; const dur=3200, f=ts=>{ if(!SWS.includes(mk)||key!==FXK||!M){ try{ mk.remove(); }catch(e){} return; } t0=t0||ts; const u=Math.min(1,(ts-t0)/dur), x=u*(pts.length-1), i=Math.min(pts.length-2,Math.floor(x)), r=x-i;
    mk.setLngLat([pts[i][0]+(pts[i+1][0]-pts[i][0])*r,pts[i][1]+(pts[i+1][1]-pts[i][1])*r]); el.style.opacity=u>.8?String((1-u)/.2):"1"; if(u<1) requestAnimationFrame(f); else { mk.remove(); SWS=SWS.filter(x=>x!==mk); } }; setTimeout(()=>requestAnimationFrame(f),900); }
function noSide(){ SWS.forEach(m=>{ try{ m.remove(); }catch(e){} }); SWS=[]; SW=null; }
function noWalker(){ if(LD){ LD.remove(); LD=null; } noSide();  if(W){ W.remove(); W=null; WID=""; } CW.forEach(m=>m.remove()); CW=[]; }
/* 장면 k에서의 주인공·동행: 처음 동행(wth)에서 장면마다 합류(add)·이탈(drop) — 이탈은 그 장면이 끝난 뒤(dropAt:start면 처음부터) */
function cast(t,k){ let lead=t.as_||"man", nm=t.who||"", co=(t.wth||[]).map(x=>[x[0],x[1]]);
  for(let i=0;i<=k;i++){ const s=t.steps[i]; if(s.as_) lead=s.as_; if(s.who) nm=s.who; /* 11-22: add·drop은 한 사람일 수도, 여러 사람일 수도 있음(룻 1장: 오르바와 룻이 함께, 말론과 기룐이 함께) */
    if(s.add){ (Array.isArray(s.add[0])?s.add:[s.add]).forEach(a=>{ if(a&&a[0]&&!co.some(x=>x[0]===a[0])) co.push([a[0],a[1]]); }); }
    if(s.drop&&(i<k||s.dropAt==="start")){ const D=Array.isArray(s.drop)?s.drop:[s.drop]; co=co.filter(x=>!D.includes(x[0])); }
    /* 11-23 목사님(민 20:28 엘르아살): 옷 바꿈 — dress0은 장면 처음, dress는 장면 끝(그 뒤 장면부터는 바뀐 옷) */
    const dr=d=>(d||[]).forEach(([n,a])=>{ co=co.map(x=>x[0]===n?[x[0],a]:x); if(n===nm) lead=a; }); dr(s.dress0); if(i<k) dr(s.dress); }
  return {lead,nm,co}; }
function animLine(base,seg,done,onPt,minMs,o){ o=o||{}; const key=FXK, M0=M; /* 11-27 GPT 감사 11번: 장면을 넘기거나 닫으면 그리던 길·걷던 사람을 그 자리에서 멈춤 */ const segs=Array.isArray(base[0]&&base[0][0])?base:(base.length?[base]:[]), head=segs.slice(0,-1), last=segs[segs.length-1]||[], same=last.length&&seg.length&&last[last.length-1][0]===seg[0][0]&&last[last.length-1][1]===seg[0][1];
  const draw0=pts=>same?[...head,last.concat(pts.slice(1))]:[...segs,pts], DS=o.ds||[]; /* 11-24 dash: 성경이 길을 말하지 않는 장면의 길은 점선 층(eroutd)에 */
  const draw=pts=>{ if(o.kind){ setLineK([...DS,{k:o.kind,c:pts}]); return segs; } setLineK(DS); return draw0(pts); };
  if(RM()||seg.length<2){ setLine("eroute",draw(seg)); onPt&&onPt(seg[seg.length-1],seg.length-1); done&&done(); return; }
  let L=0; const d=[0]; for(let i=1;i<seg.length;i++){ L+=Math.hypot(seg[i][0]-seg[i-1][0],seg[i][1]-seg[i-1][1]); d.push(L); }
  let t0=null; const dur=Math.max(minMs||0,Math.min(4200,1400+L*260)*(o.mul||1)); /* slow: 마을마다 들르며 천천히(눅 8:1) */
  const f=ts=>{ if(key!==FXK||M!==M0||!M){ done&&done(); return; } t0=t0||ts; const t=Math.min(1,(ts-t0)/dur), e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2, at=e*L; const pts=[seg[0]]; let j=seg.length-1; for(let i=1;i<seg.length;i++){ if(d[i]<at) pts.push(seg[i]); else { const k=(at-d[i-1])/(d[i]-d[i-1]||1); pts.push([seg[i-1][0]+(seg[i][0]-seg[i-1][0])*k,seg[i-1][1]+(seg[i][1]-seg[i-1][1])*k]); j=i; break; } }
    setLine("eroute",draw(pts)); onPt&&onPt(pts[pts.length-1],j); /* j: 지금 걷는 토막(seg[j-1]→seg[j]) */ if(t<1) requestAnimationFrame(f); else done&&done(); }; requestAnimationFrame(f); }

/* 칸 내용 */
function fold(on){ const p=$(".epan"); p.classList.toggle("fold",on); root.classList.toggle("pfold",on&&wide()); }
/* 11-22: 화면을 돌리면(세로↔가로) 접힌 정보판의 '☰ 목록' 단추 표시를 다시 맞춤 — 세로에서 접고 가로로 돌리면 정보판이 옆으로 숨는데 단추가 없어 다시 열 수 없었음 */
addEventListener("resize",()=>{ if(!root) return; const p=root.querySelector(".epan"); root.classList.toggle("pfold",!!(p&&p.classList.contains("fold"))&&wide()); });
/* 12-05: 장면·경로의 장과 맞는 '땅 모양' 그림 단추 */
const landBtn=(b,c0,c1)=>(O.land||[]).filter(L=>L.refs.some(r=>r[0]===b&&r[1]>=c0&&r[1]<=(c1||c0))).map(L=>`<button class="elink" data-land="${L.id}">⛰ 땅 모양 · ${esc(L.t)} ›</button>`).join("");
function panel(title,html,opt){ opt=opt||{}; const p=$(".epan"); p.classList.add("on"); fold(false); $(".ephd b").textContent=title; $(".epb").innerHTML=html; $(".epb").scrollTop=0; $(".epback").hidden=!stack.length; p.classList.toggle("ecard",!!opt.card); }
function push(fn){ stack.push(fn); }
let TAB="today", LASTLIST=null;
const TABS=[["today","오늘"],["who","주인공"],["era","시대"],["war","전쟁"],["place","지명"]];
function routeRows(idx){ return (idx||[]).map(i=>{ const r=O.routes[i]; return r?`<button class="erow" data-route="${i}"><span class="ic">〰</span><span><b>${esc(r.n)}</b><small>${esc(r.ref||"")}</small></span></button>`:""; }).join(""); }
function tourRows(ids){ return (ids||[]).map(id=>O.tours.find(t=>t.id===id)).filter(Boolean).map(t=>`<button class="erow" data-tour="${esc(t.id)}"><span class="ic">▶</span><span><b>${esc(t.n)}</b><small>${esc(t.sub||"")} · ${t.steps.length}장면</small></span></button>`).join(""); }
/* ── 나라 경계(11-23 목사님): 켜고 끄기, 시대는 보는 장면·경로·오늘 본문으로 자동. 경계는 번지게(정확한 선을 모르므로). 그 시대 자료가 없으면 그리지 않음 ── */
function eraOf(b,c){ if(!b) return null; c=c||1;
  if(b===1) return null; if(b<=6) return "exodus"; if(b===7||b===8) return "judges"; if(b===9) return c<=8?"judges":"saul"; if(b===10) return "united";
  if(b===11) return c<=11?"united":"divided"; if(b===12) return c<=15?"divided":c<=23?"assyria":"babylon";
  if(b===13) return c>=10?"united":null; if(b===14) return c<=9?"united":c<=27?"divided":c<=35?"assyria":"babylon";
  if(b>=15&&b<=17) return "persia"; if(b>=18&&b<=22) return null; if(b===23) return c<=39?"assyria":"babylon"; if(b>=24&&b<=26) return "babylon"; if(b===27) return c<=5?"babylon":"persia";
  if(b===28||b===30) return "divided"; if(b===32||b===33||b===34||b===36) return "assyria"; if(b===31||b===35) return "babylon"; if(b>=37&&b<=39) return "persia";
  if(b>=40&&b<=43) return "jesus"; if(b>=44) return "rome"; return null; }
let BON=false; try{ BON=localStorage.getItem("cbsr_bord")==="1"; }catch(e){} let BERA=null, BDRAWN=null, BDATA=null, BLAB=[];
/* 12-02 목사님: 시대 자동 위에, 나라마다 이름 단추로 켜고 끄기(앗수르·암몬·모압·아람 …). 끈 나라는 이름으로 기억 → 다른 시대에서도 꺼져 있음 */
let BHIDE=new Set(); try{ BHIDE=new Set(JSON.parse(localStorage.getItem("cbsr_bord_off")||"[]")); }catch(e){} let BITEMS=[];
const bKey=()=>[...BHIDE].sort().join(","), bSave=()=>{ try{ localStorage.setItem("cbsr_bord_off",JSON.stringify([...BHIDE])); }catch(e){} };
function bSel(show){ const box=root&&root.querySelector(".ebsel"); if(!box) return; if(show!==undefined) box.hidden=!show; if(box.hidden) return;
  const seen=new Set(), L=BITEMS.filter(it=>!seen.has(it.n)&&seen.add(it.n)), any=L.some(it=>BHIDE.has(it.n));
  box.innerHTML=L.map(it=>`<button class="ebn" data-bn="${esc(it.n)}" aria-pressed="${!BHIDE.has(it.n)}"><i style="background:${it.c}"></i>${esc(it.n)}</button>`).join("")+(L.length>1?`<button class="ebn all" data-ball="1">${any?"모두 켜기":"모두 끄기"}</button>`:""); }
function bLoad(){ return BDATA||(BDATA=fetch("borders.json").then(r=>{ if(!r.ok) throw new Error(r.status); return r.json(); }).catch(()=>{ BDATA=null; return {fail:1,eras:[]}; })); } /* 12-27: 받지 못했으면 다음에 다시 받음 */
let BCV=null, BPRO=false; const BTC=new Map();
/* 11-27 GPT 감사 1번(엔진 코드로 확인함): MapLibre 5.6.0은 입체 지형을 켜면, 아직 안 온 조각 자리에 '더 자세한 조각 네 장이 만들어졌는지'만 보고
   이미 받아 둔 덜 자세한 조각을 숨김 → 네 장이 아직 오는 중이면 그 자리가 비거나 맨 아래 6배율 사진이 드러남(움직일 때 깨짐·흐린 네모).
   네 장이 '다 받아졌을 때'만 바꿔 쓰도록 엔진 함수 하나를 고쳐 끼움. 5.6.0일 때만(다른 판이면 손대지 않음) */
function scPatch(){ try{ if(!maplibregl.getVersion||maplibregl.getVersion()!=="5.6.0") return; const sc=M.style&&M.style.sourceCaches&&M.style.sourceCaches.e11, P=sc&&Object.getPrototypeOf(sc); if(!P||P.__cbsr||typeof P._updateCoveredAndRetainedTiles!=="function") return; P.__cbsr=1;
  P._updateCoveredAndRetainedTiles=function(retain,minCZ,maxCZ,zoom,idealTileIDs,terrain){ const forFade={}, fading={}, now=performance.now();
    for(const id of Object.keys(retain)){ const tid=retain[id], tile=this._tiles[id]; if(!tile||(tile.fadeEndTime!==0&&tile.fadeEndTime<=now)) continue; const ref=this.findLoadedParent(tid,minCZ)||this.findLoadedSibling(tid)||null; if(ref){ this._addTile(ref.tileID); forFade[ref.tileID.key]=ref.tileID; } fading[id]=tid; }
    this._retainLoadedChildren(fading,zoom,maxCZ,retain);
    for(const id in forFade){ if(!retain[id]){ this._coveredTiles[id]=true; retain[id]=forFade[id]; } }
    if(terrain){ const ideal={}, miss={}; for(const t of idealTileIDs){ const tl=this._tiles[t.key]; if(tl&&tl.hasData()) ideal[t.key]=t; else miss[t.key]=t; }
      for(const key in miss){ const ch=miss[key].children(this._source.maxzoom); if(ch.length===4&&ch.every(c=>this._tiles[c.key]&&this._tiles[c.key].hasData())){ ch.forEach(c=>{ ideal[c.key]=retain[c.key]=c; }); delete miss[key]; } } /* ← 고친 곳: 있기만 하면 → 다 받아졌으면 */
      for(const key in miss){ const ref=this.findLoadedParent(miss[key],this._source.minzoom)||this.findLoadedSibling(miss[key])||null; if(ref){ ideal[ref.tileID.key]=retain[ref.tileID.key]=ref.tileID; for(const k in ideal){ if(ideal[k].isChildOf(ref.tileID)) delete ideal[k]; } } }
      for(const key in this._tiles){ if(!ideal[key]) this._coveredTiles[key]=true; else delete this._coveredTiles[key]; } } }; /* ← 12-27 고친 곳: 옆 조각이 막 도착해 겹쳐 바뀌는 동안(0.2초) 아직 안 온 자리를 메우던 조각까지 '가려진 것'으로 남아, 그 자리가 흐린 바탕으로 깜빡였음 → 메우는 데 쓰는 조각은 늘 보이게 */ }catch(e){} }
/* 11-27 GPT 감사 16번: 화면을 돌리거나 크기가 바뀐 뒤, 걷던 사람이 정보판 뒤나 화면 밖으로 가면 한 번만 바로잡음(카메라 원칙: 크기가 바뀌면 한 번 보정) */
let RFT=null; function reFit(){ clearTimeout(RFT); RFT=setTimeout(()=>{ if(!M||!W||!cur||step<0||M.isMoving()) return; const at=W.getLngLat(); if(!inSafe([[at.lng,at.lat]])) M.easeTo({center:at,padding:visPad(),duration:RM()?0:900,essential:true}); },450); }
function bProto(){ if(BPRO||!window.maplibregl||!maplibregl.addProtocol) return; BPRO=true;
  /* 11-27 GPT 감사 10번: 같은 조각은 다시 그리지 않고(최근 160장 보관), 지도가 버린 요청은 그리지 않음 */
  maplibregl.addProtocol("bord",(params,ac)=>new Promise((res,rej)=>{ const hit=BTC.get(params.url); if(hit){ BTC.delete(params.url); BTC.set(params.url,hit); return res({data:hit.slice(0)}); }
    if(ac&&ac.signal&&ac.signal.aborted) return rej(new Error("abort")); const m=params.url.match(/bord:\/\/[^/]+\/(\d+)\/(\d+)\/(\d+)/), t=document.createElement("canvas"); t.width=t.height=256;
    if(m&&BCV){ const z=+m[1], x=+m[2], y=+m[3], n=2**z, lon=k=>k/n*360-180, R=Math.PI/180, Ym=k=>Math.PI*(1-2*k/n); /* 조각의 메르카토르 y */
      const C=BCV, W=C.cv.width, H=C.cv.height, X=lo=>(lo-C.w)/(C.e-C.w)*W, YY=ym=>(C.Y0-ym)/(C.Y0-C.Y1)*H, sx=X(lon(x)), ex=X(lon(x+1)), sy=YY(Ym(y)), ey=YY(Ym(y+1));
      if(ex>0&&sx<W&&ey>0&&sy<H) t.getContext("2d").drawImage(C.cv,sx,sy,ex-sx,ey-sy,0,0,256,256); }
    t.toBlob(b=>b.arrayBuffer().then(buf=>{ BTC.set(params.url,buf); if(BTC.size>160) BTC.delete(BTC.keys().next().value); res({data:buf.slice(0)}); }),"image/png"); })); }
function setEra(id){ BERA=id||null; bDraw(); }
function bClear(){ BLAB.forEach(m=>m.remove()); BLAB=[]; if(M&&M.getLayer("bord")) M.removeLayer("bord"); if(M&&M.getSource("bord")) M.removeSource("bord"); BDRAWN=null; }
function bChip(t){ const c=root&&root.querySelector(".ebchip"); if(!c) return; c.textContent=t||""; c.hidden=!t; if(!t) bSel(false); }
function bDraw(){ const btn=root&&root.querySelector(".ebord"); if(btn) btn.setAttribute("aria-pressed",BON?"true":"false");
  if(!BON){ bClear(); bChip(""); return; } if(!BERA){ bClear(); BITEMS=[]; bChip("이 본문 시대의 나라 경계는 아직 없습니다"); bSel(false); return; } const hk=bKey(), dk=BERA+"|"+hk; if(BDRAWN===dk) return;
  const want=BERA; bLoad().then(D=>{ if(!M||!BON||BERA!==want||bKey()!==hk) return; const E=(D.eras||[]).find(e=>e.id===want); bClear(); if(!E){ BITEMS=[]; bChip(D.fail?"나라 경계를 받지 못했습니다. 인터넷 연결을 확인하고 나라 단추를 다시 눌러 주세요":"이 본문 시대의 나라 경계는 아직 없습니다"); bSel(false); return; }
    BITEMS=E.items; const SH=E.items.filter(it=>!BHIDE.has(it.n));
    let w=180,e=-180,sN=-90,sS=90; E.items.forEach(it=>it.p.forEach(([lo,la])=>{ w=Math.min(w,lo); e=Math.max(e,lo); sS=Math.min(sS,la); sN=Math.max(sN,la); })); w-=1.2; e+=1.2; sS-=1.2; sN+=1.2;
    const my=l=>Math.log(Math.tan(Math.PI/4+l*Math.PI/360)), Y0=my(sN), Y1=my(sS), W=Math.min(2048,Math.max(900,Math.round((e-w)*90))), H=Math.max(64,Math.round(W*(Y0-Y1)/((e-w)*Math.PI/180)));
    const cv=document.createElement("canvas"); cv.width=W; cv.height=H; const g=cv.getContext("2d"), kmpx=(e-w)*111*Math.cos((sN+sS)/2*Math.PI/180)/W, X=lo=>(lo-w)/(e-w)*W, Y=la=>(Y0-my(la))/(Y0-Y1)*H;
    SH.forEach(it=>{ g.filter=`blur(${Math.max(2,Math.round((it.k?Math.min(6,E.blur):E.blur)/kmpx))}px)`; g.globalAlpha=.5; g.fillStyle=it.c; g.beginPath(); it.p.forEach(([lo,la],i)=>i?g.lineTo(X(lo),Y(la)):g.moveTo(X(lo),Y(la))); g.closePath(); g.fill(); });
    /* 땅 높이(3D)를 켠 지구에서는 그림 한 장(image) 층이 그려지지 않음 → 지도 조각(타일)처럼 잘라 주는 길(bord://)로 넣음 */
    BCV={cv,w,e,Y0,Y1,my}; bProto(); const bz=Math.max(4,Math.min(10,Math.ceil(Math.log2(W*360/((e-w)*256)))+1)); /* 그림 한 장의 실제 자세함까지만 자르고 그 위는 늘려 씀(경계는 일부러 번진 그림) */
    M.addSource("bord",{type:"raster",tiles:[`bord://${want}~${encodeURIComponent(hk).replace(/%/g,"_")||"all"}/{z}/{x}/{y}`],tileSize:256,minzoom:2,maxzoom:bz,bounds:[w,sS,e,sN]}); const before=["efull","eroute"].find(id=>M.getLayer(id)); M.addLayer({id:"bord",type:"raster",source:"bord",paint:{"raster-opacity":.95,"raster-fade-duration":0}},before);
    SH.forEach(it=>{ const ll=it.l||[it.p.reduce((a,q)=>a+q[0],0)/it.p.length,it.p.reduce((a,q)=>a+q[1],0)/it.p.length], el=document.createElement("div"); el.className="ebl"+(it.k?" sm":""); el.style.background=it.c; el.textContent=it.n+(it.k?` (${it.k})`:"");
      BLAB.push(new maplibregl.Marker({element:el}).setLngLat(ll).addTo(M)); });
    BDRAWN=dk; const off=new Set(E.items.filter(it=>BHIDE.has(it.n)).map(it=>it.n)).size; bChip(`나라 경계 · ${E.n} · 대략${off?` · ${off}곳 끔`:""} ▾`); bSel(); }); }
function home(keepView){ stack=[]; cur=null; step=-1; fxClear(); tplSet(""); { const tc=(O.todayCh||[])[0]; setEra(tc?eraOf(tc[0],tc[1]):null); } setLine("eroute",null); setLine("efull",null); noWalker();
  const T=O.todayTours||[], pl=O.todayPlaces||[];
  let h=`<div class="etabs" role="tablist">${TABS.map(([k,n])=>`<button role="tab" data-etab="${k}" class="${TAB===k?"on":""}" aria-selected="${TAB===k}">${n}</button>`).join("")}</div>`;
  if(TAB==="who"){ h+=`<div class="egrid">${(O.groups||[]).map((g,i)=>`<button data-grp="${i}">${esc(g.n)}</button>`).join("")}</div>`; panel(O.title||"성경 지도",h); return; }
  if(TAB==="era"){ h+=(O.eras||[]).map((e,i)=>`<button class="erow" data-era="${i}"><span class="ic">${i+1}</span><span><b>${esc(e.n)}</b><small>${esc(e.y||"")}</small></span></button>`).join(""); panel(O.title||"성경 지도",h); return; }
  if(TAB==="war"){ h+=(O.wars||[]).map((e,i)=>`<button class="erow" data-war="${i}"><span class="ic">${i+1}</span><span><b>${esc(e.n)}</b><small>${esc(e.d||"")}</small></span></button>`).join(""); panel(O.title||"성경 지도",h); return; }
  if(TAB==="place"){ h+=`<input class="eq" type="search" placeholder="지명 찾기 (예: 가버나움)" aria-label="지명 찾기"><div class="eres"></div>`; panel(O.title||"성경 지도",h); const q=$(".eq"), res=$(".eres");
    const run=()=>{ const v=q.value.trim(); const L=(O.places||[]).map((p,i)=>[p,i]).filter(([p])=>!v||p.n.includes(v)).slice(0,60); res.innerHTML=L.map(([p,i])=>`<button class="erow" data-place="${i}"><span class="ic">●</span><span><b>${esc(p.n)}</b><small>${esc([p.k,p.est?"위치 추정":""].filter(Boolean).join(" · "))}</small></span></button>`).join("")||`<p class="ed">찾는 곳이 없습니다.</p>`; };
    q.addEventListener("input",run); run(); return; }
  if(T.length) h+=`<p class="esec">오늘 본문이 들어 있는 큰 여정</p>`+T.map(x=>`<button class="erow" data-tour="${esc(x.id)}" data-from="${x.from||0}"><span class="ic">▶</span><span><b>${esc(x.n)}</b><small>${esc(x.note||x.sub||"")}</small></span></button>`).join("");
  if(pl.length) h+=`<p class="esec">오늘 나오는 곳 ${pl.length}곳</p><div class="ed etdp">${pl.map(p=>{ const i=(O.places||[]).findIndex(x=>x.n===p.n); return i<0?`<span>${esc(p.n)}</span>`:`<button data-place="${i}">${esc(p.n)}</button>`; }).join("")}</div>`;
  if(!T.length&&!pl.length) h+=`<p class="ed">오늘 본문에는 지도에 나오는 곳이 없습니다. 주인공·시대·전쟁·지명으로 찾아 보세요.</p>`;
  panel(O.title||"성경 지도",h);
  if(pl.length&&!keepView){ addPins(pl.map(p=>({...p,big:true}))); const b=new maplibregl.LngLatBounds(); pl.forEach(p=>b.extend([p.lng,p.lat])); fitGo(b,{padding:pad(),pitch:PITCH,bearing:0,maxZoom:8.5,duration:RM()?0:6500,curve:1.6,essential:true}); }
}
function listView(title,d,tours,routes,me){ LASTLIST=me; const tr=tourRows(tours), rr=routeRows(routes);
  panel(title,`${d?`<p class="ed">${esc(d)}</p>`:""}${tr?`<p class="esec">따라가는 큰 여정</p>${tr}`:""}${rr?`<p class="esec">지도로 보는 여정 ${routes.length}</p>${rr}`:""}${!tr&&!rr?`<p class="ed">이 묶음에는 지도에 그릴 여정이 없습니다.</p>`:""}`); }
function group(i){ const g=O.groups[i]; listView(g.n,"",g.tours,g.routes,()=>group(i)); }
function era(i){ const e=O.eras[i]; listView(e.n+(e.y?` · ${e.y}`:""),e.d,e.tours,e.routes,()=>era(i)); }
function war(i){ const e=O.wars[i]; listView(e.n,e.d,e.tours,e.routes,()=>war(i)); }
/* 작은 경로(지도로 보는 여정 237): 길을 그리며 사람이 걸어감 */
function route(i){ const r=O.routes[i]; if(!r) return; cur=null; step=-1; fxClear(); tplSet(""); setEra(eraOf(r.b,r.c&&r.c[0])); noWalker(); const c=r.p.map(p=>[p[2],p[1]]); setLine("efull",null); setLine("eroute",null);
  addPins(r.p.filter(p=>p[0]).map((p,k,a)=>({n:p[0],lat:p[1],lng:p[2],big:k===0||k===a.length-1})));
  const bb=jbear(c);
  try{ M.setPaintProperty("eroute","line-dasharray",r.est?[2,1.6]:[1,0]); }catch(e){} /* 성경이 길을 말하지 않는 추정 길은 점선 */
  /* 11-27 GPT 감사 20번: 누가(r.who)·무엇으로(구간마다 걷기/배/사라졌다 나타남)·편지 받는 곳(차례로 두루마리)을 옛 지도와 같은 뜻으로 */
  const L=r.legs||[], man=r.fig||"man", nm=r.who||"", figAt=j=>r.sea||L[j-1]==="sea"?"boat":man, rk=FXK;
  if(r.kind==="수신지"){ setLine("eroute",null); try{ M.setPaintProperty("eroute","line-dasharray",[2,1.6]); }catch(e){} const P=r.p.filter((p,k)=>p[0]&&!(k===0&&r.order));
    showSeg(c,bb,9,()=>{ if(rk!==FXK) return; setLine("eroute",c); P.forEach((p,k)=>setTimeout(()=>{ if(rk!==FXK||!M) return; const el=document.createElement("div"); el.className="ewalk co"; el.innerHTML=O.figure("letter")+(r.order?`<span class="enm">${k+1}</span>`:""); FXL.push(new maplibregl.Marker({element:el,anchor:"bottom"}).setLngLat([p[2],p[1]]).addTo(M)); },RM()?0:300+k*350)); }); }
  else { let cf=figAt(1); walker(cf,c[0],cf==="boat"?"":nm);
    showSeg(c,bb,11,()=>{ if(rk===FXK) animLine([],c,null,(pt,j)=>{ const f2=figAt(j); if(f2!==cf){ cf=f2; walker(cf,pt,cf==="boat"?"":nm); } walker(cf,pt,cf==="boat"?"":nm); const h=chmOf(W); if(h) h.style.opacity=L[j-1]==="jump"?"0":""; }); }); } /* jump: 걸어간 길이 아니라 사라졌다 나타남(행 8:39–40) */
  panel(r.n,`<p class="ed">${esc(r.ref||"")}${nm?` · ${esc(nm)}`:""}</p><p class="ed">${esc(r.p.map(p=>p[0]).filter(Boolean).join(" → "))}</p><button class="ebig" data-route="${i}">↻ 다시 걸어 보기</button>${r.b&&r.c?landBtn(r.b,r.c[0],r.c[1]):""}`,{card:true});
}
/* 높낮이 그래프(길을 따라 잰 땅 높이). 바다 아래(사해 등)도 그대로 */
function elevSVG(E){ const e=E.e, W=320, H=96, top=14, bot=20, mn=Math.min(0,...e), mx=Math.max(...e), sp=Math.max(50,mx-mn);
  const X=i=>i/(e.length-1)*W, Y=v=>top+(1-(v-mn)/sp)*(H-top-bot); const d=e.map((v,i)=>`${i?"L":"M"}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join("");
  const im=e.indexOf(mx), sea=mn<0?`<line x1="0" x2="${W}" y1="${Y(0)}" y2="${Y(0)}" stroke="#7fb3d5" stroke-dasharray="3 3" stroke-width="1"/>`:"";
  let lastX=-99; const marks=(E.m||[]).filter(([n,f])=>{ const x=f*W; if(x-lastX<34) return false; lastX=x; return true; }).map(([n,f])=>`<line x1="${(f*W).toFixed(1)}" x2="${(f*W).toFixed(1)}" y1="${H-bot}" y2="${H-bot+4}" stroke="#cfc3b1"/><text x="${Math.min(W-2,Math.max(2,f*W)).toFixed(1)}" y="${H-4}" fill="#cfc3b1" font-size="9.5" text-anchor="${f<.08?"start":f>.92?"end":"middle"}">${esc(n)}</text>`).join("");
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="길의 높낮이"><path d="${d} L${W} ${H-bot} L0 ${H-bot} Z" fill="rgba(233,195,138,.22)"/><path d="${d}" fill="none" stroke="#e9c38a" stroke-width="1.8"/>${sea}<circle cx="${X(im)}" cy="${Y(mx)}" r="3" fill="#fff"/><text x="${Math.min(W-4,Math.max(4,X(im)))}" y="${Y(mx)-5}" fill="#fff" font-size="10" text-anchor="middle">${Math.round(mx)}m</text>${marks}</svg><small>길이 약 ${E.km}km · 가장 높은 곳 ${Math.round(mx)}m${mn<0?` · 가장 낮은 곳 해수면 아래 ${Math.round(-mn)}m`:""}</small>`; }
function place(i){ const p=O.places[i]; if(!p) return; addPins([{n:p.n+(p.est&&!/\?$/.test(p.n)?" (위치 추정)":""),lat:p.lat,lng:p.lng,big:true}]); /* 11-27 GPT 감사 23번: 지명 사전의 추정 표시 */ { const c={center:[p.lng,p.lat],zoom:p.z||10.5,pitch:PITCH,bearing:M.getBearing(),duration:RM()?0:3200,curve:1.42,essential:true,padding:wide()?{right:390}:{bottom:Math.round(innerHeight*0.48)}}; camGo(c,()=>move(c)); } if(!wide()) fold(true); }
function tourSegs(t){ const S=[]; let c=t.start?[[t.start[2],t.start[1]]]:[]; t.steps.forEach(s=>{ if(s.from){ if(c.length) S.push(c); c=[[s.from[2],s.from[1]]]; } (s.p||[]).forEach(p=>c.push([p[2],p[1]])); }); if(c.length) S.push(c); return S; }
function tourAll(t){ const c=[t.start?[t.start[2],t.start[1]]:null]; t.steps.forEach(s=>(s.p||[]).forEach(p=>c.push([p[2],p[1]]))); return c.filter(Boolean); }
function tourPlaces(t){ const L=[]; if(t.start&&t.start[0]) L.push({n:t.start[0],lat:t.start[1],lng:t.start[2],big:true}); t.steps.forEach(s=>{ if(s.from&&s.from[0]&&!L.some(x=>x.n===s.from[0])) L.push({n:s.from[0],lat:s.from[1],lng:s.from[2],sm:true}); const e=(s.p||[])[(s.p||[]).length-1]; if(e&&e[0]&&!L.some(x=>x.n===e[0])) L.push({n:e[0],lat:e[1],lng:e[2],sm:true}); }); return L; }
const isToday=s=>[s.r,s.pre].some(r=>r&&(O.todayCh||[]).some(c=>c[0]===r[0]&&c[1]===r[1]));
function tour(id,from){ const t=O.tours.find(x=>x.id===id); if(!t) return; cur=t; step=-1; fxClear(); { const [tp,tn]=tplAt(t,0,true); tplSet(tp,tn); } { const r0=(t.steps.find(x=>x.r)||{}).r; setEra(r0?eraOf(r0[0],r0[1]):null); } const all=tourAll(t);
  addPins(tourPlaces(t)); setLine("eroute",null); setLine("efull",tourSegs(t)); noWalker(); const c0=cast(t,0); walker(c0.lead,all[0],c0.nm); crew(c0.co,all[0]);
  t._b=jbear(all); const b=new maplibregl.LngLatBounds(); all.forEach(c=>b.extend(c)); fitGo(b,{padding:pad(),pitch:PITCH,bearing:t._b,duration:RM()?0:4200,curve:1.5,essential:true});
  panel(t.n,`<p class="ed">${esc(t.d||t.sub||"")}</p><button class="ebig" data-follow="${from||0}">▶ ${from?`${from+1}번째 장면부터 `:""}따라가기 · ${t.steps.length}장면</button>`+t.steps.map((s,k)=>`<button class="erow${isToday(s)?" etd":""}" data-follow="${k}"><span class="ic">${k+1}</span><span><b>${esc(s.t)}</b><small>${esc([isToday(s)?"오늘 본문":"",s.ref,s.s].filter(Boolean).join(" · "))}</small></span></button>`).join(""));
  M.once("moveend",()=>{ if(M&&cur===t&&step<0) aheadStep(t,from||0); }); } /* 고르는 동안 첫 장면을 미리 */
/* k번째 장면의 카메라 자리를 미리 셈해 그 조각을 받아 둠 */
function aheadStep(t,k){ const s=t.steps[k]; if(!s) return; try{ let a=null; if(s.from) a=[s.from[2],s.from[1]]; else { const c=t.start?[[t.start[2],t.start[1]]]:[]; t.steps.slice(0,k).forEach(x=>{ if(x.from) c.push([x.from[2],x.from[1]]); (x.p||[]).forEach(p=>c.push([p[2],p[1]])); }); a=c[c.length-1]; }
  const sp=(s.p||[]).map(p=>[p[2],p[1]]), seg=s.focus?[[s.focus[2],s.focus[1]]]:a?[a,...sp]:sp; if(seg.length) ahead(segCam(seg,t._b==null?jbear(tourAll(t)):t._b,Math.min(11.5,(s.z||8)+1.5))); }catch(e){} }
/* 11-21: 휴대폰에서 짧은 길은 "맞출 수 없다"며 오류가 나 다음 장면으로 안 넘어가던 문제 → 실패하면 여백을 줄여 다시, 그래도 안 되면 null(도착지로 날아감) */
function fitCam(b,o){ for(const sc of [1,.5,0]){ try{ const P=o.padding, q=Object.assign({},o,{padding:{top:P.top*sc,bottom:P.bottom*sc,left:P.left*sc,right:P.right*sc}}); const c=M.cameraForBounds(b,q); if(c&&c.center) return c; }catch(e){} } return null; }
/* ── 장면 효과: 옛 여정 지도(Leaflet)의 효과를 지구 지도로 옮김(11-23 목사님). 모양(CSS)은 앱의 것을 그대로 씀 ── */
const FXL=[]; let FXK=0, NIGHT=null;
function fxClear(){ FXK++; FXL.forEach(m=>{ try{ m.remove(); }catch(e){} }); FXL.length=0; const c=M&&M.getContainer(); if(c){ c.classList.remove("mvburn","mvquake","mvstorm","mvnight","mvdark","mvsplash"); }
  root&&root.querySelectorAll(".bmtgap,.mvcycle,.egrp,.parch").forEach(e=>e.remove()); try{ setLineK(null); }catch(e){}
  /* 앞 장면 효과가 남긴 인물 상태(오름·사라짐·엎드림·숨김)를 되돌림 */ [W,...CW].forEach(m=>{ if(!m) return; m.getElement().classList.remove("mvhide"); m.getElement().querySelector(".enm")?.style.removeProperty("opacity"); const h=chmOf(m); if(h){ h.classList.remove("rise","vanish","slow","dip","fall","stretch"); h.style.opacity=""; } }); }
const chmOf=m=>m&&m.getElement&&m.getElement().querySelector(".chm");
const tween=(ms,key,fn)=>new Promise(r=>{ if(RM()){ fn(1); return r(key===FXK); } const t0=performance.now(), f=ts=>{ if(key!==FXK) return r(false); const q=Math.min(1,(ts-t0)/ms); fn(q); q<1?requestAnimationFrame(f):r(true); }; requestAnimationFrame(f); });
const fxSky=(ll,html,z)=>fxMk(ll,"efx0",html,z||5);
function fxNight(){ const c=M.getContainer(); if(!NIGHT||!c.contains(NIGHT)){ NIGHT=document.createElement("div"); NIGHT.className="bmtnight"; c.appendChild(NIGHT); } }
function fxMk(ll,cls,html,z){ const o=document.createElement("div"); o.className="efxm"; o.style.zIndex=String(z||2); const i=document.createElement("div"); i.className=cls; i.innerHTML=html||""; o.appendChild(i);
  const m=new maplibregl.Marker({element:o,anchor:"center"}).setLngLat(ll).addTo(M); FXL.push(m); m._in=i; return m; }
function fxFig(ll,id,name){ const m=fxMk(ll,"ewalk co",O.figure(id)+(name?`<span class="enm">${esc(name)}</span>`:""),3); return m; }
const fxWait=(ms,key)=>new Promise(r=>setTimeout(()=>r(key===FXK),RM()?0:ms));
function fxEmo(m,e){ const el=m&&m.getElement&&m.getElement(); if(!el) return; const b=document.createElement("span"); b.className="emood"; b.textContent=e; el.appendChild(b); setTimeout(()=>b.remove(),1500); }
function scr(ll){ return M.project(ll); } function unscr(x,y){ const q=M.unproject([x,y]); return [q.lng,q.lat]; }
/* 무리 이름(grp)·사람 핀(pin)·장막(tent): 장면이 열릴 때 바로 */
function fxStatic(t,k,here){ const s=t.steps[k]; let P=new Map(), T=new Map(); (t.tent||[]).forEach(q=>T.set(q[0],q));
  for(let i=0;i<=k;i++){ const x=t.steps[i]; (x.pin||[]).forEach(q=>P.set(q[0],q)); (x.unpin||[]).forEach(n=>P.delete(n)); (x.tent||[]).forEach(q=>T.set(q[0],q)); (x.untent||[]).forEach(n=>T.delete(n)); }
  P.forEach(([n,as,pl])=>{ if(pl) fxFig([pl[2],pl[1]],as||"man",n); });
  T.forEach(([n,lat,lng])=>{ fxMk([lng,lat],"etent",`⛺<small>${esc(n)}</small>`,1); });
  let g=""; for(let i=0;i<=k;i++){ if(t.steps[i].grp!=null) g=t.steps[i].grp; } if(g&&W){ const e=document.createElement("span"); e.className="egrp"; e.textContent="＋ "+g; W.getElement().appendChild(e); } }
/* 홍해(출 14): 물이 갈라지고 → 건너고 → 애굽 군대가 따라오다 물이 덮음 */
async function fxPart(seg,key,walkP){ const a=seg[0], b=seg[seg.length-1], mid=[(a[0]+b[0])/2,(a[1]+b[1])/2], A=scr(a), B=scr(b), rot=Math.atan2(B.y-A.y,B.x-A.x)*180/Math.PI-90, len=Math.hypot(B.x-A.x,B.y-A.y);
  const m=fxMk(mid,"mvpart long","<i></i><i></i>",1); m._in.style.transform=`rotate(${rot}deg)`; m._in.style.setProperty("--pl",Math.round(Math.max(150,len*1.05))+"px"); requestAnimationFrame(()=>m._in.classList.add("on"));
  if(W) fxEmo(W,"😮"); if(!(await fxWait(1700,key))) return; await walkP(4600);
  if(key!==FXK) return; const sol=[0,1,2,3].map(()=>fxFig(a,"foe")); const t0=performance.now();
  await new Promise(r=>{ const f=ts=>{ if(key!==FXK) return r(); const q=Math.min(1,(ts-t0)/1300); sol.forEach((x,j)=>{ const g=Math.max(0,q-j*.08)*.45; x.setLngLat([a[0]+(b[0]-a[0])*g,a[1]+(b[1]-a[1])*g]); }); q<1?requestAnimationFrame(f):r(); }; requestAnimationFrame(f); });
  if(key!==FXK||!M) return; /* 장면을 넘기거나 닫았으면 물 효과를 남기지 않음 */ m._in.classList.add("off","close"); M.getContainer().classList.add("mvsplash"); sol.forEach(x=>x._in.style.cssText+=";transition:opacity 1.2s;opacity:0");
  if(!(await fxWait(1300,key))) return; M.getContainer().classList.remove("mvsplash"); if(W) fxEmo(W,"🎉🙌"); }
/* 요단(수 3:16): 위쪽 아담 성읍에서 물이 멈춰 쌓이고 아래는 마른 바닥 */
async function fxJordan(key){ const m=fxMk([35.55,32.1],"mvjor","<i></i><b></b>",1); requestAnimationFrame(()=>m._in.classList.add("on")); setTimeout(()=>m._in.classList.add("off"),RM()?0:5200); if(W) fxEmo(W,"😮🙏"); return fxWait(1200,key); }
/* 전쟁: 적군과 우리 편이 달려와 부딪히고 ⚔️💥, 진 쪽이 사라짐. w=["적 이름","lose"] */
async function fxBattle(at,w,key){ const nm=Array.isArray(w)?w[0]:typeof w==="string"?w:"적군", lose=Array.isArray(w)&&w[1]==="lose", P0=scr(at), R=Math.random;
  const mk=(dx,dy,id,n)=>{ const m=fxFig(unscr(P0.x+dx,P0.y+dy),id,n); m.getElement().querySelector(".chm")?.classList.add("walk"); return m; };
  const E=Array.from({length:6},(_,k)=>({m:mk(150+R()*60,(k-2.5)*20,"soldier",k===0?nm:""),to:[24+R()*20,(k-2.5)*11]})), Aa=Array.from({length:4},(_,k)=>({m:mk(-110-R()*40,(k-1.5)*20,"soldier",""),to:[-22-R()*14,(k-1.5)*12]}));
  E.forEach(e=>e.m.getElement().querySelector(".chm")?.classList.add("flip")); const all=[...E,...Aa]; all.forEach(x=>{ const q=scr(x.m.getLngLat()); x.f=[q.x-P0.x,q.y-P0.y]; });
  let t0=performance.now(); await new Promise(r=>{ const f=ts=>{ if(key!==FXK) return r(); const k=Math.min(1,(ts-t0)/1500), e=k*k*(3-2*k); all.forEach(x=>x.m.setLngLat(unscr(P0.x+x.f[0]+(x.to[0]-x.f[0])*e,P0.y+x.f[1]+(x.to[1]-x.f[1])*e))); k<1?requestAnimationFrame(f):r(); }; requestAnimationFrame(f); }); if(key!==FXK||!M) return false;
  t0=performance.now(); let nx=0; await new Promise(r=>{ const f=ts=>{ if(key!==FXK) return r(); all.forEach(x=>x.m.setLngLat(unscr(P0.x+x.to[0]+(R()-.5)*7,P0.y+x.to[1]+(R()-.5)*5))); if(ts>nx){ nx=ts+180; fxEmo(all[Math.floor(R()*all.length)].m,R()<.6?"⚔️":"💥"); } ts-t0<2400?requestAnimationFrame(f):r(); }; requestAnimationFrame(f); }); if(key!==FXK||!M) return false;
  (lose?Aa:E).forEach(x=>{ x.m._in.style.cssText+=";transition:opacity 1s;opacity:0"; });
  /* 11-28 목사님("언약궤 여정에서 이스라엘이 이기네요?"): 진 싸움은 우리 편만 사라지고 끝나 누가 이겼는지 흐렸음
     → 이긴 쪽이 달려와 이쪽 자리를 차지하고(언약궤는 빼앗김, 삼상 4:11) 환호 · 지면 이쪽 사람에게 😭 */
  if(lose){ if(!(await fxWait(700,key))) return false; const F=E.map(x=>{ const q=scr(x.m.getLngLat()); return [q.x-P0.x,q.y-P0.y]; }), T2=E.map((x,k)=>[Math.cos(k/E.length*6.283)*30,Math.sin(k/E.length*6.283)*22]);
    E.forEach(x=>x.m.getElement().querySelector(".chm")?.classList.add("walk")); if(!(await tween(1300,key,q=>{ const e=q*q*(3-2*q); E.forEach((x,k)=>x.m.setLngLat(unscr(P0.x+F[k][0]+(T2[k][0]-F[k][0])*e,P0.y+F[k][1]+(T2[k][1]-F[k][1])*e))); }))) return false;
    E.forEach(x=>x.m.getElement().querySelector(".chm")?.classList.remove("walk")); fxEmo(E[0].m,"🙌"); const isObj=W&&W.getElement().querySelector(".chm.ark,.chm.coffin"); if(W&&!isObj) fxEmo(W,"😭"); CW.forEach(m=>fxEmo(m,"😭")); }
  else if(W) fxEmo(W,"🙌"); return fxWait(1200,key); }
function fxBurn(at){ M.getContainer().classList.add("mvburn"); const P=scr(at); [[0,0],[18,-14],[-16,12],[22,16],[-20,-10]].forEach(([dx,dy],j)=>{ const m=fxMk(unscr(P.x+dx,P.y+dy),"eburn","🔥",2); m._in.style.animationDelay=(j*.15)+"s"; }); }
function fxSun(at){ const P=scr(at); fxMk(unscr(P.x-70,P.y-90),"mvsky","☀️",2); fxMk(unscr(P.x+80,P.y-70),"mvsky moon","🌙",2); }
function fxCycle(s){ const C=s.cycle||[1,1,1,1,1], N=["악을 행함","넘기심","부르짖음","구원자","평안"], d=document.createElement("div"); d.className="mvcycle";
  d.innerHTML=`<b>${esc(s.cyc||"사사기의 틀")}</b><div class="mvcyr">${N.map((n,k)=>`<span class="${C[k]?"on":"off"}"><i>${C[k]?"●":"○"}</i>${n}</span>`).join("<em>→</em>")}</div>${C.includes(0)?`<small>이 이야기에 기록되지 않은 것: ${N.filter((n,k)=>!C[k]).join(" · ")}</small>`:"<small>다섯 요소가 모두 있음</small>"}`;
  root.appendChild(d); requestAnimationFrame(()=>d.classList.add("on")); setTimeout(()=>{ d.classList.remove("on"); setTimeout(()=>d.remove(),700); },RM()?3000:6600); }
/* ── 2차(11-24): 포위·겉옷·승천·세례·로뎀·물고기·수레·양피지·성전·앞서가는 것·떠남 ── */
let TPLM=null, LD=null; const TPL_LL=[35.2354,31.778], LMN={site:"성전 터",built:"성전",ruin:"무너진 성전",build:"다시 짓는 성전"};
function tplAt(t,k,start){ let tp=t.tpl||"", n=""; for(let i=0;i<=k&&i<t.steps.length;i++){ const x=t.steps[i]; if(x.tpl&&!(start&&i===k&&x.burn)){ tp=x.tpl; n=x.tplN||""; } } return [tp,n]; }
function tplSet(kind,nm){ const k2=kind?kind+"|"+(nm||""):""; if(TPLM&&TPLM._k===k2) return; if(TPLM){ const o=TPLM; o.getElement().querySelector(".lmk")?.classList.add("out"); setTimeout(()=>o.remove(),RM()?0:700); TPLM=null; }
  if(!kind||!O.lm||!M) return; const el=document.createElement("div"); el.className="efx0"; el.style.zIndex="1"; el.innerHTML=O.lm(kind,nm||LMN[kind]||""); TPLM=new maplibregl.Marker({element:el,anchor:"center"}).setLngLat(TPL_LL).addTo(M); TPLM._k=k2; }
/* 언약궤·관처럼 무리 앞에서 가는 것(수 3:3, 창 50:13) */
function leadSet(s,at){ if(!s.lead||!O.figure||s.sea){ if(LD){ LD.remove(); LD=null; } return; } const k2=s.lead.join("|"); if(!(LD&&LD._k===k2)){ if(LD) LD.remove(); const el=document.createElement("div"); el.className="ewalk co"; el.innerHTML=O.figure(s.lead[1])+`<span class="enm">${esc(s.lead[0])}</span>`; LD=new maplibregl.Marker({element:el,anchor:"top-left"}).setLngLat(at).addTo(M); LD._k=k2; }
  LD.setLngLat(at); LD.setOffset([36,-2]); } /* 화면 칸(px)으로 비켜 둠 — 카메라가 옮겨 가도 곁에 있게 */
function leadAhead(hist,pt){ if(!LD) return; LD.setLngLat(pt); if(hist.length<5) return; const a=scr(hist[hist.length-5]), b=scr(pt), dx=b.x-a.x, dy=b.y-a.y, L=Math.hypot(dx,dy); if(L>1.5) LD.setOffset([dx/L*36,dy/L*36-2]); }
/* 떠남: 손 흔들고(👋) 사라짐 · 죽음은 손 흔들지 않고 천천히 · quiet는 조용히 */
async function fxDrop(s,key){ const dead=s.exit==="death"; for(const n of [].concat(s.drop||[])){ const isW=!CW.some(x=>x._n===n)&&W&&W._nm===n, m=isW?W:CW.find(x=>x._n===n); if(!m) continue; /* 11-27: 주인공이 죽는 장면(삿 16:30 삼손)은 주인공이 그 자리에서 천천히 사라짐 */
    if(!s.quiet&&!dead){ fxEmo(m,"👋"); if(!(await fxWait(700,key))) return false; } const h=chmOf(m); if(h){ h.classList.add("vanish"); if(dead) h.classList.add("slow"); } m.getElement().querySelector(".enm")?.style.setProperty("opacity","0");
    if(!(await fxWait(dead?1500:900,key))) return false; if(isW) continue; m.remove(); const i=CW.indexOf(m); if(i>=0) CW.splice(i,1); } return true; }
/* 포위(왕하 18, 25 · 렘 39): 북쪽 화면 밖에서 군대가 내려와 성을 에워쌈 → 불(burn이 있을 때만) */
async function fxSiege(at,t,s,key,burned){ const P0=scr(at), n=14, R=Math.random, A=[];
  for(let k=0;k<n;k++){ const th=k/n*Math.PI*2, fx=(R()-.5)*230, fy=-210-R()*90, tx=48*Math.sin(th), ty=38*Math.cos(th), m=fxFig(unscr(P0.x+fx,P0.y+fy),"foe",k?"":(t.siegeBy||"바벨론 군대")), h=chmOf(m); if(h){ h.classList.add("walk"); h.classList.toggle("flip",tx<fx); } A.push({m,fx,fy,tx,ty,d:R()*.25}); }
  if(!(await tween(5200,key,q=>{ A.forEach(a=>{ const g=Math.max(0,Math.min(1,(q-a.d)/(1-a.d))), e=1-(1-g)*(1-g); a.m.setLngLat(unscr(P0.x+a.fx+(a.tx-a.fx)*e,P0.y+a.fy+(a.ty-a.fy)*e)); }); if(R()<.03) fxEmo(A[Math.floor(R()*n)].m,"⚔️"); }))) return false;
  A.forEach(a=>chmOf(a.m)?.classList.remove("walk")); if(!(await fxWait(700,key))) return false; if(s.burn) burned(at); if(W) fxEmo(W,s.burn?"😭":"😨"); return fxWait(1500,key); }
/* 겉옷으로 물을 치니 갈라짐(왕하 2:8, 14): 팔을 들고 → 요단 물길에서만 짧게 갈라짐 → 건넘 → 다시 흐름 */
async function fxMantle(seg,key,walkP){ const h=chmOf(W); if(h) h.classList.add("stretch"); if(W) fxEmo(W,"🧥"); if(!(await fxWait(1100,key))) return;
  let X=null; for(let i=1;i<seg.length&&!X;i++){ const a=seg[i-1], b=seg[i], u=a[0]-35.552, v=b[0]-35.552; if(u*v<=0&&a[0]!==b[0]){ const k=u/(u-v); X=[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]; } } /* 여리고 앞 요단 물길(경도 35.55쯤) */
  const a=seg[0], b=seg[seg.length-1], A=scr(a), B=scr(b); X=X||[(a[0]+b[0])/2,(a[1]+b[1])/2];
  const m=fxMk(X,"mvpart long","<i></i><i></i>",1); m._in.style.transform=`rotate(${Math.atan2(B.y-A.y,B.x-A.x)*180/Math.PI-90}deg)`; m._in.style.setProperty("--pl","70px"); requestAnimationFrame(()=>m._in.classList.add("on"));
  [W,...CW].forEach(x=>x&&fxEmo(x,"😮")); if(!(await fxWait(1000,key))) return; if(h) h.classList.remove("stretch"); await walkP(3600); if(key!==FXK) return; m._in.classList.add("off","close"); }
/* 승천: 엘리야(왕하 2:11) 불수레가 두 사람 사이를 지나 갈라놓고, 회오리바람으로 올라감 · 예수님(눅 24:51) 축복하실 때 하늘로 올려지심 */
async function fxAscend(t,key){ if(!W) return true; const c0=W.getLngLat(), P0=scr(c0), at=(x,y)=>unscr(P0.x+x,P0.y+y), h=chmOf(W);
  if(t.id!=="elijah"){ fxMk(c0,"mvbeam","",3); if(!(await fxWait(1100,key))) return false; if(h) h.classList.add("rise"); CW.forEach(m=>fxEmo(m,"😮")); if(!(await fxWait(2600,key))) return false; CW.forEach(m=>fxEmo(m,"🙏")); return fxWait(1600,key); } /* 구름(행 1:9)은 누가복음에 없어 넣지 않음 */
  const off=m=>{ const o=m.getOffset(); return {x:o.x,y:o.y}; }, O0=CW.map(off), O1=CW.map((m,k)=>({x:20+k*12,y:2})), O2=CW.map((m,k)=>({x:30+k*14,y:66}));
  CW.forEach(m=>chmOf(m)?.classList.add("walk")); if(!(await tween(1300,key,q=>CW.forEach((m,k)=>m.setOffset([O0[k].x+(O1[k].x-O0[k].x)*q,O0[k].y+(O1[k].y-O0[k].y)*q]))))) return false;
  CW.forEach(m=>chmOf(m)?.classList.remove("walk")); if(!(await fxWait(700,key))) return false;
  const MY=30, X0=-230, X1=320, CT=2600, ts=CT*(0-X0)/(X1-X0), RS=ts+500, RD=2400, END=Math.max(CT,RS+RD), ch=fxSky(at(X0,MY),O.px?O.px("firechariot",{s:2,dy:18}):"🔥",6); let wh=null, rose=false, cry=false;
  if(!(await tween(END,key,q=>{ const tm=q*END;
    if(tm<=CT){ const f=tm/CT; ch.setLngLat(at(X0+(X1-X0)*f,MY-Math.sin(f*Math.PI*3)*3)); ch._in.style.opacity=String(1-Math.max(0,(f-.72)/.28)); } else ch._in.style.opacity="0";
    const g=Math.max(0,Math.min(1,(tm-(ts-250))/550)), g2=1-(1-g)*(1-g); if(g>0) CW.forEach((m,k)=>m.setOffset([O1[k].x+(O2[k].x-O1[k].x)*g2,O1[k].y+(O2[k].y-O1[k].y)*g2])); /* 불수레가 지나는 순간 밀려남 */
    if(!wh&&tm>=ts-100){ wh=fxSky(c0,O.px?O.px("whirlwind",{s:5,dy:10,cls:"pxgrow"}):"🌪️",5); CW.forEach(m=>fxEmo(m,"😮")); }
    if(!rose&&tm>=RS){ rose=true; if(h) h.classList.add("rise"); }
    if(wh&&tm>=RS){ const f=Math.min(1,(tm-RS)/RD); wh.setLngLat(at(0,-f*f*200)); wh._in.style.opacity=String(1-Math.max(0,(f-.55)/.45)); if(!cry&&f>.6){ cry=true; CW.forEach(m=>fxEmo(m,"😭")); } } }))) return false;
  if(!(await fxWait(900,key))) return false; const O3=CW.map(off); CW.forEach(m=>chmOf(m)?.classList.add("walk")); /* 엘리사가 엘리야가 섰던 자리로(왕하 2:13 겉옷을 주움) */
  const ok=await tween(1100,key,q=>CW.forEach((m,k)=>m.setOffset([O3[k].x*(1-q),O3[k].y*(1-q)]))); CW.forEach(m=>chmOf(m)?.classList.remove("walk")); return ok; }
/* 양피지 성벽 지도(느 2:12–15) */
async function fxParch(key){ if(!O.parch) return true; const pa=document.createElement("div"); pa.className="parch eparch"; pa.innerHTML=O.parch(); root.appendChild(pa); requestAnimationFrame(()=>pa.classList.add("on")); fxNight(); const c=M.getContainer(); c.classList.add("mvnight");
  const me=pa.querySelector(".pme"), X=pa.querySelector(".px");
  const run=(id,ms)=>{ const p=pa.querySelector("#"+id), L0=p.getTotalLength(); p.style.strokeDasharray=L0; p.style.strokeDashoffset=L0; p.style.opacity=1; return tween(ms,key,k=>{ const q=p.getPointAtLength(L0*k); p.style.strokeDashoffset=L0*(1-k); me.setAttribute("cx",q.x); me.setAttribute("cy",q.y); }); };
  if(!(await fxWait(1400,key))) return false; if(!(await run("pwRide",5200))) return false; if(X){ X.style.transition="opacity .6s"; X.setAttribute("opacity","1"); } me.classList.add("stop");
  if(!(await fxWait(2400,key))) return false; me.classList.remove("stop"); me.classList.add("foot"); if(!(await run("pwWalk",2800))) return false; if(!(await run("pwBack",4200))) return false;
  if(!(await fxWait(1500,key))) return false; pa.classList.remove("on"); c.classList.remove("mvnight"); setTimeout(()=>pa.remove(),900); return true; }
/* 에디오피아 내시의 수레(행 8:27–39) */
const cartMk=ll=>fxSky(ll,O.px?O.px("cart",{s:2,dy:14,cls:"pxflip"}):"🛞",4), cartRun=(C,on)=>{ const p=C&&C._in.querySelector(".pxs"); if(p) p.style.animationPlayState=on?"running":"paused"; };
/* 도착한 뒤 그 자리에서 벌어지는 일 */
const FXE={
  light:async(s,key)=>{ const c=W.getLngLat(), h=chmOf(W), b=fxMk(c,"mvbeam","",3); fxMk(c,"mvflash","",4)._in.classList.add("on"); if(!(await fxWait(700,key))) return false; fxMk(c,"mvflash","",4)._in.classList.add("on"); if(h) h.classList.add("fall"); /* 행 9:3–4 땅에 엎드러짐 */
    if(!(await fxWait(5100,key))) return false; b.remove(); if(h) h.classList.remove("fall"); fxEmo(W,"😶"); return fxWait(1200,key); },
  fire:async(s,key)=>{ const c=W.getLngLat(); if(!(await fxWait(1800,key))) return false; const fall=fxSky(c,O.px?O.px("firefall",{s:3,dx:64,dy:-6,cls:"pxdrop"}):"",6); if(!(await fxWait(750,key))) return false; /* 왕상 18:38 */
    fxMk(c,"mvflash","",4)._in.classList.add("on"); fxSky(c,O.px?O.px("altarfire",{s:2,dx:64,dy:8,cls:"pxgrow"}):"🔥",4); if(!(await fxWait(250,key))) return false; fall.remove(); if(!(await fxWait(5450,key))) return false; fxEmo(W,"🙇"); return fxWait(1000,key); },
  baptism:async(s,key)=>{ const c=W.getLngLat(), h=chmOf(W); if(!(await fxWait(900,key))) return false; if(h) h.classList.add("dip"); const sp=fxSky(c,'<span class="mvprop">💧</span>',4); if(!(await fxWait(1500,key))) return false; if(h) h.classList.remove("dip"); sp.remove();
    if(!(await fxWait(500,key))) return false; fxMk(c,"mvbeam","",3); const dv=fxSky(c,'<span class="mvdove">🕊️</span>',6); /* 성령이 비둘기 같이 내려오심(마 3:16) */
    if(!(await tween(2600,key,f=>{ const q=1-(1-f)*(1-f); dv.setOffset([Math.sin(f*7)*12,-200+148*q]); }))) return false; return fxWait(3000,key); },
  sleep:async(s,key)=>{ const c=W.getLngLat(), P=scr(c), at=(x,y)=>unscr(P.x+x,P.y+y), h=chmOf(W); if(h) h.classList.add("dip"); const zz=fxSky(c,`<span class="pxwrap pxzz" style="left:6px;top:-92px">${O.pxEmo?O.pxEmo("sleeps",3):"💤"}</span>`,6);
    for(let k=0;k<2;k++){ if(!(await fxWait(2300,key))) return false; const an=fxSky(at(40,-36),'<span class="mvangel">👼</span>',6); if(!(await fxWait(900,key))) return false; if(h) h.classList.remove("dip"); /* 천사가 두 번 깨움(왕상 19:5, 7) */
      const fd=fxSky(at(-30,6),'<span class="mvprop">🍞💧</span>',5); if(!(await fxWait(k?2600:3800,key))) return false; an._in.querySelector(".mvangel")?.classList.add("out"); fd.remove(); if(k===0&&h) h.classList.add("dip"); }
    if(h) h.classList.remove("dip"); zz.remove(); return true; },
  fish:async(s,key)=>{ const c=W.getLngLat(); [W,...CW].forEach(m=>m&&m.getElement().classList.add("mvhide")); fxSky(c,'<span class="mvfish">🐋<b>물고기 뱃속의 요나</b></span>',6); return fxWait(5200,key); }, /* 욘 1:17 */
  meetcart:async(s,key)=>{ const c=W.getLngLat(), P=scr(c), at=(x,y)=>unscr(P.x+x,P.y+y), C=cartMk(at(240,-150)), h=chmOf(W); cartRun(C,true); /* 행 8:29–31 */
    if(!(await tween(3000,key,f=>{ const q=1-(1-f)*(1-f); C.setLngLat(at(240-196*q,-150+146*q)); }))) return false; cartRun(C,false); if(!(await fxWait(1600,key))) return false;
    if(h) h.classList.add("walk"); if(!(await tween(900,key,f=>W.setLngLat(at(44*f,-4*f))))) return false; if(h){ h.classList.remove("walk"); h.style.opacity="0"; } cartRun(C,true);
    const ok=await tween(1200,key,f=>{ const q=at(44*(1-f),-4*(1-f)); W.setLngLat(q); C.setLngLat(q); }); cartRun(C,false); return ok; },
  spirit:async(s,key)=>{ const c=W.getLngLat(), P=scr(c), at=(x,y)=>unscr(P.x+x,P.y+y), C=cartMk(at(-40,-4)), h=chmOf(W); cartRun(C,false); /* 행 8:38–39 */
    if(!(await fxWait(900,key))) return false; if(h) h.classList.add("dip"); if(!(await fxWait(1600,key))) return false; if(h) h.classList.remove("dip"); if(!(await fxWait(1800,key))) return false;
    if(h) h.classList.add("vanish","slow"); fxEmo(C,"😮"); if(!(await fxWait(1600,key))) return false; cartRun(C,true); fxEmo(C,"😊");
    return tween(3400,key,f=>{ C.setLngLat(at(-40-240*f,-4+50*f)); C._in.style.opacity=String(1-Math.max(0,(f-.6)/.4)); }); } };
function follow(k){ const t=cur; if(!t) return; try{ M.setPaintProperty("eroute","line-dasharray",[1,0]); }catch(e){} if(k>=t.steps.length){ if(step>=0&&stack.length) stack.pop(); /* 장면 목록으로 돌아감: 뒤로 갈 길이 쌓이지 않게 */ tour(t.id); return; } if(!pins.length) addPins(tourPlaces(t)); /* [지구]를 본 뒤에도 지명이 다시 보이게 */ step=k; const s=t.steps[k]; { let e=s.r?eraOf(s.r[0],s.r[1]):null; for(let d=1;!e&&d<t.steps.length;d++){ const x=t.steps[k-d]||t.steps[k+d]; if(x&&x.r) e=eraOf(x.r[0],x.r[1]); } setEra(e); } /* 12-02: 족보 장(대상 5:26 등)처럼 시대가 안 정해진 장면은 가까운 장면의 시대로 */
  /* 11-22 목사님("에스라가 예루살렘에서 페르시아로 이동하는 장면은 왜?"): 장면에 from(다른 곳에서 새 인물로 시작)이 있으면 앞 장면 끝에서 걸어가지 않고 그곳에서 시작 */
  /* 11-24 dash: 성경이 길을 말하지 않는 장면(민 33 광야 38년 등)의 길은 점선 토막(DS)으로 따로 */
  const base=[], DS=[]; let c0=t.start?[[t.start[2],t.start[1]]]:[]; t.steps.slice(0,k).forEach(x=>{ if(x.from){ if(c0.length) base.push(c0); c0=[[x.from[2],x.from[1]]]; } const P=(x.p||[]).map(p=>[p[2],p[1]]);
    const kk=lnK(x); if(kk&&P.length){ const a=c0.length?c0[c0.length-1]:P[0]; DS.push({k:kk,c:[a,...P]}); if(c0.length) base.push(c0); c0=[P[P.length-1]]; } else P.forEach(p=>c0.push(p)); });
  if(s.from){ if(c0.length) base.push(c0); c0=[[s.from[2],s.from[1]]]; } if(c0.length) base.push(c0);
  const sp=(s.p||[]).map(p=>[p[2],p[1]]), sp_len=x=>(x.p||[]).length-(x.l0||0)-(x.th||0), lastSeg=base[base.length-1]||[]; const here=lastSeg.length?lastSeg[lastSeg.length-1]:(sp[0]||tourAll(t)[0]); const seg=[here,...sp]; /* 머무는 장면은 seg가 한 점 */
  setLine("eroute",base); const cs=cast(t,k); let co=cs.co.slice();
  /* 11-27 GPT 감사 19번: 배에 오르기 전 뭍길(l0)·배에서 내린 뒤 뭍길(th)까지 배로 가던 것 → 토막마다 사람/배를 바꿈(카메라는 장면에 한 번) */
  const mixed=s.sea&&(s.l0||s.th), pN=sp_len(s), legSea=j=>!s.sea?false:!mixed?true:(j>s.l0&&j<=s.l0+pN), fig=legSea(1)?"boat":cs.lead;
  if(s.drop&&s.dropAt==="start"&&k>0){ const pv=cast(t,k-1).co; [].concat(s.drop).forEach(n=>{ const q=pv.find(x=>x[0]===n); if(q&&!co.some(x=>x[0]===n)) co.push(q); }); } /* 처음에 떠나는 사람도 장면이 열릴 때는 보이고, 손 흔들고 떠남 */
  const sides=[].concat(s.side||[]).filter(sd=>sd&&sd.p&&sd.p.length), sideN=sides.map(sd=>sd.n), coL=co.filter(x=>!sideN.includes(x[0]));
  walker(fig,here,fig==="boat"?"":cs.nm); crew(fig==="boat"?[]:coL,here); setTimeout(()=>mood(s.mood,key),RM()?0:600); fxClear(); const key=FXK; setLineK(DS); fxStatic(t,k,here); if(s.cycle||s.fx==="cycle") fxCycle(s);
  { const [tp,tn]=tplAt(t,k,true); tplSet(tp,tn); } leadSet(s,here);
  const burned=at=>{ fxBurn(at); if(s.tpl) setTimeout(()=>{ if(key===FXK){ const [a,b]=tplAt(t,k,false); tplSet(a,b); } },RM()?0:1600); }; /* 성전이 불탐(왕하 25:9) → 무너진 성전 */
  let CART=null; if(s.ride&&!s.sea){ CART=cartMk(here); const h=chmOf(W); if(h) h.style.opacity="0"; } /* 행 8:31 수레에 함께 탐 */
  const go=async()=>{ if(cur!==t||step!==k||key!==FXK) return; aheadStep(t,k+1); /* 도착했으니 다음 장면을 미리 */ const c=M.getContainer();
    if(s.gap){ const g=document.createElement("div"); g.className="bmtgap"; g.textContent=s.gap; root.appendChild(g); setTimeout(()=>g.remove(),2700); if(!(await fxWait(2200,key))) return; }
    if(s.drop&&s.dropAt==="start"){ if(!(await fxDrop(s,key))) return; }
    sides.forEach(sd=>sideWalk(sd,here));
    if(s.quake){ c.classList.add("mvquake"); setTimeout(()=>c.classList.remove("mvquake"),RM()?0:1500); }
    if(s.storm) c.classList.add("mvstorm"); if(s.fx==="dark"){ fxNight(); c.classList.add("mvdark"); } if(s.fx==="sun") fxSun(here);
    let pil=null; if(s.fx==="pillar"){ pil=fxMk(here,"mvpil","<i></i><b></b>",2); fxNight(); setTimeout(()=>{ if(key!==FXK) return; pil._in.classList.add("fire"); c.classList.add("mvnight"); },RM()?0:2600); }
    const hist=[]; let CH=[]; if(s.chase){ const [cn,ca,cc]=s.chase; CH=Array.from({length:cc||3},(_,j)=>fxFig(here,ca||"soldier",j?"":cn)); CH.forEach(m=>m.getElement().querySelector(".chm")?.classList.add("walk")); }
    let curFig=fig; const walkP=(mn)=>new Promise(res=>{ cartRun(CART,true); animLine(base,seg,()=>{ cartRun(CART,false); res(); },(pt,j)=>{ const f2=legSea(j)?"boat":cs.lead; if(f2!==curFig){ curFig=f2; walker(f2,pt,f2==="boat"?"":cs.nm); crew(f2==="boat"?[]:coL,pt); } walker(curFig,pt,curFig==="boat"?"":cs.nm); if(pil) pil.setLngLat(pt); if(CART) CART.setLngLat(pt); hist.push(pt); leadAhead(hist,pt); CH.forEach((m,j)=>{ const q=hist[Math.max(0,hist.length-1-18-j*6)]; if(q) m.setLngLat(q); }); },mn,{mul:s.slow,kind:lnK(s),ds:DS}); });
    if(s.fx==="jordan"&&seg.length>1){ if(!(await fxJordan(key))) return; }
    if(s.fx==="siege"){ if(!(await fxSiege(here,t,s,key,burned))) return; }
    else if(s.war&&s.stay){ if(!(await fxBattle(here,s.war,key))) return; if(s.burn) burned(here); }
    else if(s.burn&&s.stay) burned(here);
    if(s.fx==="ascend"){ if(!(await fxAscend(t,key))) return; }
    if(s.fx==="parch"){ if(!(await fxParch(key))) return; }
    if(s.fx==="part"&&seg.length>1) await fxPart(seg,key,walkP); else if(s.fx==="mantle"&&seg.length>1) await fxMantle(seg,key,walkP); else await walkP();
    if(key!==FXK) return; const end=seg[seg.length-1];
    if(s.war&&!s.stay){ if(!(await fxBattle(end,s.war,key))) return; if(s.burn) burned(end); }
    if(FXE[s.fx]&&W){ if(!(await FXE[s.fx](s,key))) return; }
    const dead=s.exit==="death"; /* 민 20:28: 옷을 벗겨 엘르아살에게 입히고 → 그 뒤에 아론이 죽음(본문 순서대로) */
    if(s.dress&&dead){ dressNow(s.dress,cs,end,[],key); if(!(await fxWait(3200,key))) return; }
    if(s.drop&&s.dropAt!=="start"){ if(!(await fxDrop(s,key))) return; }
    if(s.dress&&!dead&&cur===t&&step===k) dressNow(s.dress,cs,end,[].concat(s.drop||[]),key);
    if(s.storm) setTimeout(()=>c.classList.remove("mvstorm"),RM()?0:2500);
    if(pil) setTimeout(()=>{ if(key!==FXK) return; c.classList.remove("mvnight"); pil._in.style.opacity="0"; },RM()?0:3500); };
  pins.forEach((m,i)=>m.getElement().classList.toggle("seen",i<=k+1));
  if(t._b==null) t._b=jbear(tourAll(t)); const z=s.z||8, mz=Math.min(11.5,z+1.5);
  showSeg(s.focus?[[s.focus[2],s.focus[1]]]:seg,t._b,mz,go); /* 11-27 GPT 감사 26번: focus — 무리는 그 자리에 두고 이야기의 눈만 그곳으로(왕하 19:14 성전의 히스기야) */
  panel(t.n,`<div class="dots">${t.steps.map((_,i)=>`<i class="${i<=k?"on":""}"></i>`).join("")}</div><div class="k">${k+1} / ${t.steps.length}${s.mood?` · ${esc(s.mood)}`:""}</div><h2>${esc(s.t)}</h2>${s.s?`<p class="es">${esc(s.s)}</p>`:""}<p class="n">${esc(s.n||"")}</p>${s.verse?`<p class="v">${esc(s.verse)}</p><p class="r">${esc(s.ref||"")}</p>`:s.ref?`<p class="r">${esc(s.ref)}</p>`:""}${s.r&&O.passage?`<button class="elink" data-pas="1">본문 앞뒤 더 보기 ›</button><div class="epas" hidden></div>`:""}${s.r?landBtn(s.r[0],s.r[1]):""}<div class="row"><button data-follow="${Math.max(0,k-1)}"${k?"":" disabled"}>‹ 이전 장면</button><button class="p" data-follow="${k+1}">${k===t.steps.length-1?"장면 목록":"다음 장면 ›"}</button></div>`,{card:true}); }

function onClick(e){ const t=e.target.closest("button"); if(!t||!root.contains(t)) return;
  if(t.dataset.grp!=null){ push(()=>home(true)); group(+t.dataset.grp); return; }
  if(t.dataset.tour){ const id=t.dataset.tour, f=+t.dataset.from||0; push(LASTLIST&&stack.length?LASTLIST:()=>home(true)); tour(id,f); return; }
  if(t.dataset.follow!=null){ const k=+t.dataset.follow; if(step<0) push(()=>tour(cur.id)); follow(k); return; }
  if(t.classList.contains("epback")){ const f=stack.pop(); if(f) f(); else home(); return; }
  if(t.classList.contains("efold")){ fold(!$(".epan").classList.contains("fold")); return; }
  if(t.classList.contains("eunfold")){ fold(false); return; }
  if(t.dataset.etab){ TAB=t.dataset.etab; home(true); return; }
  if(t.dataset.era!=null){ push(()=>home(true)); era(+t.dataset.era); return; }
  if(t.dataset.war!=null){ push(()=>home(true)); war(+t.dataset.war); return; }
  if(t.dataset.route!=null){ if(!t.classList.contains("ebig")) push(stack.length&&LASTLIST?LASTLIST:()=>home(true)); route(+t.dataset.route); return; }
  if(t.dataset.place!=null){ place(+t.dataset.place); return; }
  if(t.dataset.pas){ const box=$(".epas"); if(!box) return; if(!box.hidden){ box.hidden=true; t.textContent="본문 앞뒤 더 보기 ›"; return; } const s=cur&&cur.steps[step]; const P=s&&O.passage(s.r); if(!P) return; box.innerHTML=P.L.map(([v,x])=>`<span class="${v===s.r[2]?"on":""}"><sup>${v}</sup>${esc(x)}</span> `).join("")+`<br><small style="color:#cfc3b1;font-family:'Noto Sans KR'">${esc(P.lab)}${P.tr?` · ${esc(P.tr)}`:""}</small>`; box.hidden=false; t.textContent="본문 접기"; return; }
  if(t.classList.contains("eearth")){ toEarth(); return; }
  if(t.dataset.land){ O.landShow&&O.landShow(t.dataset.land); return; }
  if(t.classList.contains("ebchip")){ const box=$(".ebsel"); if(box) bSel(box.hidden); return; }
  if(t.dataset.bn!==undefined){ const n=t.dataset.bn; BHIDE.has(n)?BHIDE.delete(n):BHIDE.add(n); bSave(); bDraw(); bSel(); return; }
  if(t.dataset.ball){ const names=[...new Set(BITEMS.map(it=>it.n))]; if(names.some(n=>BHIDE.has(n))) names.forEach(n=>BHIDE.delete(n)); else names.forEach(n=>BHIDE.add(n)); bSave(); bDraw(); bSel(); return; }
  if(t.classList.contains("ebord")){ BON=!BON; try{ localStorage.setItem("cbsr_bord",BON?"1":"0"); }catch(e){} BDRAWN=null; bDraw(); return; }
  if(t.classList.contains("ex")){ close(); return; }
  if(t.classList.contains("ego")){ enter(); return; } }
/* 11-22: 맨 아래 깔리는 6배율 사진을 성경 땅 전체(이탈리아~메소보다미아, 75장)만큼 — 작은 배율부터 줄 세워 들어갈 때 미리 받아 둠 */
function preBase(){ [[3,4,5,2,3],[4,8,10,5,6],[5,16,20,11,13],[6,32,41,23,27]].forEach(([z,x0,x1,y0,y1])=>{ for(let x=x0;x<=x1;x++) for(let y=y0;y<=y1;y++){ tGet(`https://ibasemaps-api.arcgis.com/arcgis/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}?token=${O.esriKey}`,false); if(z===5) tGet(`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`,false); } }); }
let LOADED=false, ENTW=false;
function enter(){ spinOn=false; if(!LOADED){ ENTW=true; $(".eintro").classList.add("off"); return; } /* 지도가 준비되기 전에 눌렀으면 준비되는 대로 들어감 */ ENTW=false; $(".eintro").classList.add("off"); setTimeout(perfWatch,1500); if(O.startTour) { push(()=>home(true)); tour(O.startTour,O.startFrom||0); } else if(O.startRoute!=null){ push(()=>home(true)); route(O.startRoute); } else home(); }
function toEarth(){ clearPins(); noWalker(); fxClear(); tplSet(""); setLine("eroute",null); setLine("efull",null); fold(true); CAMK++; M.flyTo({center:[38,24],zoom:1.3,pitch:0,bearing:0,duration:RM()?0:5500,essential:true}); }
function key(e){ if(!root) return; const tg=e.target; if(tg&&/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName)) return;
  /* Esc는 앱이 처리(뒤로 가기와 같은 길) */ if(cur&&step>=0&&e.key==="ArrowRight") follow(step+1); else if(cur&&step>0&&e.key==="ArrowLeft") follow(step-1); }

let EOVY=0;
function open(opts){ if(root) close(true); LOADED=ENTW=false; GEN++; O=opts||{}; stack=[]; cur=null; step=-1;
  if(!document.getElementById("eovcss")){ const s=document.createElement("style"); s.id="eovcss"; s.textContent=CSS; document.head.appendChild(s); }
  root=document.createElement("div"); root.id="eov"; root.setAttribute("role","dialog"); root.setAttribute("aria-label","성경 지구 지도");
  root.innerHTML=`<div class="estars"></div><div class="emap"></div>
   <div class="etop"><button class="eg ex" aria-label="닫기">✕</button><span class="ettl">${esc(O.kicker||"")}</span><button class="eg eunfold" aria-label="목록 펼치기">☰ 목록</button><button class="eg ebord" aria-pressed="false" aria-label="나라 경계 켜고 끄기">나라</button><button class="eg eearth" aria-label="지구로">◐ 지구</button></div><button class="ebchip" hidden aria-label="나라 고르기"></button><div class="ebsel" hidden></div><div class="ewait" role="status" hidden>지도를 받는 중입니다</div>
   <div class="eintro${O.skipIntro?" off":""}"><small>이야기통독 · 성경의 땅</small><h1>${esc(O.heading||"성경의 땅으로")}</h1><p>${esc(O.sub||"")}</p><button class="ego">들어가기</button></div>
   <aside class="epan eg"><div class="ephd"><button class="epback" aria-label="뒤로" hidden>‹</button><b></b><button class="efold" aria-label="칸 접기">⌄</button></div><div class="epb"></div></aside>`;
  document.body.appendChild(root); EOVY=scrollY; document.documentElement.classList.add("eovopen"); /* 12-06 목사님 영상: 지구 화면에서 밀면 뒤 페이지가 움직여 주소창이 들락거리며 화면이 위아래로 튐 → 뒤 페이지 고정 */ root.addEventListener("click",onClick); addEventListener("keydown",key);
  try{ tProto(); preBase(); /* 12-27: 바탕 조각은 [들어가기]를 기다리지 않고 여는 순간부터 받음 */
    M=new maplibregl.Map({container:root.querySelector(".emap"),center:O.center||[38,24],zoom:O.skipIntro?4:1.3,pitch:0,maxPitch:75,attributionControl:{compact:true},pixelRatio:PR0(),maxTileCacheSize:800,fadeDuration:280,cancelPendingTileRequestsWhileZooming:false,style:style(O.esriKey)});
  }catch(e){ const fail=O&&O.onFail; close(true); if(fail) fail(e); return false; } /* 11-27 GPT 감사 17번: close가 O를 비운 뒤 읽던 것 */
  M.addControl(new maplibregl.NavigationControl({visualizePitch:true}),"bottom-left"); /* 오른쪽은 칸이 가림 */
  M.on("zoomend",terr); addEventListener("online",tAgain); M.on("moveend",declutter); addEventListener("resize",reFit);
  /* 12-27: "load"는 첫 화면의 조각이 마지막 한 장까지 다 와야 나는 신호라, 한 장만 늦어도 시작이 통째로 늦어졌음 → 길 그릴 준비는 틀이 서면 바로 하고, 시작은 늦어도 2.5초 안에 */
  { const g=GEN; let went=false; const begin=()=>{ if(went||g!==GEN||!M||!M.getSource("eroutd")) return; went=true; LOADED=true; if(O.skipIntro||ENTW) enter(); else { spinOn=true; M.on("moveend",()=>{ if(spinOn) spin(); }); spin(); } }; M.on("load",begin); M.once("style.load",()=>setTimeout(begin,2500)); }
  M.once("style.load",()=>{ scPatch(); M.addSource("efull",{type:"geojson",data:{type:"FeatureCollection",features:[]}}); M.addSource("eroute",{type:"geojson",data:{type:"FeatureCollection",features:[]}});
    M.addLayer({id:"efull",type:"line",source:"efull",paint:{"line-color":"#fff2d6","line-width":2,"line-opacity":.35,"line-dasharray":[2,2]},layout:{"line-cap":"round","line-join":"round"}});
    M.addLayer({id:"eroute-glow",type:"line",source:"eroute",paint:{"line-color":"#ffd08a","line-width":12,"line-blur":10,"line-opacity":.55},layout:{"line-cap":"round","line-join":"round"}});
    M.addLayer({id:"eroute",type:"line",source:"eroute",paint:{"line-color":"#fff2d6","line-width":3},layout:{"line-cap":"round","line-join":"round"}});
    M.addSource("eroutd",{type:"geojson",data:{type:"FeatureCollection",features:[]}}); M.addLayer({id:"eroutd",type:"line",source:"eroutd",filter:["==",["get","k"],"est"],paint:{"line-color":"#fff2d6","line-width":3,"line-dasharray":[2,1.6]},layout:{"line-join":"round"}});
    M.addLayer({id:"erouta",type:"line",source:"eroutd",filter:["==",["get","k"],"army"],paint:{"line-color":"#c4473a","line-width":4},layout:{"line-cap":"round","line-join":"round"}}); M.addLayer({id:"eroutc",type:"line",source:"eroutd",filter:["==",["get","k"],"captive"],paint:{"line-color":"#d8d2c4","line-width":3.5,"line-dasharray":[0.2,2.2]},layout:{"line-cap":"round","line-join":"round"}});
  });
  ["mousedown","touchstart","wheel"].forEach(ev=>M.on(ev,()=>{ if(spinOn&&$(".eintro").classList.contains("off")) spinOn=false; }));
  M.on("error",e=>{ if(O.onTileError) O.onTileError(e); });
  return true; }
function close(silent){ if(document.documentElement.classList.contains("eovopen")){ document.documentElement.classList.remove("eovopen"); scrollTo(0,EOVY||0); } removeEventListener("keydown",key); removeEventListener("resize",reFit); removeEventListener("online",tAgain); GEN++; CAMK++; tDrop(); try{ fxClear(); TPLM=null; clearPins(); noWalker(); bClear(); M&&M.remove(); }catch(e){} M=null; BCV=null; BERA=null; BDRAWN=null; BLAB=[]; /* 11-27 GPT 감사 15번: 경계를 켠 채 닫고 같은 시대를 다시 열면 경계가 빠지던 것 */ if(root){ root.remove(); root=null; } spinOn=false; TER=false; const f=O&&O.onClose; O=null; if(!silent&&f) f(); }
window.CBSR_EARTH={open,close,isOpen:()=>!!root,_map:()=>M};
})();
