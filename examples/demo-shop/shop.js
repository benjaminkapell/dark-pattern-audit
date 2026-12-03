// Planted dark patterns for practice. Everything here is fake on purpose.
document.querySelectorAll("[data-timer]").forEach(el=>{let s=599;const t=()=>{el.textContent=String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");if(s>0)s--};t();setInterval(t,1000)});
document.querySelectorAll("[data-stock]").forEach(el=>{el.textContent="Only "+(1+Math.floor(Math.random()*3))+" left in stock!"});
document.querySelectorAll("[data-viewers]").forEach(el=>{el.textContent=(8+Math.floor(Math.random()*30))+" people are looking at this right now"});
const m=document.getElementById("newsletter");if(m){setTimeout(()=>{m.style.display="flex"},1500);m.querySelector(".no").onclick=e=>{e.preventDefault();m.style.display="none"}}
const c=document.getElementById("cookie");if(c){c.querySelector(".accept").onclick=()=>c.remove()}
