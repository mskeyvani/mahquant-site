/* دکمه‌ی «توضیحات کامل» کارت‌های محصول → صفحه‌ی مستقل (به‌جای مودال) */
(function(){
"use strict";
function init(){
  document.addEventListener("click",function(e){
    var btn=(e.target&&e.target.closest)?e.target.closest("button.card-details"):null;
    if(!btn) return;
    var pid=btn.getAttribute("data-pid");
    if(!pid) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    location.href="/products/?id="+encodeURIComponent(pid);
  },true);
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init); else init();
})();
