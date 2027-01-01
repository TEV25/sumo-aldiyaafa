(() => {
const nav=document.getElementById("siteNav"),toggle=document.querySelector(".menu-toggle");
if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));document.addEventListener("click",e=>{if(!nav.contains(e.target)&&!toggle.contains(e.target)){nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}});}
const file=(location.pathname.split("/").pop()||"index.html").toLowerCase(),map={"index.html":"home","services.html":"services","hospitality.html":"hospitality","events.html":"events","gallery.html":"gallery","about.html":"about","contact.html":"contact"};
document.querySelectorAll(".nav a[data-page]").forEach(a=>{if(a.dataset.page===(map[file]||"home"))a.setAttribute("aria-current","page");});
document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
const filters=document.querySelectorAll("[data-filter]");
filters.forEach(btn=>btn.addEventListener("click",()=>{filters.forEach(b=>b.classList.toggle("active",b===btn));const key=btn.dataset.filter;document.querySelectorAll("[data-category]").forEach(card=>{card.hidden=key!=="all"&&card.dataset.category!==key;});}));
const box=document.getElementById("lightbox"),big=document.getElementById("lightboxImage");
document.querySelectorAll("[data-lightbox]").forEach(item=>item.addEventListener("click",()=>{const img=item.querySelector("img");if(!img||!box)return;big.src=item.dataset.full||img.src;big.alt=img.alt;box.classList.add("open");box.setAttribute("aria-hidden","false");}));
const close=()=>{if(box){box.classList.remove("open");box.setAttribute("aria-hidden","true");big.removeAttribute("src");}};
document.querySelector(".lightbox-close")?.addEventListener("click",close);box?.addEventListener("click",e=>{if(e.target===box)close();});document.addEventListener("keydown",e=>{if(e.key==="Escape")close();});
const params=new URLSearchParams(location.search),service=params.get("service"),serviceField=document.querySelector("#service");
if(serviceField&&service){const option=[...serviceField.options].find(o=>o.value===service||o.text===service);if(option)serviceField.value=option.value;}
const form=document.getElementById("requestForm");
if(form){form.addEventListener("submit",e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form),parts=["مرحباً سمو الضيافة، أرغب في الاستفسار عن طلب خدمة.","الاسم: "+(d.get("name")||"غير محدد"),"رقم التواصل: "+(d.get("phone")||"غير محدد"),"نوع المناسبة: "+(d.get("event")||"غير محدد"),"التاريخ المتوقع: "+(d.get("date")||"غير محدد"),"المدينة: "+(d.get("city")||"غير محددة"),"الخدمة: "+(d.get("service")||"غير محددة"),"عدد الضيوف: "+(d.get("guests")||"غير محدد"),"تفاصيل إضافية: "+(d.get("details")||"لا توجد")];window.open("https://wa.me/966548278574?text="+encodeURIComponent(parts.join("\n")),"_blank","noopener");});}
})();