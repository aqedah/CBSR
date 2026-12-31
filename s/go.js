(function(){var u=navigator.userAgent,a=document.getElementById("go").href;
if(/facebookexternalhit|-scrap|bot\b|crawler|spider/i.test(u))return;
if(!/KAKAOTALK/i.test(u)){location.replace(a);return;}
var left=false;document.addEventListener("visibilitychange",function(){if(document.hidden)left=true;});addEventListener("pagehide",function(){left=true;});
setTimeout(function(){if(!left&&!document.hidden)location.replace(a);},2000);
location.href="kakaotalk://web/openExternal?url="+encodeURIComponent(a);})();
