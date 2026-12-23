/* Saudi Business Center seal in the home footer. seal.js (their script) puts the seal in an iframe of about 119x44 while it is closed.
   The seal's own page draws a soft drop shadow around its pill, and the small iframe cuts that shadow off into a grey box on the cream footer.
   While the seal is closed, the iframe gets the class sbc-pill, which clips it to the pill itself (the pill sits in the frame's top-right corner,
   about 3px clear of the left and bottom edges), so only the pill shows. When the seal opens its details card the frame grows, and the clip comes off. */
(()=>{
 const box=document.querySelector(".sbc-verify-seal");if(!box||!window.MutationObserver)return;
 const fit=f=>f.classList.toggle("sbc-pill",(parseFloat(f.style.height)||f.offsetHeight||44)<=60);
 const watch=f=>{if(f.dataset.rxPill)return;f.dataset.rxPill="1";fit(f);new MutationObserver(()=>fit(f)).observe(f,{attributes:true,attributeFilter:["style"]})};
 const scan=()=>box.querySelectorAll("iframe").forEach(watch);
 scan();new MutationObserver(scan).observe(box,{childList:true});
})();
