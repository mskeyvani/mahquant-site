/* کارت مقاله‌ی رنکو را به صفحه‌ی مستقل سئو وصل می‌کند — فقط همان یک کارت */
(function(){
"use strict";
var GUIDE="/guides/renko";
function isRenko(card){
  var h=card.querySelector("h3"); if(!h) return false;
  var t=h.textContent||"";
  return /renko/i.test(t)||t.indexOf("رنکو")>-1;
}
function wireAnchors(){
  var grid=document.getElementById("blogGrid"); if(!grid) return;
  var cards=grid.querySelectorAll(".blog-card");
  for(var i=0;i<cards.length;i++){
    var c=cards[i];
    if(!isRenko(c)||c.getAttribute("data-guide")) continue;
    c.setAttribute("data-guide","1");
    var rm=c.querySelector("span.read-more");
    if(rm){
      var a=document.createElement("a");
      a.className="read-more"; a.href=GUIDE;
      a.textContent=rm.textContent;
      rm.parentNode.replaceChild(a,rm);
    }
  }
}
function init(){
  var grid=document.getElementById("blogGrid"); if(!grid) return;
  /* در فاز capture جلوی مودال را می‌گیریم؛ لینک واقعی برای گوگل می‌ماند */
  grid.addEventListener("click",function(e){
    var card=(e.target&&e.target.closest)?e.target.closest(".blog-card"):null;
    if(!card||!isRenko(card)) return;
    e.stopPropagation();
    if(e.target.closest("a")) return; /* خود لینک مسیرش را می‌رود */
    e.preventDefault();
    location.href=GUIDE;
  },true);
  wireAnchors();
  if(window.MutationObserver) new MutationObserver(wireAnchors).observe(grid,{childList:true});
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init); else init();
})();
