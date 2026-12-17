const DB_NAME="carspotter-db", STORE="cars";
let db, selectedPhoto=null, selectedUrl=null;
const $=id=>document.getElementById(id);
function openDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DB_NAME,1);req.onupgradeneeded=()=>req.result.createObjectStore(STORE,{keyPath:"id",autoIncrement:true});req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
function allCars(){return new Promise((resolve,reject)=>{const r=db.transaction(STORE).objectStore(STORE).getAll();r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
function addCar(car){return new Promise((resolve,reject)=>{const r=db.transaction(STORE,"readwrite").objectStore(STORE).add(car);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
function deleteCar(id){return new Promise((resolve,reject)=>{const r=db.transaction(STORE,"readwrite").objectStore(STORE).delete(id);r.onsuccess=resolve;r.onerror=()=>reject(r.error)})}
function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
async function render(){const cars=await allCars(),q=$("search").value.toLowerCase();const filtered=cars.filter(c=>(c.make+" "+c.model+" "+c.generation+" "+c.year).toLowerCase().includes(q));$("count").textContent=cars.length;$("makes").textContent=new Set(cars.map(c=>c.make.toLowerCase())).size;$("sightings").textContent=cars.length;$("garage").innerHTML=filtered.map(c=>`<article class="car-card">${c.photo?`<img src="${URL.createObjectURL(c.photo)}" alt="">`:""}<div class="car-info"><b>${esc(c.make)} ${esc(c.model)}</b><span>${esc([c.generation,c.year].filter(Boolean).join(" · "))}</span><button data-delete="${c.id}">Remove</button></div></article>`).join("");$("empty").classList.toggle("hidden",filtered.length>0);document.querySelectorAll("[data-delete]").forEach(b=>b.onclick=async()=>{if(confirm("Remove this vehicle from your garage?")){await deleteCar(Number(b.dataset.delete));render()}})}
function handlePhotoSelection(e){
  const file=e.target.files[0]||null;
  if(!file)return;
  selectedPhoto=file;
  if(selectedUrl)URL.revokeObjectURL(selectedUrl);
  selectedUrl=URL.createObjectURL(selectedPhoto);
  $("previewImg").src=selectedUrl;
  $("photoPreview").classList.remove("hidden");
  $("cameraInput").value="";
  $("libraryInput").value="";
}
$("cameraInput").addEventListener("change",handlePhotoSelection);
$("libraryInput").addEventListener("change",handlePhotoSelection);
$("removePhoto").onclick=()=>{$("cameraInput").value="";$("libraryInput").value="";selectedPhoto=null;if(selectedUrl)URL.revokeObjectURL(selectedUrl);selectedUrl=null;$("photoPreview").classList.add("hidden")};
$("shareBtn").onclick=async()=>{if(!selectedPhoto)return;try{if(navigator.canShare&&navigator.canShare({files:[selectedPhoto]})){await navigator.share({files:[selectedPhoto],title:"Identify this car",text:"Please identify the make, model, generation, and likely year range of this vehicle."})}else{alert("Your browser cannot share this photo directly. You can use the photo from your Photos library in ChatGPT or Google Lens, then return here.")}}catch(e){if(e.name!=="AbortError")alert("Sharing wasn't available. Try sharing the original from Photos.")}};
$("carForm").addEventListener("submit",async e=>{e.preventDefault();const make=$("make").value.trim(),model=$("model").value.trim();if(!make||!model)return;await addCar({make,model,generation:$("generation").value.trim(),year:$("year").value.trim(),color:$("color").value.trim(),body:$("body").value.trim(),notes:$("notes").value.trim(),photo:selectedPhoto||null,spottedAt:new Date().toISOString()});e.target.reset();$("removePhoto").click();render();window.scrollTo({top:0,behavior:"smooth"})});
$("search").addEventListener("input",render);
$("exportBtn").onclick=async()=>{const cars=await allCars();const payload=[];for(const c of cars){payload.push({...c,photo:c.photo?{name:c.photo.name,type:c.photo.type,lastModified:c.photo.lastModified}:null})}const blob=new Blob([JSON.stringify({app:"CarSpotter",version:1,exportedAt:new Date().toISOString(),cars:payload},null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="carspotter-backup.json";a.click();URL.revokeObjectURL(a.href);alert("Text backup exported. Note: this JSON backup does not include the actual photo files yet.")};
(async()=>{db=await openDB();await render();if("serviceWorker"in navigator)navigator.serviceWorker.register("./sw.js").catch(()=>{})})();
