(function(){var D=document,H=D.documentElement,u=navigator.userAgent,g=D.getElementById("go"),a=g.href;
try{var t=localStorage.getItem("v2:cbsr-theme");if(t==="light"||t==="dark")H.setAttribute("data-theme",t);}catch(e){}
if(/facebookexternalhit|-scrap|bot\b|crawler|spider/i.test(u))return;
if(!/KAKAOTALK/i.test(u)){location.replace(a);return;}
var left=false;
D.addEventListener("visibilitychange",function(){if(D.hidden)left=true;else if(left)H.className="";});
addEventListener("pagehide",function(){left=true;});
function open(){left=false;H.className="wait";setTimeout(function(){if(!left&&!D.hidden)location.replace(a);},2000);location.href="kakaotalk://web/openExternal?url="+encodeURIComponent(a);}
g.onclick=function(e){e.preventDefault();open();};
open();})();
