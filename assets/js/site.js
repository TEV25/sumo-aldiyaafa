(()=>{"use strict";
const DATA=window.SUMO_CATALOG||{};
const PHONE="966548278574";
const ICONS={"food":"<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 12h16a8 8 0 0 1-16 0Z\"/><path d=\"M7 8c1-2 3-2 4 0m2 0c1-2 3-2 4 0M12 3v2\"/></svg>","phone":"<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M7 3H4a1 1 0 0 0-1 1 17 17 0 0 0 17 17 1 1 0 0 0 1-1v-3l-5-2-2 3a13 13 0 0 1-6-6l3-2z\"/></svg>","whatsapp":"<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L3 20l.9-4.8a8.4 8.4 0 1 1 16.6-3.5Z\"/><path d=\"M8.2 7.7c-.2-.5-.5-.5-.8-.5h-.6c-.2 0-.6.1-.9.5s-1.1 1.1-1.1 2.7 1.1 3.1 1.3 3.3c.2.2 2.1 3.3 5.2 4.5 2.6 1 3.1.8 3.7.8.6-.1 1.9-.8 2.2-1.6.3-.8.3-1.4.2-1.6-.1-.1-.3-.2-.7-.4l-2.1-1c-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.4-.2-1.5-.6-2.8-1.8-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6z\"/></svg>","menu":"<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 6h18M3 12h18M3 18h18\"/></svg>","sun":"<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"/></svg>","moon":"<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z\"/></svg>","arrow":"<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M19 12H5m7 7-7-7 7-7\"/></svg>"};
const imagePath=name=>name?"assets/catalog/"+encodeURIComponent(name):"";
const normalize=value=>(value||"").toString().toLowerCase().replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[ًٌٍَُِّْـ]/g,"").replace(/\s+/g," ").trim();
const currentFile=(location.pathname.split("/").pop()||"index.html").toLowerCase();
const pageKey={"index.html":"home","sakhanat.html":"sakhanat","sohon.html":"sohon","beverages.html":"beverages","events.html":"events","packages.html":"packages","gallery.html":"gallery","about.html":"about","contact.html":"contact"}[currentFile];
document.querySelectorAll("[data-page]").forEach(link=>{if(link.dataset.page===pageKey){link.classList.add("active");link.setAttribute("aria-current","page");}});
document.querySelectorAll("[data-year]").forEach(node=>{const year=new Date().getFullYear();node.textContent=Number.isFinite(year)&&year>2020?String(year):"2027";});
const nav=document.getElementById("mainNav"),menuButton=document.querySelector("[data-menu-toggle]");
const closeMenu=()=>{nav?.classList.remove("is-open");menuButton?.setAttribute("aria-expanded","false");};
menuButton?.addEventListener("click",()=>{const open=nav.classList.toggle("is-open");menuButton.setAttribute("aria-expanded",String(open));});
nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",closeMenu));
document.addEventListener("click",event=>{if(nav&&menuButton&&!nav.contains(event.target)&&!menuButton.contains(event.target))closeMenu();});
const themeButton=document.querySelector("[data-theme-toggle]");
const getSavedTheme=()=>{try{return localStorage.getItem("sumo-theme");}catch{return null;}};
const setTheme=mode=>{const light=mode==="light";document.body.classList.toggle("light-theme",light);try{localStorage.setItem("sumo-theme",light?"light":"dark");}catch{}if(themeButton){themeButton.innerHTML=light?ICONS.moon:ICONS.sun;themeButton.setAttribute("aria-label",light?"التبديل إلى المظهر الداكن":"التبديل إلى المظهر الفاتح");}};
setTheme(getSavedTheme()==="light"?"light":"dark");
themeButton?.addEventListener("click",()=>setTheme(document.body.classList.contains("light-theme")?"dark":"light"));
const openWhatsApp=message=>window.open("https://wa.me/"+PHONE+"?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");
const lists={sakhanat:DATA.sakhanatProducts||[],sohon:DATA.sohonProducts||[],events:DATA.eventsProducts||[]};
const findProduct=(type,id)=>(lists[type]||[]).find(item=>String(item.id)===String(id));
function closeModal(){const modal=document.getElementById("imageModal");if(!modal)return;modal.classList.remove("is-open");modal.setAttribute("aria-hidden","true");const img=modal.querySelector(".modal-image");if(img){img.removeAttribute("src");img.hidden=true;}}
function showModal(src,name){const modal=document.getElementById("imageModal");if(!modal||!src)return;const img=modal.querySelector(".modal-image");if(!img)return;img.src=src;img.alt=name||"";img.hidden=false;modal.querySelector("[data-modal-caption]").textContent=name||"";modal.classList.add("is-open");modal.setAttribute("aria-hidden","false");modal.querySelector("[data-modal-close]")?.focus();}
document.querySelector("[data-modal-close]")?.addEventListener("click",closeModal);
document.getElementById("imageModal")?.addEventListener("click",event=>{if(event.target.id==="imageModal")closeModal();});
document.addEventListener("keydown",event=>{if(event.key==="Escape"){closeMenu();closeModal();}});
document.querySelectorAll("[data-open-product]").forEach(button=>button.addEventListener("click",()=>{const [type,id]=button.dataset.openProduct.split(":");const product=findProduct(type,id);const filename=product?.mainImage||(product?.images||[])[0];if(filename)showModal(imagePath(filename),product.name);}));
document.querySelectorAll("[data-ask-product]").forEach(button=>button.addEventListener("click",()=>{const [type,id]=button.dataset.askProduct.split(":");const product=findProduct(type,id);if(product)openWhatsApp("السلام عليكم، أرغب بالاستفسار عن "+product.name+".");}));
document.querySelectorAll("[data-package]").forEach(button=>button.addEventListener("click",()=>openWhatsApp("السلام عليكم، أرغب بالاستفسار عن "+button.dataset.package+" ومحتوياتها.")));
document.querySelectorAll("[data-ask-drink]").forEach(button=>button.addEventListener("click",()=>{const product=(DATA.beveragesProducts||[]).find(item=>String(item.id)===button.dataset.askDrink);if(product)openWhatsApp("السلام عليكم، أرغب بالاستفسار عن "+product.name+".");}));
function countText(count,unit){if(unit==="بند")return count+" "+(count===1?"بند":"بنداً");return count+" "+(count===1?"صنف":"صنفاً");}
document.querySelectorAll("[data-catalog]").forEach(section=>{
 const cards=[...section.querySelectorAll("[data-product-card]")],filters=[...section.querySelectorAll("[data-filter]")],search=section.querySelector("[data-catalog-search]"),counter=section.querySelector("[data-result-count]"),empty=section.querySelector("[data-empty-results]");
 if(section.dataset.unit==="بند")section.querySelectorAll("[data-ask-product]").forEach(button=>button.textContent="استفسر عن البند ←");
 let group="all",query="";
 const paint=()=>{let count=0;cards.forEach(card=>{const visible=(group==="all"||card.dataset.group===group)&&(!query||normalize(card.dataset.search).includes(normalize(query)));card.hidden=!visible;if(visible)count++;});if(counter)counter.textContent=countText(count,section.dataset.unit||"صنف");if(empty)empty.hidden=count>0;};
 filters.forEach(button=>button.addEventListener("click",()=>{group=button.dataset.filter||"all";filters.forEach(item=>item.classList.toggle("active",item===button));paint();}));
 search?.addEventListener("input",()=>{query=search.value;paint();});paint();
});
const drinks=document.querySelector("[data-beverages]");
if(drinks){
 const cards=[...drinks.querySelectorAll("[data-beverage-card]")],filters=[...drinks.querySelectorAll("[data-beverage-filter]")],search=drinks.querySelector("[data-beverage-search]"),counter=drinks.querySelector("[data-beverage-count]"),empty=drinks.querySelector("[data-beverage-empty]");
 const beverageTotals={all:cards.length,hot:cards.filter(card=>card.dataset.category==="hot").length,cold:cards.filter(card=>card.dataset.category==="cold").length};
 document.querySelectorAll("[data-beverage-total]").forEach(node=>{node.textContent=beverageTotals[node.dataset.beverageTotal]??0;});
 drinks.querySelectorAll("[data-beverage-filter-count]").forEach(node=>{node.textContent=beverageTotals[node.dataset.beverageFilterCount]??0;});
 let group="all",query="";
 const paint=()=>{let count=0;cards.forEach(card=>{const visible=(group==="all"||card.dataset.category===group)&&(!query||normalize(card.dataset.search).includes(normalize(query)));card.hidden=!visible;if(visible)count++;});if(counter)counter.textContent=count+" مشروباً";if(empty)empty.hidden=count>0;};
 filters.forEach(button=>button.addEventListener("click",()=>{group=button.dataset.beverageFilter;filters.forEach(item=>item.classList.toggle("active",item===button));paint();}));
 search?.addEventListener("input",()=>{query=search.value;paint();});paint();
}
const gallery=document.querySelector("[data-gallery]");
if(gallery){
 const cards=[...gallery.querySelectorAll("[data-gallery-image]")],filters=[...gallery.querySelectorAll("[data-gallery-filter]")],search=gallery.querySelector("[data-gallery-search]"),counter=gallery.querySelector("[data-gallery-count]"),empty=gallery.querySelector("[data-gallery-empty]");
 let group="all",query="";
 const paint=()=>{let count=0;cards.forEach(card=>{const visible=(group==="all"||card.dataset.galleryGroup===group)&&(!query||normalize(card.dataset.galleryName).includes(normalize(query)));card.hidden=!visible;if(visible)count++;});if(counter)counter.textContent=count+" صورة";if(empty)empty.hidden=count>0;};
 filters.forEach(button=>button.addEventListener("click",()=>{group=button.dataset.galleryFilter;filters.forEach(item=>item.classList.toggle("active",item===button));paint();}));
 search?.addEventListener("input",()=>{query=search.value;paint();});
 cards.forEach(button=>button.addEventListener("click",()=>showModal(button.dataset.galleryImage,button.dataset.galleryName)));
 paint();
}
const form=document.getElementById("requestForm");
if(form){
 const params=new URLSearchParams(location.search),requested=params.get("service"),select=form.elements.namedItem("service");
 if(requested&&select){const option=[...select.options].find(item=>item.value===requested||item.text===requested);if(option)select.value=option.value;}
 form.addEventListener("submit",event=>{
  event.preventDefault();
  if(!form.reportValidity())return;
  const values=new FormData(form);
  const value=key=>String(values.get(key)||"").trim();
  const name=value("name"),occasion=value("occasion"),date=value("date"),service=value("service"),details=value("details");
  const message=[
   "السلام عليكم، أرغب بطلب خدمة من سمو الضيافة.",
   "الاسم: "+(name||"غير محدد"),
   "نوع المناسبة: "+(occasion||"غير محدد"),
   "التاريخ المتوقع: "+(date||"غير محدد"),
   "الخدمة المطلوبة: "+(service||"غير محدد"),
   ...(details?["تفاصيل إضافية: "+details]:[])
  ].join("\n");
  openWhatsApp(message);
 });
}
})();