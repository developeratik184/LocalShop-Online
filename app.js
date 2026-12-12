let language = "bn";
const toastEl = document.getElementById("toast");
function toast(message){toastEl.textContent=message;toastEl.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>toastEl.classList.remove("show"),2300)}
function setLanguage(lang){language=lang;document.documentElement.lang=lang;document.querySelectorAll("[data-bn][data-en]").forEach(el=>{el.innerHTML=el.dataset[lang]});const input=document.getElementById("search");input.placeholder=input.dataset["placeholder"+(lang==="bn"?"Bn":"En")];document.getElementById("lang").textContent=lang==="bn"?"EN":"বাংলা"}
document.getElementById("lang").addEventListener("click",()=>setLanguage(language==="bn"?"en":"bn"));
let activeCategory="all";
function filterShops(){const query=document.getElementById("search").value.trim().toLowerCase();let visible=0;document.querySelectorAll(".shop-card").forEach(card=>{const categoryMatch=activeCategory==="all"||card.dataset.cat===activeCategory;const queryMatch=!query||card.dataset.search.toLowerCase().includes(query)||card.innerText.toLowerCase().includes(query);card.hidden=!(categoryMatch&&queryMatch);if(!card.hidden)visible++});document.getElementById("empty").hidden=visible>0}
document.querySelectorAll(".cat").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".cat").forEach(x=>x.classList.remove("selected"));btn.classList.add("selected");activeCategory=btn.dataset.cat;filterShops()}));
document.getElementById("searchBtn").addEventListener("click",filterShops);
document.getElementById("search").addEventListener("keydown",e=>{if(e.key==="Enter")filterShops()});
document.getElementById("location").addEventListener("click",()=>toast(language==="bn"?"লোকেশন সুবিধা পরের ধাপে যুক্ত হবে।":"Location selection will be added in the next step."));
["login","seller","cart","orders","profile"].forEach(id=>document.getElementById(id).addEventListener("click",()=>toast(language==="bn"?"এই সুবিধাটি পরের ধাপে তৈরি করা হবে।":"This feature will be built in the next step.")));
