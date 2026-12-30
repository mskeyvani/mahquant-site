/* کارت‌های راهنما → صفحه‌های مستقل سئو (تطبیق با شناسه‌ی مقاله، نه عنوان) */
(function(){
"use strict";
var IDMAP=[
 ["smc","smc"],
 ["orb","orb"],
 ["renko","renko"],
 ["portfolio","portfolio-risk"],
 ["trailing","trailing-stop"],
 ["dca","dca"],
 ["position","position-management"]
];
var MAP=[
 [/renko|رنکو/i,"renko"],
 [/smc|پول هوشمند|smart money/i,"smc"],
 [/orb|افتتاحیه|opening/i,"orb"],
 [/portfolio|پورتفوی/i,"portfolio-risk"],
 [/trailing|تریلینگ/i,"trailing-stop"],
 [/dca/i,"dca"],
 [/position|مدیریت پوزیشن/i,"position-management"]
];
function slugFor(card){
  var idx=parseInt(card.getAttribute("data-idx"),10);
  var a=(window.ARTICLES && !isNaN(idx))?window.ARTICLES[idx]:null;
  if(a && a.id){
    var id=String(a.id).toLowerCase();
    for(var i=0;i<IDMAP.length;i++) if(id.indexOf(IDMAP[i][0])>-1) return IDMAP[i][1];
  }
  var h=card.querySelector("h3"); if(!h) return null;
  var t=h.textContent||"";
  for(var j=0;j<MAP.length;j++) if(MAP[j][0].test(t)) return MAP[j][1];
  return null;
}
function wire(){
  var grid=document.getElementById("blogGrid"); if(!grid) return;
  var cards=grid.querySelectorAll(".blog-card");
  for(var i=0;i<cards.length;i++){
    var c=cards[i], s=slugFor(c);
    if(!s||c.getAttribute("data-guide")) continue;
    c.setAttribute("data-guide",s);
    var rm=c.querySelector("span.read-more");
    if(rm){
      var a=document.createElement("a");
      a.className="read-more"; a.href="/guides/"+s+".html"; a.textContent=rm.textContent;
      rm.parentNode.replaceChild(a,rm);
    }
  }
}
function init(){
  var grid=document.getElementById("blogGrid"); if(!grid) return;
  grid.addEventListener("click",function(e){
    var card=(e.target&&e.target.closest)?e.target.closest(".blog-card"):null;
    if(!card) return;
    var s=card.getAttribute("data-guide")||slugFor(card);
    if(!s) return;
    e.stopPropagation();
    if(e.target.closest("a")) return;
    e.preventDefault();
    location.href="/guides/"+s+".html";
  },true);
  wire();
  if(window.MutationObserver) new MutationObserver(wire).observe(grid,{childList:true});
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init); else init();
})();
