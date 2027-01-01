(() => {
const DATA = window.SUMO_CATALOG || {};
const WA = "966548278574";
const imgUrl = name => name ? "assets/catalog/" + encodeURIComponent(name) : "";
const normalize = s => (s || "").toString().toLowerCase().replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[ًٌٍَُِّْـ]/g,"").trim();
const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
const pageKeys = {"index.html":"home","sakhanat.html":"sakhanat","sohon.html":"sohon","packages.html":"packages","events.html":"events","beverages.html":"beverages","gallery.html":"gallery","about.html":"about","contact.html":"contact"};
document.querySelectorAll("[data-page]").forEach(a => { if(a.dataset.page === pageKeys[page]) a.classList.add("active"); });
document.querySelectorAll("[data-year]").forEach(x => x.textContent = new Date().getFullYear());
const nav = document.querySelector(".primary-nav"), toggle = document.querySelector(".menu-toggle");
toggle?.addEventListener("click", () => { const open = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", String(open)); });
nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); toggle?.setAttribute("aria-expanded","false"); }));
document.addEventListener("click", e => { if(nav && !nav.contains(e.target) && toggle && !toggle.contains(e.target)){nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");} });
const themeBtn = document.querySelector("[data-theme-toggle]");
if(localStorage.getItem("sumo-theme") === "light") document.body.classList.add("light-theme");
themeBtn?.addEventListener("click", () => { document.body.classList.toggle("light-theme"); localStorage.setItem("sumo-theme",document.body.classList.contains("light-theme")?"light":"dark"); themeBtn.textContent=document.body.classList.contains("light-theme")?"☾":"☼"; });
const askWhatsApp = message => window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(message),"_blank","noopener");
const openProduct = p => askWhatsApp("السلام عليكم، أرغب بالاستفسار عن: "+p.name+" ("+(p.category||"")+"). هل يمكن تزويدي بالتفاصيل والتوفر؟");
const allFood = [...(DATA.sakhanatProducts||[]),...(DATA.sohonProducts||[]),...(DATA.eventsProducts||[])];
let activeFilter = "all", searchTerm = "";
function renderCatalog(){
 const root=document.querySelector("[data-catalog]");if(!root)return;
 const type=root.dataset.catalog,host=document.getElementById("productGrid");
 const items=type==="sakhanat"?DATA.sakhanatProducts:type==="sohon"?DATA.sohonProducts:DATA.eventsProducts;
 if(!host||!items)return;
 const tabs=document.getElementById("filterTabs"),search=document.getElementById("catalogSearch");
 const groups=[...new Set(items.map(p=>p.subGroup).filter(Boolean))];
 const filters=[{id:"all",label:"الكل",count:items.length},...groups.map(g=>({id:g,label:g,count:items.filter(p=>p.subGroup===g).length}))];
 tabs.innerHTML=filters.map(f=>'<button class="filter-tab '+(activeFilter===f.id?"active":"")+'" type="button" data-filter="'+f.id+'">'+f.label+'<span class="filter-count">'+f.count+'</span></button>').join("");
 tabs.querySelectorAll("button").forEach(btn=>btn.addEventListener("click",()=>{activeFilter=btn.dataset.filter;renderCatalog();if(search)search.focus();}));
 const filtered=items.filter(p=>(activeFilter==="all"||p.subGroup===activeFilter)&&(!normalize(searchTerm)||normalize(p.name+" "+p.subGroup+" "+p.description).includes(normalize(searchTerm))));
 document.getElementById("resultCount").textContent=filtered.length+" من "+items.length+" صنف";
 host.innerHTML=filtered.length?filtered.map((p,i)=>{
  const hasImage=!!p.mainImage;
  const picture=hasImage?'<img src="'+imgUrl(p.mainImage)+'" alt="'+p.name+'" loading="'+(i<6?"eager":"lazy")+'" decoding="async">':'<div class="no-photo"><span class="no-photo-symbol">✦</span><strong>'+p.name+'</strong><small>لا تتوفر صورة لهذا الصنف في مكتبة الصور الأصلية</small></div>';
  const multi=(p.images||[]).length>1?'<span class="gallery-count">▧ '+p.images.length+' صور</span>':"";
  return '<article class="product-card"><div class="product-media" '+(hasImage?'data-product="'+type+'-'+p.id+'"':"")+'>'+picture+'<span class="product-tag">'+(p.subGroup||p.category||"خدمة")+'</span>'+multi+'</div><div class="product-info"><small class="product-kicker">'+(p.category||"سمو الضيافة")+'</small><h3>'+p.name+'</h3><div class="product-description">'+(p.description||"للاستفسار عن التفاصيل والتوفر تواصلوا معنا مباشرة.")+'</div><div class="product-meta"><span>'+(p.subGroup||p.category||"خدمة")+'</span><span>'+(p.images.length>1?p.images.length+" صور":"")+'</span></div><div class="product-actions"><button class="btn" type="button" data-ask="'+type+'-'+p.id+'">استفسر عن الصنف ↗</button></div></div></article>';
 }).join(""):'<div class="empty-state"><strong>ما لقينا نتيجة مطابقة</strong>جرّب كلمة أخرى أو اختر تصنيفاً مختلفاً.</div>';
 host.querySelectorAll("[data-ask]").forEach(btn=>btn.addEventListener("click",()=>{const id=Number(btn.dataset.ask.split("-").pop());const p=items.find(x=>x.id===id);if(p)openProduct(p);}));
 host.querySelectorAll("[data-product]").forEach(media=>media.addEventListener("click",()=>{const id=Number(media.dataset.product.split("-").pop());const p=items.find(x=>x.id===id);if(p)showGallery(p);}));
}
document.getElementById("catalogSearch")?.addEventListener("input",e=>{searchTerm=e.target.value;renderCatalog();const i=document.getElementById("catalogSearch");if(i)i.focus();});
renderCatalog();
function drinkIcon(p){if(p.category==="العصيرات البارده")return "❄";if(/قهوة|كابتشينو|لاتيه|كوفي/.test(p.name))return "☕";if(/شاهي|شاي|يانسون|كركديه/.test(p.name))return "♨";if(/موهيتو|فواكه|رمان|جوافه|فراوله|أفوكادو/.test(p.name))return "◉";return "✦";}
function renderBeverages(){
 const root=document.getElementById("beverageCatalog");if(!root)return;
 const all=DATA.beveragesProducts||[],hot=all.filter(p=>p.category==="القهوة والمشروبات الساخنة"),cold=all.filter(p=>p.category==="العصيرات البارده");
 const input=document.getElementById("beverageSearch"),tabs=document.getElementById("beverageFilters");
 let active="all",q="";
 tabs.innerHTML=[{id:"all",label:"كل المشروبات",count:all.length},{id:"hot",label:"ساخنة",count:hot.length},{id:"cold",label:"باردة",count:cold.length}].map(f=>'<button class="filter-tab '+(f.id==="all"?"active":"")+'" data-filter="'+f.id+'" type="button">'+f.label+'<span class="filter-count">'+f.count+'</span></button>').join("");
 const paint=()=>{
  tabs.querySelectorAll("button").forEach(b=>b.classList.toggle("active",b.dataset.filter===active));
  const rows=all.filter(p=>(active==="all"||(active==="hot"&&p.category==="القهوة والمشروبات الساخنة")||(active==="cold"&&p.category==="العصيرات البارده"))&&(!normalize(q)||normalize(p.name+" "+p.description).includes(normalize(q))));
  document.getElementById("beverageCount").textContent=rows.length+" من "+all.length+" مشروباً";
  root.innerHTML=rows.length?rows.map(p=>'<article class="drink-card"><div class="drink-icon">'+drinkIcon(p)+'</div><div><h3>'+p.name+'</h3><p>'+(p.description||"يتم تنسيق النوع وطريقة التقديم مع فريق سمو الضيافة.")+'</p></div><div class="drink-type">'+p.category+'</div><button class="text-link" type="button" data-drink="'+p.id+'">استفسر عن المشروب ↗</button></article>').join(""):'<div class="empty-state"><strong>لا توجد نتائج</strong>جرّب كلمة بحث أخرى.</div>';
  root.querySelectorAll("[data-drink]").forEach(b=>b.addEventListener("click",()=>{const p=all.find(x=>x.id===Number(b.dataset.drink));if(p)openProduct(p);}));
 };
 tabs.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{active=b.dataset.filter;paint();}));
 input?.addEventListener("input",e=>{q=e.target.value;paint();});paint();
}
renderBeverages();
function showGallery(product){
 const box=document.getElementById("productModal");if(!box)return;
 const imgs=product.images?.length?product.images:[product.mainImage].filter(Boolean);
 const main=box.querySelector(".modal-main-image"),thumbs=box.querySelector(".modal-thumbs");
 box.querySelector(".modal-title").textContent=product.name;
 box.querySelector(".modal-description").textContent=product.description||product.subGroup||product.category||"";
 main.src=imgUrl(imgs[0]);main.alt=product.name;
 thumbs.innerHTML=imgs.length>1?imgs.map((f,i)=>'<button class="'+(i===0?"active":"")+'" type="button" data-image="'+encodeURIComponent(f)+'"><img src="'+imgUrl(f)+'" alt="'+product.name+'"></button>').join(""):"";
 thumbs.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{main.src=imgUrl(decodeURIComponent(b.dataset.image));thumbs.querySelectorAll("button").forEach(x=>x.classList.toggle("active",x===b));}));
 box.classList.add("open");box.setAttribute("aria-hidden","false");box.querySelector("[data-modal-ask]").onclick=()=>openProduct(product);
}
document.querySelector(".modal-close")?.addEventListener("click",()=>{const b=document.getElementById("productModal");b?.classList.remove("open");b?.setAttribute("aria-hidden","true");});
document.getElementById("productModal")?.addEventListener("click",e=>{if(e.target.id==="productModal"){e.currentTarget.classList.remove("open");e.currentTarget.setAttribute("aria-hidden","true");}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){document.getElementById("productModal")?.classList.remove("open");}});
function renderGallery(){
 const root=document.getElementById("fullGallery");if(!root)return;
 const list=allFood.filter(p=>p.mainImage).map(p=>({name:p.name,type:p.type,image:p.mainImage,product:p}));
 const categories=[{id:"all",label:"الكل",count:list.length},{id:"sakhanat",label:"السخانات",count:list.filter(x=>x.type==="sakhanat").length},{id:"sohon",label:"الصحون",count:list.filter(x=>x.type==="sohon").length},{id:"events",label:"التجهيزات",count:list.filter(x=>x.type==="events").length}];
 let active="all",q="";
 const filters=document.getElementById("galleryFilters"),search=document.getElementById("gallerySearch");
 const paint=()=>{
  filters.innerHTML=categories.map(c=>'<button class="filter-tab '+(active===c.id?"active":"")+'" type="button" data-filter="'+c.id+'">'+c.label+'<span class="filter-count">'+c.count+'</span></button>').join("");
  filters.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{active=b.dataset.filter;paint();}));
  const rows=list.filter(x=>(active==="all"||x.type===active)&&(!normalize(q)||normalize(x.name).includes(normalize(q))));
  root.innerHTML=rows.map(x=>'<button class="gallery-item" type="button" data-image="'+encodeURIComponent(x.image)+'"><span class="gallery-category">'+(x.type==="events"?"التجهيزات":x.type==="sohon"?"الصحون":"السخانات")+'</span><img src="'+imgUrl(x.image)+'" alt="'+x.name+'" loading="lazy"><span class="gallery-caption">'+x.name+'</span></button>').join("");
  root.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{const img=decodeURIComponent(b.dataset.image);showGallery({name:b.querySelector(".gallery-caption").textContent,images:[img]});}));
  document.getElementById("galleryCount").textContent=rows.length+" صورة";
 };
 search?.addEventListener("input",e=>{q=e.target.value;paint();});paint();
}
renderGallery();
function renderPackages(){
 const root=document.getElementById("packageCatalog");if(!root)return;
 const items=DATA.packages||[];
 root.innerHTML=items.map(p=>'<article class="package-card"><img class="package-image" src="'+imgUrl(p.image)+'" alt="'+p.title+'" loading="lazy"><div class="package-headline"><small>'+p.count+'</small><h3>'+p.title+'</h3></div><div class="package-content">'+p.sections.map(s=>'<section class="package-section"><h4>'+s.heading+'</h4><div class="tag-list">'+s.tags.map(t=>'<span>'+t+'</span>').join("")+'</div></section>').join("")+'</div><div class="package-footer"><button type="button" class="btn" data-package="'+p.title+'">استفسر عن الباقة ↗</button></div></article>').join("");
 root.querySelectorAll("[data-package]").forEach(b=>b.addEventListener("click",()=>askWhatsApp("السلام عليكم، أرغب بالاستفسار عن "+b.dataset.package+" وتفاصيلها حسب المناسبة.")));
}
renderPackages();
const form=document.getElementById("requestForm");
if(form){
 const params=new URLSearchParams(location.search),v=params.get("service"),select=form.querySelector('[name="service"]');
 if(v&&select){const option=[...select.options].find(o=>o.value===v||o.text===v);if(option)select.value=option.value;}
 form.addEventListener("submit",e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form),message=["السلام عليكم، أرغب في طلب خدمة من سمو الضيافة.","الاسم: "+d.get("name"),"رقم التواصل: "+(d.get("phone")||"غير محدد"),"نوع المناسبة: "+d.get("event"),"التاريخ: "+(d.get("date")||"غير محدد"),"الموقع: "+(d.get("city")||"غير محدد"),"عدد الضيوف: "+(d.get("guests")||"غير محدد"),"الخدمة: "+d.get("service"),"تفاصيل إضافية: "+(d.get("details")||"لا يوجد")].join("\n");askWhatsApp(message);});
}
})();