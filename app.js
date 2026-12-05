const tools = [
 {id:"age",name:"Age Calculator",category:"Calculators",icon:"◷",desc:"Find your age in years, months and days."},
 {id:"percentage",name:"Percentage Calculator",category:"Calculators",icon:"％",desc:"Calculate a percentage of any number."},
 {id:"discount",name:"Discount Calculator",category:"Calculators",icon:"％",desc:"Work out sale prices and savings."},
 {id:"bmi",name:"BMI Calculator",category:"Calculators",icon:"⚖",desc:"Estimate body mass index from height and weight."},
 {id:"word",name:"Word Counter",category:"Text",icon:"▤",desc:"Count words, characters and sentences."},
 {id:"character",name:"Character Counter",category:"Text",icon:"Aa",desc:"Count characters with or without spaces."},
 {id:"case",name:"Case Converter",category:"Text",icon:"Tt",desc:"Convert text to upper, lower or title case."},
 {id:"compress",name:"Image Compressor",category:"Images",icon:"▧",desc:"Compress an image in your browser."},
 {id:"resize",name:"Image Resizer",category:"Images",icon:"⤢",desc:"Resize an image to your chosen dimensions."},
 {id:"unit",name:"Unit Converter",category:"Converters",icon:"⇄",desc:"Convert common length, weight and temperature units."}
];
const grid=document.getElementById("toolGrid"), search=document.getElementById("searchInput"), count=document.getElementById("toolCount");
let activeCategory="All";
function renderTools(){
 const q=search.value.trim().toLowerCase();
 const shown=tools.filter(t=>(activeCategory==="All"||t.category===activeCategory)&&(t.name+" "+t.desc+" "+t.category).toLowerCase().includes(q));
 grid.innerHTML=shown.map(t=>`<button class="tool-card" data-id="${t.id}"><span class="card-arrow">↗</span><span class="tool-icon">${t.icon}</span><strong>${t.name}</strong><small>${t.desc}</small></button>`).join("");
 count.textContent=shown.length;
 document.getElementById("emptyState").hidden=shown.length!==0;
}
document.querySelectorAll(".tab").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(b=>b.classList.remove("active"));btn.classList.add("active");activeCategory=btn.dataset.category;renderTools()}));
search.addEventListener("input",renderTools);
grid.addEventListener("click",e=>{const card=e.target.closest("[data-id]");if(card)openTool(card.dataset.id)});
document.getElementById("year").textContent=new Date().getFullYear();
document.addEventListener("keydown",e=>{if(e.key==="/"&&document.activeElement.tagName!=="INPUT"&&document.activeElement.tagName!=="TEXTAREA"){e.preventDefault();search.focus()}if(e.key==="Escape")closeTool()});
const modal=document.getElementById("toolModal"), body=document.getElementById("toolBody");
function field(label,id,type="text",placeholder="",extra=""){return `<label class="field"><span>${label}</span><input id="${id}" type="${type}" placeholder="${placeholder}" ${extra}></label>`}
function area(label,id,placeholder="Type or paste text here..."){return `<label class="field"><span>${label}</span><textarea id="${id}" placeholder="${placeholder}"></textarea></label>`}
function button(label,fn="runTool()"){return `<button class="action-btn" onclick="${fn}">${label}</button>`}
function result(){return `<div class="result" id="result" aria-live="polite"></div>`}
let currentTool="";
function openTool(id){
 currentTool=id;const t=tools.find(x=>x.id===id);document.getElementById("modalTitle").textContent=t.name;document.getElementById("modalCategory").textContent=t.category.toUpperCase();
 let html="";
 if(id==="age") html=field("Date of birth","dob","date")+button("Calculate age")+result();
 if(id==="percentage") html=field("What is the percentage?","pct","number","e.g. 20")+field("Of which number?","ofnum","number","e.g. 150")+button("Calculate")+result();
 if(id==="discount") html=field("Original price","price","number","e.g. 100")+field("Discount (%)","discountRate","number","e.g. 15")+button("Calculate sale price")+result();
 if(id==="bmi") html=field("Weight (kg)","weight","number","e.g. 70")+field("Height (cm)","height","number","e.g. 175")+button("Calculate BMI")+result()+`<p class="muted-help">BMI is a screening estimate, not a medical diagnosis.</p>`;
 if(id==="word"||id==="character") html=area("Your text","textInput")+`<div class="button-row"><button class="action-btn" onclick="runTool()">Count text</button><button class="action-btn secondary" onclick="document.getElementById('textInput').value='';runTool()">Clear</button></div>`+result();
 if(id==="case") html=area("Your text","textInput")+`<div class="button-row"><button class="action-btn" onclick="convertCase('upper')">UPPERCASE</button><button class="action-btn secondary" onclick="convertCase('lower')">lowercase</button><button class="action-btn secondary" onclick="convertCase('title')">Title Case</button></div>`+result();
 if(id==="compress"||id==="resize") html=`<label class="field"><span>Choose an image</span><input id="imageFile" type="file" accept="image/*"></label>`+(id==="compress"?field("Quality (0.1 to 1)","quality","number","0.75",'min="0.1" max="1" step="0.05" value="0.75"'):field("New width (pixels)","newWidth","number","e.g. 800"))+button(id==="compress"?"Compress image":"Resize image")+result()+`<p class="muted-help">Your image is processed locally in your browser and is not uploaded.</p>`;
 if(id==="unit") html=`<label class="field"><span>Conversion type</span><select id="unitType"><option value="length">Length</option><option value="weight">Weight</option><option value="temperature">Temperature</option></select></label>${field("Value","unitValue","number","Enter a value")}<label class="field"><span>From</span><select id="unitFrom"></select></label><label class="field"><span>To</span><select id="unitTo"></select></label>${button("Convert")}${result()}`;
 body.innerHTML=html;modal.hidden=false;document.body.style.overflow="hidden";
 if(id==="unit"){document.getElementById("unitType").addEventListener("change",updateUnitOptions);updateUnitOptions()}
}
function closeTool(){modal.hidden=true;document.body.style.overflow=""}
document.getElementById("closeModal").addEventListener("click",closeTool);
modal.addEventListener("click",e=>{if(e.target===modal)closeTool()});
function showResult(html){const el=document.getElementById("result");if(el)el.innerHTML=html}
function runTool(){
 const n=id=>Number(document.getElementById(id)?.value);
 if(currentTool==="age"){const d=new Date(document.getElementById("dob").value);if(!document.getElementById("dob").value||d>new Date()){showResult("Please enter a valid date of birth in the past.");return}const now=new Date();let y=now.getFullYear()-d.getFullYear(),m=now.getMonth()-d.getMonth(),days=now.getDate()-d.getDate();if(days<0){m--;days+=new Date(now.getFullYear(),now.getMonth(),0).getDate()}if(m<0){y--;m+=12}showResult(`<b>Your age:</b> ${y} years, ${m} months and ${days} days.`)}
 if(currentTool==="percentage"){const p=n("pct"),v=n("ofnum");if(!valid([p,v]))return;showResult(`${p}% of ${v} = <b>${(p/100*v).toLocaleString(undefined,{maximumFractionDigits:6})}</b>`)}
 if(currentTool==="discount"){const p=n("price"),d=n("discountRate");if(!valid([p,d])||p<0||d<0||d>100){showResult("Enter a price and a discount between 0 and 100%.");return}showResult(`You save <b>${fmt(p*d/100)}</b><br>Sale price: <b>${fmt(p*(1-d/100))}</b>`)}
 if(currentTool==="bmi"){const w=n("weight"),h=n("height")/100;if(!valid([w,h])||w<=0||h<=0){showResult("Enter a valid positive weight and height.");return}const bmi=w/(h*h);let label=bmi<18.5?"Below the commonly used adult range":bmi<25?"Within the commonly used adult range":bmi<30?"Above the commonly used adult range":"High adult BMI range";showResult(`Your BMI estimate: <b>${bmi.toFixed(1)}</b><br>${label}<br><small>Adult BMI categories are general screening guidance and may not apply to everyone.</small>`)}
 if(currentTool==="word"||currentTool==="character"){const s=document.getElementById("textInput").value;const words=s.trim()?s.trim().split(/\s+/).length:0;const chars=s.length;const noSpaces=s.replace(/\s/g,"").length;const sentences=(s.match(/[.!?]+(?=\s|$)/g)||[]).length;showResult(`Words: <b>${words}</b> &nbsp; Characters: <b>${chars}</b><br>Characters without spaces: <b>${noSpaces}</b> &nbsp; Sentences: <b>${sentences}</b>`)}
 if(currentTool==="compress"||currentTool==="resize")processImage(currentTool);
 if(currentTool==="unit")convertUnit();
}
function valid(arr){if(arr.some(x=>!Number.isFinite(x))){showResult("Please enter valid numbers in all fields.");return false}return true}
function fmt(x){return x.toLocaleString(undefined,{maximumFractionDigits:2})}
function convertCase(mode){const el=document.getElementById("textInput");let s=el.value;if(mode==="upper")s=s.toUpperCase();if(mode==="lower")s=s.toLowerCase();if(mode==="title")s=s.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());el.value=s;showResult("Text converted. You can copy it from the text box above.")}
function processImage(mode){const file=document.getElementById("imageFile").files[0];if(!file){showResult("Please choose an image first.");return}if(!file.type.startsWith("image/")){showResult("Please choose a valid image file.");return}const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{let w=img.width,h=img.height;if(mode==="resize"){w=Number(document.getElementById("newWidth").value);if(!w||w<1){showResult("Enter a valid new width.");URL.revokeObjectURL(url);return}h=Math.round(img.height*(w/img.width))}const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;canvas.getContext("2d").drawImage(img,0,0,w,h);const quality=mode==="compress"?Math.min(1,Math.max(.1,Number(document.getElementById("quality").value)||.75)):.9;canvas.toBlob(blob=>{if(!blob){showResult("This image format could not be processed.");return}const out=URL.createObjectURL(blob),a=document.createElement("a");a.href=out;a.download=(mode==="compress"?"toolnova-compressed":"toolnova-resized")+".jpg";a.textContent="Download processed image";a.className="action-btn";const before=(file.size/1024).toFixed(1),after=(blob.size/1024).toFixed(1);const box=document.getElementById("result");box.innerHTML=`Original: ${before} KB · New: ${after} KB<br>`;box.appendChild(a);URL.revokeObjectURL(url)}, "image/jpeg",quality)};img.onerror=()=>showResult("Could not read this image.");img.src=url}
const units={length:{m:1,km:1000,cm:.01,mm:.001,mi:1609.344,ft:.3048,in:.0254},weight:{kg:1,g:.001,mg:.000001,lb:.45359237,oz:.028349523125},temperature:{C:"C",F:"F",K:"K"}};
function updateUnitOptions(){const type=document.getElementById("unitType").value,keys=Object.keys(units[type]);["unitFrom","unitTo"].forEach(id=>{document.getElementById(id).innerHTML=keys.map(k=>`<option value="${k}">${k}</option>`).join("")});document.getElementById("unitTo").selectedIndex=type==="length"?1:0}
function convertUnit(){const type=document.getElementById("unitType").value,v=Number(document.getElementById("unitValue").value),from=document.getElementById("unitFrom").value,to=document.getElementById("unitTo").value;if(!Number.isFinite(v)){showResult("Enter a valid number.");return}let out;if(type==="temperature"){let c=from==="C"?v:from==="F"?(v-32)*5/9:v-273.15;out=to==="C"?c:to==="F"?c*9/5+32:c+273.15}else out=v*units[type][from]/units[type][to];showResult(`${v} ${from} = <b>${Number(out.toFixed(8))} ${to}</b>`)}
renderTools();
